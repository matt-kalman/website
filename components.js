const currentYear = new Date().getFullYear();

class SiteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <header>
                <nav>
                    <a href="/" id="home-button"><b>Matt Kalman</b></a>
                    <a href="https://github.com/matt-kalman" target="_blank" class="nav-right">Code</a>
                    <a href="/resume" target="_blank">Resume</a>
                </nav>
            </header>
        `;
    }
}

class SiteFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <footer>
                <p>&copy; ${currentYear} Matthew Kalman &middot; Hosted using nginx on an old Dell Inspiron in my basement</p>
            </footer>
        `;
    }
}
	

customElements.define("site-header", SiteHeader);
customElements.define("site-footer", SiteFooter);
