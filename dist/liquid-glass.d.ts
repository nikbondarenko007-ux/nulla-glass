/**
 * The look of a piece of glass. Every number can also be set in CSS as --glass-<name>.
 * The defaults of `shine`, `glow` and `shade` follow the colour of the glass: white glass
 * glows at the edge, dark and clear glass only catches a thin line.
 */
export interface GlassOptions {
  /** Width of the curved edge, px. Default 21. */
  bezel?: number;
  /** Thickness of the glass, px. Default 24. */
  depth?: number;
  /** How far it floats above the page, px. More bends more at the rim. Default 10. */
  gap?: number;
  /** Refractive index: 1 air, 1.33 water, 1.5 glass, 2.4 diamond. Default 1.5. */
  ior?: number;
  /**
   * Shape of the edge. 'lip' is turned up like the rim of a saucer and looks outwards. 'dome' and 'bowl' are no shapes but
   * plain numbers: at the very rim they look `depth` px inwards, whatever the glass is made of. Default 'soft'.
   */
  profile?: 'round' | 'soft' | 'drop' | 'lip' | 'dome' | 'bowl' | 'ring';
  /** Frost, px. A little of it takes the crumbs out of a busy picture, 0 is perfectly clear. Default 1. */
  blur?: number;
  /** 1 leaves colours as they are. Default 1.5. */
  saturate?: number;
  /** Below 1 dark and light come nearer to each other, and letters on the glass can be read on anything. Default 1. */
  contrast?: number;
  /** Above 1 the page looks brighter through the glass. Default 1. */
  bright?: number;
  /** How far the colours part along the rim, px. Default 0. */
  rainbow?: number;
  /** Above 1 the whole pane magnifies. Default 1. */
  zoom?: number;
  /** Edge, thickness, frost, rainbow and light, all times this: for things that are drawn large. Default 1. */
  scale?: number;
  /** Where the lamp is, degrees clockwise from the top. Default 0. */
  light?: number;
  /** The thin bright line on the edge, 0..1. */
  shine?: number;
  /** The soft light behind that line, 0..1. */
  glow?: number;
  /** The dark hairline around the glass, 0..1. */
  shade?: number;
  /** Thickness of the bright line, px. Default 1. */
  rim?: number;
  /** How much light comes out at the far side, 0..1. Default 1. */
  back?: number;
  /** How much of the bright line runs all the way round, 0..1. Default 0. */
  side?: number;
  /** Corner radius, px. By default the element's own border-radius. */
  radius?: number | null;
  /** Any CSS colour. By default the element's own background, thinned. */
  tint?: string | null;
  /** By default the glass is light where the text is dark, and the other way round. */
  tone?: 'light' | 'dark' | null;
  /** What to bend in Safari and Firefox: an element or a selector. */
  source?: Element | string | null;
  /** Safari and Firefox: may a shader draw the glass when the source is a photo or a film? false: they bend a copy with an SVG filter. Default true. */
  canvas?: boolean;
  /** 0..1, fades the whole effect. Cheap to animate. Default 1. */
  amount?: number;
}

/** The moving lens inside tabs, switches and sliders. In CSS: --glass-drop-<name>. */
export interface DropOptions extends Omit<GlassOptions, 'radius' | 'tint' | 'tone' | 'source' | 'canvas' | 'amount'> {
  /**
   * Tabs only. 'water' is a flat drop with a narrow rim. 'loupe' is one lens over everything under it: the page, the bar and
   * the labels. It has a look of its own, and so has its bar. Default 'water'.
   */
  kind?: 'water' | 'loupe';
  /** What it gains on every side when it lifts, as a part of its height. Default 0.16. */
  grow?: number;
  /** And this many times more at its ends. Default 1.33. */
  wide?: number;
  /** How much further the colours part at full speed. Default 2.4 times. */
  rush?: number;
  /** 0..1, how bright the rainbow is that runs along the rim while it moves. Default 0, for the knobs of switches and sliders 1. */
  glint?: number;
  /** How quickly it flies to another place: 10 slow, 30 snappy. Default 16.6. */
  speed?: number;
  /** How much it gives on the way: 0 is a stone, 1 is water. Default 1. */
  stretch?: number;
  /** 0..1, how far its rim draws out a label or a badge it passes over. Default 1. */
  smear?: number;
  /** 0..1, how much of its bar's colour stays in it. Default 1. */
  veil?: number;
  /** 0..1, how much of its bar's frost. With both at 0 the drop is as clear as water. Default 1. */
  frost?: number;
}

