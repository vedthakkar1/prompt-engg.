
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --ink: #171717;
    --paper: #f5f4ef;
    --lime: #d7f36a;
    --muted: #777;
    --line: #deddd6;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: "DM Sans", sans-serif;
    color: var(--ink);
    background: var(--paper);
}

button, input, select {
    font: inherit;
}

a {
    color: inherit;
    text-decoration: none;
}


/* ANNOUNCEMENT */

.announcement {
    height: 30px;
    background: var(--lime);
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 1.5px;
}


/* HEADER */

.header {
    height: 78px;
    padding: 0 6.5%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: var(--paper);
    position: sticky;
    top: 0;
    z-index: 10;
    border-bottom: 1px solid rgba(0,0,0,.06);
}

.logo {
    font: 700 29px "Space Grotesk";
    letter-spacing: -2px;
}

.logo span {
    color: #8ca52e;
}

.nav {
    display: flex;
    gap: 38px;
    font-size: 12px;
    font-weight: 600;
}

.nav a:hover {
    color: #81962d;
}

.header-actions {
    display: flex;
    align-items: center;
    gap: 18px;
}

.icon-btn, .menu-btn {
    border: 0;
    background: none;
    font-size: 27px;
    cursor: pointer;
}

.cart-btn {
    border: 0;
    background: var(--ink);
    color: white;
    padding: 11px 17px;
    border-radius: 30px;
    font-size: 11px;
    font-weight: 700;
    cursor: pointer;
}

.cart-btn span {
    display: inline-grid;
    place-items: center;
    margin-left: 7px;
    width: 19px;
    height: 19px;
    border-radius: 50%;
    background: var(--lime);
    color: var(--ink);
}

.menu-btn {
    display: none;
}


/* HERO */

.hero {
    min-height: 570px;
    padding: 50px 9% 40px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    overflow: hidden;
    background: #eae9e2;
}

.eyebrow {
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 2px;
    color: #85857b;
}

.hero h1 {
    font: 700 clamp(65px, 8.4vw, 116px)/.86 "Space Grotesk";
    letter-spacing: -7px;
    margin: 24px 0;
}

.hero h1 em {
    font-style: normal;
    color: #899e36;
}

.hero-text {
    max-width: 350px;
    font-size: 14px;
    line-height: 1.8;
    color: #68685f;
}

.primary-btn, .light-btn {
    display: inline-flex;
    gap: 30px;
    align-items: center;
    margin-top: 29px;
    padding: 16px 20px;
    background: var(--ink);
    color: white;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1px;
}

.hero-note {
    margin-top: 55px;
    font-size: 8px;
    font-weight: 700;
    letter-spacing: 1.5px;
}

.hero-visual {
    height: 460px;
    position: relative;
    display: grid;
    place-items: center;
}

.hero-circle {
    width: min(34vw, 390px);
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--lime);
    position: absolute;
}

.hero-shoe {
    position: relative;
    width: 112%;
    max-width: 610px;
    transform: rotate(-17deg);
    mix-blend-mode: multiply;
    filter: drop-shadow(0 30px 18px #0002);
}

.floating-label {
    position: absolute;
    right: 0;
    top: 45px;
    background: var(--ink);
    color: white;
    padding: 14px 18px;
    font-size: 9px;
    line-height: 1.7;
    letter-spacing: 1px;
    transform: rotate(5deg);
}

.floating-label b {
    color: var(--lime);
}


/* TICKER */

.ticker {
    background: var(--ink);
    color: var(--lime);
    overflow: hidden;
    white-space: nowrap;
    padding: 14px 0;
    font: 600 12px "Space Grotesk";
    letter-spacing: 2px;
}


/* SHOP */

.section {
    padding: 95px 8%;
}

.section-heading {
    display: flex;
    justify-content: space-between;
    align-items: end;
    margin-bottom: 38px;
}

.section-heading h2 {
    font: 700 clamp(34px, 5vw, 58px) "Space Grotesk";
    letter-spacing: -2px;
    margin-top: 9px;
}

.section-heading h2 span {
    color: #8ca52e;
}

.muted {
    font-size: 12px;
    color: var(--muted);
}


/* FILTERS AND SEARCH */

.toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    margin-bottom: 28px;
    flex-wrap: wrap;
}

.filters {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
}

.filter {
    border: 1px solid var(--line);
    background: transparent;
    border-radius: 30px;
    padding: 10px 16px;
    font-size: 10px;
    cursor: pointer;
}

