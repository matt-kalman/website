class SiteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <header>
                <nav>
                    <a href="/" id="home-button"><b>Matt Kalman</b></a>
                    <a href="/experience" class="nav-right">Experience</a>
                    <a href="https://github.com/matt-kalman" target="_blank">GitHub</a>
                </nav>
            </header>
        `;
    }
}

customElements.define("site-header", SiteHeader);
