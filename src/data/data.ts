import rawData from "./data.json";

export type JewelleryCategory =
  | "All"
  | "Necklaces"
  | "Rings"
  | "Earrings"
  | "Bracelets";

export type SocialIconKey = "instagram" | "facebook" | "youtube" | "twitter";

export type HomeComponentKey =
  | "Hero"
  | "About"
  | "NewArrivals"
  | "Jewellery"
  | "Collections"
  | "Bridal"
  | "GoldDiamond"
  | "Contact";

export interface FontConfig {
  stylesheet: string;
  classes: {
    heading: string;
    accent: string;
    body: string;
  };
  variables: Record<string, string>;
}

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  href: string;
  icon: SocialIconKey;
}

export interface SiteChromeVariant {
  metadata: {
    title: string;
    description: string;
  };
  brand: {
    name: string;
    email: string;
    emailHref: string;
    fullAddress: string;
  };
  header: {
    logo: MediaImageKey;
    logoAlt: string;
    homeHref: string;
    homeAriaLabel: string;
    leftNavAriaLabel: string;
    rightNavAriaLabel: string;
    mobileNavAriaLabel: string;
    openMenuAriaLabel: string;
    closeMenuAriaLabel: string;
    contactCta: {
      label: string;
      href: string;
    };
    navLinks: NavLinkItem[];
  };
  scrollToTop: {
    ariaLabel: string;
  };
  footer: {
    logo: MediaImageKey;
    logoAlt: string;
    homeHref: string;
    homeAriaLabel: string;
    description: string;
    socialAriaPrefix: string;
    socialLinks: SocialLinkItem[];
    exploreTitle: string;
    exploreLinks: NavLinkItem[];
    maisonTitle: string;
    maisonLinks: NavLinkItem[];
    atelierTitle: string;
    copyrightPrefix: string;
    copyrightCompany: string;
    designedByPrefix: string;
    designedByName: string;
    designedByHref: string;
  };
}

export interface MediaVariant {
  images: Record<string, string>;
  videos: Record<string, string>;
}

export interface HeroVariant {
  sectionId: string;
  ariaLabel: string;
  video: MediaVideoKey;
  videoType: string;
}

export interface AboutStatItem {
  id: string;
  target: number;
  suffix: string;
  line1: string;
  line2: string;
}

export interface AboutVariant {
  sectionId: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  tagline: string;
  description: string;
  stats: AboutStatItem[];
  cta: {
    label: string;
    href: string;
  };
  images: {
    sketch: { key: MediaImageKey; alt: string };
    tools: { key: MediaImageKey; alt: string };
    ring: { key: MediaImageKey; alt: string };
  };
}

export interface NewArrivalItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<JewelleryCategory, "All">;
  metal: string;
  image: MediaImageKey;
  hoverImage: MediaImageKey;
}

export interface NewArrivalsVariant {
  sectionId: string;
  eyebrow: string;
  title: string;
  autoPlayMs: number;
  controls: {
    prevAriaLabel: string;
    nextAriaLabel: string;
  };
  filterResetPrefix: string;
  filterResetSuffix: string;
  hoverAltSuffix: string;
  items: NewArrivalItem[];
}

export interface JewelleryPanelItem {
  id: string;
  title: string;
  category: Exclude<JewelleryCategory, "All">;
  image: MediaImageKey;
  hoverImage: MediaImageKey;
  alt: string;
  hoverAlt: string;
}

export interface JewelleryVariant {
  sectionId: string;
  eyebrow: string;
  title: string;
  panels: JewelleryPanelItem[];
}

export interface CollectionCardItem {
  id: string;
  number: string;
  title: string;
  image: MediaImageKey;
  alt: string;
  categoryFilter: JewelleryCategory;
}

export interface CollectionsVariant {
  sectionId: string;
  eyebrow: string;
  title: string;
  items: CollectionCardItem[];
}

export interface BridalVariant {
  sectionId: string;
  title: string;
  tagline: string;
  zoomScale: number;
  image: MediaImageKey;
  imageAlt: string;
  cta: {
    label: string;
    href: string;
  };
}

export interface GoldDiamondCardItem {
  id: "diamonds" | "gold";
  eyebrow: string;
  title: string;
  image: MediaImageKey;
  alt: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface GoldDiamondVariant {
  sectionId: string;
  cards: GoldDiamondCardItem[];
}

export interface ContactVariant {
  sectionId: string;
  eyebrow: string;
  title: string;
  image: MediaImageKey;
  imageAlt: string;
  form: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    successBadge: string;
    successGreetingPrefix: string;
    successTextBefore: string;
    successTextAfter: string;
    resetLabel: string;
  };
}