.filter.active,
.filter:hover {
    background: var(--ink);
    color: white;
    border-color: var(--ink);
}

.tools {
    display: flex;
    gap: 10px;
}

.search-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
    border-bottom: 1px solid #aaa;
    padding: 7px 0;
}

.search-wrap span {
    font-size: 22px;
}

.search-wrap input {
    width: 145px;
    border: 0;
    outline: 0;
    background: transparent;
    font-size: 11px;
}

.tools select {
    border: 1px solid var(--line);
    background: transparent;
    padding: 8px;
    font-size: 10px;
    outline: 0;
}


/* PRODUCT GRID */

.product-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 30px 17px;
}

.product-card {
    min-width: 0;
}

.product-image {
    height: 245px;
    background: #e9e8e1;
    position: relative;
    overflow: hidden;
    display: grid;
    place-items: center;
}

.product-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    mix-blend-mode: multiply;
    transition: transform .5s;
}

.product-card:hover .product-image img {
    transform: scale(1.07);
}

.tag {
    position: absolute;
    top: 12px;
    left: 12px;
    background: var(--lime);
    padding: 6px 9px;
    font-size: 8px;
    font-weight: 700;
}

.quick-add {
    position: absolute;
    bottom: 12px;
    right: 12px;
    border: 0;
    background: var(--ink);
    color: white;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    font-size: 20px;
    cursor: pointer;
}

.quick-add:hover {
    background: var(--lime);
    color: var(--ink);
}

.product-info {
    padding: 13px 2px;
}

.product-top {
    display: flex;
    justify-content: space-between;
    gap: 8px;
}

.product-name {
    font: 600 14px "Space Grotesk";
}

.product-category {
    font-size: 10px;
    color: var(--muted);
    margin-top: 5px;
}

.price {
    font-size: 12px;
    font-weight: 700;
    white-space: nowrap;
}

.product-colors {
    display: flex;
    gap: 5px;
    margin-top: 12px;
}

.color-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    border: 1px solid #aaa;
}

.empty-state {
    text-align: center;
    padding: 50px;
    color: var(--muted);
    font-size: 13px;
}


/* FEATURED */

.feature-banner {
    margin: 0 8% 80px;
    background: #20211d;
    color: white;
    display: grid;
    grid-template-columns: 1fr 1fr;
    min-height: 390px;
    overflow: hidden;
}

.feature-image {
    min-height: 390px;
}

.feature-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(1);
}

.feature-copy {
    padding: 55px 9%;
    align-self: center;
}

.feature-copy h2 {
    font: 700 clamp(38px, 5vw, 58px)/.98 "Space Grotesk";
    letter-spacing: -3px;
    margin: 20px 0;
}

.feature-copy h2 em {
    font-style: normal;
    color: var(--lime);
}

.feature-copy p:not(.eyebrow) {
    font-size: 12px;
    line-height: 1.8;
    color: #bcbdb5;
    max-width: 340px;
}

.light-btn {
    background: var(--lime);
    color: var(--ink);
    margin-top: 24px;
}


/* ABOUT */

.values {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 50px;
    padding-top: 25px;
    padding-bottom: 90px;
}

.values > div {
    border-top: 1px solid var(--line);
    padding-top: 22px;
}

.value-icon {
    font-size: 25px;
    color: #8ca52e;
}

.values h3 {
    font: 700 13px "Space Grotesk";
    letter-spacing: 1px;
    margin: 15px 0 8px;
}

.values p {
    font-size: 11px;
    color: var(--muted);
    line-height: 1.7;
}


/* FOOTER */

.footer {
    background: var(--ink);
    color: white;
    padding: 35px 8%;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.footer p,
.footer > a:last-child {
    font-size: 10px;
    color: #aaa;
}


/* CART DRAWER */

.overlay {
    position: fixed;
    inset: 0;
    background: #0007;
    z-index: 19;
    opacity: 0;
    visibility: hidden;
    transition: .25s;
}

.overlay.show {
    opacity: 1;
    visibility: visible;
}

.cart-drawer {
    position: fixed;
    z-index: 20;
    right: 0;
    top: 0;
    height: 100%;
    width: min(430px, 100%);
    background: var(--paper);
    padding: 28px;
    transform: translateX(100%);
    transition: .3s;
    display: flex;
    flex-direction: column;
}

.cart-drawer.open {
    transform: translateX(0);
}

.drawer-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid var(--line);
    padding-bottom: 20px;
}

