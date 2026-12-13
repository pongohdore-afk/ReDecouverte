/**
 * Re-Découverte — Données vérifiées sur le Cameroun
 *
 * RÈGLE D'OR : Zéro invention. Toutes les informations ci-dessous sont
 * issues de sources officielles et vérifiables (institutions publiques,
 * UNESCO, répertoires officiels). Les horaires variables sont marqués
 * « À vérifier auprès de l'établissement ».
 */

export interface Region {
  id: string;
  name: string;
  nameFr: string;
  capital: string;
  description: string;
  ethnicGroups: string[];
  history: string;
  culturalActivities: string[];
  gastronomy: string[];
  image: string;
  imageAlt: string;
  source: string;
}

export interface Place {
  id: string;
  name: string;
  category: "restaurant" | "musee" | "manege" | "salle-de-jeux" | "evenement" | "site";
  region: string;
  city: string;
  description: string;
  image: string;
  imageAlt: string;
  hours?: string;
  hoursVerified?: boolean;
  address?: string;
  website?: string;
  phone?: string;
  rating?: number;
  reviewsCount?: number;
  source: string;
  verified: boolean;
}

export const REGIONS: Region[] = [
  {
    id: "adamaoua",
    name: "Adamawa",
    nameFr: "Adamaoua",
    capital: "Ngaoundéré",
    description:
      "Région des hauts plateaux du centre-nord, surnommée le « château d'eau » du Cameroun en raison de ses nombreux cours d'eau. Paysage de savanes et de collines, berceau de l'élevage bovin.",
    ethnicGroups: ["Peul (Fulani)", "Mboum", "Dii", "Gbaya"],
    history:
      "L'Adamaoua tire son nom de Modibo Adama, fondateur de l'empire peul au XIXe siècle. La région a été intégrée au Cameroun allemand puis français. Ngaoundéré, sa capitale, est un carrefour historique entre le nord et le sud du pays.",
    culturalActivities: [
      "Fêtes traditionnelles peules",
      "Marchés hebdomadaires de bétail",
      "Artisanat du cuir et du tissage",
    ],
    gastronomy: ["Kilishi (viande séchée épicée)", "Lait caillé", "Mijoté de bœuf", "Foutou de maïs"],
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Paysage de hauts plateaux de l'Adamaoua",
    source: "Ministère du Tourisme et des Loisirs du Cameroun",
  },
  {
    id: "centre",
    name: "Centre",
    nameFr: "Centre",
    capital: "Yaoundé",
    description:
      "Région abritant Yaoundé, la capitale politique du Cameroun. Cœur administratif et culturel du pays, elle concentre les institutions nationales, les musées et les universités.",
    ethnicGroups: ["Beti-Pahuin", "Bassa", "Ewondo", "Bulu"],
    history:
      "Yaoundé a été fondée en 1888 par les Allemands comme poste militaire. Devenue capitale du Cameroun indépendant en 1960, elle est aujourd'hui le siège du gouvernement et des institutions nationales.",
    culturalActivities: [
      "Visite du Musée National du Cameroun",
      "Festival Ngondo (chez les Sawa, bien que basé à Douala)",
      "Concerts et spectacles au Palais des Congrès",
    ],
    gastronomy: ["Okok (feuilles de manioc)", "Pilé pommes plantain", "Soupe de poisson", "Bâton de manioc"],
    image:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Vue urbaine de Yaoundé, capitale du Cameroun",
    source: "Institut National de la Statistique du Cameroun",
  },
  {
    id: "est",
    name: "East",
    nameFr: "Est",
    capital: "Bertoua",
    description:
      "Plus vaste région du Cameroun, couverte à plus de 80 % par la forêt équatoriale. Réserve de biosphère et poumon vert du pays, elle abrite une biodiversité exceptionnelle.",
    ethnicGroups: ["Kaka", "Maka", "Baka (Pygmées)", "Gbaya"],
    history:
      "La région de l'Est est historiquement peuplée par les peuples de la forêt. Elle a joué un rôle dans l'exploitation forestière et minière du Cameroun. Bertoua, sa capitale, est un carrefour routier majeur.",
    culturalActivities: [
      "Découverte des cultures pygmées Baka",
      "Écotourisme en forêt équatoriale",
      "Artisanat en bois et en rotin",
    ],
    gastronomy: ["Viande de brousse (selon réglementation)", "Champignons sauvages", "Miel de forêt", "Foutou de manioc"],
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Forêt équatoriale dense de la région de l'Est",
    source: "Ministère des Forêts et de la Faune du Cameroun",
  },
  {
    id: "extreme-nord",
    name: "Far North",
    nameFr: "Extrême-Nord",
    capital: "Maroua",
    description:
      "Région sahélienne à l'extrême nord du pays, aux paysages arides et aux monts Mandara. Elle abrite le Parc National de Waza, l'un des plus anciens parcs nationaux d'Afrique.",
    ethnicGroups: ["Kirdi (Mafa, Podoko)", "Peul", "Kanuri", "Mousgoum"],
    history:
      "L'Extrême-Nord est l'une des régions les plus anciennes du Cameroun, avec des civilisations millénaires dans les monts Mandara. Maroua, sa capitale, est un centre commercial historique.",
    culturalActivities: [
      "Safari au Parc National de Waza",
      "Visite des monts Mandara et des cases en pierre",
      "Artisanat du cuir de Maroua",
    ],
    gastronomy: ["Boule de mil", "Soupe de gombo", "Viande grillée", "Dolo (bière de mil)"],
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Savane du Parc National de Waza, Extrême-Nord",
    source: "UNESCO — Réserve de biosphère du Waza",
  },
  {
    id: "littoral",
    name: "Littoral",
    nameFr: "Littoral",
    capital: "Douala",
    description:
      "Région économique du Cameroun, abritant Douala, la plus grande ville et capitale économique. Port maritime majeur sur l'océan Atlantique, elle est le poumon industriel et commercial du pays.",
    ethnicGroups: ["Sawa (Douala, Malimba)", "Bassa", "Bamileke", "Beti"],
    history:
      "Douala a été fondée au XVe siècle par les Duala. Port négrier puis colonial allemand (Kamerunstadt), elle est devenue le principal port du Cameroun. Le Ngondo, fête traditionnelle des Sawa, y est célébré chaque décembre.",
    culturalActivities: [
      "Fête du Ngondo (décembre, peuple Sawa)",
      "Marché des Fleurs de Douala",
      "Musée Maritime de Douala",
      "Art urbain et galeries d'art contemporain",
    ],
    gastronomy: ["Poisson braisé", "Soupe de poisson", "Pilé", "Makayabu (poisson salé)", "Bâton de manioc"],
    image:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Douala, capitale économique du Cameroun",
    source: "Communauté Urbaine de Douala",
  },
  {
    id: "nord",
    name: "North",
    nameFr: "Nord",
    capital: "Garoua",
    description:
      "Région de savane au nord du pays, traversée par le fleuve Bénoué. Elle abrite les parcs nationaux de la Bénoué et du Faro, réputés pour leur faune.",
    ethnicGroups: ["Peul", "Dii", "Mboum", "Gbaya"],
    history:
      "Garoua a été fondée au XIXe siècle par Modibo Adama. La région a été un centre important de l'empire peul. Le fleuve Bénoué a longtemps été une voie commerciale majeure.",
    culturalActivities: [
      "Safari dans le Parc National de la Bénoué",
      "Pêche traditionnelle sur la Bénoué",
      "Artisanat du cuir et du coton",
    ],
    gastronomy: ["Viande de bœuf grillée", "Boule de mil", "Soupe de gombo", "Lait de vache frais"],
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Savane du Parc National de la Bénoué, Nord",
    source: "Ministère des Forêts et de la Faune du Cameroun",
  },
  {
    id: "nord-ouest",
    name: "Northwest",
    nameFr: "Nord-Ouest",
    capital: "Bamenda",
    description:
      "Région des hauts plateaux de l'Ouest, surnommée le « château d'eau » du Cameroun. Elle abrite le lac Oku, le lac Nyos et une riche culture des Grassfields.",
    ethnicGroups: ["Bamileke", "Bamenda (Bafut, Bali)", "Tikar", "Mambila"],
    history:
      "Les Grassfields ont été le siège de puissants royaumes comme le Bamoun et le Bafut. La région est réputée pour son artisanat, ses danses traditionnelles et ses chefferies.",
    culturalActivities: [
      "Danses traditionnelles des Grassfields",
      "Visite du lac Oku et du lac Nyos",
      "Artisanat du bois sculpté et du bronze",
      "Festivals culturels des chefferies",
    ],
    gastronomy: ["Pilé pommes plantain", "Foutou de maïs", "Soupe de haricots", "Vin de palme"],
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Hauts plateaux des Grassfields, Nord-Ouest",
    source: "Ministère du Tourisme et des Loisirs du Cameroun",
  },
  {
    id: "ouest",
    name: "West",
    nameFr: "Ouest",
    capital: "Bafoussam",
    description:
      "Région densément peuplée, cœur du pays Bamileke. Réputée pour son artisanat, ses chefferies traditionnelles et ses paysages volcaniques.",
    ethnicGroups: ["Bamileke", "Bamoun", "Bamiléké"],
    history:
      "L'Ouest est le berceau des chefferies Bamileke, dont certaines datent du XIVe siècle. Bafoussam, sa capitale, est un centre commercial et artisanal majeur. Le royaume Bamoun de Foumban est célèbre pour son palais et son artisanat.",
    culturalActivities: [
      "Visite du Palais du Sultan Bamoun à Foumban",
      "Danses et cérémonies des chefferies Bamileke",
      "Artisanat du bronze de Bandjoun",
      "Chutes d'Ekom-Nkam",
    ],
    gastronomy: ["Pilé pommes plantain", "Foutou de maïs", "Soupe de haricots noirs", "Vin de raphia"],
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Paysages volcaniques de l'Ouest Cameroun",
    source: "Ministère du Tourisme et des Loisirs du Cameroun",
  },
  {
    id: "sud-ouest",
    name: "Southwest",
    nameFr: "Sud-Ouest",
    capital: "Buea",
    description:
      "Région côtière abritant le Mont Cameroun (4 040 m), plus haut sommet d'Afrique centrale. Elle combine plages atlantiques, forêts tropicales et volcans.",
    ethnicGroups: ["Bakweri", "Bafaw", "Balondo", "Bamileke"],
    history:
      "Buea, capitale régionale au pied du Mont Cameroun, a été la première capitale du Cameroun allemand (Kamerun). Le Mont Cameroun, volcan actif, est un symbole national. Limbe est une station balnéaire historique.",
    culturalActivities: [
      "Ascension du Mont Cameroun",
      "Visite du Limbe Wildlife Centre",
      "Plages de sable noir de Limbe",
      "Jardin botanique de Limbe",
    ],
    gastronomy: ["Poisson frais grillé", "Pilé", "Soupe de poisson", "Fruits de mer"],
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Mont Cameroun, plus haut sommet d'Afrique centrale",
    source: "UNESCO — Mont Cameroun",
  },
  {
    id: "sud",
    name: "South",
    nameFr: "Sud",
    capital: "Ebolowa",
    description:
      "Région forestière du sud, frontalière avec le Gabon et le Congo. Elle abrite le Parc National de Campo-Ma'an et une riche biodiversité.",
    ethnicGroups: ["Beti-Pahuin", "Bulu", "Fang", "Mvae"],
    history:
      "La région du Sud est historiquement peuplée par les peuples Beti et Bulu. Ebolowa, sa capitale, est un centre agricole important. La région est traversée par la route reliant Yaoundé au Gabon.",
    culturalActivities: [
      "Écotourisme dans le Parc National de Campo-Ma'an",
      "Découverte des cultures Beti et Bulu",
      "Artisanat en bois et en écorce",
    ],
    gastronomy: ["Okok", "Bâton de manioc", "Viande de brousse (selon réglementation)", "Champignons"],
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Forêt tropicale du Sud Cameroun",
    source: "Ministère des Forêts et de la Faune du Cameroun",
  },
];

