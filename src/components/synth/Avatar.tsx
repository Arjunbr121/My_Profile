"use client";
import { motion } from "framer-motion";

// Arjun's synthwave character: an original illustration drawn in SVG.
// Colours are easy to tweak below (skin, hair, hoodie).
const SKIN = "#9a6440";
const SKIN_SHADE = "#6e4229";
const HAIR = "#1b0a33";
const HOODIE = "#3a1670";
const HOODIE_DARK = "#24094a";

export default function Avatar({ playing = true, backdrop = true, className = "" }: { playing?: boolean; backdrop?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} role="img" aria-label="Illustrated synthwave character with headphones and a neon visor">
      <defs>
        <linearGradient id="av-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#12052a" />
          <stop offset="0.65" stopColor="#4a1170" />
          <stop offset="1" stopColor="#ff3cac" />
        </linearGradient>
        <linearGradient id="av-sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe66d" />
          <stop offset="0.5" stopColor="#ffb43a" />
          <stop offset="1" stopColor="#ff3cac" />
        </linearGradient>
        <linearGradient id="av-visor" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff3cac" />
          <stop offset="0.5" stopColor="#ff7a9c" />
          <stop offset="1" stopColor="#ffb43a" />
        </linearGradient>
        <linearGradient id="av-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.8" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="av-visor-clip">
          <path d="M141 150 Q200 136 259 150 L255 183 Q228 194 200 183 Q172 194 145 183 Z" />
        </clipPath>
        <clipPath id="av-sun-clip">
          <circle cx="200" cy="250" r="125" />
        </clipPath>
        <clipPath id="av-frame">
          <rect width="400" height="400" rx="0" />
        </clipPath>
        <filter id="av-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g clipPath="url(#av-frame)">
        {backdrop && (
          <>
        {/* backdrop: sky, striped sun, grid */}
        <rect width="400" height="400" fill="url(#av-sky)" />
        <g opacity="0.95">
          <circle cx="200" cy="250" r="125" fill="url(#av-sun)" />
          <g clipPath="url(#av-sun-clip)">
            {[200, 222, 242, 260, 276, 290].map((y, i) => (
              <rect key={y} x="60" y={y} width="280" height={3 + i * 1.6} fill="#4a1170" />
            ))}
          </g>
        </g>
        <g stroke="#ff3cac" strokeWidth="1.5" opacity="0.7">
          {[318, 334, 356, 384].map((y) => (
            <line key={y} x1="0" y1={y} x2="400" y2={y} />
          ))}
          {[-200, -100, 0, 100, 200, 300, 400, 500, 600].map((x) => (
            <line key={x} x1="200" y1="305" x2={x} y2="400" />
          ))}
        </g>
        <rect y="303" width="400" height="3" fill="#ff3cac" filter="url(#av-glow)" />

          </>
        )}

        {/* character, bobbing to the beat */}
        <motion.g
          animate={playing ? { y: [0, 4, 0], rotate: [0, -1.2, 0, 1.2, 0] } : { y: 0, rotate: 0 }}
          transition={playing ? { duration: 1.1, repeat: Infinity, ease: "easeInOut" } : { duration: 0.4 }}
          style={{ transformOrigin: "200px 400px" }}
        >
          {/* hoodie */}
          <path d="M62 400 Q66 304 150 282 L200 304 L250 282 Q334 304 338 400 Z" fill={HOODIE} />
          <path d="M62 400 Q66 304 150 282 L160 300 Q100 330 96 400 Z" fill={HOODIE_DARK} />
          <path d="M62 400 Q66 304 150 282" stroke="#ff3cac" strokeWidth="3" fill="none" filter="url(#av-glow)" />
          <path d="M338 400 Q334 304 250 282" stroke="#3df5ff" strokeWidth="3" fill="none" filter="url(#av-glow)" />
          {/* hood collar */}
          <path d="M136 288 Q200 340 264 288 Q252 262 200 272 Q148 262 136 288 Z" fill={HOODIE_DARK} />
          {/* neck */}
          <path d="M178 236 L222 236 L224 286 Q200 300 176 286 Z" fill={SKIN_SHADE} />
          {/* strings */}
          <path d="M184 300 L180 352" stroke="#e9ddff" strokeWidth="3" strokeLinecap="round" />
          <path d="M216 300 L220 352" stroke="#e9ddff" strokeWidth="3" strokeLinecap="round" />
          <circle cx="180" cy="355" r="4" fill="#3df5ff" />
          <circle cx="220" cy="355" r="4" fill="#ff3cac" />
          {/* chest logo */}
          <text x="262" y="362" fontFamily="var(--font-script), cursive" fontSize="34" fill="#ff3cac" filter="url(#av-glow)">A</text>

          {/* face */}
          <path d="M140 150 Q140 86 200 86 Q260 86 260 150 L258 190 Q252 240 200 256 Q148 240 142 190 Z" fill={SKIN} />
          <path d="M200 256 Q252 240 258 190 L260 150 Q262 200 236 232 Q220 248 200 256 Z" fill={SKIN_SHADE} opacity="0.6" />
          {/* rim lights */}
          <path d="M142 150 L144 192 Q150 236 196 254" stroke="#ff3cac" strokeWidth="3" fill="none" opacity="0.9" filter="url(#av-glow)" />
          <path d="M258 150 L256 192 Q250 236 204 254" stroke="#3df5ff" strokeWidth="3" fill="none" opacity="0.9" filter="url(#av-glow)" />
          {/* nose + smile */}
          <path d="M201 190 L196 210 Q200 213 206 211" stroke={SKIN_SHADE} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M183 224 Q200 236 218 223" stroke="#3b1a12" strokeWidth="3.5" fill="none" strokeLinecap="round" />

          {/* hair */}
          <path
            d="M130 162 Q116 96 168 76 Q176 54 206 60 Q222 46 244 64 Q286 74 274 162 Q268 124 248 110 Q236 126 214 116 Q204 132 182 118 Q168 130 152 118 Q140 132 130 162 Z"
            fill={HAIR}
          />
          <path d="M150 120 Q176 96 214 104 Q236 108 250 124 Q232 116 212 120 Q190 112 170 126 Z" fill={HAIR} />
          <path d="M168 80 Q190 70 214 76" stroke="#9d4edd" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
          <path d="M226 70 Q248 74 260 92" stroke="#3df5ff" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.7" />

          {/* visor */}
          <path d="M141 150 Q200 136 259 150 L255 183 Q228 194 200 183 Q172 194 145 183 Z" fill="url(#av-visor)" filter="url(#av-glow)" />
          <g clipPath="url(#av-visor-clip)">
            {/* reflected grid */}
            <g stroke="#4a1170" strokeWidth="1.4" opacity="0.65">
              <line x1="140" y1="172" x2="260" y2="172" />
              <line x1="140" y1="179" x2="260" y2="179" />
              {[150, 170, 190, 210, 230, 250].map((x) => (
                <line key={x} x1="200" y1="164" x2={x + (x - 200) * 0.6} y2="194" />
              ))}
            </g>
            {/* sweeping shine */}
            <motion.g
              initial={{ x: 0 }}
              animate={{ x: [0, 280] }}
              transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 2.2, ease: "easeInOut" }}
            >
              <rect x="60" y="136" width="40" height="60" fill="url(#av-shine)" transform="skewX(-20)" />
            </motion.g>
          </g>
          <path d="M141 150 Q200 136 259 150" stroke="#fff" strokeOpacity="0.7" strokeWidth="2" fill="none" />

          {/* headphones */}
          <path d="M126 176 Q114 58 200 52 Q286 58 274 176" stroke="#1e0b3a" strokeWidth="14" fill="none" strokeLinecap="round" />
          <path d="M126 176 Q114 58 200 52 Q286 58 274 176" stroke="#3df5ff" strokeWidth="4" fill="none" strokeLinecap="round" filter="url(#av-glow)" />
          <rect x="112" y="148" width="34" height="62" rx="14" fill="#1e0b3a" stroke="#3df5ff" strokeWidth="3" />
          <rect x="254" y="148" width="34" height="62" rx="14" fill="#1e0b3a" stroke="#3df5ff" strokeWidth="3" />
          <motion.g animate={playing ? { opacity: [0.5, 1, 0.5] } : { opacity: 0.4 }} transition={{ duration: 0.55, repeat: Infinity }}>
            <rect x="122" y="160" width="14" height="38" rx="7" fill="#ff3cac" filter="url(#av-glow)" />
          </motion.g>
          <motion.g animate={playing ? { opacity: [1, 0.5, 1] } : { opacity: 0.4 }} transition={{ duration: 0.55, repeat: Infinity }}>
            <rect x="264" y="160" width="14" height="38" rx="7" fill="#ff3cac" filter="url(#av-glow)" />
          </motion.g>
        </motion.g>

        {/* floating music notes while playing */}
        {playing &&
          [0, 1, 2].map((i) => (
            <motion.g
              key={i}
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: [0, 1, 0], y: -70 }}
              transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.9, ease: "easeOut" }}
            >
              <text x={i % 2 ? 318 : 70} y={150} fontSize="26" fill={i === 1 ? "#3df5ff" : "#ffb43a"} filter="url(#av-glow)">
                {i === 1 ? "♫" : "♪"}
              </text>
            </motion.g>
          ))}
      </g>
    </svg>
  );
}
