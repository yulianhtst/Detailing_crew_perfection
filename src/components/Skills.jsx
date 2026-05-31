export default function Skills() {
    return (
        <section id="skills" class="px-8 md:px-16 py-28">
            <div class="max-w-6xl mx-auto">

                <div class="mb-16 reveal">
                    <p class="font-mono text-xs tracking-[0.25em] uppercase text-muted mb-3">04 / Capabilities</p>
                    <h2 class="font-display text-[clamp(2.5rem,6vw,5rem)] leading-none text-ink">Skills</h2>
                </div>

                <div class="grid md:grid-cols-3 gap-8">

                    {/* <!-- Category 1 --> */}
                    <div class="reveal">
                        <div class="flex items-center gap-3 mb-6">
                            <div class="w-2 h-2 rounded-full bg-accent"></div>
                            <h3 class="font-display text-2xl text-ink tracking-wider">DESIGN</h3>
                        </div>
                        <div class="flex flex-wrap gap-2">
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">UI/UX Design</span>
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">Figma</span>
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">Brand Identity</span>
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">Motion Design</span>
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">Typography</span>
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">Design Systems</span>
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">Prototyping</span>
                        </div>
                    </div>

                    {/* <!-- Category 2 --> */}
                    <div class="reveal">
                        <div class="flex items-center gap-3 mb-6">
                            <div class="w-2 h-2 rounded-full bg-rust"></div>
                            <h3 class="font-display text-2xl text-ink tracking-wider">DEVELOP</h3>
                        </div>
                        <div class="flex flex-wrap gap-2">
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">React / Next.js</span>
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">TypeScript</span>
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">Tailwind CSS</span>
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">GSAP / Framer</span>
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">Node.js</span>
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">GraphQL</span>
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">Three.js</span>
                        </div>
                    </div>

                    {/* <!-- Category 3 --> */}
                    <div class="reveal">
                        <div class="flex items-center gap-3 mb-6">
                            <div class="w-2 h-2 rounded-full bg-ink/40"></div>
                            <h3 class="font-display text-2xl text-ink tracking-wider">DELIVER</h3>
                        </div>
                        <div class="flex flex-wrap gap-2">
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">Strategy</span>
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">Agile / Scrum</span>
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">SEO</span>
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">Performance</span>
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">A/B Testing</span>
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">Accessibility</span>
                            <span class="skill-tag font-mono text-xs border border-ink/20 text-ink/70 px-3 py-1.5 cursor-default">Analytics</span>
                        </div>
                    </div>

                </div>

                {/* <!-- Experience timeline --> */}
                <div class="mt-20 reveal">
                    <p class="font-mono text-xs tracking-[0.25em] uppercase text-muted mb-8">Experience</p>
                    <div class="space-y-0">
                        <div class="flex gap-6 md:gap-12 items-start border-t border-ink/10 py-6 group">
                            <span class="font-mono text-xs text-muted w-20 shrink-0 pt-1">2022 →</span>
                            <div class="flex-1">
                                <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                                    <h4 class="font-display text-2xl text-ink tracking-wide group-hover:text-accent transition-colors">FREELANCE</h4>
                                    <span class="font-mono text-xs text-muted">Independent</span>
                                </div>
                                <p class="font-serif italic text-muted text-sm mt-1">Creative Developer & Design Lead</p>
                            </div>
                        </div>
                        <div class="flex gap-6 md:gap-12 items-start border-t border-ink/10 py-6 group">
                            <span class="font-mono text-xs text-muted w-20 shrink-0 pt-1">2020–22</span>
                            <div class="flex-1">
                                <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                                    <h4 class="font-display text-2xl text-ink tracking-wide group-hover:text-accent transition-colors">SUPERSIDE</h4>
                                    <span class="font-mono text-xs text-muted">Remote</span>
                                </div>
                                <p class="font-serif italic text-muted text-sm mt-1">Senior UI Engineer</p>
                            </div>
                        </div>
                        <div class="flex gap-6 md:gap-12 items-start border-t border-ink/10 py-6 group">
                            <span class="font-mono text-xs text-muted w-20 shrink-0 pt-1">2018–20</span>
                            <div class="flex-1">
                                <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                                    <h4 class="font-display text-2xl text-ink tracking-wide group-hover:text-accent transition-colors">FIGMA</h4>
                                    <span class="font-mono text-xs text-muted">San Francisco</span>
                                </div>
                                <p class="font-serif italic text-muted text-sm mt-1">Frontend Developer · Design Systems</p>
                            </div>
                        </div>
                        <div class="flex gap-6 md:gap-12 items-start border-t border-b border-ink/10 py-6 group">
                            <span class="font-mono text-xs text-muted w-20 shrink-0 pt-1">2016–18</span>
                            <div class="flex-1">
                                <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                                    <h4 class="font-display text-2xl text-ink tracking-wide group-hover:text-accent transition-colors">AGENCY X</h4>
                                    <span class="font-mono text-xs text-muted">Berlin</span>
                                </div>
                                <p class="font-serif italic text-muted text-sm mt-1">Junior Creative Developer</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}