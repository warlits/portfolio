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

                <!-- --- "toggle to dev mode" tooltip + pointer arrow --- -->
                <div class="toggle-guide">
                    <svg
                        class="comment-pin"
                        width="45"
                        height="42"
                        viewBox="0 0 38 35"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        xmlns:xlink="http://www.w3.org/1999/xlink"
                    >
                        <g filter="url(#nav-filter0_d_649_73)">
                            <path
                                d="M11.5473 23.2474L9.13083 19.5228L3.75015 3.13574L20.8315 2.63815L27.3459 5.779L11.5473 23.2474Z"
                                fill="curentColor"
                            />

                            <path
                                class="circle"
                                d="M8.24043 15.0534C8.24043 8.19667 13.9345 2.63819 20.9586 2.63819C27.9826 2.63819 33.6768 8.19667 33.6768 15.0534C33.6768 21.9101 27.9826 27.4686 20.9586 27.4686C13.9345 27.4686 8.24043 21.9101 8.24043 15.0534Z"
                                fill="curentColor"
                            />
                        </g>

                        <rect
                            x="10.4155"
                            y="4.62718"
                            width="20.9919"
                            height="20.9919"
                            rx="10.496"
                            fill="url(#nav-pattern0_649_73)"
                        />

                        <defs>
                            <filter
                                id="nav-filter0_d_649_73"
                                x="0"
                                y="2.63817"
                                width="37.4268"
                                height="32.3304"
                                filterUnits="userSpaceOnUse"
                                color-interpolation-filters="sRGB"
                            >
                                <feFlood
                                    flood-opacity="0"
                                    result="BackgroundImageFix"
                                />

                                <feColorMatrix
                                    in="SourceAlpha"
                                    type="matrix"
                                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                                    result="hardAlpha"
                                />

                                <feOffset dy="3.75" />

                                <feGaussianBlur stdDeviation="1.875" />

                                <feComposite
                                    in2="hardAlpha"
                                    operator="out"
                                />

                                <feColorMatrix
                                    type="matrix"
                                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                                />

                                <feBlend
                                    mode="normal"
                                    in2="BackgroundImageFix"
                                    result="effect1_dropShadow_649_73"
                                />

                                <feBlend
                                    mode="normal"
                                    in="SourceGraphic"
                                    in2="effect1_dropShadow_649_73"
                                    result="shape"
                                />
                            </filter>

                            <pattern
                                id="nav-pattern0_649_73"
                                patternContentUnits="objectBoundingBox"
                                width="1"
                                height="1"
                            >
                                <use
                                    xlink:href="#nav-image0_649_73"
                                    transform="translate(-0.464234 -0.0411472) scale(0.00046875)"
                                />
                            </pattern>

                            <image
                                id="nav-image0_649_73"
                                width="4096"
                                height="2304"
                                preserveAspectRatio="none"
                                href="assets/images/pfp.png"
                            />
                        </defs>

                        </svg>
                        <div class="guide-content">
                            <div class="img-wrapper">
                                <img
                                    src="assets/images/pfp.png"
                                    alt="Description of the image"
                                >
                            </div>

                            <div class="img-wrapper-content">
                                <p class="head">
                                    warlits <i>just now</i>
                                </p>

                                <p>
                                    this one swaps the theme, not gonna lie kinda neat
                                </p>
                            </div>
                        </div>
                </div>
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

                    <svg
                        class="burger"
                        width="14"
                        height="7"
                        viewBox="0 0 15 8"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M0 6H14"
                            stroke="currentColor"
                            stroke-width="2"
                        />

                        <line
                            y1="1"
                            x2="14"
                            y2="1"
                            stroke="currentColor"
                            stroke-width="2"
                        />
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

                <svg
                    viewBox="0 0 29 29"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <rect
                        width="29"
                        height="29"
                        fill="currentColor"
                    />

                    <line
                        x1="14.4629"
                        y1="9.66675"
                        x2="14.4629"
                        y2="19.3334"
                        stroke="currentColor"
                    />

                    <line
                        x1="19.333"
                        y1="14.4629"
                        x2="9.66634"
                        y2="14.4629"
                        stroke="currentColor"
                    />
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
                        <a href="#">
                            <span>Instagram: </span>@gogo_surf50
                        </a>

                        <a href="#">
                            <span>GitHub: </span>@warlits
                        </a>

                        <a href="#">
                            <span>Facebook: </span>Carl John Banag
                        </a>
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
                    <div class="block"></div>
                    ABOUT ME
                </div>

                <div class="wrapper">
                    <div class="block"></div>
                    FEATURED PROJECTS
                </div>
            </div>
        </div>
    `;
}