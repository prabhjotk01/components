function Header(props) {
    return (
        <header>
            <div className="container flex">
                <h1>Photo Gallery</h1>
                <nav>
                    <ul className="flex">
                        {props.navLinks.map(link => (
                        <li key={link.index}>
                        <a href={link.url}>{link.name}</a>
                        </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default Header;