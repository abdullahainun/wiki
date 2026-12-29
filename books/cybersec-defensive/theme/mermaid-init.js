(function () {
  const DARK_THEMES = ["coal", "navy", "ayu"];

  function isDarkTheme() {
    const html = document.documentElement;
    return DARK_THEMES.some((t) => html.classList.contains(t));
  }

  function prepareMermaidBlocks() {
    const codeBlocks = document.querySelectorAll("pre > code.language-mermaid");
    const containers = [];

    codeBlocks.forEach((code) => {
      const pre = code.parentElement;
      const src = code.textContent.trim();
      const wrapper = document.createElement("div");
      wrapper.className = "mermaid-wrapper";

      const div = document.createElement("div");
      div.className = "mermaid";
      div.setAttribute("data-mermaid-src", src);
      div.textContent = src;

      wrapper.appendChild(div);
      pre.replaceWith(wrapper);
      containers.push(div);
    });

    return containers;
  }

  function renderAll(containers) {
    if (!window.mermaid || containers.length === 0) return;

    const theme = isDarkTheme() ? "dark" : "default";
    window.mermaid.initialize({
      startOnLoad: false,
      theme: theme,
      look: "handDrawn",
      handDrawnSeed: 42,
      securityLevel: "loose",
      themeVariables: {
        fontFamily: '"Excalifont", "Shantell Sans", cursive, sans-serif',
      },
      flowchart: {
        useMaxWidth: true,
        htmlLabels: true,
        curve: "basis",
      },
    });

    containers.forEach((el) => {
      el.removeAttribute("data-processed");
      el.textContent = el.getAttribute("data-mermaid-src") || "";
    });

    window.mermaid.run({ nodes: containers });
  }

  function injectPortalBacklink() {
    if (document.querySelector(".portal-backlink")) return;
    const rightButtons = document.querySelector(".right-buttons");
    if (!rightButtons) return;

    const link = document.createElement("a");
    link.className = "portal-backlink";
    link.href = "/";
    link.title = "Kembali ke Portal wiki.ainun.dev";
    link.setAttribute("aria-label", "Kembali ke Portal wiki.ainun.dev");
    link.innerHTML = '<span>&larr;</span><span>Portal</span><span class="portal-label-domain">&nbsp;/ wiki</span>';

    rightButtons.insertBefore(link, rightButtons.firstChild);
  }

  function init() {
    injectPortalBacklink();

    const containers = prepareMermaidBlocks();
    if (containers.length === 0) return;

    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js";
    script.onload = function () {
      let lastDark = isDarkTheme();
      const startRender = () => renderAll(containers);

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(startRender);
      } else {
        startRender();
      }

      const observer = new MutationObserver(() => {
        const nowDark = isDarkTheme();
        if (nowDark !== lastDark) {
          lastDark = nowDark;
          renderAll(containers);
        }
      });

      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });
    };
    document.head.appendChild(script);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