export interface TextOptions extends GlassOptions {
  /** How far corners are rounded off, px. By default about a fortieth of the height of the letters. */
  round?: number;
}

export interface TabsOptions extends GlassOptions {
  drop?: DropOptions;
  /** false: only the drop, no glass behind the bar. */
  bar?: boolean;
}

export interface ControlOptions {
  drop?: DropOptions;
  source?: Element | string | null;
}

/** The glass of a menu. By default it is clear on a picture that the page has named, and frosted anywhere else. `blur` is one frost for both. */
export interface MenuOptions extends GlassOptions {}

export interface ScrubberOptions {
  /** Thickness of the bar, px. In the hand it nearly doubles. Default 8. */
  bar?: number;
}

export interface Glass<O = GlassOptions> {
  readonly el: HTMLElement;
  /** Changes options; only what they touch is drawn again. */
  set(options: O): this;
  /** Reads size, colours and state again. Rarely needed: it watches the page itself. */
  refresh(): this;
  /** Takes the glass off and leaves the element as it was. */
  destroy(): void;
}

/** A panel, a button, or clear glass. */
export interface GlassPane extends Glass {
  /** The glass forms out of the light. `true` skips the show. Ends with the event `glass:shown`. */
  show(now?: boolean): this;
  /** It melts away. The element keeps its place in the layout. Ends with the event `glass:hidden`. */
  hide(now?: boolean): this;
  readonly shown: boolean;
}

export interface GlassTabs extends Glass<TabsOptions> {
  clear(): void;
  cancel(): void;
  /** Index of the selected item. */
  readonly on: number;
  /** Clicks an item, exactly as a user would. */
  select(index: number): this;
  /** The bar forms out of the light and melts away, as a pane does. */
  show(now?: boolean): this;
  hide(now?: boolean): this;
  readonly shown: boolean;
}

/** A button that turns into a menu. The element holds the button and, after it, what it turns into. */
export interface GlassMenu extends Glass<MenuOptions> {
  /** It opens. The event `glass:open` comes at once, `glass:close` when it begins to close. */
  open(): this;
  close(): this;
  toggle(): this;
  readonly opened: boolean;
  /** The glass forms out of the light and melts away, as a pane does. */
  show(now?: boolean): this;
  hide(now?: boolean): this;
  readonly shown: boolean;
}

/**
 * Glass letters. Over an <img>, <video> or <canvas> named in `source` they break up into drops.
 * Anywhere else, and on machines that are too slow for it, they lie still.
 */
export interface GlassText extends Glass<TextOptions> {
  /** The letters around (x, y), in px from the top left corner of the text, fly apart. Reach and power are in heights of the letters. */
  splash(x: number, y: number, reach?: number, power?: number): this;
  /** The word starts as scattered drops and runs together. */
  gather(): this;
  /** Unpacks the picture that will be behind the letters next, so that nothing has to wait once it is shown. */
  ahead(picture: HTMLImageElement): Promise<void>;
}

type Target = string | Element | Iterable<Element>;

export interface GlassFunction {
  rim(button: GlassPane, width: number, height: number, radius: number): CSSStyleDeclaration;
  (target: Target, options: TabsOptions & { type: 'tabs' }): GlassTabs;
  (target: Target, options: TextOptions & { type: 'text' }): GlassText;
  (target: Target, options: ControlOptions & { type: 'switch' | 'slider' }): Glass<ControlOptions>;
  (target: Target, options: ScrubberOptions & { type: 'scrubber' }): Glass<ScrubberOptions>;
  (target: Target, options: MenuOptions & { type: 'menu' }): GlassMenu;
  (target: Target, options?: GlassOptions & { type?: 'panel' | 'button' | 'clear' }): GlassPane;
  /** The controller of an element, if it has one. */
  get(el: Element): Glass<any> | null;
  /** Takes the glass off an element. */
  remove(el: Element): void;
}

