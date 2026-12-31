import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import "./hero-card-spread.css";

type ShawlCard = {
  name: string;
  image: string;
  alt: string;
  href: string;
};

type FanPreset = {
  W: number;
  H: number;
  R: number;
  canvasW: number;
  canvasH: number;
  pivotX: number;
  pivotY: number;
  restArc: number;
  openArc: number;
  lift: number;
  activeScale: number;
  push: number;
  pushReach: number;
};

const BASE = "/theexstudio001-yra.github.io";
const COLLECTION = `${BASE}/collection?craft=pashmina`;

const CARDS: ShawlCard[] = [
  {
    name: "Royal Blue Pashmina, Gold Floral",
    image: `${BASE}/assets/img/hero-blue-gold-1-800.webp`,
    alt: "Royal blue pashmina with gold floral embroidery on a mannequin.",
    href: COLLECTION,
  },
  {
    name: "Semi Pashmina Shawl, Ivory Paisley",
    image: `${BASE}/assets/img/semi-pashmina-ivory-1-800.webp`,
    alt: "Ivory and soft pink semi pashmina shawl with paisley motifs on a mannequin.",
    href: `${BASE}/product/pash-semi-ivory-paisley/`,
  },
  {
    name: "Ivory Paisley Pashmina",
    image: `${BASE}/assets/img/hero-paisley-1-800.webp`,
    alt: "Ivory pashmina with soft pink and orange paisley motifs on a mannequin.",
    href: COLLECTION,
  },
  {
    name: "Floral Embroidered Shawl, Maroon",
    image: `${BASE}/assets/img/hero-floral-shawl-800.webp`,
    alt: "Deep red shawl with blue, pink and gold floral embroidery on a mannequin.",
    href: COLLECTION,
  },
  {
    name: "Rose Ombre Pashmina",
    image: `${BASE}/assets/img/hero-ombre-1-800.webp`,
    alt: "White to pink ombre soft pashmina shawl on a mannequin.",
    href: COLLECTION,
  },
  {
    name: "Royal Blue Kani Pashmina",
    image: `${BASE}/assets/img/kani-blue-1-800.webp`,
    alt: "Royal blue Kani pashmina with gold floral embroidery on a mannequin.",
    href: COLLECTION,
  },
  {
    name: "Pink Jamawar Shawl",
    image: `${BASE}/assets/img/jamawar-shawl-2-800.webp`,
    alt: "Pink Jamawar shawl with an all-over paisley weave on a mannequin.",
    href: `${BASE}/product/pash-jamawar-shawl/`,
  },
];

const DESKTOP: FanPreset = {
  W: 168,
  H: 224,
  R: 260,
  canvasW: 724,
  canvasH: 398,
  pivotX: 362,
  pivotY: 418,
  restArc: 58,
  openArc: 98,
  lift: 28,
  activeScale: 1.07,
  push: 6,
  pushReach: 2,
};

const COMPACT: FanPreset = {
  W: 150,
  H: 200,
  R: 220,
  canvasW: 632,
  canvasH: 354,
  pivotX: 316,
  pivotY: 360,
  restArc: 72,
  openArc: 100,
  lift: 22,
  activeScale: 1.05,
  push: 4.5,
  pushReach: 2,
};

const COMPACT_BREAKPOINT = 560;
const DEAL_ARC = 18;
const DEAL_RADIUS_INSET = 44;
const DEAL_SCALE = 0.8;
const DEAL_STAGGER_MS = 62;
const DEAL_SETTLE_MS = 1280;
const DEMO_INDEX = 3;
const DEMO_FIRST_DELAY_MS = 700;
const DEMO_SHOW_MS = 1500;
const DEMO_HOLD_MS = 4200;

