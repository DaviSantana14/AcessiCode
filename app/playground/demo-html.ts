import type { Lesson, Rule } from "../lessons";

const tags = new Set(["header", "main", "nav", "footer", "aside", "div", "section", "h1", "h2", "h3", "p", "button", "span", "strong", "em", "ul", "li", "a", "input", "label", "select", "option", "textarea", "img", "fieldset", "legend"]);
const attributes = new Set(["aria-label", "aria-labelledby", "aria-hidden", "aria-pressed", "aria-expanded", "aria-controls", "aria-live", "aria-describedby", "aria-invalid", "aria-selected", "aria-modal", "role", "required", "autocomplete", "disabled", "hidden", "tabindex", "id", "for", "type", "value", "checked", "selected", "alt", "src"]);

export function readDemoHtml(code: string) {
  const template = document.createElement("template");
  template.innerHTML = code;

  for (const element of template.content.querySelectorAll("*")) {
    if (element.namespaceURI !== "http://www.w3.org/1999/xhtml" || !tags.has(element.localName)) {
      element.remove();
      continue;
    }
    for (const { name, value } of Array.from(element.attributes)) {
      const demoLink = name === "href" && element.localName === "a" && /^#[\w-]*$/.test(value);
      const demoType = name !== "type" || element.localName !== "input" || ["text", "search", "checkbox", "radio"].includes(value);
      if (!demoLink && (!attributes.has(name) || !demoType)) element.removeAttribute(name);
    }
  }
  return template;
}

function isExposed(element: Element) {
  return !element.closest('[hidden], [aria-hidden="true"]');
}

function controlsInOrder(content: DocumentFragment) {
  return Array.from(content.querySelectorAll<HTMLElement>("button, a[href], input, select, textarea, [tabindex]"))
    .filter((element) => !element.matches(":disabled") && element.tabIndex >= 0 && !element.closest("[hidden]"))
    .sort((a, b) => (a.tabIndex || Infinity) - (b.tabIndex || Infinity));
}

function exposedText(element: Element) {
  const clone = element.cloneNode(true) as Element;
  clone.querySelectorAll('[aria-hidden="true"], [hidden]').forEach((child) => child.remove());
  return clone.textContent?.trim() ?? "";
}

export function traceReading(content: DocumentFragment) {
  const roles: Record<string, string> = { button: "botão", a: "link", input: "campo", select: "lista de opções", textarea: "campo de texto" };
  const regions: Record<string, string> = { header: "Cabeçalho", main: "Conteúdo principal", nav: "Navegação", footer: "Rodapé", aside: "Conteúdo complementar" };
  const controls = controlsInOrder(content).map((element) => {
    if (!isExposed(element)) return "Controle focável oculto para o leitor de tela.";
    const role = roles[element.localName] ?? "elemento";
    const labelledBy = element.getAttribute("aria-labelledby")?.split(/\s+/).map((id) => content.getElementById(id))
      .filter((label): label is HTMLElement => Boolean(label)).map(exposedText).join(" ").trim();
    const label = Array.from(content.querySelectorAll("label")).find((item) => (element.id && item.htmlFor === element.id) || item.contains(element));
    const name = labelledBy || element.getAttribute("aria-label")?.trim() || (label ? exposedText(label) : exposedText(element));
    const pressed = element.getAttribute("aria-pressed");
    const expanded = element.getAttribute("aria-expanded");
    const state = pressed === "true" ? ", pressionado" : pressed === "false" ? ", não pressionado"
      : expanded === "true" ? ", expandido" : expanded === "false" ? ", recolhido" : "";
    return name ? name + ", " + role + state : role.charAt(0).toUpperCase() + role.slice(1) + " sem nome" + state;
  });
  const structure = Array.from(content.querySelectorAll("header, main, nav, footer, aside, h1, h2, h3"))
    .filter(isExposed)
    .map((element) => regions[element.localName] ?? exposedText(element) + ", título nível " + element.localName[1]);
  return { controls, structure };
}

