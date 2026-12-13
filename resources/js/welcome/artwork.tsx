import { useId } from 'react';

function CardNoise({ id }: { id: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10 overflow-hidden mix-blend-overlay"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            style={{ opacity: 0.55 }}
        >
            <defs>
                <filter id={id}>
                    <feTurbulence type="turbulence" baseFrequency={0.95} numOctaves="1" stitchTiles="stitch" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.75 0" />
                </filter>
            </defs>
            <rect width="100%" height="100%" filter={`url(#${id})`} />
        </svg>
    );
}

/**
 * Amelune hero artwork: a warm twilight espresso backdrop with a glowing crescent moon (lune)
 * floating above a minimalist pour-over cup and rising aromatic steam.
 */
export function AmeluneArtwork() {
    const id = useId();
    const noiseId = `${id}-noise`;
    const moonGlowId = `${id}-moon-glow`;
    const cupGradientId = `${id}-cup-gradient`;
    const steamGradientId = `${id}-steam-gradient`;

    return (
        <div className="relative flex size-full items-center justify-center overflow-hidden bg-[#1D1714]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_24%,rgba(235,198,142,0.20)_0%,rgba(140,90,60,0.08)_38%,rgba(15,11,9,0.55)_100%)] transition-opacity duration-700 group-hover:opacity-100" />
            <CardNoise id={noiseId} />

            <svg
                aria-hidden
                viewBox="0 0 400 380"
                preserveAspectRatio="xMidYMid meet"
                className="relative z-10 size-full max-w-[400px] overflow-visible"
            >
                <defs>
                    <radialGradient id={moonGlowId} cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#F5DFB8" stopOpacity="0.45" />
                        <stop offset="55%" stopColor="#D8A76E" stopOpacity="0.14" />
                        <stop offset="100%" stopColor="#D8A76E" stopOpacity="0" />
                    </radialGradient>

                    <linearGradient id={cupGradientId} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#EFE5D8" />
                        <stop offset="55%" stopColor="#D8C7B2" />
                        <stop offset="100%" stopColor="#A68D75" />
                    </linearGradient>

                    <linearGradient id={steamGradientId} x1="0" y1="1" x2="0" y2="0">
                        <stop offset="0%" stopColor="#F5DFB8" stopOpacity="0.48" />
                        <stop offset="100%" stopColor="#F5DFB8" stopOpacity="0" />
                    </linearGradient>
                </defs>

                {/* Moonlit halo */}
                <circle
                    cx="266"
                    cy="92"
                    r="82"
                    fill={`url(#${moonGlowId})`}
                    className="transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none"
                    style={{ transformOrigin: '266px 92px' }}
                />

                {/* Subtle stars */}
                <g fill="#F4E5CE" opacity="0.55">
                    <circle cx="96" cy="78" r="1.4" />
                    <circle cx="144" cy="54" r="1" />
                    <circle cx="318" cy="148" r="1.3" />
                    <circle cx="84" cy="146" r="1" />
                </g>

                {/* Crescent moon (lune) */}
                <g
                    className="transition-transform duration-700 ease-out group-hover:-translate-y-1 motion-reduce:transition-none"
                    transform="translate(266, 92)"
                >
                    <path d="M 10 -30 A 32 32 0 1 0 32 14 A 24 24 0 1 1 10 -30 Z" fill="#F4E2C1" />
                </g>

                {/* Orbital horizon arc */}
                <path
                    d="M 54 276 Q 200 248 346 276"
                    fill="none"
                    stroke="#E8D5BD"
                    strokeOpacity="0.16"
                    strokeWidth="1"
                />

                {/* Rising coffee steam */}
                <g
                    fill="none"
                    stroke={`url(#${steamGradientId})`}
                    strokeLinecap="round"
                    strokeWidth="2.2"
                    className="transition-transform duration-700 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none"
                >
                    <path d="M 176 206 C 168 184, 188 168, 178 144" />
                    <path d="M 200 202 C 192 176, 212 158, 200 130" />
                    <path d="M 224 206 C 216 184, 234 168, 224 146" />
                </g>

                {/* Minimalist ceramic coffee cup & saucer */}
                <g>
                    {/* Cup handle */}
                    <path
                        d="M 252 228 C 276 228, 278 262, 248 264"
                        fill="none"
                        stroke="#D8C7B2"
                        strokeWidth="6"
                        strokeLinecap="round"
                    />
                    {/* Cup body */}
                    <path
                        d="M 146 218 L 254 218 L 245 268 C 242 284, 224 294, 200 294 C 176 294, 158 284, 155 268 Z"
                        fill={`url(#${cupGradientId})`}
                    />
                    {/* Coffee surface rim */}
                    <ellipse cx="200" cy="218" rx="54" ry="8.5" fill="#462B1C" />
                    <ellipse cx="200" cy="218" rx="48" ry="5.5" fill="#633D28" />
                    {/* Subtle crema crescent */}
                    <path
                        d="M 164 217 A 38 4.5 0 0 1 226 215.5"
                        fill="none"
                        stroke="#C99665"
                        strokeOpacity="0.65"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                    {/* Saucer */}
                    <ellipse cx="200" cy="296" rx="74" ry="8" fill="#8C745E" opacity="0.55" />
                    <ellipse cx="200" cy="294" rx="68" ry="6" fill="#D4C2AD" opacity="0.85" />
                </g>

                {/* Bottom signature label */}
                <text
                    x="200"
                    y="338"
                    textAnchor="middle"
                    fill="#E9D8C2"
                    fillOpacity="0.68"
                    fontSize="10"
                    letterSpacing="4.5"
                    fontFamily="Instrument Sans, ui-sans-serif, system-ui, sans-serif"
                >
                    AMELUNE · EST. 2026
                </text>
            </svg>
        </div>
    );
}
