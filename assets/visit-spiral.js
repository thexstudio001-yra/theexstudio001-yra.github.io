// src/visit-spiral.js
var e = "/theexstudio001-yra.github.io/assets/img", t = [
	{
		src: `${e}/shawl-hero-400.webp`,
		alt: "Kani pashmina shawl with paisley and floral motifs"
	},
	{
		src: `${e}/pure-pashmina-border-shawl-3-400.webp`,
		alt: "Gold pashmina shawl with blue and pink border embroidery"
	},
	{
		src: `${e}/pure-pashmina-floral-1-400.webp`,
		alt: "Blue pure pashmina shawl with all-over floral embroidery"
	},
	{
		src: `${e}/handwoven-pashmina-400.webp`,
		alt: "Close-up of handwoven pashmina twill weave and fringe"
	},
	{
		src: `${e}/kani-ivory-paisley-3-400.webp`,
		alt: "Ivory Kani pashmina shawl with woven paisley detail"
	},
	{
		src: `${e}/pashmina-jali-red-1-400.webp`,
		alt: "Red and black pashmina jali shawl with floral border"
	}
], n = {
	speed: .55,
	direction: "up",
	animationMode: "auto",
	radius: 170,
	cardWidth: 100,
	cardHeight: 100,
	verticalSpacing: 60,
	perspective: 1e3,
	cardsPerTurn: 7,
	rotation: 0,
	cardTilt: 0,
	cardRadius: 10,
	centerScale: 1.2,
	edgeFade: .3,
	edgeBlur: 6,
	pauseOnHover: !0,
	imageFit: "cover",
	grayscale: 1
}, r = {
	...n,
	radius: 112,
	cardWidth: 88,
	cardHeight: 88,
	verticalSpacing: 50,
	perspective: 900,
	centerScale: 1.16,
	edgeFade: .34,
	edgeBlur: 5
}, i = (e, t, n) => Math.min(Math.max(e, t), n), a = (e, t) => (e % t + t) % t, o = (e, t, n) => {
	let r = i((n - e) / (t - e || 1), 0, 1);
	return r * r * (3 - 2 * r);
};
function s() {
	let e = document.getElementById("visit-spiral-root");
	e && e.getAttribute("data-visit-spiral-mounted") !== "true" && (e.setAttribute("data-visit-spiral-mounted", "true"), function(e) {
		let s = window.matchMedia("(prefers-reduced-motion: reduce)"), c = document.createElement("div");
		c.className = "infinite-spiral";
		let l = document.createElement("div");
		l.className = "infinite-spiral__stage", l.setAttribute("role", "list"), l.setAttribute("aria-label", "Infinite spiral gallery of handwoven Kashmiri shawls");
		let u = t.map((e, t) => {
			let n = document.createElement("div");
			n.className = "infinite-spiral__item", n.setAttribute("role", "listitem"), n.setAttribute("aria-label", e.alt);
			let r = document.createElement("img");
			return r.className = "infinite-spiral__image", r.src = e.src, r.alt = e.alt, r.loading = t < 6 ? "eager" : "lazy", r.decoding = "async", r.draggable = !1, n.appendChild(r), l.appendChild(n), {
				card: n,
				img: r
			};
		});
		c.appendChild(l), e.appendChild(c);
		let d = n, f = null, p = {
			width: 1,
			height: 1
		}, m = (e) => {
			f !== e && (f = e, d = { ...e ? r : n }, c.style.perspective = `${d.perspective}px`, c.style.setProperty("--infinite-spiral-card-width", `${d.cardWidth}px`), c.style.setProperty("--infinite-spiral-card-height", `${d.cardHeight}px`), c.style.setProperty("--infinite-spiral-card-radius", `${d.cardRadius}px`), c.style.cursor = "default", c.style.touchAction = "auto", c.style.userSelect = "auto", u.forEach(({ card: e, img: t }) => {
				e.style.width = `${d.cardWidth}px`, e.style.height = `${d.cardHeight}px`, e.style.borderRadius = `${d.cardRadius}px`, t.style.width = `${d.cardWidth}px`, t.style.height = `${d.cardHeight}px`, t.style.maxWidth = "none", t.style.maxHeight = "none", t.style.objectFit = d.imageFit, t.style.filter = `grayscale(${i(d.grayscale, 0, 1)})`;
			}));
		}, h = () => {
			let t = e.getBoundingClientRect();
			p = {
				width: Math.max(t.width, 1),
				height: Math.max(t.height, 1)
			}, m(p.width < 480);
		};
		h(), typeof ResizeObserver < "u" ? new ResizeObserver(h).observe(e) : window.addEventListener("resize", h, { passive: !0 });
		let g = !0;
		typeof IntersectionObserver < "u" && new IntersectionObserver(([e]) => {
			g = e.isIntersecting;
		}, { threshold: .02 }).observe(c);
		let _ = !1;
		c.addEventListener("mouseenter", () => {
			_ = !0;
		}), c.addEventListener("mouseleave", () => {
			_ = !1;
		});
		let v = 0, y = 0, b = 0, x = performance.now(), S = (e) => {
			let t = Math.min((e - x) / 1e3, .05);
			x = e;
			let n = d.animationMode === "auto" || d.animationMode === "all", r = d.pauseOnHover && _, c = d.direction === "down" ? -1 : 1, l = n && g && !s.matches && !r ? d.speed * c : 0, f = 1 - Math.exp(-t * 7);
			b += (l - b) * f, y += b * t;
			let m = 1 - Math.exp(-t * 11);
			v += (y - v) * m;
			let h = u.length, C = h / 2, w = p.width, T = p.height, E = Math.min(1, w / (d.cardWidth * 2.8), T / (d.cardHeight * 2.35)), D = Math.min(d.radius, Math.max(72, w * .36)) * E, O = i(1 - d.edgeFade, 0, .98), k = Math.max(d.cardsPerTurn, 1);
			u.forEach(({ card: e }, t) => {
				let n = t - v;
				n = a(n + C, h) - C;
				let r = Math.min(Math.abs(n) / Math.max(C, 1), 1), s = 1 - o(O, 1, r), c = 1 - Math.min(Math.abs(n) / Math.max(k * .65, 1), 1), l = (1 + (d.centerScale - 1) * c) * E, u = (360 / k * n + d.rotation) * Math.PI / 180, f = Math.sin(u) * D, p = Math.cos(u) * D, m = l * i(d.perspective / Math.max(d.perspective - p, 1), .72, 1.45), g = (p / Math.max(D, 1) + 1) / 2, _ = d.edgeBlur * o(.35, 1, r);
				e.style.transform = `translate(-50%, -50%) translate3d(${f.toFixed(2)}px, ${(n * d.verticalSpacing * E).toFixed(2)}px, 0) rotateZ(${d.cardTilt}deg) scale(${m.toFixed(4)})`, e.style.opacity = s.toFixed(3), e.style.filter = _ > .01 ? `blur(${_.toFixed(2)}px)` : "none", e.style.zIndex = String(Math.round(g * 1e5) + t), e.style.pointerEvents = s > .25 ? "auto" : "none";
			}), requestAnimationFrame(S);
		};
		requestAnimationFrame(S), e.setAttribute("data-visit-spiral-ready", "true"), c.setAttribute("data-animation-mode", d.animationMode);
	}(e));
}
s(), document.body ? new MutationObserver(s).observe(document.body, {
	childList: !0,
	subtree: !0
}) : window.addEventListener("DOMContentLoaded", s, { once: !0 });