export function failedRules(lesson: Lesson, html: string, css: string): Rule[] {
  const { content } = readDemoHtml(html);
  return lesson.rules.filter((rule) => {
    if (rule.id === "regiao-principal") return !content.querySelector("main > h1") || !/<\/main\s*>/i.test(html);
    if (rule.id === "campo-sem-rotulo") {
      const label = content.querySelector('label[for="busca"]');
      return !label?.textContent?.trim() || !content.querySelector("input#busca");
    }
    if (rule.id === "ordem-do-foco") {
      const controls = controlsInOrder(content);
      return controls.length !== 2 || controls.some((element) => element.localName !== "button" || element.tabIndex !== 0);
    }
    if (rule.id === "foco-invisivel") {
      const focusStyle = css.replace(/\/\*[\s\S]*?\*\//g, "").match(/button:focus-visible\s*\{([^{}]*)\}/i)?.[1] ?? "";
      return !/outline\s*:\s*3px\s+solid\s+#2058a7\s*(?:;|$)/i.test(focusStyle)
        || /outline\s*:\s*(?:none|0)\b/i.test(focusStyle);
    }
    if (rule.id === "status-ausente") {
      return !content.querySelector('div[role="status"][aria-live="polite"]');
    }
    if (rule.id === "nome-apenas-iconico") {
      const button = content.querySelector("button");
      return !button || Boolean(button.querySelector('[aria-hidden="true"]')) || !button.textContent?.trim();
    }
    if (rule.id === "tabindex-negativo") {
      return Boolean(content.querySelector('button[tabindex="-1"]'));
    }
    if (rule.id === "titulo-incoerente") {
      return !content.querySelector("main h2");
    }
    if (rule.id === "navegacao-sem-nav") {
      return !content.querySelector('nav a[href="#catalogo"]');
    }
    if (rule.id === "secao-sem-section") {
      return !content.querySelector("main section h2");
    }
    if (rule.id === "lista-sem-ul") {
      return content.querySelectorAll("main ul li").length < 2;
    }
    if (rule.id === "rotulo-formulario-ausente") {
      return !content.querySelector('label[for="email"]');
    }
    if (rule.id === "obrigatorio-ausente") {
      return !content.querySelector("input#nome[required]");
    }
    if (rule.id === "grupo-formulario-ausente") {
      return !content.querySelector("fieldset legend");
    }
    if (rule.id === "erro-descrito") {
      return !content.querySelector('input[aria-describedby="erro-email"][aria-invalid="true"]');
    }
    if (rule.id === "autocomplete-ausente") {
      return !content.querySelector('input[autocomplete="name"]');
    }
    if (rule.id === "erro-nao-acionavel") {
      return !content.querySelector('p[role="alert"]');
    }
    if (rule.id === "tab-sem-estados") {
      return !content.querySelector('button[role="tab"][aria-selected="true"][aria-controls="painel-1"]');
    }
    if (rule.id === "accordion-sem-estado") {
      return !content.querySelector('button[aria-expanded="false"][aria-controls="detalhes"]');
    }
    if (rule.id === "dialog-sem-semantica") {
      return !content.querySelector('div[role="dialog"][aria-modal="true"]');
    }
    if (rule.id === "menu-sem-roles") {
      return !content.querySelector('ul[role="menu"] li[role="menuitem"]');
    }
    if (rule.id === "tooltip-sem-descricao") {
      return !content.querySelector('button[aria-describedby="ajuda-arquivo"]');
    }
    if (rule.id === "fechamento-sem-nome") {
      return !content.querySelector('button[aria-label="Fechar janela"]');
    }
    return rule.selector ? !content.querySelector(rule.selector) : true;
  });
}

export function previewDocument(body: string, css: string, contrast: boolean) {
  const background = contrast ? "#090909" : "#fafbf8";
  const ink = contrast ? "white" : "#1a3026";
  const section = contrast ? "#262626" : "#e4eee7";
  const focus = contrast ? "#ffeb64" : "#2058a7";
  return [
    '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; form-action \'none\'; base-uri \'none\'">',
    '<style>* { box-sizing: border-box; }',
    'body { margin: 18px; font: 16px/1.45 system-ui, sans-serif; color: ' + ink + '; background: ' + background + '; }',
    'header, footer { padding: 10px 13px; background: ' + section + '; }',
    'main, body > div { padding: 12px 13px; } h1 { font-size: 1.45rem; line-height: 1.15; margin: 0 0 6px; } p { margin: 0 0 9px; }',
    'button, input, select, textarea { color: inherit; background: transparent; font: inherit; padding: 4px 10px; border: 1px solid currentColor; border-radius: 4px; margin: 2px 6px 2px 0; max-width: 100%; }',
    ':focus-visible { outline: 3px solid ' + focus + '; outline-offset: 2px; }</style>',
    '<style>' + css.replaceAll("<", "\\3c ") + '</style>',
    contrast ? '<style>:focus-visible { outline: 3px solid #ffeb64 !important; }</style>' : '',
    '</head><body>' + body + '</body></html>',
  ].join("\n");
}
