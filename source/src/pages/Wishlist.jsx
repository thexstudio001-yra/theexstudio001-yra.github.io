import { Link } from "react-router-dom";
import { useWishlist } from "../store.jsx";
import ProductCard from "../components/ProductCard.jsx";

export default function Wishlist() {
  const wishlist = useWishlist();
  const items = (window.KE_PIECES || []).filter(function (piece) {
    return wishlist.ids.indexOf(piece.id) !== -1;
  });

  return (
    <main id="main" data-collection-page className="is-wishlist">
      <div className="wrap breadcrumb">
        <Link to="/">Home</Link><span>/</span><span>Wishlist</span>
      </div>
      <section className="page-hero wrap">
        <div className="page-hero-grid">
          <div>
            <h1>Your wishlist</h1>
            <p>Pieces you have saved for later. Save more with the heart on any product.</p>
          </div>
          <Link className="text-link" to="/collection">View all pieces</Link>
        </div>
      </section>
      <section className="collection wrap">
        <div className="collection-layout">
          <div className="collection-main">
            <p className="collection-count">
              {items.length} saved {items.length === 1 ? "piece" : "pieces"}
            </p>
            {items.length > 0 ? (
              <div className="collection-grid">
                {items.map(function (piece) {
                  return <ProductCard piece={piece} key={piece.id} />;
                })}
              </div>
            ) : (
              <div className="collection-empty" style={{ display: "block" }}>
                <p>Your wishlist is empty. Save a piece with the heart on any product.</p>
                <Link className="text-link" to="/collection">Browse the collection</Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