/** Makes glass, or changes the glass that is already there. Several matches give an array of controllers. */
export const glass: GlassFunction;

/** Turns every [data-glass] into glass, now and whenever one is added. Returns a function that stops watching. */
export function auto(root?: Document | Element): () => void;

export const config: {
  /** Optional host selectors. Install before mounting glass. */
  selectors?: Partial<Record<'monoTabs'|'fixedTabs'|'monoStrip'|'warmStrip'|'opaqueButton'|'managed'|'fixedBlur'|'isolatedKey'|'poster'|'posterScope'|'caption', string>>;
  /** Same-origin classic worker URL for speculative Android strip maps. */
  warmWorker?: string | false;
  /** 'live' bends the page itself (Chromium), 'copy' bends a copy of it (Safari, Firefox). */
  engine: 'live' | 'copy' | 'none';
  /** The default for `source`. */
  source: Element | string | null;
  /** 1 is normal, 0.1 is slow motion: handy while you tune. */
  speed: number;
  /** 0 is silent, and that is how it starts. 0.6 is pleasant, 1 is loud. Browsers allow sound only after the reader's first tap. */
  sound: number;
};

/**
 * The sounds of the glass, for things of your own. Nothing is heard while `config.sound` is 0.
 * loud: 0..1, pitch: 2 is an octave higher, pan: -1 left .. 1 right, after: in so many seconds.
 */
export function play(name: 'drop' | 'splash' | 'trickle', options?: { loud?: number; pitch?: number; pan?: number; after?: number }): void;

export const defaults: Required<GlassOptions>;

declare global {
  interface HTMLElementEventMap {
    'glass:change': CustomEvent<{ index: number; item: HTMLElement }>;
    'glass:shown': CustomEvent;
    'glass:hidden': CustomEvent;
    'glass:open': CustomEvent;
    'glass:close': CustomEvent;
    'glass:dismiss': CustomEvent;
  }
}

/** Nulla Glass · Mono 23 · preset schema v1 */
type Optics = Record<'ior'|'depth'|'gap'|'bezel'|'blur'|'saturate'|'shine'|'glow'|'rim'|'shade', number>;
type Surface = Optics & {amount:number; tint:string; opacity:number};
type Press = Surface & Record<'pressSpeed'|'releaseSpeed'|'pressDamping'|'releaseDamping'|'gain'|'offset',number>;
type Travel = {speed:number; damping:number; stretch:number; grow:number; liftSpeed:number; interrupt:'continue'|'stop'};
type Bar = Surface & Travel & {pill:string; accent:string; holdDelay:number; zoom:number};
type Knob = Optics & Travel & {glint:number; accent:string};
type Timing = {openMs:number; closeMs:number; delay:number; interrupt:'continue'|'restart'};
type Scale = {scaleX:number; scaleY:number; offsetY:number};
export interface PresetValues {
  headerGlass: Surface; captionGlass: Surface; badgeGlass: Surface; mediaGlass: Surface; messageGlass: Surface;
  cardIcon: Press; toolButton: Press; mediaButton: Press; chatButton: Press;
  button: Press; primary: Press; icon: Press;
  tabs: Bar; strip: Bar & {itemShine:number; itemShade:number}; switch: Knob; slider: Knob;
  burger: Omit<Surface, "ior"|"gap"|"glow"> & {openSpeed:number; closeSpeed:number; openDamping:number; closeDamping:number; interrupt:'continue'|'stop'};
  dropdown: Surface & Timing & Scale;
  popup: Timing & Scale & {fadeIn:number; fadeOut:number};
  sheet: Timing & {travelPercent:number};
  notice: Surface & Timing & {offsetY:number; visibleMs:number};
  input: {hoverLight:number; stiffness:number; lightDamping:number; spotDamping:number; spotRadius:number; focus:string; idle:string; textMs:number};
}
export type PresetName = keyof PresetValues;
export type Preset<K extends PresetName = PresetName> = K extends PresetName ?
  {version:1; name:K; values:PresetValues[K]} : never;
