import { Link } from "react-router-dom";
import { useCart, useWishlist } from "../store.jsx";
import MapBox from "../components/MapBox.jsx";
import ProductCard from "../components/ProductCard.jsx";

function piece(id) {
  return window.KE_getPiece(id);
}

const UNDER_25 = ["handwoven-natural", "obj-keepsake-garden-crimson", "box-gold", "obj-walnut-panel-natural"];
const TOP_COUNTER = ["kani-indigo", "rug-millefleur-indigo", "pash-sozni-lapis-lapis", "pash-moonlight-ivory"];

const CRAFT_CARDS = [
  {
    to: "/collection?craft=pashmina",
    img: "/assets/opt/pashmina-boteh.webp",
    alt: "Dense floral embroidery in green, pink and gold on a black pashmina shawl.",
    kicker: "Kani · Sozni · handloom",
    name: "Pashmina",
    desc: "Shawls and wraps woven and embroidered by hand."
  },
  {
    to: "/collection?craft=carpets",
    img: "/assets/opt/millefleur-carpet.webp",
    alt: "A hand-knotted carpet with a dark field and a dense millefleur floral border.",
    kicker: "Silk · wool",
    name: "Silk carpets",
    desc: "Hand-knotted in the Kashmir tradition, one knot at a time."
  },
  {
    to: "/collection?craft=objects&filter=Papier-m%C3%A2ch%C3%A9",
    img: "/assets/opt/papier-mache-boxes.webp",
    alt: "Three hand-painted papier-mâché boxes with floral and bird motifs.",
    kicker: "Lacquered · hand-painted",
    name: "Papier-mâché",
    desc: "Boxes and small objects, painted in fine detail."
  },
  {
    to: "/collection?craft=objects&filter=Walnut",
    img: "/assets/opt/woodcarving.webp",
    alt: "Kashmiri walnut wood carving and papier-mâché objects on display.",
    kicker: "Carved · unpainted",
    name: "Walnut wood",
    desc: "Carved objects from the Valley, finished with wax."
  }
];

