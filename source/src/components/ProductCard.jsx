import { Link } from "react-router-dom";
import { useCart, useWishlist } from "../store.jsx";

export default function ProductCard({ piece }) {
  const cart = useCart();
  const wishlist = useWishlist();
  const productUrl = "/product?piece=" + encodeURIComponent(piece.id);
  const variant = (piece.variants && piece.variants[0]) || "Standard";
  const saved = wishlist.has(piece.id);

  return (
    <article className="product-card reveal">
      <div className="product-media-wrap">
        <Link className="product-media" to={productUrl} aria-label={"View " + piece.name}>
          <img src={piece.image.src} alt={piece.image.alt} loading="lazy" />
          <span className="product-badge">{piece.badge}</span>
        </Link>
        <button
          className="wishlist-button"
          type="button"
          onClick={function () { wishlist.toggle(piece.id); }}
          aria-label={"Save " + piece.name + " to wishlist"}
          aria-pressed={saved ? "true" : "false"}
        >
          <svg viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
          </svg>
        </button>
      </div>
      <div className="product-info">
        <p className="product-meta">{piece.meta}</p>
        <h3 className="product-name"><Link to={productUrl}>{piece.name}</Link></h3>
        <p className="product-price">{window.KE_formatPrice(piece.price)}</p>
        <p className="product-ship">Ships from Chennai</p>
        {piece.price === null ? (
          <Link className="card-add card-add--ghost" to={productUrl}>Enquire</Link>
        ) : (
          <button className="card-add" type="button" onClick={function () { cart.add(piece.id, variant, 1); }}>Add to bag</button>
        )}
      </div>
    </article>
  );
}