type ExtraSurface = 'headerGlass'|'captionGlass'|'badgeGlass'|'mediaGlass'|'messageGlass'|'cardIcon'|'toolButton'|'mediaButton'|'chatButton';
export const surfacePresets: {readonly [K in ExtraSurface]: Readonly<PresetValues[K]>};
export const presets: {readonly [K in Exclude<PresetName,ExtraSurface>]: Readonly<PresetValues[K]>};
export const ranges: Readonly<Record<string, readonly [number,number,number] | undefined>>;
export function preset<K extends PresetName>(name:K, values?:Partial<PresetValues[K]>): Preset<K>;
export function parsePreset(input:unknown): Preset | MotionRecipe;
type Controller<K> = K extends 'cardIcon' ? GlassPane|null : K extends 'tabs'|'strip' ? GlassTabs : K extends 'burger' ? GlassMenu :
  K extends 'slider'|'switch' ? Glass<ControlOptions> : K extends 'input'|'popup'|'sheet' ? null : GlassPane;
export type PresetHandle<K extends PresetName> = {controller:Controller<K>; cancel():void; destroy():void} &
  (K extends 'burger'|'popup'|'sheet'|'dropdown'|'notice' ? {open():void; close():void; toggle():void} : {});
export function applyPreset<K extends PresetName>(element:HTMLElement, name:K, values?:Partial<PresetValues[K]>):PresetHandle<K>;
export function applyPreset<K extends PresetName>(element:HTMLElement, data:Preset<K>):PresetHandle<K>;

export interface MotionValues {
  page: Record<'duration'|'sectionMs'|'underPercent'|'underOpacity'|'productScale',number>;
  content: Record<'duration'|'x'|'y'|'delay',number>;
  productEntry: Record<'duration'|'y',number>;
  searchEntry: Record<'duration'|'maxOffset'|'fallbackOffset'|'scale'|'opacity',number>;
  tabContent: Record<'duration'|'x'|'delay'|'exitMs'|'exitX',number>;
  panelSwap: Record<'duration'|'maxOffset'|'travelRatio'|'angle',number>;
  resize: Record<'duration',number>;
  actions: Record<'duration'|'offsetY',number>;
  list: Record<'duration'|'y'|'staggerMs'|'maxDelay'|'moveMs'|'maxShift'|'exitMs',number>;
  removeCard: Record<'delay'|'duration',number>;
  feedback: Record<'duration'|'y',number>;
  favorite: Record<'beatMs'|'outlineMs'|'splitMs',number>;
  typing: Record<'charMs'|'maxDuration'|'staggerMs'|'fadeWidth',number>;
  message: Record<'duration'|'y'|'scale',number>;
  reply: Record<'openMs'|'closeMs'|'childMs'|'radius',number>;
  quote: Record<'duration'|'highlightMs',number>;
  contextMenu: Record<'openMs'|'closeMs'|'holdMs'|'anchorMs'|'offsetY',number>;
  chatPanel: Record<'duration'|'fadeMs',number>;
  media: Record<'duration'|'scale',number>;
  limit: Record<'duration'|'y'|'scale',number>;
  menuList: Record<'openMs'|'closeMs'|'offsetY',number>;
  reviewMenu: Record<'openMs'|'closeMs'|'offsetY',number>;
  menuGlyph: Record<'duration'|'fadeMs',number>;
  discussion: Record<'openMs'|'closeMs',number>;
  backdrop: Record<'openMs'|'closeMs',number>;
  sheetDrag: Record<'returnMs'|'closeMs'|'threshold'|'flickDistance'|'flickSpeed',number>;
  surfacePress: Record<'holdMs'|'travel'|'stiffness'|'gain'|'zoomRate'|'holdDamping'|'releaseDamping'|'pressDamping'|'lightDamping'|'spotDamping'|'pullDistance',number>;
  cardPress: Record<'holdMs'|'travel'|'stiffness'|'gain'|'zoomRate'|'holdDamping'|'releaseDamping'|'pressDamping'|'lightDamping'|'spotDamping'|'pullDistance',number>;
  offerPress: Record<'holdMs'|'travel'|'stiffness'|'gain'|'zoomRate'|'holdDamping'|'releaseDamping'|'pressDamping'|'lightDamping'|'spotDamping'|'pullDistance',number>;
  cardTilt: Record<'enterMs'|'returnMs'|'inset',number>;
  statTilt: Record<'enterMs'|'returnMs'|'inset',number>;
  reviewTilt: Record<'enterMs'|'returnMs'|'angle'|'perspective'|'scale',number>;
  scroll: Record<'nearEnd',number>;
  directoryScroll: Record<'jumpMs'|'maxDuration'|'baseMs'|'viewports',number>;
  rail: Record<'dragMs'|'wheelMs'|'coastMs'|'tabMs'|'fadeWidth',number>;
  tagRail: Record<'dragMs'|'wheelMs'|'coastMs'|'tabMs'|'fadeWidth',number>;
  tabRail: Record<'dragMs'|'wheelMs'|'coastMs'|'tabMs'|'fadeWidth',number>;
  caret: Record<'period'|'width',number>;
  searchCaret: Record<'period'|'width'|'height',number>;
  launch: Record<'duration',number>;
  homeGlow: Record<'duration'|'offsetY',number>;
  searchShine: Record<'duration'|'delay',number>;
  buttonState: Record<'duration'|'filterMs',number>;
  activeFill: Record<'duration',number>;
  navigation: Record<'duration',number>;
  fieldState: Record<'duration',number>;
  fieldFocus: Record<'duration',number>;
  tabColor: Record<'duration',number>;
  tagFill: Record<'duration',number>;
  hoverFill: Record<'duration',number>;
  ledgerFill: Record<'duration',number>;
  optionColor: Record<'duration',number>;
  indexExtra: Record<'duration'|'offsetY',number>;
  repeatIcon: Record<'duration',number>;
  serviceSwitch: Record<'duration'|'hoverMs'|'fillMs'|'stepY',number>;
}
export type MotionName = keyof MotionValues;
export type MotionRecipe<K extends MotionName = MotionName> = K extends MotionName ?
  {version:1;name:K;values:MotionValues[K]} : never;
