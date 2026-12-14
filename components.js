const currentYear = new Date().getFullYear();

class SiteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <header>
                <nav>
                    <a href="/" id="home-button"><b>Matt Kalman</b></a>
                    <a href="experience">Experience</a>
                    <a href="https://github.com/matt-kalman" target="_blank">GitHub</a>
                </nav>
            </header>
        `;
    }
}

customElements.define("site-header", SiteHeader);
