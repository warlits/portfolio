export function Nav() {
    return `
        <nav>
            <!-- ==================================================================
                 BRAND (logo name + code/design switch)
                 ================================================================== -->
            <div class="brand">
                <h1 class="brand-name">
                    WARLITS
                </h1>
                <input type="checkbox" hidden id="switch">
                <!-- TODO: REDESIGN SWITCH -->
                <label class="switch" for="switch">
                    <span class="opt no-select" data-mode="design" id="design">DESIGN</span>
                    <span class="opt no-select" data-mode="code" id="code">CODE</span>
                    <div class="knob" id="knob"></div>
                </label>
            </div>

            <!-- ==================================================================
                 MENU TOGGLE (burger icon + open/close label)
                 ================================================================== -->
            <div class="menu no-select">
                <input type="checkbox" hidden id="menu-toggle">
                <label for="menu-toggle" class="menu">
                    <div class="menu-toggle">
                        <span class="open-menu">MENU</span>
                        <span class="close-menu">CLOSE</span>
                    </div>
                    <svg class="burger" width="14" height="7" viewBox="0 0 15 8" fill="none"
                        xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 6H14" stroke="currentColor" stroke-width="2" />
                        <line y1="1" x2="14" y2="1" stroke="currentColor" stroke-width="2" />
                    </svg>
                </label>
            </div>

            <!-- ==================================================================
                 NAV CTA (contact/work-together button)
                 ================================================================== -->
            <div class="nav-cta no-select">
                <span class="cta-label">
                    LET'S WORK TOGETHER!
                </span>
                <svg viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="29" height="29" fill="currentColor" />
                    <line x1="14.4629" y1="9.66675" x2="14.4629" y2="19.3334" stroke="currentColor" />
                    <line x1="19.333" y1="14.4629" x2="9.66634" y2="14.4629" stroke="currentColor" />
                </svg>
            </div>

        </nav>

        <!-- ======================================================================
             EXPAND MENU (full-screen dropdown panel, 3 columns)
             ====================================================================== -->
        <div class="expand-menu">

            <!-- --- column 1: menu list links --- -->
            <div class="menu-list">
                <ul>
                    <li class="item active">
                        <div class="block"></div>
                        <a href="#">Home</a>
                    </li>
                    <li class="item">
                        <div class="block"></div>
                        <a href="#">About</a>
                    </li>
                    <li class="item">
                        <div class="block"></div>
                        <a href="#">Skills</a>
                    </li>
                    <li class="item">
                        <div class="block"></div>
                        <a href="#">Projects</a>
                    </li>
                    <li class="item">
                        <div class="block"></div>
                        <a href="#">Contact</a>
                    </li>
                </ul>
            </div>

            <!-- --- column 2: contact info --- -->
            <div class="contacts">
                <div class="contact">
                    <div class="email">
                        <p class="email-head">CONTACT</p>
                        <p>carlbanag1010@gmail.com</p>
                    </div>
                    <div class="socials">
                        <a href="#"><span>Instagram: </span>@gogo_surf50</a>
                        <a href="#"><span>GitHub: </span>@warlits</a>
                        <a href="#"><span>Facebook: </span>Carl John Banag</a>
                    </div>
                </div>
                <div class="note">
                    <div class="block"></div>
                    <p>ACCEPTING PROJECTS.</p>
                </div>
            </div>

            <!-- --- column 3: misc decorative column --- -->
            <div class="misc">
                <div class="wrapper">
                    <div class="block">

                    </div>
                    ABOUT ME
                </div>
                <div class="wrapper">
                    <div class="block">

                    </div>
                    FEATURED PROJECTS
                </div>
            </div>
        </div>
    `
}