'use client'

// Coordinate formula: x = (lon + 180) / 360 * 960,  y = (90 - lat) / 180 * 500
const DOTS = [
  { cx: 232, cy: 178, risk: 'medium',   label: 'USA'       },
  { cx: 192, cy: 210, risk: 'medium',   label: 'Mexico'    },
  { cx: 320, cy: 148, risk: 'low',      label: 'Canada'    },
  { cx: 296, cy: 318, risk: 'critical', label: 'Brazil'    },
  { cx: 488, cy: 115, risk: 'low',      label: 'UK'        },
  { cx: 506, cy: 122, risk: 'low',      label: 'Germany'   },
  { cx: 456, cy: 130, risk: 'low',      label: 'France'    },
  { cx: 576, cy: 158, risk: 'medium',   label: 'Turkey'    },
  { cx: 533, cy: 322, risk: 'medium',   label: 'S.Africa'  },
  { cx: 634, cy: 195, risk: 'high',     label: 'India'     },
  { cx: 694, cy: 148, risk: 'critical', label: 'China'     },
  { cx: 752, cy: 152, risk: 'high',     label: 'S.Korea'   },
  { cx: 773, cy: 148, risk: 'low',      label: 'Japan'     },
  { cx: 714, cy: 228, risk: 'medium',   label: 'SE Asia'   },
  { cx: 762, cy: 348, risk: 'low',      label: 'Australia' },
]

const COLORS: Record<string, string> = {
  critical: '#ef4444',
  high:     '#f97316',
  medium:   '#eab308',
  low:      '#22c55e',
}

const LINES = [
  { x1: 694, y1: 148, x2: 752, y2: 152, color: 'rgba(239,68,68,0.4)'  },
  { x1: 694, y1: 148, x2: 634, y2: 195, color: 'rgba(249,115,22,0.35)' },
  { x1: 232, y1: 178, x2: 296, y2: 318, color: 'rgba(234,179,8,0.3)'  },
  { x1: 506, y1: 122, x2: 488, y2: 115, color: 'rgba(34,197,94,0.3)'  },
  { x1: 694, y1: 148, x2: 506, y2: 122, color: 'rgba(239,68,68,0.15)' },
  { x1: 232, y1: 178, x2: 506, y2: 122, color: 'rgba(234,179,8,0.15)' },
]

