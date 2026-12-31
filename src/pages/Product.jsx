import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useCart, useWishlist } from "../store.jsx";
import ProductCard from "../components/ProductCard.jsx";

export default function Product() {
  const [params] = useSearchParams();
  const cart = useCart();
  const wishlist = useWishlist();

  const requested = params.get("piece");
  const piece = (requested && window.KE_getPiece(requested)) || (window.KE_PIECES || [])[0];
  const category = window.KE_CATEGORIES[piece.category];

  const [imageIndex, setImageIndex] = useState(0);
  const [variant, setVariant] = useState((piece.variants && piece.variants[0]) || "Standard");
  const [qty, setQty] = useState(1);
  const [pincode, setPincode] = useState("");
  const [pinMsg, setPinMsg] = useState("Enter a 6-digit pincode to check COD and delivery.");
  const [pinError, setPinError] = useState(false);

  const activeImage = piece.gallery[imageIndex] || piece.image;
  const related = (window.KE_PIECES || []).filter(function (item) {
    return item.id !== piece.id && item.category === piece.category;
  }).concat((window.KE_PIECES || []).filter(function (item) {
    return item.id !== piece.id && item.category !== piece.category;
  })).slice(0, 3);

  function checkPincode(event) {
    event.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      setPinMsg("Enter a 6-digit pincode to check COD and delivery.");
      setPinError(true);
      return;
    }
    setPinMsg("Pincode noted. We will confirm COD and delivery at checkout.");
    setPinError(false);
  }

  const saved = wishlist.has(piece.id);

  return (
    <main id="main" data-product-page>
      <div className="wrap breadcrumb">
        <Link to="/">Home</Link><span>/</span>
        <Link to={"/collection?craft=" + piece.category}>{category ? category.label : piece.category}</Link><span>/</span>
        <span>{piece.name}</span>
      </div>

      <section className="product-page wrap">
        <div className="product-layout">
          <div className="product-gallery">
            <div className="product-main">
              <img src={activeImage.src} alt={activeImage.alt} />
            </div>
            {piece.gallery.length > 1 && (
              <div className="product-thumbs">
                {piece.gallery.map(function (item, index) {
                  return (
                    <button
                      className={"product-thumb" + (index === imageIndex ? " is-active" : "")}
                      type="button"
                      key={item.src}
                      aria-label={"View image " + (index + 1)}
                      aria-pressed={index === imageIndex ? "true" : "false"}
                      onClick={function () { setImageIndex(index); }}
                    >
                      <img src={item.src} alt="" loading="lazy" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="product-info">
            <div className="product-badge-row">
              <span className="product-pill">{piece.badge}</span>
              <span className="product-pill">Handpicked at Spencer Plaza</span>
            </div>
            <h1 className="product-title">{piece.name}</h1>
            <p className="product-craft">{piece.craft}, Kashmir</p>
            <div className="product-price-row">
              <p className="product-price">{window.KE_formatPrice(piece.price)}</p>
              <p className="product-price-note">{piece.price === null ? "Made to order" : "Inclusive of taxes"}</p>
            </div>
            <p className="product-desc">{piece.description}</p>

            <button
              className="product-wishlist"
              type="button"
              onClick={function () { wishlist.toggle(piece.id); }}
              aria-pressed={saved ? "true" : "false"}
            >
              <svg viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
              </svg>
              {saved ? " Saved to wishlist" : " Save to wishlist"}
            </button>

            {piece.variants && piece.variants.length > 0 && (
              <div className="variant-group">
                <p className="variant-label">Colour</p>
                <div className="variants">
                  {piece.variants.map(function (item) {
                    const active = variant === item;
                    return (
                      <button
                        className={"variant" + (active ? " is-active" : "")}
                        type="button"
                        key={item}
                        aria-pressed={active ? "true" : "false"}
                        onClick={function () { setVariant(item); }}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="buy-row">
              <div className="qty" aria-label="Quantity">
                <button type="button" aria-label="Decrease quantity" onClick={function () { setQty(Math.max(1, qty - 1)); }}>−</button>
                <input type="number" value={qty} readOnly min="1" max="99" aria-label="Quantity" />
                <button type="button" aria-label="Increase quantity" onClick={function () { setQty(Math.min(99, qty + 1)); }}>+</button>
              </div>
              <button
                className="btn"
                type="button"
                onClick={function () {
                  if (piece.price === null) {
                    window.location.href = "tel:+919840168196";
                  } else {
                    cart.add(piece.id, variant, qty);
                  }
                }}
              >
                {piece.price === null ? "Call the counter" : "Add to bag"}
              </button>
            </div>
            {piece.price !== null && (
              <button
                className="btn btn--outline buy-now"
                type="button"
                onClick={function () {
                  cart.add(piece.id, variant, qty);
                  cart.setOpen(true);
                }}
              >
                Buy now
              </button>
            )}

            <p className="product-note">{piece.lead}</p>

            <div className="product-trust">
              <div className="product-trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h11v11H3z" /><path d="M14 10h4l3 3v4h-7z" /><circle cx="7" cy="18" r="1.8" /><circle cx="18" cy="18" r="1.8" /></svg><span>Ships worldwide from Chennai with tracking.</span></div>
              <div className="product-trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M7 10h4M7 14h6" /><circle cx="17" cy="12" r="2" /></svg><span>Cash on delivery available in India.</span></div>
              <div className="product-trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 8a8 8 0 1 1-1 8" /><path d="M4 3v5h5" /></svg><span>7-day returns on ready pieces, in original condition.</span></div>
              <div className="product-trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h12v18H6z" /><path d="M9 7h6M9 11h6M9 15h4" /></svg><span>Craft passport with origin, material and care notes.</span></div>
            </div>

            <div className="product-seller">
              <div>
                <strong>Sold by Kashmir Emporium</strong>
                <span>First floor, Spencer Plaza, Chennai</span>
              </div>
              <a className="text-link" href="tel:+919840168196">Call</a>
            </div>

            <div className="product-links">
              <a className="text-link" href="tel:+919840168196">Call the counter</a>
              <a className="text-link" href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener noreferrer">Message on Instagram</a>
            </div>

            <form className="pincode" onSubmit={checkPincode}>
              <label htmlFor="pincode">Check delivery</label>
              <div className="pincode-row">
                <input
                  id="pincode"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  placeholder="Pincode"
                  maxLength="6"
                  value={pincode}
                  onChange={function (event) { setPincode(event.target.value); }}
                />
                <button type="submit">Check</button>
              </div>
              <p className={"pincode-msg" + (pinError ? " is-error" : "")} role="status">{pinMsg}</p>
            </form>

            <div className="accordions">
              <details className="accordion" open>
                <summary>Craft passport</summary>
                <div className="accordion-body">
                  <dl>
                    {piece.details.map(function (row) {
                      return (
                        <div className="passport-row" key={row[0]}>
                          <dt>{row[0]}</dt>
                          <dd>{row[1]}</dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </details>
              <details className="accordion" id="shipping">
                <summary>Shipping &amp; returns</summary>
                <div className="accordion-body">
                  <p>{piece.lead}</p>
                  <p>Ships worldwide from Chennai. Import duties, where they apply, are paid by the recipient.</p>
                  <p>Returns accepted within 7 days of delivery, in original condition. Made-to-order carpets are final sale once the loom work begins.</p>
                </div>
              </details>
              <details className="accordion" id="care">
                <summary>Care</summary>
                <div className="accordion-body">
                  <p>Dry clean pashmina. Professional clean carpets. Dust papier-mâché and walnut with a dry cloth.</p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>

      <section className="related wrap">
        <div className="section-head">
          <div>
            <h2>More from the counter</h2>
            <p>Pieces that sit well beside this one.</p>
          </div>
          <Link className="section-link" to="/collection">View all pieces</Link>
        </div>
        <div className="product-grid">
          {related.map(function (item) {
            return <ProductCard piece={item} key={item.id} />;
          })}
        </div>
      </section>
    </main>
  );
}
