export type GalleryCategory = "affiches" | "publicite" | "mockups" | "chartes" | "integration-web";

export interface Project {
  id: string;
  title: string;
  category: GalleryCategory;
  tag: string;
  description: string;
  image: string;
  externalUrl?: string;
}

export const galleryTabs: { id: "tous" | GalleryCategory; label: string }[] = [
  { id: "tous", label: "Tous" },
  { id: "publicite", label: "Publicité" },
  { id: "affiches", label: "Affiches & Visuels" },
  { id: "mockups", label: "Mockups" },
  { id: "chartes", label: "Charte Graphique" },
  { id: "integration-web", label: "Intégration Web" },
];

export const categoryLabels: Record<GalleryCategory, string> = {
  affiches: "Affiches & Visuels",
  publicite: "Publicité",
  mockups: "Mockups",
  chartes: "Charte Graphique",
  "integration-web": "Intégration Web",
};

export const projects: Project[] = [
  {
    id: "porsche-gt3",
    title: "Porsche GT3",
    category: "affiches",
    tag: "Automobile & Luxe",
    description: "Rapide & Elégant — Affiche publicitaire haute performance",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDgDl1StnTuUinM-aboaRpEixLUGmw9hE4xMzKv-2CXnbc2r8CCCO6o2WvMqm7TWT_UPn-AidAAJRk9aFQpCcqveCP0R9EVBH308aP8DsYquOTye7rXnWzu7LRZeu3BH4wtkODV9FzB0mJgtafsLB2Ye_B2tnQXMcFuOGMRU4cAWmVzxYxhtzchMCvLINoPYzWgG2spjf5gdmdzlrhe9z-U35fTxSTHwi_DXfvH2b4MBH7_Nbv8mIrMJx2J1PiIBGaOELg",
  },
  {
    id: "nike-basketball",
    title: "Nike Basketball",
    category: "affiches",
    tag: "Sportswear",
    description: "Go after Your Dream — Conception d'affiche urbaine & dynamique",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAeR31mwUJ0l4T9vvxbRPNtPKWovSIKHbAGn4TspayerKcU6TPX_4ZwWa8KPKN-UZz2rw7g3B-1Kh_E2hsigJV_KxaLsEHWZi8dGv2jX_pS0_75ogh4UkbwqAGkBCQm3H9aBnCP7fFzBMvjwQcHb5WRKQ9kjReXbrRQ-DG3tQlju2QTOZallecVrT63k_h-95esO41_7D0jx3erQrnmtF_mU7FTzbnm-nhHhPVlzNDElUv_gW6_02_By678dMSwXnP3HNM",
  },
  {
    id: "nike-futurist",
    title: "Nike Futurist",
    category: "affiches",
    tag: "Sneakers & Concept",
    description: "New Futurist Collection — Visuel produit futuriste",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAYVb-eiCHm90NvqAzRjG49JpGLZ2_v3KJLriUvfTHpuxVYS_l0peHILxAHONqSjlApP0wUUndAv4xALFw8HpDAf4FY7I97DbnxLpw7pjb_UWDj-EANoMYh9GDjpGHFLL7A3dqw9xKGWNIv9VUG_CXAKa0COa6a5OPuez3W10RXN_tmDFyTTgH-euuSIH20voKPTk1poH_5zPZ_OSJJ79qD-LUe_DoymXI9BeU_-qiGV34tu3gSbhOvjKtA4SqS4maLYX0",
  },
  {
    id: "coco-chanel",
    title: "Coco Chanel",
    category: "affiches",
    tag: "Parfumerie & Cosmétique",
    description: "La touche de senteur qu'il vous faut — Visuel produit de prestige",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDgVrrvjfAlH-4x63-v0Gbs6TKMBnIhMkmrfLOyiEvNZJ0xsPCIVoBBlD1lcvT88vO044TwXZH3YgbBkTDJ6A5r6rvtA2fInB-foaoN0JswxIt8UR5T8twEO7xvfTcvt69L9kXGS_purdp1LZgKg5dRxL9mo2K6F-6ktv4bBfxgYXsDLJ5eOJVtbbm6UESfFPVoX2xd9CfTLsKuEtMNrCI2smVItXRXSY3XMF5n0FhgoTo_QTgFEDjk4F1sABJ4b-sGj7I",
  },
  {
    id: "special-grillarde",
    title: "Spécial Grillarde",
    category: "affiches",
    tag: "Food & Restauration",
    description: "Affiche promotionnelle & commerciale — Order Now",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCQVA9ktOy8w7UuEaKfXpDnZfG1pQxtly6hotlbqVEDFN_0bgyZNgGIOq5907h4UToRxEIGmU_PGDAnhk66pyxu1xkB10LizgmSMP0j_AffF7o2H4LhZDeNcxfeBuh8tg5zBplvXWKU7EcUeNmVev-z3yQaW2BVBCHiMn48YhHx4SEwjbz5bNPXdH5_ywD83oY-ucicax6WM9eBoNOxe6fUVKRGRdlvo59Xi7BFY8HGifR7f5kXXrKS2PU0JKewChfYDr0",
  },
  {
    id: "oraimo-pods",
    title: "Oraimo Pods",
    category: "publicite",
    tag: "PUBLICITÉ • AUDIO",
    description: "Une immersion totale - Casque audio sans fil",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCyFtGxrSDgsS9GGx_dY4ASxPSU7Z_FI6w_V9AAw9kPG6KU15eHORjxhcbl2v5fzOGiH0f8nPq6HhGIqjgjxkOhnojcNpRiDYNYuomY1JePXM9m5WW6w0jymdhkrJga0oylZSs06xtjOvWBJm41OHzXYGHOChQNODHzKCr95TWsCtf_Ms-acNStdwXfh1O6mzNgwoCACtvfCPZ0EDFncG5b8u99eo-tLoqUxtypzP67zVMW11nVJ3hiJ5rrxNX94KqWE-M",
  },
  {
    id: "victorias-secret",
    title: "Victoria's Secret",
    category: "publicite",
    tag: "PUBLICITÉ • BEAUTÉ",
    description: "Plus qu'un parfum... une signature",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCeB9GqC5NkMG0GOhgdtlciWHyDhkDmjJbgd7VXQ1s4Wg4Qzo26HKuFckyIoa-Pl-5rgEG4YD99lsUj9C_Rgyf7t-kFEhQBI6hvtPMe3EXXbWKVnqwFtJEeAN2oZB5mRRRqADeHJomslyfYBTC2VRyeBCqef7OyTgpNpyJo3Qf_GFgTeykho6yI9n0udb5wJuskQQ_B_5uKcCVNwZrsxOjCGIU2vSCrA4hHPqOPk7STP9vCJ_A2AreYSeunM1_lmdXIXdk",
  },
  {
    id: "wardah-skin-cream",
    title: "Wardah Skin Cream",
    category: "publicite",
    tag: "PUBLICITÉ • COSMÉTIQUE",
    description: "Highest GLOW - Soin visage hydratant",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCAK172G7hQMObqmFIWAWwBCX_itc8UvBO6wh3T_a90KAvSwHF-u7_l4S8VegBf83Ywfd9frB7SpVAq8Pw1ivMOsYmM2rSI_mUsn-Ut0nClZSl4ODEu8jx0XdO7hGQw6JiKckc5Ut8yjiZaNI9rY0o_sU2-H4UH7v75AhS2ezb2TYyoNnYiULNa1nCJBAQqzQRd2LDsINruex34E-JVdjG-aFyBoK1tYN-OxzoJVD5P5gJvmDvf9kZDoH7v8VWSlUTItSI",
  },
  {
    id: "neutrogena-hydro-boost",
    title: "Neutrogena Hydro Boost",
    category: "publicite",
    tag: "PUBLICITÉ • SOIN",
    description: "Water Gel - Formule acide hyaluronique",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCaKKoQCJRyDG_JzBaqPLt55C80IjnE7EXlplrY2p4025Z8P7jGmvpYEsl8BqyFZctUxYd9-xUzQztHgKaE0jnoM0FGrz-3SnaJ8LMfTtDydEkt0VGYluiALjmMBstsoFwSWEcbfsGKqnpN6mPZuzfw0YDIuyp_u5ErnDceh8I1F6xb1SJdFcpTqweTSnXk2lIsLx5REbttIIdOwjnYl7J7g7Necgn8R16Va0TCosBe6mStw7VwBBhGBpeMDRI35YqhLcI",
  },
  {
    id: "fenty-beauty",
    title: "Fenty Beauty",
    category: "publicite",
    tag: "PUBLICITÉ • MAKEUP",
    description: "Campagne promotionnelle cosmétique éclat",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAvf1vy7We6zok0-3S_cp1w2YXXdOvjdullUeuJ1IpH55uxbv4dQqsOO41EaEAVIqCb0yqGfao0f0apNMYo8yBKPw_McRi1rIiariOJp9vsK2-jZzIwYk5vybwYyACbCphw9gv-NwWlQqA_bFDSFl4BupOX-aES4wXlponJl5B2_-fgOw0MRwg3qoVJsc65qOTFQ3EXsy21BRNnykjHbYO69pIhi7KmrpriAM2nhHml6OCAx5VAKEj2aMZ0NxjDryv-24c",
  },
  {
    id: "visuels-impactants",
    title: "Création de Visuels Impactants",
    category: "publicite",
    tag: "PUBLICITÉ • CONCEPT",
    description: "Campagne VR / 3D & identité visuelle moderne",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC1I5YZcPMLSovXacZ-LxTwLDmDqXmHEtA-8WUglTXdEkq2CU-0BjC7RxMQls4iIGuhYyGBk4IIf5ZXAtTDX54yQAxXYfhH9hEcR3Y5DMiEZhUhOY434CvqxqwW303ig8IbNfWKl2WwqSnI6cIJdZkl5G7Xgv3CW1uigtyd3ueUleYssxW-faH7jlI0aRB4DSf9cNTA4p2qnIHs81chnYOx-EQMOujakNumnAP9eObl9eAvvuC0m-Mc71lbXxQJjRVJzzk",
  },
  {
    id: "terenaza-coffee",
    title: "Terenza Coffee",
    category: "mockups",
    tag: "MOCKUPS & PACKAGING",
    description: "Gobelet Mockup - Packaging & Design produit café",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA4qPV6_Oomx8fSFQ5TsuDKgPbJRR2dT7FLgxs88sTfB2RfPo8JLiFCdJcKKbRm3ycPCA-P40lJzgsuTKYn1jDY6IIbVij8qHwPwlL7zdMg9aCV9uZKbzg6Aaunhtfg2Sf09kbhE6mgPZjKEz4hhyCxHYbOTxoHaO_RaKQBlqGLkBwjn4kiVSrf-G2oq1i028HRuPqXSzsIx9hgWexRLKkUkEa0EDJNFa19WASUWl2xNYqzin5MXXWy_wAZdSG28J33OnI",
  },
  {
    id: "mockup-atelier-ngang",
    title: "Atelier Ngang",
    category: "mockups",
    tag: "MOCKUPS & PACKAGING",
    description: "Mise en situation mockup — Atelier Ngang",
    image: "/images/mockup-atelier-ngang.png",
  },
  {
    id: "mockup-poster-tc",
    title: "Mockup Poster TC",
    category: "mockups",
    tag: "MOCKUPS & PACKAGING",
    description: "Mise en situation mockup — Poster TC",
    image: "/images/mockup-poster-tc.png",
  },
  {
    id: "mockup-polo-tc",
    title: "Mockup Polo TC",
    category: "mockups",
    tag: "MOCKUPS & PACKAGING",
    description: "Mise en situation mockup — Polo TC",
    image: "/images/mockup-polo-tc.png",
  },
  {
    id: "mockup-facade-tc",
    title: "Mockup Façade TC",
    category: "mockups",
    tag: "MOCKUPS & PACKAGING",
    description: "Mise en situation mockup — Façade TC",
    image: "/images/mockup-facade-tc.png",
  },
  {
    id: "mockup-billboard-tc",
    title: "Mockup Panneau Publicitaire TC",
    category: "mockups",
    tag: "MOCKUPS & PACKAGING",
    description: "Mise en situation mockup — Panneau publicitaire extérieur TC",
    image: "/images/mockup-billboard-tc.png",
  },
  {
    id: "mockup-terenza-subway",
    title: "Mockup Terenza Coffee Métro",
    category: "mockups",
    tag: "MOCKUPS & PACKAGING",
    description: "Mise en situation mockup — Affichage métro Terenza Coffee",
    image: "/images/mockup-terenza-subway.png",
  },
  {
    id: "mockup-porsche-gt3",
    title: "Mockup Porsche GT3",
    category: "mockups",
    tag: "MOCKUPS & PACKAGING",
    description: "Mise en situation mockup — Campagne Porsche GT3",
    image: "/images/mockup-porsche-gt3.png",
  },
  {
    id: "oria-charte",
    title: "Oria — Charte Graphique",
    category: "chartes",
    tag: "IDENTITÉ VISUELLE • ACADÉMIQUE",
    description: "Charte graphique complète du projet Oria — application d'orientation des futurs bacheliers, IUT de Douala.",
    image: "/images/charte-oria.png",
  },
  {
    id: "terenaza-charte",
    title: "Terenza Coffee — Charte Graphique",
    category: "chartes",
    tag: "IDENTITÉ VISUELLE • PACKAGING",
    description: "Charte graphique et système de marque pour Terenza Coffee — packaging produit et univers café.",
    image: "/images/charte-terenza.png",
  },
  {
    id: "etat-civil-rdv",
    title: "État Civil — Prise de Rendez-vous",
    category: "integration-web",
    tag: "INTÉGRATION WEB • ÉTAT CIVIL",
    description:
      "Plateforme de prise et gestion de rendez-vous pour l'état civil avec suivi de dossier en ligne pour les internautes. Gestion et exportation de la base de données utilisateurs. Système de prévention automatique pour la délivrance des documents administratifs. Interface complète dédiée aux services d'état civil. Déploiement en production accessible via le lien ci-dessous.",
    image: "/placeholder.svg",
    externalUrl: "https://ais-pre-os3kvoiuziw63zxkren2hv-1001981724315.europe-west2.run.app/",
  },
];