function prefersReducedMotion() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getPose(
  index: number,
  active: number | null,
  arc: number,
  preset: FanPreset,
  count: number,
) {
  let angle = -arc / 2 + (index * arc) / Math.max(1, count - 1);

  if (active !== null && active !== index) {
    const delta = index - active;
    const distance = Math.abs(delta);
    if (distance <= preset.pushReach) {
      angle +=
        Math.sign(delta) *
        preset.push *
        (1 - (distance - 1) / preset.pushReach);
    }
  }

  const isActive = active === index;
  const radius = preset.R + (isActive ? preset.lift : 0);
  const scale = isActive ? preset.activeScale : 1;
  const rad = (angle * Math.PI) / 180;
  const cx = radius * Math.sin(rad);
  const cy = -radius * Math.cos(rad);
  const x = preset.pivotX + cx - preset.W / 2;
  const y = preset.pivotY + cy - preset.H / 2;
  const center = (count - 1) / 2;

  return {
    transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${angle.toFixed(2)}deg) scale(${scale})`,
    zIndex: isActive ? 40 : count - Math.ceil(Math.abs(index - center)),
  };
}

function getDealPose(index: number, preset: FanPreset, count: number) {
  const angle = -DEAL_ARC / 2 + (index * DEAL_ARC) / Math.max(1, count - 1);
  const radius = preset.R - DEAL_RADIUS_INSET;
  const rad = (angle * Math.PI) / 180;
  const cx = radius * Math.sin(rad);
  const cy = -radius * Math.cos(rad);
  const x = preset.pivotX + cx - preset.W / 2;
  const y = preset.pivotY + cy - preset.H / 2;
  const center = (count - 1) / 2;

  return {
    transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${angle.toFixed(2)}deg) scale(${DEAL_SCALE})`,
    zIndex: count - Math.ceil(Math.abs(index - center)),
  };
}

