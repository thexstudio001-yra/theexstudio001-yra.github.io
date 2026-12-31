import { createRoot } from "react-dom/client";
import { HeroCardSpread } from "./hero-card-spread";

let mountedElement: HTMLElement | null = null;

function mountIfPresent() {
  const element = document.getElementById("hero-card-spread");
  if (!element || element === mountedElement) return;

  mountedElement = element;
  element.setAttribute("data-hero-card-spread-mounted", "true");
  createRoot(element).render(<HeroCardSpread />);
}

mountIfPresent();

const observer = new MutationObserver(() => {
  mountIfPresent();
});

if (document.body) {
  observer.observe(document.body, { childList: true, subtree: true });
}
