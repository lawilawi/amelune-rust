import { AmeluneArtwork } from '../welcome/artwork';

interface Props {
    brand: string;
    subtitle: string;
    tagline: string;
}

const HIGHLIGHTS = [
    {
        title: 'Specialty Coffee & Slow Pours',
        detail: 'Single-origin espresso, velvet lattes, and seasonal signatures roasted for clarity.',
    },
    {
        title: 'Comforting All-Day Eatery',
        detail: 'Warm sourdough plates, flaky pastries, and thoughtful kitchen classics from morning to night.',
    },
    {
        title: 'Unhurried Space',
        detail: 'Sunlit mornings and moonlit evenings built for quiet focus, conversation, and rest.',
    },
] as const;

export default function Welcome({ brand, subtitle, tagline }: Props) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-[#FAF7F2] p-6 text-[#1F1A17] lg:justify-center lg:p-8 dark:bg-[#120F0D] dark:text-[#F2EAE1]">
            <div className="flex w-full items-center justify-center opacity-100 transition-opacity duration-750 lg:grow starting:opacity-0">
                <main className="group flex w-full max-w-[360px] flex-col-reverse overflow-hidden rounded-xl shadow-[0px_2px_6px_rgba(31,26,23,0.05),0px_18px_40px_-16px_rgba(31,26,23,0.16)] lg:max-w-4xl lg:flex-row dark:shadow-none">
                    <div className="relative z-10 flex flex-1 flex-col justify-between bg-[#FFFDF9] p-7 text-[13px] leading-[21px] shadow-[inset_0px_0px_0px_1px_rgba(78,56,40,0.12)] lg:px-14 lg:py-12 dark:bg-[#1A1512] dark:shadow-[inset_0px_0px_0px_1px_rgba(242,234,225,0.1)]">
                        <div>
                            <div className="mb-7 flex items-center gap-3.5">
                                <AmeluneEmblem className="h-9 w-9 shrink-0 text-[#8C5A3C] dark:text-[#DFB684]" />
                                <div className="flex flex-col">
                                    <span className="text-[17px] leading-none font-semibold tracking-[0.26em] text-[#1F1A17] dark:text-[#F5EDE4]">
                                        {brand}
                                    </span>
                                    <span className="mt-1.5 text-[11px] font-medium tracking-[0.14em] text-[#7B6656] uppercase dark:text-[#B8A696]">
                                        {subtitle}
                                    </span>
                                </div>
                            </div>

                            <h1 className="font-serif text-[32px] leading-[1.1] font-normal tracking-tight text-[#1F1A17] italic lg:text-[38px] dark:text-[#F7EFE6]">
                                {tagline}
                            </h1>

                            <p className="mt-3 text-[#65564A] dark:text-[#B9AA9C]">
                                A warm neighborhood sanctuary where artisan coffee meets comforting plates—crafted for
                                every pause in your day.
                            </p>

                            <ul className="mt-6 flex flex-col">
                                {HIGHLIGHTS.map((item, index) => (
                                    <li
                                        key={item.title}
                                        className={`relative flex items-start gap-4 py-2.5 before:absolute before:left-[0.42rem] before:border-l before:border-[#E7DDD2] dark:before:border-[#342A23] ${
                                            index === 0
                                                ? 'before:top-4 before:bottom-0'
                                                : index === HIGHLIGHTS.length - 1
                                                  ? 'before:top-0 before:bottom-4'
                                                  : 'before:inset-y-0'
                                        }`}
                                    >
                                        <TimelineDot />
                                        <div className="flex flex-col gap-0.5">
                                            <span className="font-medium text-[#1F1A17] dark:text-[#F2EAE1]">
                                                {item.title}
                                            </span>
                                            <span className="text-[12.5px] leading-[19px] text-[#756558] dark:text-[#A9998A]">
                                                {item.detail}
                                            </span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#ECE2D7] pt-5 text-xs text-[#7B6656] dark:border-[#2E251F] dark:text-[#B1A090]">
                            <span className="inline-flex items-center gap-2 font-medium text-[#1F1A17] dark:text-[#F2EAE1]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#8C5A3C] dark:bg-[#DFB684]" />
                                Open Daily · 07:00 – 22:00
                            </span>
                            <span className="tracking-[0.14em] uppercase">Amelune Coffee &amp; Eatery</span>
                        </div>
                    </div>

                    <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden lg:aspect-auto lg:w-[420px]">
                        <AmeluneArtwork />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 bg-gradient-to-t from-black/35 via-black/10 to-transparent lg:inset-x-auto lg:inset-y-0 lg:left-0 lg:h-auto lg:w-16 lg:bg-gradient-to-r" />
                        <div className="pointer-events-none absolute inset-0 z-20 shadow-[inset_0px_0px_0px_1px_rgba(78,56,40,0.16),inset_0px_0px_32px_rgba(0,0,0,0.28)] dark:shadow-[inset_0px_0px_0px_1px_rgba(242,234,225,0.12),inset_0px_0px_32px_rgba(0,0,0,0.35)]" />
                    </div>
                </main>
            </div>
        </div>
    );
}

function TimelineDot() {
    return (
        <span className="relative mt-0.5 bg-[#FFFDF9] py-1 dark:bg-[#1A1512]">
            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#DFD2C3] bg-[#FAF7F2] shadow-[0px_1px_2px_rgba(31,26,23,0.06)] dark:border-[#41352C] dark:bg-[#1A1512]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8C5A3C] dark:bg-[#DFB684]" />
            </span>
        </span>
    );
}

function AmeluneEmblem({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden className={className}>
            <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
            <path d="M 21.5 9.5 A 8.5 8.5 0 1 0 26.5 22.8 A 6.6 6.6 0 1 1 21.5 9.5 Z" fill="currentColor" />
            <circle cx="24.5" cy="13.5" r="1.25" fill="currentColor" />
        </svg>
    );
}
