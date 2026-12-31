import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const WishlistContext = createContext(null);

function readList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch (error) {
    return [];
  }
}

function findPiece(id) {
  return (window.KE_PIECES || []).find(function (piece) {
    return piece.id === id;
  });
}

export function StoreProvider({ children }) {
  const [items, setItems] = useState(function () {
    return readList("ke_cart").map(function (entry) {
      return { id: entry.id, variant: entry.variant, qty: entry.qty, piece: findPiece(entry.id) };
    }).filter(function (entry) { return entry.piece; });
  });
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [ids, setIds] = useState(function () { return readList("ke_wishlist"); });

  useEffect(function () {
    localStorage.setItem("ke_cart", JSON.stringify(items.map(function (entry) {
      return { id: entry.id, variant: entry.variant, qty: entry.qty };
    })));
  }, [items]);

  useEffect(function () {
    localStorage.setItem("ke_wishlist", JSON.stringify(ids));
  }, [ids]);

  useEffect(function () {
    if (!toast) return undefined;
    const timer = setTimeout(function () { setToast(""); }, 2400);
    return function () { clearTimeout(timer); };
  }, [toast]);

  const cart = useMemo(function () {
    return {
      items: items,
      open: open,
      setOpen: setOpen,
      count: items.reduce(function (sum, entry) { return sum + entry.qty; }, 0),
      subtotal: items.reduce(function (sum, entry) {
        return sum + (entry.piece.price || 0) * entry.qty;
      }, 0),
      add: function (id, variant, qty) {
        const piece = findPiece(id);
        if (!piece) return;
        setItems(function (prev) {
          const existing = prev.find(function (entry) {
            return entry.id === id && entry.variant === variant;
          });
          if (existing) {
            return prev.map(function (entry) {
              return entry === existing
                ? Object.assign({}, entry, { qty: Math.min(99, entry.qty + qty) })
                : entry;
            });
          }
          return prev.concat([{ id: id, variant: variant, qty: qty, piece: piece }]);
        });
        setToast(piece.shortName + " added to your bag");
        setOpen(true);
      },
      remove: function (id, variant) {
        setItems(function (prev) {
          return prev.filter(function (entry) {
            return !(entry.id === id && entry.variant === variant);
          });
        });
      },
      setQty: function (id, variant, qty) {
        setItems(function (prev) {
          return prev.map(function (entry) {
            return entry.id === id && entry.variant === variant
              ? Object.assign({}, entry, { qty: Math.max(1, Math.min(99, qty)) })
              : entry;
          });
        });
      },
      clear: function () { setItems([]); },
      toast: toast
    };
  }, [items, open, toast]);

  const wishlist = useMemo(function () {
    return {
      ids: ids,
      count: ids.length,
      has: function (id) { return ids.indexOf(id) !== -1; },
      toggle: function (id) {
        setIds(function (prev) {
          return prev.indexOf(id) === -1 ? prev.concat([id]) : prev.filter(function (item) { return item !== id; });
        });
      }
    };
  }, [ids]);

  return (
    <CartContext.Provider value={cart}>
      <WishlistContext.Provider value={wishlist}>{children}</WishlistContext.Provider>
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}

export function useWishlist() {
  return useContext(WishlistContext);
}