.drawer-head h2 {
    font: 700 25px "Space Grotesk";
    margin-top: 6px;
}

.drawer-head h2 span {
    font: 400 13px "DM Sans";
    color: var(--muted);
}

.close-btn {
    border: 0;
    background: none;
    font-size: 30px;
    cursor: pointer;
}

.cart-items {
    overflow: auto;
    flex: 1;
}

.cart-item {
    display: grid;
    grid-template-columns: 82px 1fr auto;
    gap: 13px;
    padding: 17px 0;
    border-bottom: 1px solid var(--line);
    align-items: center;
}

.cart-item img {
    width: 82px;
    height: 82px;
    object-fit: cover;
    background: #e8e7df;
}

.cart-item h4 {
    font: 600 13px "Space Grotesk";
}

.cart-item p {
    font-size: 11px;
    color: var(--muted);
    margin: 5px 0;
}

.qty-controls {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 8px;
}

.qty-controls button,
.remove-btn {
    border: 0;
    background: none;
    cursor: pointer;
}

.qty-controls button {
    font-size: 17px;
}

.remove-btn {
    font-size: 10px;
    color: #9a4a3e;
}

.cart-footer {
    padding-top: 18px;
    border-top: 1px solid var(--line);
}

.subtotal {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
}

.shipping-note,
.demo-note {
    font-size: 10px;
    color: var(--muted);
    margin: 10px 0;
}

.checkout-btn {
    width: 100%;
    border: 0;
    background: var(--ink);
    color: white;
    padding: 16px;
    font-size: 10px;
    font-weight: 700;
    cursor: pointer;
}

.toast {
    position: fixed;
    bottom: 25px;
    left: 50%;
    transform: translate(-50%, 20px);
    background: var(--ink);
    color: white;
    padding: 12px 20px;
    font-size: 11px;
    z-index: 30;
    opacity: 0;
    pointer-events: none;
    transition: .25s;
}

.toast.show {
    opacity: 1;
    transform: translate(-50%, 0);
}


/* MOBILE RESPONSIVE */

@media(max-width: 900px) {

    .product-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .hero {
        padding-left: 7%;
        padding-right: 7%;
    }

    .hero-visual {
        height: 370px;
    }

    .product-image {
        height: 260px;
    }

}


@media(max-width: 600px) {

    .announcement {
        font-size: 7px;
    }

    .header {
        height: 65px;
        padding: 0 5%;
    }

    .nav {
        display: none;
        position: absolute;
        top: 65px;
        left: 0;
        right: 0;
        background: var(--paper);
        padding: 20px 6%;
        flex-direction: column;
        gap: 18px;
    }

    .nav.show {
        display: flex;
    }

    .menu-btn {
        display: block;
        font-size: 20px;
    }

    .header-actions {
        gap: 12px;
    }

    .hero {
        grid-template-columns: 1fr;
        padding: 55px 7% 25px;
    }

    .hero h1 {
        font-size: 76px;
    }

    .hero-visual {
        height: 290px;
        margin-top: 5px;
    }

    .hero-circle {
        width: 250px;
    }

    .hero-shoe {
        width: 105%;
    }

    .hero-note {
        margin-top: 30px;
    }

    .section {
        padding: 65px 6%;
    }

    .section-heading {
        align-items: start;
        gap: 12px;
        flex-direction: column;
    }

    .section-heading h2 {
        font-size: 40px;
    }

    .toolbar {
        align-items: stretch;
    }

    .tools {
        width: 100%;
        justify-content: space-between;
    }

    .search-wrap {
        flex: 1;
    }

    .search-wrap input {
        width: 100%;
    }

    .product-grid {
        gap: 24px 10px;
    }

    .product-image {
        height: 190px;
    }

    .product-name {
        font-size: 12px;
    }

    .price {
        font-size: 11px;
    }

    .feature-banner {
        margin: 0 6% 60px;
        grid-template-columns: 1fr;
    }

    .feature-image {
        min-height: 240px;
        height: 240px;
    }

    .feature-copy {
        padding: 35px 8%;
    }

    .values {
        grid-template-columns: 1fr;
        gap: 25px;
        padding-top: 0;
    }

    .footer {
        padding: 28px 6%;
        gap: 15px;
        flex-wrap: wrap;
    }

    .footer p {
        order: 3;
        width: 100%;
    }

}

@media(max-width: 370px) {

    .product-grid {
        grid-template-columns: 1fr;
    }

    .product-image {
        height: 270px;
    }

}
