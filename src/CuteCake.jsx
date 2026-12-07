import { motion } from 'framer-motion'

const FLAME_X = [127, 148, 172, 193]
const FLAME_Y = [43, 39, 39, 43]

function CakeBody({ cut }) {
  return (
    <g>
      {/* ---------- BOTTOM TIER (x: 54..266, y: 174..230) ---------- */}
      <rect x="54" y="174" width="212" height="56" rx="16" fill="url(#tierBottom)" />
      {/* Strawberry jam & cream filling band */}
      <rect x="54" y="200" width="212" height="5" fill="#FFF7EC" opacity="0.85" />
      <rect x="54" y="204" width="212" height="3" fill="#E96E8D" opacity="0.45" />

      {/* Creamy vanilla frosting drips on bottom tier */}
      <path
        d="M54 186 Q54 174 68 174 H252 Q266 174 266 186 V191 Q258 201 250 190 Q241 180 233 194 Q225 206 216 191 Q207 179 198 192 Q189 203 180 190 Q171 179 162 192 Q160 194 158 192 Q149 179 140 190 Q131 203 122 192 Q113 179 104 191 Q95 206 87 194 Q79 180 70 190 Q62 201 54 191 Z"
        fill="#FFFCF7"
      />

      {/* Pastel sprinkles on bottom tier (left & right symmetric, clear of x=160) */}
      <rect x="74" y="210" width="7" height="3" rx="1.5" transform="rotate(-20 74 210)" fill="#FFF5E8" />
      <rect x="96" y="215" width="7" height="3" rx="1.5" transform="rotate(25 96 215)" fill="#FFD98A" />
      <rect x="122" y="211" width="7" height="3" rx="1.5" transform="rotate(-15 122 211)" fill="#AEE2FF" />
      <rect x="142" y="216" width="6" height="3" rx="1.5" transform="rotate(18 142 216)" fill="#FFF5E8" />
      <rect x="172" y="216" width="6" height="3" rx="1.5" transform="rotate(-18 172 216)" fill="#FFF5E8" />
      <rect x="192" y="211" width="7" height="3" rx="1.5" transform="rotate(15 192 211)" fill="#AEE2FF" />
      <rect x="218" y="215" width="7" height="3" rx="1.5" transform="rotate(-25 218 215)" fill="#FFD98A" />
      <rect x="240" y="210" width="7" height="3" rx="1.5" transform="rotate(20 240 210)" fill="#FFF5E8" />

      {/* Piped buttercream pearls along bottom rim */}
      {[64, 78, 92, 106, 120, 134, 148, 172, 186, 200, 214, 228, 242, 256].map((cx) => (
        <circle key={cx} cx={cx} cy="228" r="6" fill="#FFFCF7" stroke="#F2DEC9" strokeWidth="1" />
      ))}

      {/* ---------- MIDDLE TIER (x: 78..242, y: 124..176) ---------- */}
      <rect x="78" y="124" width="164" height="52" rx="14" fill="url(#tierMiddle)" />
      {/* Rose satin ribbon band */}
      <rect x="78" y="159" width="164" height="10" fill="#E89AAE" />
      <rect x="78" y="161" width="164" height="3" fill="#F9C9D5" opacity="0.7" />

      {/* Cute little frosting hearts on left & right */}
      <path d="M104 149 c-3-4-8-1-8 3 0 4 8 8 8 8s8-4 8-8c0-4-5-7-8-3z" fill="#E89AAE" opacity="0.85" />
      <path d="M216 149 c-3-4-8-1-8 3 0 4 8 8 8 8s8-4 8-8c0-4-5-7-8-3z" fill="#E89AAE" opacity="0.85" />
      {/* Tiny sparkle dots on middle tier */}
      <circle cx="132" cy="150" r="2.2" fill="#F4A9B8" />
      <circle cx="188" cy="150" r="2.2" fill="#F4A9B8" />
      <circle cx="146" cy="147" r="1.8" fill="#FFD98A" />
      <circle cx="174" cy="147" r="1.8" fill="#FFD98A" />

      {/* Strawberry pink frosting drips on middle tier */}
      <path
        d="M78 134 Q78 124 90 124 H230 Q242 124 242 134 V139 Q234 148 226 138 Q218 129 210 142 Q202 152 194 140 Q186 129 178 141 Q170 149 162 138 Q160 136 158 138 Q150 149 142 141 Q134 129 126 140 Q118 152 110 142 Q102 129 94 138 Q86 148 78 139 Z"
        fill="url(#pinkIcing)"
      />

      {/* Piped pearls at middle tier base */}
      {[86, 100, 114, 128, 142, 152, 168, 178, 192, 206, 220, 234].map((cx) => (
        <circle key={cx} cx={cx} cy="174" r="5" fill="#FFFCF7" stroke="#F2DEC9" strokeWidth="1" />
      ))}

      {/* ---------- TOP TIER (x: 102..218, y: 76..126) ---------- */}
      <rect x="102" y="76" width="116" height="50" rx="14" fill="url(#tierTop)" />

      {/* Fluffy whipped cream drips on top tier */}
      <path
        d="M102 86 Q102 76 114 76 H206 Q218 76 218 86 V92 Q211 101 203 91 Q195 82 187 95 Q179 104 171 92 Q165 84 160 88 Q155 84 149 92 Q141 104 133 95 Q125 82 117 91 Q109 101 102 92 Z"
        fill="#FFFCF7"
      />
      {/* Whipped cream cloud puffs on top rim */}
      {[108, 121, 134, 147, 173, 186, 199, 212].map((cx) => (
        <circle key={cx} cx={cx} cy="77" r="7" fill="#FFFCF7" />
      ))}
      <circle cx="154" cy="77" r="5.5" fill="#FFFCF7" />
      <circle cx="166" cy="77" r="5.5" fill="#FFFCF7" />

      {/* Cute dots on top tier */}
      <circle cx="122" cy="110" r="2.2" fill="#FFF5E8" opacity="0.9" />
      <circle cx="138" cy="114" r="1.8" fill="#FFD98A" />
      <circle cx="182" cy="114" r="1.8" fill="#FFD98A" />
      <circle cx="198" cy="110" r="2.2" fill="#FFF5E8" opacity="0.9" />

      {/* ---------- KAWAII STRAWBERRIES ON TOP ---------- */}
      {/* Left kawaii strawberry */}
      <g transform="translate(111, 67)">
        <path d="M0 -8 C6 -8 9 -2 7 5 C5 10 2 12 0 12 C-2 12 -5 10 -7 5 C-9 -2 -6 -8 0 -8 Z" fill="#FF6F8E" />
        <path d="M-5 -7 Q0 -11 5 -7 L2 -4 L0 -6 L-2 -4 Z" fill="#74C67A" />
        <circle cx="-2.5" cy="0" r="1.1" fill="#6F4E37" />
        <circle cx="2.5" cy="0" r="1.1" fill="#6F4E37" />
        <path d="M-1.5 2.5 Q0 4.2 1.5 2.5" fill="none" stroke="#6F4E37" strokeWidth="1" strokeLinecap="round" />
        <circle cx="-4.2" cy="1.8" r="1.4" fill="#FFA6BA" opacity="0.8" />
        <circle cx="4.2" cy="1.8" r="1.4" fill="#FFA6BA" opacity="0.8" />
        <circle cx="-3.5" cy="-4.5" r="1.2" fill="#FFF" opacity="0.65" />
      </g>

      {/* Right kawaii strawberry */}
      <g transform="translate(209, 67)">
        <path d="M0 -8 C6 -8 9 -2 7 5 C5 10 2 12 0 12 C-2 12 -5 10 -7 5 C-9 -2 -6 -8 0 -8 Z" fill="#FF6F8E" />
        <path d="M-5 -7 Q0 -11 5 -7 L2 -4 L0 -6 L-2 -4 Z" fill="#74C67A" />
        <circle cx="-2.5" cy="0" r="1.1" fill="#6F4E37" />
        <circle cx="2.5" cy="0" r="1.1" fill="#6F4E37" />
        <path d="M-1.5 2.5 Q0 4.2 1.5 2.5" fill="none" stroke="#6F4E37" strokeWidth="1" strokeLinecap="round" />
        <circle cx="-4.2" cy="1.8" r="1.4" fill="#FFA6BA" opacity="0.8" />
        <circle cx="4.2" cy="1.8" r="1.4" fill="#FFA6BA" opacity="0.8" />
        <circle cx="-3.5" cy="-4.5" r="1.2" fill="#FFF" opacity="0.65" />
      </g>

      {/* ---------- CANDLES ("21" + 2 PASTEL STRIPED CANDLES) ---------- */}
      {/* Outer left striped candle (x=127) */}
      <rect x="124" y="53" width="6" height="22" rx="3" fill="#FFF5E8" stroke="#E89AAE" strokeWidth="1" />
      <path d="M124 59 L130 57 M124 65 L130 63 M124 71 L130 69" stroke="#E89AAE" strokeWidth="1.6" />
      <line x1="127" y1="53" x2="127" y2="49" stroke="#6F4E37" strokeWidth="1.2" strokeLinecap="round" />

      {/* Outer right striped candle (x=193) */}
      <rect x="190" y="53" width="6" height="22" rx="3" fill="#FFF5E8" stroke="#E89AAE" strokeWidth="1" />
      <path d="M190 59 L196 57 M190 65 L196 63 M190 71 L196 69" stroke="#E89AAE" strokeWidth="1.6" />
      <line x1="193" y1="53" x2="193" y2="49" stroke="#6F4E37" strokeWidth="1.2" strokeLinecap="round" />

      {/* Number "2" candle (centered at x=148) */}
      <line x1="148" y1="49" x2="148" y2="45" stroke="#6F4E37" strokeWidth="1.3" strokeLinecap="round" />
      <path
        d="M141 56 C141 50 155 50 155 56 C155 61 142 64 141 72 H155"
        fill="none"
        stroke="#E89AAE"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M141 56 C141 50 155 50 155 56 C155 61 142 64 141 72 H155"
        fill="none"
        stroke="#FFFCF7"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Number "1" candle (centered at x=172) */}
      <line x1="172" y1="49" x2="172" y2="45" stroke="#6F4E37" strokeWidth="1.3" strokeLinecap="round" />
      <path
        d="M167 54 L172 51 V72 M167 72 H177"
        fill="none"
        stroke="#E89AAE"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M167 54 L172 51 V72 M167 72 H177"
        fill="none"
        stroke="#FFFCF7"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* ---------- FLAMES OR SMOKE WISPS ---------- */}
      {FLAME_X.map((cx, i) => {
        const cy = FLAME_Y[i]
        return !cut ? (
          <motion.g
            key={cx}
            animate={{ scaleY: [1, 1.18, 0.94, 1], rotate: [-3, 4, -2, -3] }}
            transition={{ repeat: Infinity, duration: 0.7 + i * 0.12, ease: 'easeInOut' }}
            style={{ transformOrigin: `${cx}px ${cy + 6}px`, transformBox: 'view-box' }}
          >
            <circle cx={cx} cy={cy} r="10" fill="#FFD98A" opacity="0.35" />
            <path d={`M${cx} ${cy - 7} C${cx + 5} ${cy - 1} ${cx + 4} ${cy + 5} ${cx} ${cy + 5} C${cx - 4} ${cy + 5} ${cx - 5} ${cy - 1} ${cx} ${cy - 7} Z`} fill="#FFB347" />
            <path d={`M${cx} ${cy - 3} C${cx + 2.4} ${cy} ${cx + 2} ${cy + 4} ${cx} ${cy + 4} C${cx - 2} ${cy + 4} ${cx - 2.4} ${cy} ${cx} ${cy - 3} Z`} fill="#FFF8B8" />
          </motion.g>
        ) : (
          <motion.path
            key={cx}
            d={`M${cx} ${cy + 3} Q${cx - 4} ${cy - 4} ${cx + 2} ${cy - 11} T${cx - 1} ${cy - 20}`}
            fill="none"
            stroke="#B89F8D"
            strokeWidth="1.6"
            strokeLinecap="round"
            initial={{ opacity: 0.7, y: 0 }}
            animate={{ opacity: 0, y: -14 }}
            transition={{ duration: 1.5, delay: i * 0.08 }}
          />
        )
      })}
    </g>
  )
}

