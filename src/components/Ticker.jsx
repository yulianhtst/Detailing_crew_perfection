export default function Ticker() {
    return (
        <div class="bg-ink py-4 ticker-wrap overflow-hidden">
            <div class="flex whitespace-nowrap animate-ticker w-max">
                {/* <!-- repeated twice for seamless loop --> */}
                <span class="font-display text-3xl tracking-widest text-paper px-8">DESIGN ✦ DEVELOP ✦ DELIVER ✦ UX/UI ✦ REACT ✦ MOTION ✦ BRAND ✦ STRATEGY ✦</span>
                <span class="font-display text-3xl tracking-widest text-accent px-8">DESIGN ✦ DEVELOP ✦ DELIVER ✦ UX/UI ✦ REACT ✦ MOTION ✦ BRAND ✦ STRATEGY ✦</span>
                <span class="font-display text-3xl tracking-widest text-paper px-8">DESIGN ✦ DEVELOP ✦ DELIVER ✦ UX/UI ✦ REACT ✦ MOTION ✦ BRAND ✦ STRATEGY ✦</span>
                <span class="font-display text-3xl tracking-widest text-accent px-8">DESIGN ✦ DEVELOP ✦ DELIVER ✦ UX/UI ✦ REACT ✦ MOTION ✦ BRAND ✦ STRATEGY ✦</span>
            </div>
        </div>
    )
}