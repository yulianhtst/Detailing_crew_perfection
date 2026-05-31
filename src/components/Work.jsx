export default function Work() {
    return (
        <section id="work" class="px-8 md:px-16 py-28">
            <div class="max-w-6xl mx-auto">

                {/* <!-- Section header --> */}
                <div class="flex items-end justify-between mb-16 reveal">
                    <div>
                        <p class="font-mono text-xs tracking-[0.25em] uppercase text-muted mb-3">02 / Selected Work</p>
                        <h2 class="font-display text-[clamp(2.5rem,6vw,5rem)] leading-none text-ink">Projects</h2>
                    </div>
                    <a href="#" class="hidden md:inline font-mono text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors border-b border-muted/30 pb-0.5">
                        View all →
                    </a>
                </div>

                {/* <!-- Project grid --> */}
                <div class="grid grid-cols-1 md:grid-cols-12 gap-6">

                    {/* <!-- Featured project (large) --> */}
                    <div class="project-card md:col-span-7 bg-ink rounded-sm overflow-hidden cursor-pointer reveal">
                        <div class="h-72 md:h-96 bg-gradient-to-br from-[#1a1a1a] to-[#2d2d2d] relative flex items-center justify-center">
                            {/* <!-- Placeholder graphic --> */}
                            <div class="absolute inset-0 flex items-center justify-center opacity-30">
                                <div class="w-48 h-48 border border-accent/40 rounded-full"></div>
                                <div class="absolute w-32 h-32 border border-accent/30 rounded-full"></div>
                                <div class="absolute w-16 h-16 bg-accent/20 rounded-full"></div>
                            </div>
                            <span class="font-display text-7xl text-paper/10 select-none">01</span>
                            <div class="absolute top-5 right-5">
                                <span class="font-mono text-xs text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/30">Live ↗</span>
                            </div>
                        </div>
                        <div class="p-7">
                            <div class="flex items-start justify-between">
                                <div>
                                    <h3 class="font-display text-3xl text-paper tracking-wide">NOVA DASHBOARD</h3>
                                    <p class="font-mono text-xs text-muted mt-1 uppercase tracking-widest">SaaS · Analytics · React</p>
                                </div>
                                <span class="font-mono text-xs text-muted">2025</span>
                            </div>
                            <p class="font-serif italic text-muted text-sm mt-4 leading-relaxed max-w-sm">
                                A real-time analytics platform for e-commerce brands — designed for clarity under data complexity.
                            </p>
                        </div>
                    </div>

                    {/* <!-- Right column: 2 stacked cards --> */}
                    <div class="md:col-span-5 flex flex-col gap-6">

                        <div class="project-card bg-[#e8e2d5] rounded-sm overflow-hidden cursor-pointer reveal flex-1">
                            <div class="h-48 bg-gradient-to-br from-rust/10 to-rust/30 relative flex items-center justify-center">
                                <div class="grid grid-cols-4 gap-3 opacity-40">
                                    <div class="w-8 h-8 bg-rust rounded-sm"></div><div class="w-8 h-8 bg-rust/50 rounded-sm"></div>
                                    <div class="w-8 h-8 bg-rust/30 rounded-sm"></div><div class="w-8 h-8 bg-rust rounded-sm"></div>
                                    <div class="w-8 h-8 bg-rust/50 rounded-sm"></div><div class="w-8 h-8 bg-rust rounded-sm"></div>
                                    <div class="w-8 h-8 bg-rust rounded-sm"></div><div class="w-8 h-8 bg-rust/30 rounded-sm"></div>
                                </div>
                                <div class="absolute top-4 right-4">
                                    <span class="font-mono text-xs text-ink/50 bg-ink/10 px-3 py-1 rounded-full">↗</span>
                                </div>
                            </div>
                            <div class="p-5">
                                <h3 class="font-display text-2xl text-ink tracking-wide">BLOOM STUDIO</h3>
                                <p class="font-mono text-xs text-muted mt-1 uppercase tracking-widest">Branding · Web · 2024</p>
                            </div>
                        </div>

                        <div class="project-card bg-accent rounded-sm overflow-hidden cursor-pointer reveal flex-1">
                            <div class="h-48 bg-gradient-to-br from-accent to-[#a8cc2e] relative flex items-center justify-center">
                                <span class="font-display text-8xl text-ink/10 select-none">03</span>
                                <div class="absolute top-4 right-4">
                                    <span class="font-mono text-xs text-ink bg-ink/10 px-3 py-1 rounded-full">↗</span>
                                </div>
                            </div>
                            <div class="p-5">
                                <h3 class="font-display text-2xl text-ink tracking-wide">PULSE APP</h3>
                                <p class="font-mono text-xs text-ink/50 mt-1 uppercase tracking-widest">Mobile · iOS · 2024</p>
                            </div>
                        </div>

                    </div>

                    {/* <!-- Bottom row: 3 equal cards --> */}
                    <div class="md:col-span-4 project-card bg-[#1c1c1c] rounded-sm overflow-hidden cursor-pointer reveal">
                        <div class="h-40 bg-gradient-to-br from-[#222] to-[#333] relative flex items-center justify-center">
                            <div class="flex gap-1">
                                <div class="w-1 h-12 bg-accent/60 rounded-full"></div>
                                <div class="w-1 h-8 bg-accent/40 rounded-full mt-4"></div>
                                <div class="w-1 h-16 bg-accent/80 rounded-full"></div>
                                <div class="w-1 h-6 bg-accent/30 rounded-full mt-6"></div>
                                <div class="w-1 h-10 bg-accent/60 rounded-full mt-2"></div>
                            </div>
                        </div>
                        <div class="p-5">
                            <h3 class="font-display text-xl text-paper tracking-wide">WAVEFORM</h3>
                            <p class="font-mono text-xs text-muted mt-1 uppercase tracking-widest">Audio · SaaS · 2023</p>
                        </div>
                    </div>

                    <div class="md:col-span-4 project-card border border-ink/15 rounded-sm overflow-hidden cursor-pointer reveal">
                        <div class="h-40 flex items-center justify-center">
                            <div class="relative w-24 h-24">
                                <div class="absolute inset-0 border-2 border-ink/20 rounded-full"></div>
                                <div class="absolute inset-3 border-2 border-accent/50 rounded-full"></div>
                                <div class="absolute inset-6 bg-ink rounded-full"></div>
                            </div>
                        </div>
                        <div class="p-5">
                            <h3 class="font-display text-xl text-ink tracking-wide">ORBIT BRAND</h3>
                            <p class="font-mono text-xs text-muted mt-1 uppercase tracking-widest">Identity · Motion · 2023</p>
                        </div>
                    </div>

                    <div class="md:col-span-4 project-card bg-rust rounded-sm overflow-hidden cursor-pointer reveal">
                        <div class="h-40 flex items-center justify-center">
                            <span class="font-display text-7xl text-paper/20 select-none">06</span>
                        </div>
                        <div class="p-5">
                            <h3 class="font-display text-xl text-paper tracking-wide">TERRA MAPS</h3>
                            <p class="font-mono text-xs text-paper/50 mt-1 uppercase tracking-widest">Geo · Data Viz · 2023</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>

    )
}