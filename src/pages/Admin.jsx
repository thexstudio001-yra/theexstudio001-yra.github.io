import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

const CRAFTS = ["Kani", "Sozni", "Handloom", "Embroidery", "Jamawar", "Kalamkari", "Silk", "Wool", "Papier-maché", "Walnut"];
const CATEGORIES = ["pashmina", "carpets", "objects", "neckscarf"];
const IMAGE_EXTS = ".jpeg,.jpg,.png,.webp,.gif,.avif";

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function emptyForm() {
  return {
    id: "",
    name: "",
    shortName: "",
    category: "pashmina",
    craft: "",
    price: "",
    badge: "",
    meta: "",
    featured: false,
    description: "",
    details: "",
    variants: "",
    lead: "Ships from Chennai in 3–5 working days.",
    image: { src: "", alt: "" },
    gallery: []
  };
}

function pieceToForm(piece) {
  return {
    id: piece.id,
    name: piece.name,
    shortName: piece.shortName || "",
    category: piece.category || "pashmina",
    craft: piece.craft || "",
    price: piece.price === null || piece.price === undefined ? "" : String(piece.price),
    badge: piece.badge || "",
    meta: piece.meta || "",
    featured: !!piece.featured,
    description: piece.description || "",
    details: (piece.details || []).map((row) => row.join(": ")).join("\n"),
    variants: (piece.variants || []).join(", "),
    lead: piece.lead || "",
    image: { src: (piece.image && piece.image.src) || "", alt: (piece.image && piece.image.alt) || "" },
    gallery: (piece.gallery || []).map((entry) => ({ src: entry.src, alt: entry.alt || "" }))
  };
}

function formToPiece(form, editingId) {
  const rawPrice = form.price.trim();
  let price = null;
  if (rawPrice !== "") {
    price = Number(rawPrice);
    if (!Number.isFinite(price) || price < 0) throw new Error("Price must be a number");
  }
  const details = form.details
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const index = line.indexOf(":");
      if (index < 0) return [line, ""];
      return [line.slice(0, index).trim(), line.slice(index + 1).trim()];
    });
  const variants = form.variants
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
  const name = form.name.trim();
  if (!name) throw new Error("Name is required");
  const id = (editingId || form.id || slugify(name)).trim();
  if (!/^[a-z0-9-]+$/.test(id)) throw new Error("ID: only lowercase letters, numbers and dashes");
  const main = { src: form.image.src, alt: form.image.alt.trim() || name };
  if (!main.src) throw new Error("Main image is required — upload one");
  const gallery = [main, ...form.gallery.filter((entry) => entry.src !== main.src)];
  const piece = {
    id,
    name,
    shortName: form.shortName.trim() || name,
    category: form.category,
    craft: form.craft.trim(),
    price,
    image: main,
    gallery,
    meta: form.meta.trim(),
    badge: form.badge.trim(),
    description: form.description.trim(),
    details,
    variants,
    lead: form.lead.trim()
  };
  if (form.featured) piece.featured = true;
  return piece;
}

function uploadImage(file) {
  return new Promise((resolvePromise, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("could not read file"));
    reader.onload = async () => {
      try {
        const response = await fetch("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: file.name, data: reader.result })
        });
        const body = await response.json();
        if (!response.ok || body.error) throw new Error(body.error || "upload failed");
        resolvePromise(body.src);
      } catch (error) {
        reject(error);
      }
    };
    reader.readAsDataURL(file);
  });
}

