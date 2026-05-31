export default function Contact() {
    return (
        <section id="contact" class="bg-ink px-8 md:px-16 py-32">
            <div class="max-w-6xl mx-auto">

                <div class="reveal mb-16">
                    <p class="font-mono text-xs tracking-[0.25em] uppercase text-muted mb-4">05 / Contact</p>
                    <h2 class="font-display text-[clamp(3rem,10vw,9rem)] leading-none text-paper">
                        LET'S<br />
                        <span class="text-accent">WORK.</span>
                    </h2>
                    <p class="font-serif italic text-muted text-xl mt-6 max-w-lg leading-relaxed">
                        Have a project in mind? I'd love to hear about it.
                        Drop me a line and let's build something unforgettable.
                    </p>
                </div>

                <div class="grid md:grid-cols-2 gap-16">

                    {/* <!-- Form --> */}
                    <div class="reveal space-y-6">
                        <div>
                            <label class="font-mono text-xs uppercase tracking-widest text-muted block mb-2">Name</label>
                            <input type="text" placeholder="Your name"
                                class="w-full bg-transparent border-b border-white/20 text-paper font-mono text-sm py-3 outline-none focus:border-accent placeholder:text-muted/40 transition-colors" />
                        </div>
                        <div>
                            <label class="font-mono text-xs uppercase tracking-widest text-muted block mb-2">Email</label>
                            <input type="email" placeholder="you@company.com"
                                class="w-full bg-transparent border-b border-white/20 text-paper font-mono text-sm py-3 outline-none focus:border-accent placeholder:text-muted/40 transition-colors" />
                        </div>
                        <div>
                            <label class="font-mono text-xs uppercase tracking-widest text-muted block mb-2">Project brief</label>
                            <textarea rows="4" placeholder="Tell me about your project..."
                                class="w-full bg-transparent border-b border-white/20 text-paper font-mono text-sm py-3 outline-none focus:border-accent placeholder:text-muted/40 transition-colors resize-none"></textarea>
                        </div>
                        <button class="w-full bg-accent text-ink font-mono text-xs uppercase tracking-widest py-4 hover:bg-paper transition-colors duration-200 mt-2">
                            Send Message →
                        </button>
                    </div>

                    {/* <!-- Contact info --> */}
                    <div class="reveal space-y-8">
                        <div>
                            <p class="font-mono text-xs text-muted uppercase tracking-widest mb-2">Email</p>
                            <a href="mailto:hello@alexvoss.co" class="font-serif italic text-paper text-2xl hover:text-accent transition-colors">
                                hello@alexvoss.co
                            </a>
                        </div>
                        <div>
                            <p class="font-mono text-xs text-muted uppercase tracking-widest mb-2">Based in</p>
                            <p class="font-serif italic text-paper text-2xl">Berlin, Germany</p>
                        </div>
                        <div>
                            <p class="font-mono text-xs text-muted uppercase tracking-widest mb-4">Connect</p>
                            <div class="flex gap-4">
                                <a href="#" class="font-mono text-xs text-muted border border-muted/30 px-4 py-2 hover:text-accent hover:border-accent transition-colors">LinkedIn</a>
                                <a href="#" class="font-mono text-xs text-muted border border-muted/30 px-4 py-2 hover:text-accent hover:border-accent transition-colors">GitHub</a>
                                <a href="#" class="font-mono text-xs text-muted border border-muted/30 px-4 py-2 hover:text-accent hover:border-accent transition-colors">Dribbble</a>
                                <a href="#" class="font-mono text-xs text-muted border border-muted/30 px-4 py-2 hover:text-accent hover:border-accent transition-colors">Twitter</a>
                            </div>
                        </div>
                        <div class="border border-accent/20 p-6 mt-8">
                            <div class="flex items-center gap-2 mb-2">
                                <div class="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
                                <span class="font-mono text-xs text-accent uppercase tracking-widest">Available now</span>
                            </div>
                            <p class="font-mono text-xs text-muted leading-relaxed">
                                Accepting new projects starting June 2026.
                                Response within 24 hrs — usually sooner.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}