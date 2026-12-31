import products from "./products.json";

window.KE_IMAGES = {
  shawl: {
    src: "assets/opt/shawl.webp",
    alt: "A mid-19th-century Kashmir shawl with a central medallion and a woven paisley border."
  },
  shawlHero: {
    src: "assets/opt/shawl-hero.webp",
    alt: "A Kashmir shawl with an intricate multicolour paisley border, photographed flat."
  },
  motif: {
    src: "assets/opt/motif.webp",
    alt: "A study of a turquoise paisley motif from a Kashmir shawl."
  },
  pashminaBoteh: {
    src: "assets/opt/pashmina-boteh.webp",
    alt: "Dense floral embroidery in green, pink and gold on a black pashmina shawl."
  },
  embroidered: {
    src: "assets/opt/embroidered-pashmina.webp",
    alt: "An embroidered pashmina shawl in pale ivory with fine floral borders."
  },
  handwoven: {
    src: "assets/opt/handwoven-pashmina.webp",
    alt: "Close-up of a natural undyed handwoven pashmina shawl and its fringe."
  },
  millefleur: {
    src: "assets/opt/millefleur-carpet.webp",
    alt: "A hand-knotted carpet with a dark field and a dense millefleur floral border."
  },
  durbar: {
    src: "assets/opt/durbar-carpet.webp",
    alt: "A long Kashmir Durbar carpet in indigo and gold with repeating floral medallions."
  },
  woolen: {
    src: "assets/opt/woolen-carpet.webp",
    alt: "A woolen carpet with a deep crimson field covered in small flowers."
  },
  boxes: {
    src: "assets/opt/papier-mache-boxes.webp",
    alt: "Three hand-painted papier-mâché boxes with floral and bird motifs."
  },
  woodcarving: {
    src: "assets/opt/woodcarving.webp",
    alt: "Kashmiri walnut wood carving and papier-mâché objects on display."
  },
  weaver: {
    src: "assets/opt/weaver-painting.webp",
    alt: "A 19th-century painting of a shawl weaver's workshop with men at looms."
  },
  colonnade: {
    src: "assets/opt/spencer-colonnade.webp",
    alt: "The Gothic colonnade inside Spencer Plaza, Chennai."
  },
  exterior: {
    src: "assets/opt/spencer-exterior.webp",
    alt: "The exterior of Spencer Plaza on Anna Salai, Chennai."
  }
};

window.KE_CATEGORIES = {
  all: {
    label: "All pieces",
    title: "The collection",
    lede: "Pashmina, carpets and small objects, chosen at the counter in Spencer Plaza.",
    filters: []
  },
  pashmina: {
    label: "Pashmina",
    title: "The pashmina counter",
    lede: "Shawls and wraps woven in the Valley, chosen for the light in Chennai.",
    filters: ["Kani", "Sozni", "Handloom", "Embroidery", "Jamawar", "Kalamkari"]
  },
  carpets: {
    label: "Carpets",
    title: "The carpet room",
    lede: "Hand-knotted carpets in silk and wool, one knot at a time.",
    filters: ["Silk", "Wool"]
  },
  objects: {
    label: "Objects",
    title: "Small objects, fine detail",
    lede: "Papier-mâché and carved walnut for the shelf and the desk.",
    filters: ["Papier-mâché", "Walnut"]
  },
  neckscarf: {
    label: "Neck Scarves",
    title: "The neck scarf counter",
    lede: "Soft wool scarves in different colours, knotted at the neck.",
    filters: ["Wool"]
  }
};


window.KE_PIECES = products;

window.KE_formatPrice = function (price) {
  if (price === null || price === undefined) {
    return "Price on request";
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(price);
};

window.KE_getPiece = function (id) {
  return window.KE_PIECES.find(function (piece) {
    return piece.id === id;
  });
};

(function () {
  function abs(src) {
    return typeof src === "string" && src.charAt(0) !== "/" ? "/" + src : src;
  }
  (window.KE_PIECES || []).forEach(function (piece) {
    if (piece.image) piece.image.src = abs(piece.image.src);
    (piece.gallery || []).forEach(function (entry) { entry.src = abs(entry.src); });
  });
  var images = window.KE_IMAGES || {};
  Object.keys(images).forEach(function (key) {
    var value = images[key];
    if (typeof value === "string") images[key] = abs(value);
    else if (value && typeof value.src === "string") value.src = abs(value.src);
  });
})();