const styles = `
.adm{max-width:1100px;margin:0 auto;padding:28px 20px 80px;font-family:inherit;color:#222}
.adm h1{font-size:26px;margin:0 0 4px}
.adm .sub{color:#777;font-size:14px;margin-bottom:18px}
.adm .bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:16px}
.adm button,.adm .btn{font:inherit;font-size:14px;padding:9px 16px;border:1px solid #222;background:#222;color:#fff;cursor:pointer;border-radius:2px}
.adm button.ghost,.adm .btn.ghost{background:#fff;color:#222}
.adm button.mini{padding:4px 10px;font-size:12px;border-color:#bbb;background:#fff;color:#333}
.adm button.mini.del{border-color:#c33;color:#c33}
.adm button:disabled{opacity:.5;cursor:default}
.adm input,.adm select,.adm textarea{font:inherit;font-size:14px;padding:8px 10px;border:1px solid #ccc;border-radius:2px;width:100%;box-sizing:border-box;background:#fff}
.adm textarea{min-height:84px;resize:vertical}
.adm .grid{display:grid;grid-template-columns:1fr 1fr;gap:12px 16px}
.adm .grid .full{grid-column:1/-1}
.adm label{display:block;font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:#888;margin-bottom:4px}
.adm .card{border:1px solid #e2e2e2;background:#fff;padding:20px;margin-bottom:24px;border-radius:4px}
.adm .toast{background:#e7f6ec;border:1px solid #9fd7b1;color:#1c6b3a;padding:10px 14px;margin-bottom:14px;border-radius:3px;font-size:14px}
.adm .err{background:#fdecec;border:1px solid #eeb;border-color:#e7a;padding:10px 14px;margin-bottom:14px;border-radius:3px;color:#a33;font-size:14px}
.adm table{width:100%;border-collapse:collapse;font-size:14px}
.adm th{text-align:left;font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:#999;padding:8px 10px;border-bottom:2px solid #eee}
.adm td{padding:9px 10px;border-bottom:1px solid #f0f0f0;vertical-align:middle}
.adm tr:hover td{background:#fafafa}
.adm .thumb{width:44px;height:56px;object-fit:cover;border:1px solid #eee;background:#f7f7f7;display:block}
.adm .name{font-weight:600}
.adm .id{color:#999;font-size:12px}
.adm .price{white-space:nowrap;font-variant-numeric:tabular-nums}
.adm .acts{white-space:nowrap;text-align:right}
.adm .acts button{margin-left:6px}
.adm .gal{display:flex;gap:10px;flex-wrap:wrap}
.adm .galitem{width:96px;position:relative}
.adm .galitem img{width:96px;height:120px;object-fit:cover;border:1px solid #ddd}
.adm .galitem input{margin-top:4px;font-size:11px;padding:4px 6px}
.adm .galitem .rm{position:absolute;top:4px;right:4px;padding:2px 7px;font-size:12px;background:#fff;border:1px solid #c33;color:#c33;cursor:pointer;border-radius:2px}
.adm .mainimg{display:flex;gap:14px;align-items:flex-start}
.adm .mainimg img{width:120px;height:150px;object-fit:cover;border:1px solid #ddd}
.adm .row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.adm a{color:#222}
`;

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [mode, setMode] = useState("list");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [query, setQuery] = useState("");
  const [filterCat, setFilterCat] = useState("all");
  const [toast, setToast] = useState("");

  useEffect(() => {
    const message = sessionStorage.getItem("ke_admin_msg");
    if (message) {
      setToast(message);
      sessionStorage.removeItem("ke_admin_msg");
      const timer = setTimeout(() => setToast(""), 4000);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/products")
      .then((response) => {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      })
      .then((data) => {
        if (cancelled) return;
        if (!Array.isArray(data)) throw new Error("bad payload");
        setProducts(data);
        setLoaded(true);
      })
      .catch((err) => {
        if (!cancelled) {
          setLoadError(String(err.message || err));
          setLoaded(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((piece) => {
      if (filterCat !== "all" && piece.category !== filterCat) return false;
      if (!q) return true;
      return (
        (piece.name || "").toLowerCase().includes(q) ||
        (piece.id || "").toLowerCase().includes(q) ||
        (piece.craft || "").toLowerCase().includes(q)
      );
    });
  }, [products, query, filterCat]);

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function startNew() {
    setForm(emptyForm());
    setEditingId(null);
    setError("");
    setMode("edit");
    window.scrollTo(0, 0);
  }

  function startEdit(piece) {
    setForm(pieceToForm(piece));
    setEditingId(piece.id);
    setError("");
    setMode("edit");
    window.scrollTo(0, 0);
  }

  function cancel() {
    setMode("list");
    setError("");
  }

  function autoId() {
    if (!editingId && form.name && !form.id) setField("id", slugify(form.name));
  }

  async function handleUpload(file, target) {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const src = await uploadImage(file);
      if (target === "main") {
        setForm((prev) => ({ ...prev, image: { ...prev.image, src } }));
      } else {
        setForm((prev) => ({
          ...prev,
          gallery: [...prev.gallery, { src, alt: prev.image.alt || prev.name }]
        }));
      }
    } catch (err) {
      setError(String(err.message || err));
    } finally {
      setUploading(false);
    }
  }

  async function putProducts(next, message) {
    sessionStorage.setItem("ke_admin_msg", message);
    const response = await fetch("/api/products", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next)
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok || body.error) {
      sessionStorage.removeItem("ke_admin_msg");
      throw new Error(body.error || "save failed (HTTP " + response.status + ")");
    }
    setProducts(next);
  }

  async function save(event) {
    event.preventDefault();
    setError("");
    setSaving(true);
    try {
      const piece = formToPiece(form, editingId);
      if (!editingId && products.some((p) => p.id === piece.id)) {
        throw new Error("A product with ID \"" + piece.id + "\" already exists");
      }
      const next = editingId ? products.map((p) => (p.id === editingId ? piece : p)) : [...products, piece];
      await putProducts(next, editingId ? "Updated " + piece.name : "Added " + piece.name);
      // products.json changed -> vite reloads the page with the toast queued
    } catch (err) {
      setError(String(err.message || err));
      setSaving(false);
    }
  }

  async function removePiece(piece) {
    if (!window.confirm("Delete \"" + piece.name + "\"?")) return;
    setError("");
    try {
      const next = products.filter((p) => p.id !== piece.id);
      await putProducts(next, "Deleted " + piece.name);
    } catch (err) {
      setError(String(err.message || err));
    }
  }

  function priceText(piece) {
    if (piece.price === null || piece.price === undefined) return "On request";
    if (window.KE_formatPrice) return window.KE_formatPrice(piece.price);
    return "₹" + piece.price;
  }

  return (
    <div className="adm">
      <style>{styles}</style>
      <h1>Admin — Products</h1>
      <div className="sub">
        {loaded && !loadError ? products.length + " products in the catalogue" : "Loading…"} · edits are saved to the catalogue file
      </div>

      {toast ? <div className="toast">{toast}</div> : null}
      {error ? <div className="err">{error}</div> : null}
      {loadError ? <div className="err">Could not load products: {loadError}</div> : null}

      {mode === "list" ? (
        <>
          <div className="bar">
            <button type="button" onClick={startNew}>+ New product</button>
            <input
              style={{ width: 240 }}
              placeholder="Search name, ID, craft…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <select value={filterCat} onChange={(event) => setFilterCat(event.target.value)} style={{ width: 170 }}>
              <option value="all">All categories</option>
              {CATEGORIES.map((key) => (
                <option key={key} value={key}>
                  {(window.KE_CATEGORIES && window.KE_CATEGORIES[key] && window.KE_CATEGORIES[key].label) || key}
                </option>
              ))}
            </select>
            <Link className="btn ghost" to="/" style={{ textDecoration: "none", display: "inline-block" }}>
              View site ↗
            </Link>
          </div>

          <div className="card" style={{ padding: 0 }}>
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Craft</th>
                  <th>Price</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {visible.map((piece) => (
                  <tr key={piece.id}>
                    <td>
                      {piece.image && piece.image.src ? (
                        <img className="thumb" src={piece.image.src} alt="" loading="lazy" />
                      ) : (
                        <span className="thumb"></span>
                      )}
                    </td>
                    <td>
                      <div className="name">{piece.name}</div>
                      <div className="id">{piece.id}</div>
                    </td>
                    <td>{piece.category}</td>
                    <td>{piece.craft}</td>
                    <td className="price">{priceText(piece)}</td>
                    <td className="acts">
                      <button className="mini" type="button" onClick={() => startEdit(piece)}>Edit</button>
                      <button className="mini del" type="button" onClick={() => removePiece(piece)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {visible.length === 0 && (
                  <tr>
                    <td colSpan="6" style={{ color: "#999", padding: 24 }}>
                      No products match.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <form className="card" onSubmit={save}>
          <div className="bar" style={{ justifyContent: "space-between" }}>
            <strong style={{ fontSize: 17 }}>
              {editingId ? "Edit — " + editingId : "New product"}
            </strong>
            <span className="row">
              <button className="ghost" type="button" onClick={cancel} disabled={saving}>
                Cancel
              </button>
              <button type="submit" disabled={saving || uploading}>
                {saving ? "Saving…" : "Save product"}
              </button>
            </span>
          </div>

          <div className="grid">
            <div>
              <label>Name</label>
              <input
                value={form.name}
                onChange={(event) => setField("name", event.target.value)}
                onBlur={autoId}
                placeholder="Pure Pashmina Border Shawl"
                required
              />
            </div>
            <div>
              <label>ID {editingId ? "(locked)" : "(auto from name)"}</label>
              <input
                value={editingId || form.id}
                onChange={(event) => setField("id", event.target.value)}
                disabled={!!editingId}
                placeholder="pash-pure-pashmina-border-shawl"
              />
            </div>
            <div>
              <label>Short name</label>
              <input value={form.shortName} onChange={(event) => setField("shortName", event.target.value)} placeholder="shown on cards" />
            </div>
            <div>
              <label>Badge</label>
              <input value={form.badge} onChange={(event) => setField("badge", event.target.value)} placeholder="Kani, Sozni…" />
            </div>
            <div>
              <label>Category</label>
              <select value={form.category} onChange={(event) => setField("category", event.target.value)}>
                {CATEGORIES.map((key) => (
                  <option key={key} value={key}>
                    {(window.KE_CATEGORIES && window.KE_CATEGORIES[key] && window.KE_CATEGORIES[key].label) || key}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label>Craft</label>
              <input
                list="ke-crafts"
                value={form.craft}
                onChange={(event) => setField("craft", event.target.value)}
                placeholder="Kani, Sozni, Handloom…"
              />
              <datalist id="ke-crafts">
                {CRAFTS.map((craft) => (
                  <option key={craft} value={craft} />
                ))}
              </datalist>
            </div>
            <div>
              <label>Price (₹, blank = on request)</label>
              <input
                type="number"
                min="0"
                value={form.price}
                onChange={(event) => setField("price", event.target.value)}
                placeholder="24500"
              />
            </div>
            <div>
              <label>Meta line</label>
              <input value={form.meta} onChange={(event) => setField("meta", event.target.value)} placeholder="Kashmir, Kani weave" />
            </div>
            <div className="full">
              <label>Description</label>
              <textarea value={form.description} onChange={(event) => setField("description", event.target.value)} />
            </div>
            <div>
              <label>Details — one per line, “Key: Value”</label>
              <textarea
                value={form.details}
                onChange={(event) => setField("details", event.target.value)}
                placeholder={"Origin: Kashmir Valley\nWidth: 150 cm\nLength: 210 cm"}
              />
            </div>
            <div>
              <label>Variants (comma separated)</label>
              <textarea
                value={form.variants}
                onChange={(event) => setField("variants", event.target.value)}
                placeholder="Ivory Paisley, Mustard"
                style={{ minHeight: 60 }}
              />
              <label style={{ marginTop: 10 }}>Lead time</label>
              <input value={form.lead} onChange={(event) => setField("lead", event.target.value)} />
            </div>
            <div className="full row" style={{ gap: 18 }}>
              <label style={{ margin: 0, display: "flex", gap: 8, alignItems: "center", textTransform: "none", letterSpacing: 0, fontSize: 14, color: "#333" }}>
                <input
                  type="checkbox"
                  style={{ width: "auto" }}
                  checked={form.featured}
                  onChange={(event) => setField("featured", event.target.checked)}
                />
                Featured on home page
              </label>
            </div>

            <div className="full">
              <label>Main image</label>
              <div className="mainimg">
                {form.image.src ? <img src={form.image.src} alt="" /> : <div className="thumb" style={{ width: 120, height: 150 }}></div>}
                <div style={{ flex: 1 }}>
                  <div className="row">
                    <label style={{ margin: 0 }}>
                      <span className="btn ghost" style={{ display: "inline-block", cursor: "pointer" }}>
                        {uploading ? "Uploading…" : "Upload image"}
                      </span>
                      <input
                        type="file"
                        accept={IMAGE_EXTS}
                        style={{ display: "none" }}
                        disabled={uploading}
                        onChange={(event) => {
                          handleUpload(event.target.files[0], "main");
                          event.target.value = "";
                        }}
                      />
                    </label>
                    <span className="id">{form.image.src || "no image yet"}</span>
                  </div>
                  <div style={{ marginTop: 8 }}>
                    <label>Alt text</label>
                    <input value={form.image.alt} onChange={(event) => setField("image", { ...form.image, alt: event.target.value })} />
                  </div>
                </div>
              </div>
            </div>

            <div className="full">
              <label>Gallery ({form.gallery.length} extra images — first image above is the main shot)</label>
              <div className="gal">
                {form.gallery.map((entry, index) => (
                  <div className="galitem" key={entry.src + index}>
                    <button
                      className="rm"
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, gallery: prev.gallery.filter((_, i) => i !== index) }))
                      }
                    >
                      ✕
                    </button>
                    <img src={entry.src} alt="" />
                    <input
                      value={entry.alt}
                      placeholder="alt text"
                      onChange={(event) => {
                        const value = event.target.value;
                        setForm((prev) => ({
                          ...prev,
                          gallery: prev.gallery.map((item, i) => (i === index ? { ...item, alt: value } : item))
                        }));
                      }}
                    />
                  </div>
                ))}
                <div className="galitem">
                  <label style={{ margin: 0 }}>
                    <div
                      style={{
                        width: 96,
                        height: 120,
                        border: "1px dashed #bbb",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#999",
                        cursor: "pointer",
                        background: "#fafafa",
                        fontSize: 24
                      }}
                    >
                      +
                    </div>
                    <input
                      type="file"
                      accept={IMAGE_EXTS}
                      style={{ display: "none" }}
                      disabled={uploading}
                      onChange={(event) => {
                        handleUpload(event.target.files[0], "gallery");
                        event.target.value = "";
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="bar" style={{ marginTop: 20, justifyContent: "flex-end" }}>
            <button className="ghost" type="button" onClick={cancel} disabled={saving}>
              Cancel
            </button>
            <button type="submit" disabled={saving || uploading}>
              {saving ? "Saving…" : "Save product"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
