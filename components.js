const currentYear = new Date().getFullYear();

class SiteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <header>
                <nav>
                    <a href="/" id="home-button"><b>Matt Kalman</b></a>
                    <a href="/experience" class="nav-right">Experience</a>
                    <a href="/git" target="_blank">Code</a>
                </nav>
            </header>
        `;
    }
}

class SiteFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <footer>
                <p>&copy; ${currentYear} Matt Kalman &middot; Hosted using nginx on an old Dell Inspiron in my basement</p>
            </footer>
        `;
    }
}
	

customElements.define("site-header", SiteHeader);
customElements.define("site-footer", SiteFooter);
