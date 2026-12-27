// Nulla Glass, test storefront only. Leave all unrecognised modes unchanged.
export function tabOptics(host,search) {
  if (!host.matches('#topup .nd-tabs')) return null;
  switch (new URLSearchParams(search).get('ink')) {
    case 'zoom': return {zoomOnly:true};
    case 'zoom-clear': return {zoomOnly:true,clearLens:true};
    case 'zoom-flat': return {zoomOnly:true,clearLens:true,flatPane:true};
    case 'prism': return {clearLens:true,flatPane:true};
    case 'mono': return {clearLens:true,flatPane:true,single:true};
    default: return null;
  }
}