export const motionPresets: {readonly [K in MotionName]:Readonly<MotionValues[K]>};
export interface MotionParams {
  kind?:'forward'|'back'|'section'|'product-in'|'product-out'|'search'|'search-close';
  update?:()=>void|HTMLElement|{header?:HTMLElement;content?:HTMLElement;target?:HTMLElement};
  capture?:boolean; direction?:number; delay?:number; sourceTop?:number;
  from?:HTMLElement; to?:HTMLElement; source?:HTMLElement; header?:HTMLElement; content?:HTMLElement;
  target?:HTMLElement; obstacle?:HTMLElement; fade?:HTMLElement; empty?:HTMLElement;
  cards?:Iterable<HTMLElement>; labels?:HTMLElement[]|((card:HTMLElement)=>HTMLElement[]);
  key?:(element:HTMLElement)=>string|number; items?:()=>Iterable<HTMLElement>;
  inset?:number; search?:boolean; index?:number; active?:boolean; animate?:boolean;
  outline?:Element; heart?:Element; open?:boolean; up?:boolean; scroller?:HTMLElement;
  anchor?:HTMLElement; point?:{x:number;y:number}; container?:HTMLElement; right?:boolean;
  viewport?:{top:number;bottom:number}; keepSpace?:boolean; overlap?:number;
  position?:number; end?:boolean; top?:number|(()=>number); mode?:'wheel'|'tab'|'coast'|'drag';
}
export interface MotionHandle {
  controller:null; play(options?:MotionParams):Promise<boolean>; cancel():void; destroy():void;
}
export function preset<K extends MotionName>(name:K, values?:Partial<MotionValues[K]>):MotionRecipe<K>;
export function applyPreset<K extends MotionName>(element:HTMLElement, name:K, values?:Partial<MotionValues[K]>):MotionHandle;
export function applyPreset(element:HTMLElement, data:MotionRecipe):MotionHandle;
export function applyPreset(element:HTMLElement, data:Preset|MotionRecipe):PresetHandle<PresetName>|MotionHandle;
