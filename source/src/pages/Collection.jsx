import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useWishlist } from "../store.jsx";
import ProductCard from "../components/ProductCard.jsx";

const PRICE_VALUES = ["all", "under-25000", "25000-50000", "above-50000", "request"];
const PRICE_LABELS = {
  all: "All",
  "under-25000": "Under ₹25,000",
  "25000-50000": "₹25,000–₹50,000",
  "above-50000": "Above ₹50,000",
  request: "On request"
};

function matchesPrice(piece, priceFilter) {
  if (priceFilter === "under-25000") return piece.price !== null && piece.price < 25000;
  if (priceFilter === "25000-50000") return piece.price !== null && piece.price >= 25000 && piece.price <= 50000;
  if (priceFilter === "above-50000") return piece.price !== null && piece.price > 50000;
  if (priceFilter === "request") return piece.price === null;
  return true;
}

function matchesSearch(piece, searchQuery) {
  if (!searchQuery) return true;
  const haystack = [
    piece.name,
    piece.shortName,
    piece.meta,
    piece.craft,
    piece.category,
    piece.badge,
    piece.description,
    (piece.details || []).map(function (row) { return row.join(" "); }).join(" ")
  ].join(" ").toLowerCase();
  return searchQuery.toLowerCase().split(/\s+/).filter(Boolean).every(function (word) {
    return haystack.indexOf(word) !== -1;
  });
}

