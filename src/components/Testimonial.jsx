export default function Testimonial() {
    return (
        <section class="bg-accent px-8 md:px-16 py-24 text-center reveal">
            <div class="max-w-3xl mx-auto">
                <div class="font-display text-8xl text-ink/15 leading-none mb-4">"</div>
                <p class="font-serif italic text-ink text-2xl md:text-3xl leading-snug mb-8">
                    Alex doesn't just build interfaces — he builds experiences that make our users stop and say
                    <em>wow</em>. One of the few developers who genuinely understands both sides of the design-code wall.
                </p>
                <div class="flex items-center justify-center gap-4">
                    <div class="w-10 h-10 rounded-full bg-ink/20 flex items-center justify-center font-display text-lg text-ink">S</div>
                    <div class="text-left">
                        <p class="font-mono text-xs text-ink font-medium tracking-widest uppercase">Sara Lindqvist</p>
                        <p class="font-mono text-xs text-ink/60 tracking-widest">CPO · Nova Labs</p>
                    </div>
                </div>
            </div>
        </section>
    )
}