export default function About() {
    return (
        <section id="about" class="bg-ink diagonal-bg px-8 md:px-16 py-40">
            <div class="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

                {/* <!-- Left: text --> */}
                <div class="reveal">
                    <p class="font-mono text-xs tracking-[0.25em] uppercase text-muted mb-4">03 / About</p>
                    <h2 class="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-none text-paper mb-8">
                        BUILDING AT THE<br />
                        INTERSECTION<br />
                        <span class="text-accent">OF ART + CODE</span>
                    </h2>
                    <p class="font-serif italic text-muted text-lg leading-relaxed mb-6">
                        I'm Alex Voss — a Berlin-based creative developer with 7 years crafting digital products that
                        earn attention and drive results. My work lives where aesthetic rigour meets engineering precision.
                    </p>
                    <p class="font-serif text-muted/70 text-base leading-relaxed mb-10">
                        Previously at Figma, Superside, and several scrappy startups. Now independent, collaborating with
                        ambitious founders and agencies worldwide.
                    </p>
                    <div class="flex gap-5">
                        <a href="#" class="font-mono text-xs uppercase tracking-widest text-accent border border-accent/30 px-6 py-3 hover:bg-accent hover:text-ink transition-colors">
                            Download CV
                        </a>
                        <a href="#" class="font-mono text-xs uppercase tracking-widest text-muted hover:text-paper transition-colors flex items-center gap-2">
                            ← Read my process
                        </a>
                    </div>
                </div>

                {/* <!-- Right: profile placeholder + facts --> */}
                <div class="reveal">
                    <div class="relative">
                        {/* <!-- Photo placeholder --> */}
                        <div class="w-full aspect-[3/4] max-w-sm mx-auto bg-gradient-to-br from-[#1e1e1e] to-[#2e2e2e] rounded-sm border border-white/5 flex items-end p-6 overflow-hidden">
                            <div class="absolute inset-0 flex items-center justify-center opacity-10">
                                <span class="font-display text-[12rem] text-paper leading-none">AV</span>
                            </div>
                            <div class="relative z-10">
                                <p class="font-mono text-xs text-muted uppercase tracking-widest">Berlin, DE</p>
                                <p class="font-mono text-xs text-accent mt-1">● Available</p>
                            </div>
                        </div>
                        {/* <!-- Floating badge --> */}
                        <div class="absolute -right-4 top-8 bg-accent text-ink p-4 font-display text-sm tracking-widest rotate-3">
                            OPEN TO<br />WORK
                        </div>
                    </div>

                    {/* <!-- Fact list --> */}
                    <div class="mt-8 space-y-3">
                        <div class="flex justify-between border-b border-white/10 pb-3">
                            <span class="font-mono text-xs text-muted uppercase tracking-widest">Specialty</span>
                            <span class="font-mono text-xs text-paper">Frontend + Motion</span>
                        </div>
                        <div class="flex justify-between border-b border-white/10 pb-3">
                            <span class="font-mono text-xs text-muted uppercase tracking-widest">Tools</span>
                            <span class="font-mono text-xs text-paper">Figma, React, GSAP</span>
                        </div>
                        <div class="flex justify-between border-b border-white/10 pb-3">
                            <span class="font-mono text-xs text-muted uppercase tracking-widest">Language</span>
                            <span class="font-mono text-xs text-paper">EN / DE / FR</span>
                        </div>
                        <div class="flex justify-between pb-3">
                            <span class="font-mono text-xs text-muted uppercase tracking-widest">Timezone</span>
                            <span class="font-mono text-xs text-paper">CET (UTC+1)</span>
                        </div>
                    </div>
                </div>

            </div>
        </section>)

}