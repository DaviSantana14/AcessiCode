const tags = new Set(["header", "main", "footer", "div", "section", "h1", "h2", "h3", "p", "button", "span", "strong", "em", "ul", "li"]);
const attributes = new Set(["aria-label", "aria-hidden", "disabled", "hidden", "tabindex"]);

export function readDemoHtml(code: string) {
  const template = document.createElement("template");
  template.innerHTML = code;

  for (const element of template.content.querySelectorAll("*")) {
    if (!tags.has(element.localName)) {
      element.remove();
      continue;
    }
    for (const { name } of Array.from(element.attributes)) {
      if (!attributes.has(name)) element.removeAttribute(name);
    }
  }

  return template;
}

export function focusableButtons(content: DocumentFragment) {
  return Array.from(content.querySelectorAll("button"))
    .filter((button) => !button.disabled && button.tabIndex >= 0 && !button.closest("[hidden]"))
    .sort((a, b) => (a.tabIndex || Infinity) - (b.tabIndex || Infinity));
}

export function buttonAnnouncement(button: HTMLButtonElement) {
  if (button.closest('[aria-hidden="true"]')) return "Controle oculto para o leitor de tela";
  const visibleText = button.cloneNode(true) as HTMLButtonElement;
  visibleText.querySelectorAll('[aria-hidden="true"], [hidden]').forEach((element) => element.remove());
  const name = button.getAttribute("aria-label")?.trim() || visibleText.textContent?.trim();
  return name ? `${name}, botão` : "Botão sem nome";
}

export function previewDocument(body: string, contrast: boolean) {
  return `<!doctype html><html lang="pt-BR"><head>
    <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
    <style>
      * { box-sizing: border-box; }
      body { margin: 18px; font: 16px/1.45 system-ui, sans-serif; color: ${contrast ? "white" : "#1a3026"}; background: ${contrast ? "#090909" : "#fafbf8"}; }
      header, footer { padding: 10px 13px; background: ${contrast ? "#262626" : "#e4eee7"}; }
      main, body > div { padding: 12px 13px; }
      h1 { font-size: 1.45rem; line-height: 1.15; margin: 0 0 6px; }
      p { margin: 0 0 9px; }
      button { color: inherit; background: transparent; font: inherit; padding: 4px 10px; border: 1px solid currentColor; border-radius: 4px; margin: 2px 6px 2px 0; }
      :focus-visible { outline: 3px solid ${contrast ? "#ffeb64" : "#2058a7"}; outline-offset: 2px; }
    </style></head><body>${body}</body></html>`;
}
