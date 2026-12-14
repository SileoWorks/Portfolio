export default function Header() {
    return (
        <header className="site-header">
            <a href="#top" className="site-header__logo">Léon</a>
            <nav className="site-header__nav" aria-label="Navigation principale">
                <a href="#portfolio">Book</a>
                <a href="#about">À propos</a>
                <a href="#contact">Contact</a>
            </nav>
        </header>
    );
}
