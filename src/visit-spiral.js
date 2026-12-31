import "./visit-spiral.css";

const IMG = "/theexstudio001-yra.github.io/assets/img";

const IMAGES = [
  {
    src: `${IMG}/shawl-hero-400.webp`,
    alt: "Kani pashmina shawl with paisley and floral motifs",
  },
  {
    src: `${IMG}/pure-pashmina-border-shawl-3-400.webp`,
    alt: "Gold pashmina shawl with blue and pink border embroidery",
  },
  {
    src: `${IMG}/pure-pashmina-floral-1-400.webp`,
    alt: "Blue pure pashmina shawl with all-over floral embroidery",
  },
  {
    src: `${IMG}/handwoven-pashmina-400.webp`,
    alt: "Close-up of handwoven pashmina twill weave and fringe",
  },
  {
    src: `${IMG}/kani-ivory-paisley-3-400.webp`,
    alt: "Ivory Kani pashmina shawl with woven paisley detail",
  },
  {
    src: `${IMG}/pashmina-jali-red-1-400.webp`,
    alt: "Red and black pashmina jali shawl with floral border",
  },
];

const DEFAULT_OPTIONS = {
  speed: 0.55,
  direction: "up",
  animationMode: "auto",
  radius: 170,
  cardWidth: 100,
  cardHeight: 100,
  verticalSpacing: 44,
  perspective: 1000,
  cardsPerTurn: 7,
  rotation: 0,
  cardTilt: 0,
  cardRadius: 10,
  centerScale: 1.2,
  edgeFade: 0.3,
  edgeBlur: 6,
  pauseOnHover: true,
  imageFit: "cover",
  grayscale: 1,
};

const COMPACT_OPTIONS = {
  ...DEFAULT_OPTIONS,
  radius: 112,
  cardWidth: 88,
  cardHeight: 88,
  verticalSpacing: 40,
  perspective: 900,
  centerScale: 1.16,
  edgeFade: 0.34,
  edgeBlur: 5,
};

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
const modulo = (value, divisor) => ((value % divisor) + divisor) % divisor;
const smoothstep = (min, max, value) => {
  const x = clamp((value - min) / (max - min || 1), 0, 1);
  return x * x * (3 - 2 * x);
};

