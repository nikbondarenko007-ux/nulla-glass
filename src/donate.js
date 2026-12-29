// Nulla Glass adapter for the classic storefront script. Import before auto().
import { config } from './base.js';
config.selectors = Object.freeze({
  monoTabs: '#topup .nd-tabs',
  fixedTabs: '.nd-tabs',
  monoStrip: '.offer-tabs > .nd-tab-track',
  warmStrip: '.nd-tab-track',
  opaqueButton: 'button.nd-card-save,button.nd-card-rating',
  managed: '[data-nd-skin]',
  fixedBlur: '.nd-glass-menu',
  isolatedKey: '.nd-home .nd-tools > .nd-glass-menu.lg-menu > .lg-key',
  poster: 'button.nd-poster > img.nd-poster-cover',
  posterScope: '.nd-home',
  caption: '.nd-poster-caption'
});
import { auto } from './index.js';
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => auto(), {once:true});
else auto();
export * from './index.js';