export default function WorldMap() {
  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden"
      style={{
        background: 'linear-gradient(160deg,#07101e 0%,#0a1525 60%,#060d18 100%)',
        border: '1px solid rgba(255,255,255,0.09)',
      }}
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 45%, rgba(255,69,0,0.055) 0%, transparent 70%)',
        }}
      />

      <svg
        viewBox="0 0 960 500"
        className="w-full"
        preserveAspectRatio="xMidYMid meet"
        style={{ display: 'block' }}
      >
        {/* Ocean */}
        <rect width="960" height="500" fill="#07101e" />

        {/* Latitude / longitude grid */}
        {[72, 139, 194, 250, 306, 361, 417].map(y => (
          <line key={y} x1="0" y1={y} x2="960" y2={y}
            stroke="rgba(255,255,255,0.035)" strokeWidth="0.5"
            strokeDasharray={y === 250 ? '4 4' : '2 6'} />
        ))}
        {[0, 96, 192, 288, 384, 480, 576, 672, 768, 864, 960].map(x => (
          <line key={x} x1={x} y1="0" x2={x} y2="500"
            stroke="rgba(255,255,255,0.025)" strokeWidth="0.5" />
        ))}

        {/* ── NORTH AMERICA ── */}
        {/* Main body */}
        <path
          d="M138 72 L165 65 L200 62 L245 60 L290 62 L330 65 L362 70
             L385 78 L400 90 L405 105 L400 120 L390 132 L375 142
             L360 150 L345 158 L330 165 L318 175 L310 188 L305 202
             L298 215 L288 225 L275 232 L260 238 L248 242 L235 245
             L222 248 L210 252 L200 258 L192 265 L185 272 L178 262
             L170 250 L162 238 L155 225 L148 210 L142 195 L138 180
             L135 165 L133 150 L132 135 L133 120 L135 105 L136 90 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.9"
        />
        {/* Alaska */}
        <path
          d="M95 82 L118 76 L140 74 L148 82 L142 95 L128 102 L110 105 L96 98 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.7"
        />
        {/* Greenland */}
        <path
          d="M375 38 L408 30 L440 33 L452 45 L446 60 L428 68 L405 66 L385 55 Z"
          fill="#192535" stroke="#223348" strokeWidth="0.6"
        />
        {/* Central America */}
        <path
          d="M192 265 L208 260 L220 268 L222 282 L214 290 L202 285 L194 275 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.6"
        />
        {/* Cuba */}
        <path
          d="M238 228 L252 224 L260 230 L252 238 L238 236 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.5"
        />

        {/* ── SOUTH AMERICA ── */}
        <path
          d="M222 290 L242 282 L265 278 L290 280 L315 288
             L335 300 L348 318 L354 338 L352 360 L346 382
             L335 402 L318 418 L298 426 L275 428 L252 420
             L232 406 L218 386 L210 362 L208 338 L212 315
             L216 300 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.9"
        />

        {/* ── EUROPE ── */}
        {/* Main body */}
        <path
          d="M435 92 L458 85 L482 82 L505 84 L525 90 L538 100
             L540 112 L532 122 L518 130 L502 134 L485 136
             L468 134 L452 128 L440 118 L434 106 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.8"
        />
        {/* Scandinavia */}
        <path
          d="M478 60 L496 52 L514 55 L520 68 L512 80 L496 84 L480 78 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.6"
        />
        {/* Iberian Peninsula */}
        <path
          d="M430 118 L448 114 L460 120 L458 136 L444 142 L430 136 L426 126 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.6"
        />
        {/* UK */}
        <path
          d="M460 88 L474 83 L482 90 L478 102 L464 106 L456 98 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.5"
        />
        {/* Italy */}
        <path
          d="M496 122 L508 118 L516 126 L512 140 L504 148 L496 140 L493 130 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.5"
        />

        {/* ── AFRICA ── */}
        <path
          d="M450 150 L478 144 L508 142 L532 148 L550 160
             L560 178 L562 200 L558 224 L550 248 L538 272
             L522 295 L505 315 L488 330 L468 340 L448 338
             L430 326 L416 308 L406 286 L400 262 L398 238
             L400 214 L405 190 L414 168 L428 155 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.9"
        />
        {/* Madagascar */}
        <path
          d="M568 282 L580 272 L588 280 L584 302 L572 308 L562 298 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.5"
        />

        {/* ── MIDDLE EAST ── */}
        <path
          d="M548 148 L574 142 L598 146 L612 158 L608 172
             L592 180 L572 182 L554 174 L544 162 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.7"
        />
        {/* Arabian Peninsula */}
        <path
          d="M572 182 L598 176 L620 182 L624 202 L612 220
             L592 224 L572 212 L564 196 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.6"
        />

        {/* ── RUSSIA / NORTH ASIA ── */}
        <path
          d="M530 65 L585 55 L648 50 L712 48 L775 50 L835 54
             L882 62 L912 74 L920 88 L914 104 L898 116 L875 124
             L848 130 L818 134 L785 136 L752 138 L718 140
             L685 140 L652 138 L618 134 L588 128 L562 120
             L544 110 L534 98 L528 84 Z"
          fill="#192535" stroke="#223348" strokeWidth="0.8"
        />

        {/* ── SOUTH ASIA (India) ── */}
        <path
          d="M608 156 L640 150 L662 156 L672 170 L668 188
             L658 204 L645 216 L628 220 L612 214 L600 200
             L596 182 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.8"
        />

        {/* ── EAST ASIA ── */}
        <path
          d="M698 138 L732 134 L758 138 L772 150 L768 164
             L752 172 L732 174 L712 170 L700 158 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.8"
        />
        {/* SE Asia peninsula */}
        <path
          d="M700 170 L722 164 L740 170 L744 188 L732 202
             L715 204 L702 192 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.6"
        />
        {/* Borneo */}
        <path
          d="M720 220 L745 213 L762 220 L764 238 L750 246
             L728 244 L716 234 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.5"
        />
        {/* Japan */}
        <path
          d="M768 136 L784 130 L794 138 L790 154 L776 160 L764 152 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.6"
        />
        {/* Korean Peninsula */}
        <path
          d="M748 146 L762 142 L768 150 L764 164 L750 167 L742 158 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.5"
        />

        {/* ── AUSTRALIA ── */}
        <path
          d="M716 320 L748 310 L782 306 L815 310 L840 322
             L856 338 L860 358 L852 376 L834 388 L808 392
             L780 388 L752 376 L730 358 L718 340 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.8"
        />
        {/* New Zealand */}
        <path
          d="M862 370 L874 360 L882 368 L876 384 L864 386 Z"
          fill="#1c2d42" stroke="#253d58" strokeWidth="0.5"
        />

        {/* ── CONNECTION LINES ── */}
        {LINES.map((l, i) => (
          <line key={i}
            x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
            stroke={l.color} strokeWidth="1.2" strokeDasharray="5 4"
          />
        ))}

        {/* ── SUPPLIER DOTS ── */}
        {DOTS.map((d, i) => {
          const c = COLORS[d.risk]
          return (
            <g key={i}>
              {/* Outer pulse */}
              <circle cx={d.cx} cy={d.cy} r="10" fill={c} fillOpacity="0.07">
                <animate attributeName="r"            values="7;18;7"         dur={`${2.4 + i * 0.22}s`} repeatCount="indefinite" />
                <animate attributeName="fill-opacity" values="0.07;0.01;0.07" dur={`${2.4 + i * 0.22}s`} repeatCount="indefinite" />
              </circle>
              {/* Mid ring */}
              <circle cx={d.cx} cy={d.cy} r="6" fill="none" stroke={c} strokeWidth="1" strokeOpacity="0.25">
                <animate attributeName="r"              values="4;10;4"         dur={`${2.4 + i * 0.22}s`} repeatCount="indefinite" />
                <animate attributeName="stroke-opacity" values="0.25;0.04;0.25" dur={`${2.4 + i * 0.22}s`} repeatCount="indefinite" />
              </circle>
              {/* Core */}
              <circle cx={d.cx} cy={d.cy} r="4" fill={c}
                style={{ filter: `drop-shadow(0 0 5px ${c}) drop-shadow(0 0 2px ${c})` }} />
              {/* Label */}
              <text x={d.cx} y={d.cy + 15} textAnchor="middle"
                fontSize="7.5" fill="rgba(255,255,255,0.48)"
                fontFamily="Inter,system-ui,sans-serif" fontWeight="500">
                {d.label}
              </text>
            </g>
          )
        })}
      </svg>

      {/* Legend */}
      <div className="absolute bottom-3 left-4 flex items-center gap-5">
        {[['Critical','#ef4444'],['High','#f97316'],['Medium','#eab308'],['Low','#22c55e']].map(([l, c]) => (
          <div key={l} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full"
              style={{ background: c as string, boxShadow: `0 0 6px ${c}` }} />
            <span className="text-[10px] font-medium" style={{ color: 'rgba(255,255,255,0.45)' }}>{l}</span>
          </div>
        ))}
      </div>

      {/* Live badge */}
      <div className="absolute top-3 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-semibold"
        style={{
          background: 'rgba(34,197,94,0.1)',
          border: '1px solid rgba(34,197,94,0.35)',
          color: '#22c55e',
          backdropFilter: 'blur(8px)',
        }}>
        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse inline-block" />
        LIVE MONITORING
      </div>

      {/* Supplier count */}
      <div className="absolute top-3 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-semibold"
        style={{
          background: 'rgba(255,69,0,0.1)',
          border: '1px solid rgba(255,69,0,0.28)',
          color: '#FF6B35',
          backdropFilter: 'blur(8px)',
        }}>
        {DOTS.length} suppliers tracked globally
      </div>
    </div>
  )
}
