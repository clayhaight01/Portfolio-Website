// Liquid glass surfaces powered by Glisse (https://glisse.kelvinzhang.com).
// Glisse is a React library, so each glass surface gets a small React root
// rendering a <Glass> layer behind the element's existing HTML content.
import { createElement } from "https://esm.sh/react@19.3.1";
import { createRoot } from "https://esm.sh/react-dom@19.3.1/client?deps=react@19.3.1";
import { Glass } from "https://esm.sh/glisse@1.0.2?deps=react@19.3.1,react-dom@19.3.1";

// Elements that get the glass treatment
const SELECTOR = [
    "header nav",
    "footer nav",
    "main:not(.no-glass)",
    ".glass-card",
    ".project-card",
    ".timeline-dot"
].join(", ");

const roots = new Map(); // layer element -> React root

// The site is light themed, so keep Glisse from switching to its dark glass
if (!document.documentElement.dataset.theme) {
    document.documentElement.dataset.theme = "light";
}

function refreshGlass() {
    // Drop layers that were swapped out by SPA navigation or no longer apply
    roots.forEach((root, layer) => {
        const host = layer.parentElement;
        if (!layer.isConnected || !host || !host.matches(SELECTOR)) {
            root.unmount();
            layer.remove();
            if (host) host.classList.remove("has-glisse");
            roots.delete(layer);
        }
    });

    document.querySelectorAll(SELECTOR).forEach(host => {
        if (host.querySelector(":scope > .glisse-layer")) return;

        const layer = document.createElement("div");
        layer.className = "glisse-layer";
        layer.setAttribute("aria-hidden", "true");
        host.prepend(layer);
        host.classList.add("has-glisse");

        const root = createRoot(layer);
        root.render(createElement(Glass, { variant: "regular", className: "glisse-surface" }));
        roots.set(layer, root);
    });
}

window.refreshGlass = refreshGlass;
refreshGlass();