export function HeroCardSpread() {
  const rootRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [width, setWidth] = useState(0);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [finePointer, setFinePointer] = useState<boolean>(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return false;
    }
    return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  });
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    prefersReducedMotion(),
  );
  const [introDone, setIntroDone] = useState<boolean>(
    () => typeof document === "undefined" || !document.getElementById("ke-intro"),
  );
  const [dealt, setDealt] = useState<boolean>(() => prefersReducedMotion());
  const [entering, setEntering] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const [demoActive, setDemoActive] = useState(false);
  const [inView, setInView] = useState(true);

  useLayoutEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const measure = () => {
      const next = Math.round(node.getBoundingClientRect().width);
      setWidth((current) => (current === next ? current : next));
    };

    measure();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (introDone) return;
    const checkIntro = () => {
      if (!document.getElementById("ke-intro")) setIntroDone(true);
    };
    checkIntro();
    const observer = new MutationObserver(checkIntro);
    observer.observe(document.body, { childList: true });
    return () => observer.disconnect();
  }, [introDone]);

  useEffect(() => {
    if (!introDone || dealt) return;
    if (reducedMotion) {
      setDealt(true);
      return;
    }

    let firstFrame = 0;
    let secondFrame = 0;
    firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        setEntering(true);
        setDealt(true);
      });
    });
    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, [dealt, introDone, reducedMotion]);

  useEffect(() => {
    if (!entering) return;
    const timeout = window.setTimeout(() => setEntering(false), DEAL_SETTLE_MS);
    return () => window.clearTimeout(timeout);
  }, [entering]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const isCompact = width > 0 && width < COMPACT_BREAKPOINT;
  const autoDemoReady =
    dealt &&
    !entering &&
    finePointer &&
    !isCompact &&
    !reducedMotion &&
    !interacted &&
    inView;

  useEffect(() => {
    if (!autoDemoReady) {
      setDemoActive(false);
      return;
    }

    let cancelled = false;
    let showTimer = 0;
    let hideTimer = 0;

    const scheduleShow = (delay: number) => {
      showTimer = window.setTimeout(() => {
        if (cancelled) return;
        if (document.visibilityState === "hidden") {
          scheduleShow(1200);
          return;
        }
        setDemoActive(true);
        hideTimer = window.setTimeout(() => {
          if (cancelled) return;
          setDemoActive(false);
          scheduleShow(DEMO_HOLD_MS);
        }, DEMO_SHOW_MS);
      }, delay);
    };

    scheduleShow(DEMO_FIRST_DELAY_MS);
    return () => {
      cancelled = true;
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [autoDemoReady]);

  const preset = isCompact ? COMPACT : DESKTOP;
  const scale = width > 0 ? Math.min(1, width / preset.canvasW) : 1;
  const expanded = !finePointer || isCompact || open || demoActive;
  const effectiveActive = active ?? (demoActive ? DEMO_INDEX : null);
  const arc = expanded ? preset.openArc : preset.restArc;
  const containerHeight = Math.round(preset.canvasH * scale);

  const claimInteraction = () => {
    setInteracted(true);
    setDemoActive(false);
  };

  const onRootPointerEnter = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    claimInteraction();
    setOpen(true);
  };

  const onRootPointerLeave = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch") {
      setOpen(false);
      setActive(null);
    }
  };

  const onRootBlur = (event: ReactFocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setOpen(false);
      setActive(null);
    }
  };

  const onCardKeyDown = (
    event: ReactKeyboardEvent<HTMLAnchorElement>,
    index: number,
  ) => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % CARDS.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + CARDS.length) % CARDS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = CARDS.length - 1;
    else return;

    event.preventDefault();
    claimInteraction();
    cardRefs.current[next]?.focus();
  };

  return (
    <div
      ref={rootRef}
      className="hero-card-spread"
      style={{ height: `${containerHeight}px` }}
      role="group"
      aria-label="Featured handwoven shawls"
      data-open={expanded ? "true" : "false"}
      data-active={effectiveActive === null ? "" : String(effectiveActive)}
      data-dealing={entering ? "true" : "false"}
      data-demo={demoActive ? "true" : "false"}
      onPointerEnter={onRootPointerEnter}
      onPointerLeave={onRootPointerLeave}
      onBlur={onRootBlur}
    >
      <span className="hcs-sr">
        Use the left and right arrow keys to move between the shawls.
      </span>

      <div
        className="hcs-stage"
        aria-hidden="false"
        style={{
          width: `${preset.canvasW}px`,
          height: `${preset.canvasH}px`,
          transform: `translateX(-50%) scale(${scale})`,
        }}
      >
        {CARDS.map((card, index) => {
          const pose = dealt
            ? getPose(index, effectiveActive, arc, preset, CARDS.length)
            : getDealPose(index, preset, CARDS.length);
          const isActive = effectiveActive === index;
          const isDimmed = effectiveActive !== null && !isActive;

          return (
            <a
              key={card.name}
              ref={(element) => {
                cardRefs.current[index] = element;
              }}
              className={`hcs-card${isActive ? " is-active" : ""}${
                isDimmed ? " is-dimmed" : ""
              }`}
              href={card.href}
              aria-label={`Explore ${card.name}`}
              draggable={false}
              style={{
                width: `${preset.W}px`,
                height: `${preset.H}px`,
                transform: pose.transform,
                zIndex: pose.zIndex,
                opacity: dealt ? undefined : 0,
                transitionDelay: entering
                  ? `${index * DEAL_STAGGER_MS}ms`
                  : undefined,
              }}
              onPointerEnter={() => {
                claimInteraction();
                if (finePointer) setOpen(true);
                setActive(index);
              }}
              onFocus={() => {
                claimInteraction();
                setOpen(true);
                setActive(index);
              }}
              onKeyDown={(event) => onCardKeyDown(event, index)}
            >
              <img
                src={card.image}
                alt={card.alt}
                width={800}
                height={1067}
                loading="eager"
                decoding="async"
                draggable={false}
              />
            </a>
          );
        })}
      </div>
    </div>
  );
}

export default HeroCardSpread;
