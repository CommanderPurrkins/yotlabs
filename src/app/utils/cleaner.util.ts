const original = Element.prototype.attachShadow;

const sheet = new CSSStyleSheet();
sheet.replaceSync('.bottom-link { display: none !important; }');

Element.prototype.attachShadow = function (init: ShadowRootInit): ShadowRoot 
{
  const root = original.call(this, init);

  queueMicrotask(() => 
  {
    root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
  });

  return root;
};