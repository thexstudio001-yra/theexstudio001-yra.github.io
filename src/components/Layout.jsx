import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart, useWishlist } from "../store.jsx";

function HeartSvg() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    </svg>
  );
}

function ArrowSvg() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const cart = useCart();
  const wishlist = useWishlist();

  useEffect(function () {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(function () {
    function onKey(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        cart.setOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    return function () { document.removeEventListener("keydown", onKey); };
  }, [cart]);

  function onSearch(event) {
    event.preventDefault();
    const value = event.currentTarget.q.value.trim();
    navigate(value ? "/collection?q=" + encodeURIComponent(value) : "/collection");
  }

  const year = new Date().getFullYear();
  const cartCount = cart.count;

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <div className="announcement">
        <div className="wrap announcement-inner">
          <p className="announcement-note"><span className="announcement-dot" /> Handpicked at Spencer Plaza, Chennai</p>
          <div className="announcement-links">
            <a href="tel:+919840168196">+91 98401 68196</a>
            <span>Worldwide shipping</span>
            <span>UPI accepted</span>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="wrap header-main">
          <button className="menu-toggle" type="button" onClick={function () { setMenuOpen(true); }} aria-label="Open menu" aria-controls="menu-drawer" aria-expanded={menuOpen ? "true" : "false"}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            <span className="menu-toggle-text">Menu</span>
          </button>
          <Link className="brand" to="/" aria-label="Kashmir Emporium, home">
            <img className="brand-logo" src="/assets/opt/ke-logo.png" alt="Kashmir Emporium" />
          </Link>
          <form className="search" role="search" onSubmit={onSearch}>
            <label className="visually-hidden" htmlFor="site-search">Search the collection</label>
            <input className="search-input" id="site-search" type="search" name="q" placeholder="Search pashmina, carpets, papier-mÃ¢chÃ©, walnut" autoComplete="off" />
            <button className="search-button" type="submit" aria-label="Search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            </button>
          </form>
          <div className="header-actions">
            <Link className="header-action" to="/#visit">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.6" /></svg>
              <span className="header-action-label">Visit us</span>
            </Link>
            <Link className="header-action" to="/wishlist">
              <HeartSvg />
              <span className="header-action-label">Wishlist</span>
              <span className="header-action-count">{wishlist.count}</span>
            </Link>
            <button className="header-action header-cart" type="button" onClick={function () { cart.setOpen(true); }} aria-label={"Open bag, " + cartCount + " items"}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
              <span className="header-action-label">Bag</span>
              <span className="header-action-count">({cartCount})</span>
            </button>
          </div>
        </div>
        <nav className="category-nav" aria-label="Shop categories">
          <div className="wrap category-nav-inner">
            <Link to="/collection">All pieces</Link>
            <Link to="/collection?craft=pashmina">Pashmina &amp; Kani</Link>
            <Link to="/collection?craft=pashmina&filter=Jamawar">Jamawar</Link>
            <Link to="/collection?craft=carpets">Silk carpets</Link>
            <Link to="/collection?craft=objects&filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</Link>
            <Link to="/collection?craft=objects&filter=Walnut">Walnut wood</Link>
            <Link to="/collection?craft=neckscarf">Neck scarves</Link>
            <Link to="/collection?price=under-25000">Under â‚¹25,000</Link>
            <Link to="/journal">Stories</Link>
            <Link to="/about">About</Link>
            <Link to="/process">How we work</Link>
            <Link to="/#visit">Visit the shop</Link>
          </div>
        </nav>
      </header>

      {children}

      <footer className="site-footer">
        <div className="footer-shell">
          <div className="footer-top">
            <div className="footer-brand">
              <Link className="footer-logo" to="/" aria-label="Kashmir Emporium, home"><img className="footer-logo-img" src="/assets/opt/ke-logo-mark.png" alt="" width="220" height="102" /></Link>
              <p className="footer-statement">Objects from the Valley, chosen at the counter in Spencer Plaza.</p>
              <div className="footer-contact">
                <a href="tel:+919840168196">+91 98401 68196</a>
                <a href="mailto:shibiramarts@hotmail.com">shibiramarts@hotmail.com</a>
                <span>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002</span>
                <span>Daily, 9:30amâ€“9:00pm</span>
              </div>
            </div>
            <div className="footer-col">
              <h3>Shop</h3>
              <Link to="/collection">All pieces</Link>
              <Link to="/collection?craft=pashmina">Pashmina &amp; Kani</Link>
              <Link to="/collection?craft=pashmina&filter=Jamawar">Jamawar</Link>
              <Link to="/collection?craft=carpets">Silk carpets</Link>
              <Link to="/collection?craft=objects">Papier-mÃ¢chÃ© &amp; walnut</Link>
              <Link to="/collection?craft=neckscarf">Neck scarves</Link>
              <Link to="/collection?price=under-25000">Under â‚¹25,000</Link>
              <Link to="/wishlist">Wishlist</Link>
            </div>
            <div className="footer-col">
              <h3>Help</h3>
              <Link to="/shipping">Shipping &amp; returns</Link>
              <Link to="/care">Care &amp; repair</Link>
              <Link to="/faq">FAQ</Link>
              <Link to="/order">Track an order</Link>
              <Link to="/terms">Terms</Link>
              <Link to="/privacy">Privacy</Link>
              <Link to="/credits">Image credits</Link>
              <a href="tel:+919840168196">Call the counter</a>
            </div>
            <div className="footer-col">
              <h3>Visit</h3>
              <Link to="/#visit">Showroom</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/about">About us</Link>
              <Link to="/process">How we work</Link>
              <Link to="/journal">Stories</Link>
              <a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>
            <div className="footer-cta">
              <p>Talk to the counter</p>
              <a className="footer-cta-link" href="https://wa.me/919840168196" target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><span className="footer-cta-arrow"><ArrowSvg /></span></a>
              <a className="footer-cta-link" href="tel:+919840168196"><span>Call us</span><span className="footer-cta-arrow footer-cta-arrow--dark">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h4l2 5-2.5 1.5a13 13 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z" /></svg>
              </span></a>
              <a className="footer-cta-link" href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener noreferrer"><span>Instagram</span><span className="footer-cta-arrow">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>
              </span></a>
            </div>
          </div>
          <div className="footer-service">
            <span className="footer-service-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h11v11H3z" /><path d="M14 10h4l3 3v4h-7z" /><circle cx="7" cy="18" r="1.8" /><circle cx="18" cy="18" r="1.8" /></svg>
              Ships worldwide from Chennai
            </span>
            <span className="footer-service-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">              <rect x="3" y="6" width="18" height="12" rx="2" /><path d="M7 10h4M7 14h6" /><circle cx="17" cy="12" r="2" /></svg>
              UPI payments, cash on delivery unavailable
            </span>
            <span className="footer-service-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 8a8 8 0 1 1-1 8" /><path d="M4 3v5h5" /></svg>
              7-day returns on ready pieces
            </span>
            <span className="footer-service-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h12v18H6z" /><path d="M9 7h6M9 11h6M9 15h4" /></svg>
              Craft passport with every piece
            </span>
          </div>
          <Link className="footer-mega" to="/" aria-label="Kashmir Emporium, home">Kashmir</Link>
          <div className="footer-bottom">
            <p>Â© <span>{year}</span> Kashmir Emporium, Chennai. Design prototype for client review.</p>
            <p className="footer-legal"><Link to="/privacy">Privacy</Link><span>Â·</span><Link to="/credits">Image credits</Link><span>Â·</span><span>Daily, 9:30amâ€“9:00pm</span></p>
          </div>
        </div>
      </footer>

      <div className={"scrim" + (menuOpen || cart.open ? " is-visible" : "")} onClick={function () { setMenuOpen(false); cart.setOpen(false); }} aria-hidden="true" />

      <aside className={"menu-drawer" + (menuOpen ? " is-open" : "")} id="menu-drawer" aria-label="Browse menu" aria-hidden={menuOpen ? "false" : "true"}>
        <div className="drawer-head">
          <h2>Browse</h2>
          <button className="icon-button" type="button" onClick={function () { setMenuOpen(false); }} aria-label="Close menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <nav className="menu-links" aria-label="Mobile">
          <Link to="/collection">All pieces</Link>
          <Link to="/collection?craft=pashmina">Pashmina &amp; Kani</Link>
          <Link to="/collection?craft=pashmina&filter=Jamawar">Jamawar</Link>
          <Link to="/collection?craft=carpets">Silk carpets</Link>
          <Link to="/collection?craft=objects&filter=Papier-m%C3%A2ch%C3%A9">Papier-mÃ¢chÃ©</Link>
          <Link to="/collection?craft=objects&filter=Walnut">Walnut wood</Link>
          <Link to="/collection?craft=neckscarf">Neck scarves</Link>
          <Link to="/collection?price=under-25000">Under â‚¹25,000</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/journal">Stories</Link>
          <Link to="/about">About us</Link>
          <Link to="/process">How we work</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/order">Track an order</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/terms">Terms &amp; privacy</Link>
          <Link to="/#visit">Visit the shop</Link>
        </nav>
        <div className="menu-promo">
          <h3>Need help choosing?</h3>
          <p>Call the counter or visit us at Spencer Plaza. We will unfold a few pieces and compare them with you.</p>
          <a className="btn btn--sm" href="tel:+919840168196">Call +91 98401 68196</a>
        </div>
        <div className="menu-foot">
          <p>First floor, Spencer Plaza, 769 Anna Salai, Chennai 600002.</p>
          <p><a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener noreferrer">Instagram</a></p>
        </div>
      </aside>

      <aside className={"cart-drawer" + (cart.open ? " is-open" : "")} id="cart-drawer" aria-label="Shopping bag" aria-hidden={cart.open ? "false" : "true"}>
        <div className="drawer-head">
          <h2>Your bag</h2>
          <button className="icon-button" type="button" onClick={function () { cart.setOpen(false); }} aria-label="Close bag">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <div className="cart-body">
          {cart.items.length === 0 ? (
            <div className="cart-empty">
              <p>Your bag is empty.</p>
              <Link className="text-link" to="/collection" onClick={function () { cart.setOpen(false); }}>Browse the collection</Link>
            </div>
          ) : (
            cart.items.map(function (entry) {
              return (
                <div className="cart-line" key={entry.id + "|" + entry.variant}>
                  <img src={entry.piece.image.src} alt={entry.piece.image.alt} loading="lazy" />
                  <div className="cart-line-info">
                    <p className="cart-line-name">{entry.piece.name}</p>
                    <p className="cart-line-meta">{entry.variant} Â· {window.KE_formatPrice(entry.piece.price)}</p>
                    <div className="cart-line-actions">
                      <div className="qty-mini">
                        <button type="button" aria-label="Decrease quantity" onClick={function () { cart.setQty(entry.id, entry.variant, entry.qty - 1); }}>âˆ’</button>
                        <span>{entry.qty}</span>
                        <button type="button" aria-label="Increase quantity" onClick={function () { cart.setQty(entry.id, entry.variant, entry.qty + 1); }}>+</button>
                      </div>
                      <button className="cart-line-remove" type="button" onClick={function () { cart.remove(entry.id, entry.variant); }}>Remove</button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
        <div className="cart-foot">
          <div className="cart-total"><span>Subtotal</span><span>{window.KE_formatPrice(cart.subtotal)}</span></div>
          <p className="cart-note">Shipping and duties calculated at checkout. Cash on delivery is currently unavailable.</p>
          <Link className="btn btn--full" to="/checkout" onClick={function () { cart.setOpen(false); }}>Go to checkout</Link>
          <button className="text-link" type="button" onClick={function () { cart.setOpen(false); }}>Continue shopping</button>
        </div>
      </aside>

      <nav className="mobile-nav" aria-label="Quick links">
        <Link className={"mobile-nav-item" + (location.pathname === "/" ? " is-active" : "")} to="/">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10" /><path d="M9 20v-6h6v6" /></svg>
          <span>Home</span>
        </Link>
        <Link className={"mobile-nav-item" + (location.pathname === "/collection" || location.pathname === "/product" ? " is-active" : "")} to="/collection">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z" /><path d="M8 9V7a4 4 0 0 1 8 0v2" /></svg>
          <span>Shop</span>
        </Link>
        <Link className="mobile-nav-item" to="/collection">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <span>Search</span>
        </Link>
        <Link className={"mobile-nav-item" + (location.pathname === "/wishlist" ? " is-active" : "")} to="/wishlist">
          <HeartSvg />
          <span>Wishlist</span>
          {wishlist.count > 0 && <span className="mobile-nav-count">{wishlist.count}</span>}
        </Link>
        <button className="mobile-nav-item" type="button" onClick={function () { cart.setOpen(true); }} aria-label="Open bag">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
          <span>Bag</span>
          <span className="mobile-nav-count">({cartCount})</span>
        </button>
      </nav>

      <div className="toast" role="status" aria-live="polite">{cart.toast}</div>
    </>
  );
}
