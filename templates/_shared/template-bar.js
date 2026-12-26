/* Motion Craft — Shared Floating Template Chrome & Prompt Inspector */
export function initTemplateBar({
  slug = "",
  title = "Motion Craft Template",
  theme = "dark",
  skill = "design-blueprint-first",
  promptUrl = "./PROMPT.md",
  promptText = "",
} = {}) {
  if (document.querySelector(".mc-bar")) return;

  let cachedPrompt = promptText || "";
  let toastTimer = null;

  const ensureToast = () => {
    let t = document.querySelector(".mc-toast");
    if (!t) {
      t = document.createElement("div");
      t.className = "mc-toast";
      t.setAttribute("role", "status");
      t.setAttribute("aria-live", "polite");
      document.body.appendChild(t);
    }
    return t;
  };

  const showToast = (msg) => {
    const t = ensureToast();
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-visible"), 2200);
  };

  const loadPrompt = async () => {
    if (cachedPrompt) return cachedPrompt;
    try {
      const res = await fetch(promptUrl, { cache: "no-store" });
      if (res.ok) {
        cachedPrompt = await res.text();
        return cachedPrompt;
      }
    } catch {
      // Fallback below
    }
    cachedPrompt = `Build an original studio-grade web template inspired by "${title}" (Motion Craft · ${slug}).\nUse zero-cost commercial engines only (GSAP 3.13+, Lenis, Canvas 2D / WebGL2, native CSS), GPU-only transforms, DPR <= 2, IntersectionObserver pausing, and prefers-reduced-motion: reduce support.`;
    return cachedPrompt;
  };

  const copyPrompt = async () => {
    const text = await loadPrompt();
    try {
      await navigator.clipboard.writeText(text);
      showToast("AI Prompt copied for Antigravity / Claude / Codex / Grok Build");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("AI Prompt copied");
    }
  };

  const bar = document.createElement("aside");
  bar.className = "mc-bar";
  bar.dataset.barTheme = theme === "light" ? "light" : "dark";
  bar.setAttribute("aria-label", "Motion Craft template controls");
  bar.innerHTML = `
    <a class="mc-bar__link" href="../../index.html#templates-gallery" aria-label="Back to Motion Craft Templates">
      <span class="mc-bar__dot" aria-hidden="true"></span>
      <span>← Templates</span>
    </a>
    <span class="mc-bar__sep" aria-hidden="true"></span>
    <button type="button" class="mc-bar__btn mc-bar__btn--primary" data-mc-copy>Copy AI Prompt</button>
    <button type="button" class="mc-bar__btn" data-mc-view><span class="mc-bar__hide-sm">View </span>Prompt</button>
  `;

  const dialog = document.createElement("dialog");
  dialog.className = "mc-prompt-dialog";
  dialog.setAttribute("aria-labelledby", "mc-prompt-title");
  dialog.innerHTML = `
    <div class="mc-prompt-dialog__shell">
      <div class="mc-prompt-dialog__head">
        <div>
          <span class="mc-prompt-dialog__eyebrow">Motion Craft · Skill: ${skill}</span>
          <h2 class="mc-prompt-dialog__title" id="mc-prompt-title">${title} — Universal AI Prompt</h2>
        </div>
        <button type="button" class="mc-prompt-dialog__close" aria-label="Close prompt dialog">✕</button>
      </div>
      <div class="mc-prompt-dialog__body" data-lenis-prevent>
        <pre class="mc-prompt-dialog__pre" data-mc-pre>Loading PROMPT.md…</pre>
      </div>
      <div class="mc-prompt-dialog__foot">
        <a class="mc-prompt-dialog__action" href="../../index.html#install-kit">Get Full 12-Skill Kit ($0) →</a>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a class="mc-prompt-dialog__action" href="${promptUrl}" target="_blank" rel="noopener">Raw PROMPT.md</a>
          <button type="button" class="mc-prompt-dialog__action mc-prompt-dialog__action--primary" data-mc-dialog-copy>Copy Prompt</button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(bar);
  document.body.appendChild(dialog);

  const pre = dialog.querySelector("[data-mc-pre]");
  const closeBtn = dialog.querySelector(".mc-prompt-dialog__close");

  bar.querySelector("[data-mc-copy]").addEventListener("click", copyPrompt);
  bar.querySelector("[data-mc-view]").addEventListener("click", async () => {
    const text = await loadPrompt();
    pre.textContent = text;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  });
  dialog.querySelector("[data-mc-dialog-copy]").addEventListener("click", copyPrompt);
  closeBtn.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  // Expose helper for programmatic toast if needed
  return { showToast, copyPrompt };
}
