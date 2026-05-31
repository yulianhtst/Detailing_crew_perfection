export default function NavBar() {
    return (
        < nav class="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 py-5 mix-blend-multiply" >
            <span class="font-display text-xl tracking-widest text-ink">AV</span>
            <ul class="hidden md:flex gap-10 font-mono text-xs tracking-widest uppercase text-muted">
                <li><a href="#work" class="nav-link hover:text-ink transition-colors">Work</a></li>
                <li><a href="#about" class="nav-link hover:text-ink transition-colors">About</a></li>
                <li><a href="#skills" class="nav-link hover:text-ink transition-colors">Skills</a></li>
                <li><a href="#contact" class="nav-link hover:text-ink transition-colors">Contact</a></li>
            </ul>
            <a href="#contact" class="hidden md:inline-block bg-ink text-paper font-mono text-xs px-5 py-2.5 uppercase tracking-widest hover:bg-accent hover:text-ink transition-colors duration-200">
                Hire Me →
            </a>
        </nav >
    )
};