export default function CuteCake({ cut }) {
  return (
    <div className="cake-stage" aria-label="Birthday cake">
      <svg viewBox="0 0 320 275" className="cake-svg" role="img" aria-label="Cute 21st birthday tiered cake">
        <defs>
          <linearGradient id="tierBottom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FAD2DA" />
            <stop offset="100%" stopColor="#F2A4B6" />
          </linearGradient>
          <linearGradient id="tierMiddle" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF8EE" />
            <stop offset="100%" stopColor="#F6DEC8" />
          </linearGradient>
          <linearGradient id="tierTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F7BCC8" />
            <stop offset="100%" stopColor="#E692A7" />
          </linearGradient>
          <linearGradient id="pinkIcing" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBCFD8" />
            <stop offset="100%" stopColor="#F4B2C1" />
          </linearGradient>
          <linearGradient id="standGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFCF7" />
            <stop offset="100%" stopColor="#EBD8C3" />
          </linearGradient>
          <clipPath id="cakeLeft">
            <rect x="0" y="0" width="160" height="275" />
          </clipPath>
          <clipPath id="cakeRight">
            <rect x="160" y="0" width="160" height="275" />
          </clipPath>
        </defs>

        {/* Stationary Porcelain Cake Stand */}
        <ellipse cx="160" cy="264" rx="105" ry="8" fill="#6F4E37" opacity="0.12" />
        <path
          d="M140 236 L133 254 Q124 260 112 262 H208 Q196 260 187 254 L180 236 Z"
          fill="url(#standGrad)"
          stroke="#DEC6AE"
          strokeWidth="1.5"
        />
        <ellipse cx="160" cy="230" rx="126" ry="13" fill="#FFFCF7" stroke="#DEC6AE" strokeWidth="1.5" />
        <ellipse cx="160" cy="229" rx="114" ry="9" fill="#FFF5E8" />
        {/* Delicate scalloped rim dots following the curved front rim of the plate */}
        {Array.from({ length: 15 }, (_, i) => {
          const x = 48 + i * 16
          const t = (x - 160) / 126
          const cy = 230 + 13 * Math.sqrt(Math.max(0, 1 - t * t))
          return <circle key={i} cx={x} cy={cy} r="3.2" fill="#FFFCF7" stroke="#E89AAE" strokeWidth="0.9" />
        })}

        {/* Inner sponge & hearts peek when cut */}
        {cut && (
          <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45 }}>
            <motion.path
              d="M160 128 c-5-7-14-2-14 5 0 7 14 14 14 14s14-7 14-14c0-7-9-12-14-5z"
              fill="#E89AAE"
              animate={{ y: [-4, -36], opacity: [0.95, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 0.4 }}
            />
            <motion.text
              x="160"
              y="105"
              textAnchor="middle"
              fontSize="16"
              animate={{ y: [0, -28], opacity: [1, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.6 }}
            >
              ✨
            </motion.text>
          </motion.g>
        )}

        {/* Left Half of Cake */}
        <motion.g
          clipPath="url(#cakeLeft)"
          animate={cut ? { x: -18, y: 2, rotate: -3.5 } : { x: 0, y: 0, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 140, damping: 14 }}
          style={{ transformOrigin: '160px 230px', transformBox: 'view-box' }}
        >
          <CakeBody cut={cut} />
        </motion.g>

        {/* Right Half of Cake */}
        <motion.g
          clipPath="url(#cakeRight)"
          animate={cut ? { x: 18, y: 2, rotate: 3.5 } : { x: 0, y: 0, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 140, damping: 14 }}
          style={{ transformOrigin: '160px 230px', transformBox: 'view-box' }}
        >
          <CakeBody cut={cut} />
        </motion.g>
      </svg>
    </div>
  )
}