export const portraitImage =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCklUBRg6nA5-t97XZegIomEFMlPFlzbn9UViBCz2dzUMgt-DcX5NMpnz2EOrQ1KxPL70h_xZ4PlNz1MQeXgNhr0RGouHCCmyK07LklVzeg1ZYX-KMFFbSNgWxu1Cf1Au9t0QjaQC4yaSV5QXiEJmC0nvdLCOOtPX5wPqB4ak9wfA5An10NQNmlpxN6j-ERLo-sTGqliqxqFQANJJsxxxBBvCSyPFd3oHrUZIPGb97BsoNVvusj15V_BztPTqpMfV4IdbU";

export const lightboxFallbackImage =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBi9rIpYzhbPM5xj74Dz4FVwy7m9JAVr4xm0f_q29R-1MvSVNUPIVfYP2T-MsiySnEfcyfLIdSSgd6_but9RvWp3MjATis8UQTf9c-wv6F3WVKeLZw3G3F4am7_vc-FJvJZv1iwQ9rycUCliMn2WTzMIEtpnGNeuk0dTOPwl45cRSmIgYt0oDLrT75Kz19L5PdwuVffTSafUVwJkJNTEoYR5Zy5GiCsynlDF67x6T3EGURvMd6UaM1yjoEn7u-smy4oCGY";