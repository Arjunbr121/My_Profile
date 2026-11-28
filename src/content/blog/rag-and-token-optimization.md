---
title: "RAG and token optimization: a practical field guide"
date: 2026-11-28
summary: When you actually need retrieval, how to make it find the right chunk, and how to cut your token bill with prompt caching and leaner prompts.
tags: [AI, RAG, LLM engineering]
---

Two things decide whether an AI feature survives contact with real users: **does it find the right information**, and **can you afford to run it**. This episode covers both. RAG is about the first, token optimization is about the second, and they meet in the middle.

## Step 0: do you even need RAG?

RAG (retrieval-augmented generation) means: instead of sending the model everything, you search your knowledge base and send only the relevant pieces.

But if your knowledge base is small, you can skip all of that. Anthropic's guidance: if it's under about **200,000 tokens (roughly 500 pages)**, just put the whole thing in the prompt, and use **prompt caching** so you don't pay full price every time.

No embeddings, no vector database, no retrieval bugs. Start there, and only build RAG when you outgrow it.

## How RAG works, in one picture

```text
INDEXING (once)                        QUERY (every request)
docs ──► split into chunks             user question
          │                                  │
          ▼                                  ▼
     embed each chunk ──► vector DB ◄── embed question
     + keyword index (BM25)                  │
                                             ▼
                               top-k chunks ──► rerank ──► best few
                                                              │
                                                              ▼
                                         prompt = instructions + chunks + question
                                                              │
                                                              ▼
                                                           answer
```

Most bad RAG answers aren't the model's fault. The right chunk never made it into the prompt. So most of the work is in retrieval.

## Making retrieval actually work

### 1. Chunk with care

These are rules of thumb, not laws. Tune them against your own data:

- **Split on structure**, like headings, sections or functions, rather than every N characters.
- Aim for chunks big enough to make sense on their own (a few hundred tokens), with a little overlap between neighbours.
- **Keep metadata** with every chunk: document title, section, URL, date. You'll want it for filtering and citations.

### 2. Use hybrid search: embeddings + BM25

Embeddings are great at meaning ("refund policy" matches "getting my money back"). They're surprisingly bad at **exact matches**, like an error code `TS2322` or a product SKU.

BM25 is classic keyword search, and it's very good at exactly that. Run both, then merge the results with rank fusion. Cheap to add, and it fixes a whole class of misses.

### 3. Add context to each chunk (contextual retrieval)

A chunk like *"Revenue grew 3% over the previous quarter"* is useless on its own. Which company? Which quarter?

**Contextual retrieval**, a technique Anthropic published, fixes this. Before indexing, you ask a model to write a short sentence of context for each chunk using the whole document ("This chunk is from ACME's Q2 2023 report, covering revenue..."), and add it to the chunk before you embed it and build the BM25 index.

Their reported results on retrieval failure rate (how often the right chunk was missing from the top 20, lower is better):

| Setup | Failure rate | Improvement |
| --- | --- | --- |
| Plain embeddings | 5.7% | baseline |
| Contextual embeddings | 3.7% | 35% fewer failures |
| + contextual BM25 | 2.9% | 49% fewer |
| + reranking | 1.9% | 67% fewer |

Generating that context costs tokens once per chunk. This is a perfect place for prompt caching, because the full document is the same for every chunk you process from it.

### 4. Rerank before you generate

Retrieve wide, then narrow down. In Anthropic's setup, the first search pulls about **150** candidates, a reranking model scores each one for relevance, and only the **top 20** go to the LLM. Better answers *and* fewer tokens. The cost is a bit of extra latency.

### 5. Measure it

Write 30–50 real questions with the chunk that should answer each one. Track how often that chunk lands in your top-k. Every change you make (chunk size, hybrid search, reranking) should move that number. If you aren't measuring, you're guessing.

## Token optimization: pay less, wait less

Tokens are money *and* latency. Here's where the savings are, biggest first.

### 1. Prompt caching

If every request starts with the same big block (system prompt, tool definitions, a long document), you're paying to process it again each time. Prompt caching lets the API reuse that already-processed prefix.

How it works on the Claude API:

- The cache covers your prompt **in order: tools → system → messages**, up to a breakpoint you mark with `cache_control`.
- A hit needs an **exactly identical prefix**. Change one character early on and everything after it is a miss.
- The default cache lives **5 minutes** and refreshes each time it's used. There's also a **1-hour** option.
- **Pricing**, relative to normal input tokens: writing to the cache costs 1.25× (5 minutes) or 2× (1 hour), and reading from it costs about 0.1×, even less on some newer models. If a prefix is reused even a few times, you come out well ahead.
- Very short prompts aren't cached. Each model has a minimum length (from hundreds to a few thousand tokens), so check the docs.

The rule that matters most: **stable stuff first, changing stuff last.**

```python
import anthropic

client = anthropic.Anthropic()

KNOWLEDGE_BASE = open("handbook.md").read()  # same for every request

def ask(question: str):
    return client.messages.create(
        model="claude-sonnet-5-5",
        max_tokens=500,
        system=[
            {"type": "text", "text": "You answer questions using the company handbook. Cite the section."},
            {
                "type": "text",
                "text": KNOWLEDGE_BASE,
                "cache_control": {"type": "ephemeral"},  # cache everything up to here
            },
        ],
        # the question changes every time, so it goes AFTER the cached part
        messages=[{"role": "user", "content": question}],
    )

r = ask("How many leave days do new joiners get?")
print(r.usage.cache_creation_input_tokens, r.usage.cache_read_input_tokens)
```

The first call writes the cache. Calls within the next few minutes read from it. Both usage fields at 0 means nothing was cached.

**Common ways to break your cache by accident:** a timestamp or user name near the top of the system prompt, tool definitions that change order, or switching settings like thinking on and off between calls.

### 2. Send less

- **Retrieve fewer, better chunks.** Reranking from 150 down to 20 is a token optimization too.
- **Trim chat history.** Summarize older turns instead of resending the whole conversation forever.
- **Clean your inputs.** Strip HTML boilerplate, navigation text and repeated headers before they become tokens.

### 3. Ask for less

- Set a sensible `max_tokens`.
- Ask for structured, concise output (JSON with the exact fields you need) instead of an essay you'll parse anyway.

### 4. Use the right model for each step

Routing, classification and extraction rarely need your biggest model. Use a small, fast model for those steps and save the large one for real reasoning.

### 5. Batch what isn't urgent

Overnight jobs, like re-indexing docs or generating chunk context, can use the Batch API at a discount. On Claude the discounts stack with caching.

### 6. Log usage on every call

Record input, output and cache tokens per request. Most surprise bills come from one feature quietly sending 10× more context than anyone realized.

## Checklist

- [ ] Under ~200k tokens of knowledge? Skip RAG, use the full context plus caching.
- [ ] Chunks split on structure, with metadata.
- [ ] Hybrid search: embeddings + BM25.
- [ ] Contextual retrieval for chunks that don't make sense alone.
- [ ] Rerank wide results down to a small top-k.
- [ ] An eval set measuring whether the right chunk is retrieved.
- [ ] Prompt caching with stable content first and nothing dynamic above the breakpoint.
- [ ] Trimmed history, clean inputs, capped output.
- [ ] Small models for simple steps, batch for offline work.
- [ ] Usage logged per request.

Get retrieval right and the model looks smart. Get tokens right and you can afford to keep it running.

---

**Sources**

- [Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval), Anthropic
- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), Claude docs
- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), Claude docs
