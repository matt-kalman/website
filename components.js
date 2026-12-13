const currentYear = new Date().getFullYear();

class SiteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <header>
                <nav>
                    <a href="/" id="home-button"><b>matt kalman</b></a>
                    <a href="/experience">experience</a>
                    <a href="https://github.com/matt-kalman" target="_blank">github</a>
                </nav>
            </header>
        `;
    }
}

customElements.define("site-header", SiteHeader);