export default function Collection() {
  const [params, setParams] = useSearchParams();
  const wishlist = useWishlist();

  const requestedCraft = params.get("craft") || "all";
  const craft = window.KE_CATEGORIES[requestedCraft] ? requestedCraft : "all";
  const category = window.KE_CATEGORIES[craft];
  const requestedFilter = params.get("filter") || "all";
  const requestedPrice = params.get("price") || "all";
  const wishlistMode = params.get("wishlist") === "1";
  const searchQuery = (params.get("q") || "").trim();

  const availableFilters = category.filters.length
    ? category.filters
    : Array.from(new Set((window.KE_PIECES || []).map(function (piece) { return piece.craft; })));

  const filter = availableFilters.indexOf(requestedFilter) !== -1 ? requestedFilter : "all";
  const priceFilter = PRICE_VALUES.indexOf(requestedPrice) !== -1 ? requestedPrice : "all";
  const [sort, setSort] = useState("featured");

  const items = useMemo(function () {
    let list = (window.KE_PIECES || []).filter(function (piece) {
      return craft === "all" || piece.category === craft;
    });
    if (filter !== "all") {
      list = list.filter(function (piece) { return piece.craft === filter; });
    }
    list = list.filter(function (piece) { return matchesPrice(piece, priceFilter); })
      .filter(function (piece) { return matchesSearch(piece, searchQuery); });
    if (wishlistMode) {
      list = list.filter(function (piece) { return wishlist.ids.indexOf(piece.id) !== -1; });
    }
    if (sort === "price-asc") {
      list = list.slice().sort(function (a, b) {
        if (a.price === null && b.price === null) return 0;
        if (a.price === null) return 1;
        if (b.price === null) return -1;
        return a.price - b.price;
      });
    } else if (sort === "price-desc") {
      list = list.slice().sort(function (a, b) {
        if (a.price === null && b.price === null) return 0;
        if (a.price === null) return 1;
        if (b.price === null) return -1;
        return b.price - a.price;
      });
    }
    return list;
  }, [craft, filter, priceFilter, searchQuery, wishlistMode, sort, wishlist.ids]);

  function setParam(key, value) {
    const next = new URLSearchParams(params);
    if (value === null || value === "all") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  }

  function countFor(key) {
    return (window.KE_PIECES || []).filter(function (piece) { return piece.category === key; }).length;
  }

  const title = wishlistMode ? "Your wishlist" : category.title;
  const lede = wishlistMode
    ? "Pieces you have saved for later. Save more with the heart on any product."
    : category.lede;

  let countText;
  if (wishlistMode) {
    countText = items.length + " saved " + (items.length === 1 ? "piece" : "pieces");
  } else if (searchQuery) {
    countText = items.length + " " + (items.length === 1 ? "piece" : "pieces") + " for “" + searchQuery + "”";
  } else {
    countText = items.length + " " + (items.length === 1 ? "piece" : "pieces");
  }

  return (
    <main id="main" data-collection-page className={wishlistMode ? "is-wishlist" : ""}>
      <div className="wrap breadcrumb">
        <Link to="/">Home</Link><span>/</span><span>Collection</span>
      </div>
      <section className="page-hero wrap">
        <div className="page-hero-grid">
          <div>
            <h1>{title}</h1>
            <p>{lede}</p>
          </div>
          <Link className="text-link" to="/wishlist">View wishlist</Link>
        </div>
      </section>

      <section className="collection wrap">
        {wishlistMode && (
          <div className="wishlist-mode-banner">
            <div>
              <h2>Saved for later</h2>
              <p>Keep the pieces you want to compare, then call us or check out when you are ready.</p>
            </div>
            <Link className="btn btn--light btn--sm" to="/collection">Keep shopping</Link>
          </div>
        )}

        {searchQuery && (
          <div className="search-banner">
            <p>Showing results for <strong>{searchQuery}</strong></p>
            <Link to="/collection">Clear search</Link>
          </div>
        )}

        <div className="collection-layout">
          <aside className="filters-panel" aria-label="Filters">
            <div className="filter-group">
              <h2>Category</h2>
              <Link className="filter-link" to="/collection">All pieces <span>{(window.KE_PIECES || []).length}</span></Link>
              <Link className="filter-link" to="/collection?craft=pashmina">Pashmina <span>{countFor("pashmina")}</span></Link>
              <Link className="filter-link" to="/collection?craft=carpets">Carpets <span>{countFor("carpets")}</span></Link>
              <Link className="filter-link" to="/collection?craft=objects">Objects <span>{countFor("objects")}</span></Link>
              <Link className="filter-link" to="/collection?craft=neckscarf">Neck scarves <span>{countFor("neckscarf")}</span></Link>
            </div>
            <div className="filter-group">
              <h2>Craft</h2>
              <div className="filter-list">
                {["all"].concat(availableFilters).map(function (value) {
                  const active = filter === value;
                  return (
                    <button
                      className={"filter" + (active ? " is-active" : "")}
                      type="button"
                      key={value}
                      aria-pressed={active ? "true" : "false"}
                      onClick={function () { setParam("filter", value); }}
                    >
                      {value === "all" ? "All" : value}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="filter-group">
              <h2>Price</h2>
              <div className="filter-list">
                {PRICE_VALUES.map(function (value) {
                  const active = priceFilter === value;
                  return (
                    <button
                      className={"filter" + (active ? " is-active" : "")}
                      type="button"
                      key={value}
                      aria-pressed={active ? "true" : "false"}
                      onClick={function () { setParam("price", value); }}
                    >
                      {PRICE_LABELS[value]}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="filter-group">
              <h2>Saved</h2>
              <Link className="filter-link" to="/wishlist">Wishlist <span>{wishlist.count}</span></Link>
            </div>
            <Link className="filter-clear" to="/collection">Clear all filters</Link>
          </aside>

          <div className="collection-main">
            <div className="collection-bar">
              <nav className="tabs" aria-label="Craft categories">
                {[
                  ["all", "All"],
                  ["pashmina", "Pashmina"],
                  ["carpets", "Carpets"],
                  ["objects", "Objects"]
                ].map(function (entry) {
                  const active = craft === entry[0];
                  return (
                    <Link
                      className={"tab" + (active ? " is-active" : "")}
                      to={entry[0] === "all" ? "/collection" : "/collection?craft=" + entry[0]}
                      key={entry[0]}
                      aria-current={active ? "page" : undefined}
                    >
                      {entry[1]}
                    </Link>
                  );
                })}
              </nav>
              <div className="collection-tools">
                <label className="sort">
                  <span>Sort</span>
                  <select value={sort} onChange={function (event) { setSort(event.target.value); }}>
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price, low to high</option>
                    <option value="price-desc">Price, high to low</option>
                  </select>
                </label>
              </div>
            </div>
            <p className="collection-count" aria-live="polite">{countText}</p>
            {items.length > 0 ? (
              <div className="collection-grid">
                {items.map(function (piece) {
                  return <ProductCard piece={piece} key={piece.id} />;
                })}
              </div>
            ) : (
              <div className="collection-empty" style={{ display: "block" }}>
                <p>
                  {wishlistMode && wishlist.count === 0
                    ? "Your wishlist is empty. Save a piece with the heart on any product."
                    : searchQuery
                      ? "No pieces match that search. Try a craft, a colour or a material."
                      : "No pieces match these filters. Clear one and try again."}
                </p>
                <Link className="text-link" to={wishlistMode ? "/collection" : craft === "all" ? "/collection" : "/collection?craft=" + craft}>
                  {wishlistMode ? "Browse the collection" : "Clear filters"}
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
