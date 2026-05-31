export default function Hero() {
    return(
        <header class="relative min-h-screen flex flex-col justify-end px-8 md:px-16 pb-16 pt-32 overflow-hidden">

            {/* <!-- Background number watermark --> */}
            <span class="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 font-display text-[22vw] text-ink/[0.04] select-none pointer-events-none leading-none">
                FOLIO
            </span>

            {/* <!-- Accent circle --> */}
            <div class="absolute top-24 right-16 w-40 h-40 rounded-full bg-accent opacity-80 blur-none hidden md:block"></div>
            <div class="absolute top-28 right-20 w-28 h-28 rounded-full border border-ink/20 hidden md:block"></div>

            <div class="relative max-w-6xl">
                {/* <!-- Eyebrow --> */}
                <p class="font-mono text-xs tracking-[0.25em] uppercase text-muted mb-6 opacity-0-init animate-fadeUp">
                    ✦ Available for freelance · 2026
                </p>

                {/* <!-- Main headline --> */}
                <h1 class="font-display leading-none tracking-tight opacity-0-init animate-fadeUp-delay-1">
                    <span class="block text-[clamp(4rem,12vw,11rem)] text-ink">CREATIVE</span>
                    <span class="block text-[clamp(4rem,12vw,11rem)] text-ink -mt-3 md:-mt-6">DEVELOPER</span>
                    <span class="block text-[clamp(4rem,12vw,11rem)] text-muted/40 -mt-3 md:-mt-6 italic font-serif tracking-normal text-[clamp(2.5rem,7vw,6.5rem)]">
                        &amp; Designer<span class="cursor"></span>
                    </span>
                </h1>

                {/* <!-- Subtext + CTA row --> */}
                <div class="mt-10 flex flex-col md:flex-row md:items-end gap-8 opacity-0-init animate-fadeUp-delay-2">
                    <p class="font-serif italic text-muted text-lg md:text-xl max-w-md leading-relaxed">
                        I craft digital experiences where bold aesthetics meet meticulous engineering — turning ideas into interfaces people remember.
                    </p>
                    <div class="flex gap-4">
                        <a href="#work" class="bg-ink text-paper font-mono text-xs uppercase tracking-widest px-7 py-3.5 hover:bg-accent hover:text-ink transition-colors duration-200">
                            See Work ↓
                        </a>
                        <a href="#contact" class="border border-ink text-ink font-mono text-xs uppercase tracking-widest px-7 py-3.5 hover:border-accent hover:text-accent transition-colors duration-200">
                            Let's Talk
                        </a>
                    </div>
                </div>
            </div>

            {/* <!-- Bottom row: scroll hint + stats --> */}
            <div class="relative mt-16 flex items-center justify-between border-t border-ink/10 pt-6 opacity-0-init animate-fadeUp-delay-3">
                <span class="font-mono text-xs text-muted tracking-widest uppercase">Scroll to explore</span>
                <div class="flex gap-12">
                    <div class="text-right">
                        <div class="stat-num">42+</div>
                        <div class="font-mono text-xs text-muted uppercase tracking-widest">Projects</div>
                    </div>
                    <div class="text-right">
                        <div class="stat-num">7</div>
                        <div class="font-mono text-xs text-muted uppercase tracking-widest">Years</div>
                    </div>
                    <div class="text-right hidden sm:block">
                        <div class="stat-num">18</div>
                        <div class="font-mono text-xs text-muted uppercase tracking-widest">Clients</div>
                    </div>
                </div>
            </div>
        </header>
    )
}