function createInfiniteSpiral(mount) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const root = document.createElement("div");
  root.className = "infinite-spiral";

  const stage = document.createElement("div");
  stage.className = "infinite-spiral__stage";
  stage.setAttribute("role", "list");
  stage.setAttribute("aria-label", "Infinite spiral gallery of handwoven Kashmiri shawls");

  const cards = IMAGES.map((item, index) => {
    const card = document.createElement("div");
    card.className = "infinite-spiral__item";
    card.setAttribute("role", "listitem");
    card.setAttribute("aria-label", item.alt);

    const img = document.createElement("img");
    img.className = "infinite-spiral__image";
    img.src = item.src;
    img.alt = item.alt;
    img.loading = index < 6 ? "eager" : "lazy";
    img.decoding = "async";
    img.draggable = false;

    card.appendChild(img);
    stage.appendChild(card);
    return { card, img };
  });

  root.appendChild(stage);
  mount.appendChild(root);

  let options = DEFAULT_OPTIONS;
  let compactMode = null;
  let bounds = { width: 1, height: 1 };

  const applyOptions = (compact) => {
    if (compactMode === compact) return;
    compactMode = compact;
    options = { ...(compact ? COMPACT_OPTIONS : DEFAULT_OPTIONS) };
    root.style.perspective = `${options.perspective}px`;
    root.style.setProperty("--infinite-spiral-card-width", `${options.cardWidth}px`);
    root.style.setProperty("--infinite-spiral-card-height", `${options.cardHeight}px`);
    root.style.setProperty("--infinite-spiral-card-radius", `${options.cardRadius}px`);
    root.style.cursor = "default";
    root.style.touchAction = "auto";
    root.style.userSelect = "auto";

    cards.forEach(({ card, img }) => {
      card.style.width = `${options.cardWidth}px`;
      card.style.height = `${options.cardHeight}px`;
      card.style.borderRadius = `${options.cardRadius}px`;
      img.style.width = `${options.cardWidth}px`;
      img.style.height = `${options.cardHeight}px`;
      img.style.maxWidth = "none";
      img.style.maxHeight = "none";
      img.style.objectFit = options.imageFit;
      img.style.filter = `grayscale(${clamp(options.grayscale, 0, 1)})`;
    });
  };

  const measure = () => {
    const rect = mount.getBoundingClientRect();
    bounds = { width: Math.max(rect.width, 1), height: Math.max(rect.height, 1) };
    applyOptions(bounds.width < 480);
  };
  measure();

  if (typeof ResizeObserver !== "undefined") {
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(mount);
  } else {
    window.addEventListener("resize", measure, { passive: true });
  }

  let visible = true;
  if (typeof IntersectionObserver !== "undefined") {
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(root);
  }

  let hovered = false;
  root.addEventListener("mouseenter", () => {
    hovered = true;
  });
  root.addEventListener("mouseleave", () => {
    hovered = false;
  });

  let progress = 0;
  let targetProgress = 0;
  let autoSpeed = 0;
  let previousTime = performance.now();

  const render = (time) => {
    const delta = Math.min((time - previousTime) / 1000, 0.05);
    previousTime = time;

    const autoEnabled = options.animationMode === "auto" || options.animationMode === "all";
    const motionPaused = options.pauseOnHover && hovered;
    const directionMultiplier = options.direction === "down" ? -1 : 1;
    const desiredAutoSpeed =
      autoEnabled && visible && !reducedMotion.matches && !motionPaused
        ? options.speed * directionMultiplier
        : 0;
    const speedBlend = 1 - Math.exp(-delta * 7);
    autoSpeed += (desiredAutoSpeed - autoSpeed) * speedBlend;
    targetProgress += autoSpeed * delta;

    const followBlend = 1 - Math.exp(-delta * 11);
    progress += (targetProgress - progress) * followBlend;

    const count = cards.length;
    const half = count / 2;
    const width = bounds.width;
    const height = bounds.height;
    const fit = Math.min(
      1,
      width / (options.cardWidth * 2.8),
      height / (options.cardHeight * 2.35)
    );
    const responsiveRadius = Math.min(options.radius, Math.max(72, width * 0.36)) * fit;
    const fadeStart = clamp(1 - options.edgeFade, 0, 0.98);
    const turnSize = Math.max(options.cardsPerTurn, 1);

    cards.forEach(({ card }, index) => {
      let offset = index - progress;
      offset = modulo(offset + half, count) - half;

      const edge = Math.min(Math.abs(offset) / Math.max(half, 1), 1);
      const opacity = 1 - smoothstep(fadeStart, 1, edge);
      const focus = 1 - Math.min(Math.abs(offset) / Math.max(turnSize * 0.65, 1), 1);
      const scale = (1 + (options.centerScale - 1) * focus) * fit;
      const angle = offset * (360 / turnSize) + options.rotation;
      const angleRadians = (angle * Math.PI) / 180;
      const x = Math.sin(angleRadians) * responsiveRadius;
      const z = Math.cos(angleRadians) * responsiveRadius;
      const depthScale = clamp(
        options.perspective / Math.max(options.perspective - z, 1),
        0.72,
        1.45
      );
      const visualScale = scale * depthScale;
      const depth = (z / Math.max(responsiveRadius, 1) + 1) / 2;
      const blur = options.edgeBlur * smoothstep(0.35, 1, edge);

      card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, ${(
        offset *
        options.verticalSpacing *
        fit
      ).toFixed(2)}px, 0) rotateZ(${options.cardTilt}deg) scale(${visualScale.toFixed(4)})`;
      card.style.opacity = opacity.toFixed(3);
      card.style.filter = blur > 0.01 ? `blur(${blur.toFixed(2)}px)` : "none";
      card.style.zIndex = String(Math.round(depth * 100000) + index);
      card.style.pointerEvents = opacity > 0.25 ? "auto" : "none";
    });

    requestAnimationFrame(render);
  };

  requestAnimationFrame(render);
  mount.setAttribute("data-visit-spiral-ready", "true");
  root.setAttribute("data-animation-mode", options.animationMode);
}

function mountVisitSpiral() {
  const mount = document.getElementById("visit-spiral-root");
  if (!mount || mount.getAttribute("data-visit-spiral-mounted") === "true") return;

  mount.setAttribute("data-visit-spiral-mounted", "true");
  createInfiniteSpiral(mount);
}

mountVisitSpiral();

if (document.body) {
  const observer = new MutationObserver(mountVisitSpiral);
  observer.observe(document.body, { childList: true, subtree: true });
} else {
  window.addEventListener("DOMContentLoaded", mountVisitSpiral, { once: true });
}