export interface TemplateComponentEntry {
  key: HomeComponentKey;
  component: string;
}

export type MediaImageKey =
  keyof typeof rawData.Aurelle.sections.Media.variants.AurelleImages1.images;

export type MediaVideoKey =
  keyof typeof rawData.Aurelle.sections.Media.variants.AurelleImages1.videos;

// Resolve active template variant keys from JSON
const aurelle = rawData.Aurelle;
const activeTemplate = aurelle.templateComponents["template-1"];

const sharedMedia = aurelle.sections.Media.variants[
  activeTemplate.shared.Media as keyof typeof aurelle.sections.Media.variants
] as MediaVariant;

export const AURELLE_FONTS: FontConfig = aurelle.fonts;

export const SITE_CHROME: SiteChromeVariant = aurelle.sections.SiteChromeContent
  .variants[
  activeTemplate.shared
    .Navbar as keyof typeof aurelle.sections.SiteChromeContent.variants
] as SiteChromeVariant;

export const HOME_COMPONENTS: TemplateComponentEntry[] = activeTemplate.pages
  .home.components as TemplateComponentEntry[];

function getHomeVariantName(key: HomeComponentKey): string {
  const entry = HOME_COMPONENTS.find((item) => item.key === key);
  if (!entry) {
    throw new Error(`Missing home template component for key: ${key}`);
  }
  return entry.component;
}

export const HERO_DATA: HeroVariant = aurelle.sections.Hero.variants[
  getHomeVariantName("Hero") as keyof typeof aurelle.sections.Hero.variants
] as HeroVariant;

export const ABOUT_DATA: AboutVariant = aurelle.sections.About.variants[
  getHomeVariantName("About") as keyof typeof aurelle.sections.About.variants
] as AboutVariant;

export const NEW_ARRIVALS_DATA: NewArrivalsVariant = aurelle.sections
  .NewArrivals.variants[
  getHomeVariantName(
    "NewArrivals"
  ) as keyof typeof aurelle.sections.NewArrivals.variants
] as NewArrivalsVariant;

export const JEWELLERY_DATA: JewelleryVariant = aurelle.sections.Jewellery
  .variants[
  getHomeVariantName(
    "Jewellery"
  ) as keyof typeof aurelle.sections.Jewellery.variants
] as JewelleryVariant;

export const COLLECTIONS_DATA: CollectionsVariant = aurelle.sections.Collections
  .variants[
  getHomeVariantName(
    "Collections"
  ) as keyof typeof aurelle.sections.Collections.variants
] as CollectionsVariant;

export const BRIDAL_DATA: BridalVariant = aurelle.sections.Bridal.variants[
  getHomeVariantName("Bridal") as keyof typeof aurelle.sections.Bridal.variants
] as BridalVariant;

export const GOLD_DIAMOND_DATA: GoldDiamondVariant = aurelle.sections
  .GoldDiamond.variants[
  getHomeVariantName(
    "GoldDiamond"
  ) as keyof typeof aurelle.sections.GoldDiamond.variants
] as GoldDiamondVariant;

export const CONTACT_DATA: ContactVariant = aurelle.sections.Contact.variants[
  getHomeVariantName("Contact") as keyof typeof aurelle.sections.Contact.variants
] as ContactVariant;

// Section DOM order derived from active home page components
const SECTION_ID_BY_KEY: Record<HomeComponentKey, string> = {
  Hero: HERO_DATA.sectionId,
  About: ABOUT_DATA.sectionId,
  NewArrivals: NEW_ARRIVALS_DATA.sectionId,
  Jewellery: JEWELLERY_DATA.sectionId,
  Collections: COLLECTIONS_DATA.sectionId,
  Bridal: BRIDAL_DATA.sectionId,
  GoldDiamond: GOLD_DIAMOND_DATA.sectionId,
  Contact: CONTACT_DATA.sectionId,
};

export const PAGE_SECTION_ORDER: string[] = HOME_COMPONENTS.map(
  (entry) => SECTION_ID_BY_KEY[entry.key]
);

export function getImageSrc(key: MediaImageKey): string {
  return sharedMedia.images[key];
}

export function getVideoSrc(key: MediaVideoKey): string {
  return sharedMedia.videos[key];
}
