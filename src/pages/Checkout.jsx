import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../store.jsx";

export default function Checkout() {
  const cart = useCart();
  const [status, setStatus] = useState("");
  const [done, setDone] = useState(false);

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (cart.items.length === 0) {
      setStatus("Your bag is empty. Add a piece before placing an order.");
      return;
    }
    setStatus("Order noted. The counter will call you to confirm payment and shipping.");
    setDone(true);
    cart.clear();
  }

  return (
    <main id="main" className="checkout-page">
      <div className="wrap breadcrumb">
        <Link to="/">Home</Link><span>/</span><span>Checkout</span>
      </div>
      <section className="page-hero wrap">
        <div className="page-hero-grid">
          <div>
            <h1>Checkout</h1>
            <p>Shipping and duties calculated at checkout. Cash on delivery is currently unavailable.</p>
          </div>
          <Link className="text-link" to="/collection">Continue shopping</Link>
        </div>
      </section>
      <section className="collection wrap">
        <div className="collection-layout">
          <div className="collection-main">
            <div className="checkout-grid" style={{ display: "grid", gap: "32px", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)" }}>
              <div>
                <h2 style={{ fontSize: "20px", marginBottom: "16px" }}>Order summary</h2>
                {cart.items.length === 0 && !done && (
                  <div className="collection-empty" style={{ display: "block" }}>
                    <p>Your bag is empty.</p>
                    <Link className="text-link" to="/collection">Browse the collection</Link>
                  </div>
                )}
                {cart.items.map(function (entry) {
                  return (
                    <div className="cart-line" key={entry.id + "|" + entry.variant} style={{ display: "flex", gap: "14px", padding: "14px 0", borderBottom: "1px solid rgba(110,43,38,.14)" }}>
                      <img src={entry.piece.image.src} alt={entry.piece.image.alt} width="72" height="90" style={{ objectFit: "cover", borderRadius: "8px" }} loading="lazy" />
                      <div className="cart-line-info">
                        <p className="cart-line-name" style={{ fontWeight: 600 }}>{entry.piece.name}</p>
                        <p className="cart-line-meta">{entry.variant} · Qty {entry.qty} · {window.KE_formatPrice(entry.piece.price)}</p>
                        <button className="cart-line-remove" type="button" onClick={function () { cart.remove(entry.id, entry.variant); }}>Remove</button>
                      </div>
                    </div>
                  );
                })}
                {cart.items.length > 0 && (
                  <div className="cart-total" style={{ display: "flex", justifyContent: "space-between", padding: "18px 0", fontWeight: 700, fontSize: "17px" }}>
                    <span>Subtotal</span><span>{window.KE_formatPrice(cart.subtotal)}</span>
                  </div>
                )}
                <p className="cart-note">Shipping and duties calculated at checkout. Cash on delivery is currently unavailable.</p>
              </div>
              <form onSubmit={submit} noValidate={false}>
                <h2 style={{ fontSize: "20px", marginBottom: "16px" }}>Delivery details</h2>
                <div style={{ display: "grid", gap: "12px" }}>
                  <input className="search-input" required name="name" placeholder="Full name" aria-label="Full name" />
                  <input className="search-input" required type="email" name="email" placeholder="Email" aria-label="Email" />
                  <input className="search-input" required type="tel" name="phone" placeholder="Phone" aria-label="Phone" />
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    <input className="search-input" required name="door" placeholder="Door no. / Flat" aria-label="Door number" />
                    <input className="search-input" required name="city" placeholder="City" aria-label="City" />
                  </div>
                  <input className="search-input" required name="address" placeholder="Address (street, area)" aria-label="Address" />
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    <input className="search-input" required name="pincode" pattern="[0-9]{6}" placeholder="Pincode" aria-label="Pincode" />
                    <input className="search-input" required name="state" placeholder="State" aria-label="State" />
                  </div>
                  <textarea className="search-input" name="notes" placeholder="More information — landmark, floor, delivery instructions (optional)" aria-label="More information" rows="3" />
                  <div role="status" style={{ fontSize: "14px", padding: "10px 12px", background: "#f6efe6", border: "1px solid rgba(110,43,38,.2)", borderRadius: "6px", color: "#6e2b26", fontWeight: 600 }}>
                    Cash on delivery is currently unavailable. Pay by UPI / bank transfer.
                  </div>
                  <label style={{ fontSize: "13px", display: "flex", gap: "8px", alignItems: "center" }}>
                    <input type="radio" name="payment" value="upi" defaultChecked /> UPI / bank transfer
                  </label>
                  <button className="btn btn--full" type="submit">Place order</button>
                  {status && <p role="status" style={{ fontSize: "14px", color: "#6e2b26", fontWeight: 600 }}>{status}</p>}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