export default function Home() {
  const cart = useCart();
  const wishlist = useWishlist();

  return (
    <main id="main">
      <section className="hero hero--editorial">
        <div className="wrap">
          <div className="hero-topline">
            <p>Kashmir Emporium · Spencer Plaza, Chennai</p>
            <p className="hero-topline-meta">Pashmina · silk · walnut · papier-mâché</p>
          </div>
          <h1 className="hero-display">Objects from the Valley, <em>at home</em> in Chennai.</h1>
          <div className="hero-lower">
            <div className="hero-intro">
              <p className="hero-lede">A working counter at Spencer Plaza, now with a shop window online. Browse the pieces, check delivery, and call us when you want to see something in person.</p>
              <div className="hero-actions">
                <Link className="btn" to="/collection">Shop the collection</Link>
                <a className="text-link" href="#visit">Plan a visit</a>
              </div>
              <div className="hero-meta">
                <span>Worldwide shipping</span>
                <span>COD in India</span>
                <span>7-day returns on ready pieces</span>
              </div>
            </div>
            <figure className="hero-plate">
              <img src="/assets/opt/hero-floral-shawl.jpg" alt="A deep red shawl with colourful floral embroidery in blue, pink and gold, draped on a mannequin." width="1200" height="1600" />
              <div className="hero-plate-meta">
                <span>Counter pick</span>
                <Link to="/collection?craft=pashmina">Floral Embroidered Shawl, Maroon — At the counter</Link>
              </div>
              <figcaption>Hand embroidered floral shawl in deep red, with blue, pink and gold vines. Photographed at the counter, Spencer Plaza.</figcaption>
            </figure>
            <nav className="hero-index" aria-label="Shop by craft">
              <p className="hero-index-label">Start with a craft</p>
              <Link to="/collection?craft=pashmina"><span>01</span><span className="hero-index-copy"><strong>Pashmina &amp; Kani</strong><em>Shawls, stoles, wraps</em></span></Link>
              <Link to="/collection?craft=carpets"><span>02</span><span className="hero-index-copy"><strong>Silk carpets</strong><em>Hand-knotted, made to order</em></span></Link>
              <Link to="/collection?craft=objects&filter=Papier-m%C3%A2ch%C3%A9"><span>03</span><span className="hero-index-copy"><strong>Papier-mâché</strong><em>Boxes and small objects</em></span></Link>
              <Link to="/collection?craft=objects&filter=Walnut"><span>04</span><span className="hero-index-copy"><strong>Walnut wood</strong><em>Carved, unpainted</em></span></Link>
            </nav>
          </div>
          <div className="hero-ticker">
            <span>100+ pieces at the counter</span>
            <span>Handpicked at Spencer Plaza</span>
            <span>Worldwide shipping</span>
            <span>Cash on delivery in India</span>
            <span>7-day returns on ready pieces</span>
          </div>
        </div>
      </section>

      <section className="section section--white" id="craft">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Shop by craft</h2>
              <p>Four materials, one counter. Start with the craft, then narrow by price or colour.</p>
            </div>
            <Link className="section-link" to="/collection">View all pieces</Link>
          </div>
          <div className="category-grid">
            {CRAFT_CARDS.map(function (card) {
              return (
                <Link className="category-card reveal" to={card.to} key={card.name}>
                  <div className="category-media"><img src={card.img} alt={card.alt} loading="lazy" /></div>
                  <div className="category-info">
                    <p className="category-kicker">{card.kicker}</p>
                    <h3 className="category-name">{card.name}</h3>
                    <p className="category-desc">{card.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="quote-band">
        <div className="wrap">
          <blockquote>“A good piece should survive the journey home and still look like itself in your room.”</blockquote>
          <div className="quote-band-foot">
            <span>Kashmir Emporium, Spencer Plaza</span>
            <Link className="text-link text-link--light" to="/about">Read our story</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Under ₹25,000</h2>
              <p>Small objects and handwoven wraps that make an easy first piece.</p>
            </div>
            <Link className="section-link" to="/collection?price=under-25000">Shop the edit</Link>
          </div>
          <div className="product-grid">
            {UNDER_25.map(function (id) {
              const item = piece(id);
              return item ? <ProductCard piece={item} key={id} /> : null;
            })}
          </div>
        </div>
      </section>

      <section className="edit-band">
        <div className="wrap edit-band-inner">
          <div>
            <h2>The counter edit</h2>
            <p>One Kani shawl, one silk carpet, one painted box. The pieces we would put on the table first.</p>
          </div>
          <Link className="btn btn--light" to="/collection">Shop the collection</Link>
        </div>
      </section>

      <section className="section section--white">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>At the top of the counter</h2>
              <p>What visitors ask to see first, from the loom to the shelf.</p>
            </div>
            <Link className="section-link" to="/collection">View all pieces</Link>
          </div>
          <div className="product-grid">
            {TOP_COUNTER.map(function (id) {
              const item = piece(id);
              return item ? <ProductCard piece={item} key={id} /> : null;
            })}
          </div>
        </div>
      </section>

      <section className="trust-band">
        <div className="wrap trust-grid">
          <div className="trust-card">
            <div className="trust-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h11v11H3z" /><path d="M14 10h4l3 3v4h-7z" /><circle cx="7" cy="18" r="1.8" /><circle cx="18" cy="18" r="1.8" /></svg></div>
            <div><h3>Ships worldwide</h3><p>Packed in Chennai and sent with tracking.</p></div>
          </div>
          <div className="trust-card">
            <div className="trust-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M7 10h4M7 14h6" /><circle cx="17" cy="12" r="2" /></svg></div>
            <div><h3>COD in India</h3><p>Pay in cash when the piece arrives.</p></div>
          </div>
          <div className="trust-card">
            <div className="trust-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 8a8 8 0 1 1-1 8" /><path d="M4 3v5h5" /></svg></div>
            <div><h3>7-day returns</h3><p>On ready pieces, in original condition.</p></div>
          </div>
          <div className="trust-card">
            <div className="trust-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h12v18H6z" /><path d="M9 7h6M9 11h6M9 15h4" /></svg></div>
            <div><h3>Craft passport</h3><p>Origin, material and care notes with the piece.</p></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap passport-grid">
          <figure className="passport-media reveal">
            <img src="/assets/opt/weaver-painting.webp" alt="A 19th-century painting of a shawl weaver's workshop with men at looms." loading="lazy" />
            <figcaption>A shawl weaver's shop, 19th century. Reference image: Wikimedia Commons.</figcaption>
          </figure>
          <div className="passport-copy reveal">
            <h2>The Craft Passport</h2>
            <p>A record of origin, material and care, kept with the piece.</p>
            <p>Every object can leave with a small document: the craft, the region, the materials, the care it needs. It is a record for you, and a way for us to keep the story with the object.</p>
            <dl className="passport-list">
              <div className="passport-row"><dt>Origin</dt><dd>Kashmir Valley</dd></div>
              <div className="passport-row"><dt>Material</dt><dd>Pashmina, silk, wool, walnut</dd></div>
              <div className="passport-row"><dt>Technique</dt><dd>Handwoven, embroidered, hand-knotted</dd></div>
              <div className="passport-row"><dt>Care</dt><dd>Dry clean, professional clean, dry wipe</dd></div>
            </dl>
            <Link className="text-link" to="/product?piece=kani-indigo">See a sample passport</Link>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Stories from the counter</h2>
              <p>Notes on the crafts, the cloth and the people behind them.</p>
            </div>
            <Link className="section-link" to="/journal">Read the journal</Link>
          </div>
          <div className="journal-grid">
            <Link className="journal-card reveal" to="/journal/pashmina">
              <div className="journal-media"><img src="/assets/opt/embroidered-pashmina.webp" alt="An embroidered pashmina shawl in pale ivory with fine floral borders." loading="lazy" /></div>
              <h3>How to read a pashmina</h3>
              <p className="journal-meta">Guide</p>
              <p>Fibre, weave and the difference between a shawl and a stole.</p>
            </Link>
            <Link className="journal-card reveal" to="/journal/carpets">
              <div className="journal-media"><img src="/assets/opt/durbar-carpet.webp" alt="A dark-ground Kashmir carpet with a dense floral border." loading="lazy" /></div>
              <h3>A carpet's grammar</h3>
              <p className="journal-meta">Craft</p>
              <p>Knots per inch, warp, weft, and why a carpet changes with the light.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="visit" id="visit">
        <div className="wrap visit-grid">
          <div className="visit-copy reveal">
            <h2>Come touch the weave.</h2>
            <p>The shop is on the first floor of Spencer Plaza. Ask for the Kashmir counter; we will clear a table and show you the pieces.</p>
            <dl className="visit-details">
              <div><dt>Address</dt><dd>F 110 &amp; F 53, First Floor, Second Phase, Spencer Plaza, 769 Anna Salai, Chennai 600002</dd></div>
              <div><dt>Open</dt><dd>Daily, 9:30am–9:00pm</dd></div>
              <div><dt>Call</dt><dd><a href="tel:+919840168196">+91 98401 68196</a></dd></div>
              <div><dt>Instagram</dt><dd><a href="https://www.instagram.com/kashmir_emporium_chennai/" target="_blank" rel="noopener noreferrer">@kashmir_emporium_chennai</a></dd></div>
            </dl>
            <div className="visit-actions">
              <a className="text-link text-link--light" href="tel:+919840168196">Call the counter</a>
            </div>
          </div>
          <div className="visit-map-col reveal">
            <MapBox />
          </div>
        </div>
      </section>
    </main>
  );
}
