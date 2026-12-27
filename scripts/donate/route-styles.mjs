// Nulla Glass preview only. On home there is no order chat or finance
// receipt. Test the route before the relational part, at zero specificity.
export function routeStyles(file,css) {
  if (file==='buyer.css') {
    return css.replace(/\.store(?=:has\((?:\.order-chat\)>\.notice|\.chat-reply-preview|\.chat-review-sheet))/g,
      '.store:where(:not([data-nd-route=home]))');
  }
  if (file==='assets/redesign/menu/menu.css') {
    return css.replace('.store:is([data-nd-route=finance],:has(> .nd-finance-operation[open]))',
      '.store:where(:not([data-nd-route=home])):is([data-nd-route=finance],:has(> .nd-finance-operation[open]))');
  }
  return css;
}