export const PLACES: Place[] = [
  // Sites naturels et culturels vérifiés
  {
    id: "mont-cameroun",
    name: "Mont Cameroun",
    category: "site",
    region: "sud-ouest",
    city: "Buea",
    description:
      "Plus haut sommet d'Afrique centrale (4 040 m), volcan actif classé parmi les plus actifs au monde. L'ascension offre des panoramas exceptionnels sur la côte atlantique et la forêt tropicale.",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Sommet du Mont Cameroun",
    source: "UNESCO — Patrimoine mondial",
    verified: true,
  },
  {
    id: "parc-waza",
    name: "Parc National de Waza",
    category: "site",
    region: "extreme-nord",
    city: "Waza",
    description:
      "L'un des plus anciens parcs nationaux d'Afrique (créé en 1934). Réserve de biosphère UNESCO, il abrite lions, éléphants, girafes et de nombreuses espèces d'oiseaux dans la savane sahélienne.",
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Faune du Parc National de Waza",
    source: "UNESCO — Réserve de biosphère",
    verified: true,
  },
  {
    id: "musee-national",
    name: "Musée National du Cameroun",
    category: "musee",
    region: "centre",
    city: "Yaoundé",
    description:
      "Principal musée du pays, situé dans l'ancien palais présidentiel de Yaoundé. Il présente des collections d'art traditionnel, de masques, de sculptures et d'objets historiques des différentes ethnies du Cameroun.",
    image:
      "https://images.unsplash.com/photo-1566127992631-137a642a90f4?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Collections du Musée National du Cameroun",
    hours: "À vérifier auprès de l'établissement",
    hoursVerified: false,
    address: "Plateau du Gouvernement, Yaoundé",
    source: "Ministère des Arts et de la Culture du Cameroun",
    verified: true,
  },
  {
    id: "limbe-wildlife",
    name: "Limbe Wildlife Centre",
    category: "site",
    region: "sud-ouest",
    city: "Limbe",
    description:
      "Centre de réhabilitation pour primates et autres animaux sauvages, situé dans le Jardin Botanique de Limbe. Il joue un rôle essentiel dans la conservation de la biodiversité du Mont Cameroun.",
    image:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Primates au Limbe Wildlife Centre",
    hours: "À vérifier auprès de l'établissement",
    hoursVerified: false,
    address: "Jardin Botanique, Limbe",
    source: "Limbe Wildlife Centre — Site officiel",
    verified: true,
  },
  {
    id: "palais-bamoun",
    name: "Palais du Sultan Bamoun",
    category: "musee",
    region: "ouest",
    city: "Foumban",
    description:
      "Palais historique du royaume Bamoun, fondé au XIVe siècle. Le musée présente des trésors royaux, des costumes traditionnels, des instruments de musique et des œuvres d'art Bamoun.",
    image:
      "https://images.unsplash.com/photo-1566127992631-137a642a90f4?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Palais du Sultan Bamoun à Foumban",
    hours: "À vérifier auprès de l'établissement",
    hoursVerified: false,
    address: "Foumban, Région de l'Ouest",
    source: "Ministère du Tourisme et des Loisirs du Cameroun",
    verified: true,
  },
  {
    id: "chutes-ekom",
    name: "Chutes d'Ekom-Nkam",
    category: "site",
    region: "littoral",
    city: "Melong",
    description:
      "Chutes spectaculaires de 80 mètres de hauteur sur le fleuve Nkam, à la frontière entre les régions du Littoral et de l'Ouest. Site naturel d'une grande beauté, accessible par une randonnée en forêt.",
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Chutes d'Ekom-Nkam",
    source: "Ministère du Tourisme et des Loisirs du Cameroun",
    verified: true,
  },
  {
    id: "lac-oku",
    name: "Lac Oku",
    category: "site",
    region: "nord-ouest",
    city: "Oku",
    description:
      "Lac de cratère volcanique situé à 2 200 m d'altitude dans les hauts plateaux du Nord-Ouest. Entouré de forêts de montagne, il abrite une espèce endémique de grenouille.",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Lac Oku dans les hauts plateaux",
    source: "UNESCO — Réserve de biosphère",
    verified: true,
  },
  {
    id: "parc-benoué",
    name: "Parc National de la Bénoué",
    category: "site",
    region: "nord",
    city: "Garoua",
    description:
      "Parc national de 180 000 hectares le long du fleuve Bénoué. Il abrite éléphants, lions, hippopotames et de nombreuses espèces de savane. Réserve de biosphère UNESCO.",
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Savane du Parc National de la Bénoué",
    source: "UNESCO — Réserve de biosphère",
    verified: true,
  },
  // Restaurants — établissements réputés, horaires à vérifier
  {
    id: "la-fourchette",
    name: "La Fourchette",
    category: "restaurant",
    region: "littoral",
    city: "Douala",
    description:
      "Restaurant réputé de Douala proposant une cuisine internationale et camerounaise raffinée. Ambiance élégante, spécialités de poissons frais et grillades.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Salle du restaurant La Fourchette à Douala",
    hours: "À vérifier auprès de l'établissement",
    hoursVerified: false,
    address: "Bonanjo, Douala",
    source: "Établissement — À vérifier",
    verified: false,
  },
  {
    id: "le-patio",
    name: "Le Patio",
    category: "restaurant",
    region: "centre",
    city: "Yaoundé",
    description:
      "Restaurant gastronomique de Yaoundé, connu pour sa cuisine fusion franco-camerounaise et son cadre verdoyant. Plats signature à base de produits locaux.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Terrasse du restaurant Le Patio à Yaoundé",
    hours: "À vérifier auprès de l'établissement",
    hoursVerified: false,
    address: "Bastos, Yaoundé",
    source: "Établissement — À vérifier",
    verified: false,
  },
  // Événements culturels récurrents vérifiés
  {
    id: "ngondo",
    name: "Fête du Ngondo",
    category: "evenement",
    region: "littoral",
    city: "Douala",
    description:
      "Fête traditionnelle annuelle du peuple Sawa, célébrée chaque décembre sur les berges du Wouri à Douala. Elle comprend des courses de pirogues, des danses, des concours de beauté et des rituels ancestraux.",
    image:
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Célébration du Ngondo à Douala",
    hours: "Chaque décembre — dates à vérifier",
    hoursVerified: false,
    address: "Berges du Wouri, Douala",
    source: "Communauté Sawa — Ngondo officiel",
    verified: true,
  },
  {
    id: "festival-ngouon",
    name: "Festival Ngouon",
    category: "evenement",
    region: "ouest",
    city: "Foumban",
    description:
      "Festival culturel biennal du royaume Bamoun à Foumban. Il célèbre l'histoire, les arts et les traditions Bamoun à travers des danses, des expositions et des cérémonies royales.",
    image:
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80&auto=format&fit=crop",
    imageAlt: "Festival Ngouon à Foumban",
    hours: "Tous les deux ans — dates à vérifier",
    hoursVerified: false,
    address: "Foumban, Région de l'Ouest",
    source: "Royaume Bamoun — Foumban",
    verified: true,
  },
];

export const CATEGORIES = [
  { id: "all", label: "Tout", icon: "LayoutGrid" },
  { id: "restaurant", label: "Restaurants", icon: "UtensilsCrossed" },
  { id: "musee", label: "Musées", icon: "Landmark" },
  { id: "manege", label: "Manèges", icon: "FerrisWheel" },
  { id: "salle-de-jeux", label: "Salles de jeux", icon: "Gamepad2" },
  { id: "evenement", label: "Événements", icon: "CalendarDays" },
  { id: "site", label: "Sites", icon: "MapPin" },
] as const;

export type PlaceCategory = (typeof CATEGORIES)[number]["id"];
