/**
 * Sample institutional content for the demonstration: the companies, the
 * team, projects, partners, gallery, news and the words on each page.
 *
 * All of it is fictional, as agreed. Legal identifiers are left as visible
 * placeholders rather than invented numbers, and the founder's biography is
 * a placeholder too: it will be written and validated by the Group.
 */

export type Bilingual = { fr: string; en: string }

const TBC: Bilingual = { fr: 'À compléter', en: 'To be provided' }

// --- companies ---------------------------------------------------------------

export type CompanySeed = {
  key: 'mfc' | 'eac'
  shortName: string
  name: string
  initials: string
  colour: string
  cover: string
  order: number
  email: string
  phone: string
  registeredAddress: string
  country: Bilingual
  tagline: Bilingual
  summary: Bilingual
  body: { fr: string[]; en: string[] }
  facts: { fr: { label: string; value: string }[]; en: { label: string; value: string }[] }
  address: Bilingual
}

export const companies: CompanySeed[] = [
  {
    key: 'mfc',
    shortName: 'MFC',
    name: 'Madagascar Fragrances Company',
    initials: 'MFC',
    colour: '#1d3d23',
    cover: 'journal-cacao-fermentation',
    order: 1,
    email: 'mfc@demo.local',
    phone: '+261 00 00 000 00',
    registeredAddress: 'Antananarivo, Madagascar — adresse complète à compléter / full address to be provided',
    country: { fr: 'Madagascar', en: 'Madagascar' },
    tagline: {
      fr: 'Approvisionnement, préparation et export depuis Madagascar',
      en: 'Sourcing, processing and export from Madagascar',
    },
    summary: {
      fr: 'MFC travaille au plus près des producteurs de la SAVA, de Nosy Be et de la côte est. Elle sélectionne, prépare et exporte la vanille, les huiles essentielles et les épices proposées sous la marque du Groupe.',
      en: 'MFC works closely with growers in SAVA, Nosy Be and along the east coast. It selects, prepares and exports the vanilla, essential oils and spices offered under the Group brand.',
    },
    body: {
      fr: [
        'Madagascar Fragrances Company est une société de droit malgache. Elle achète directement auprès de coopératives et de producteurs, contrôle chaque lot et en assure la préparation : affinage de la vanille, distillation, tri et séchage des épices.',
        'Son équipe qualité suit chaque étape, de la récolte à l’expédition, et prépare la documentation demandée par les clients professionnels : fiches techniques, certificats d’analyse, origine.',
        'Texte de démonstration : la présentation définitive de MFC sera fournie et validée par la société.',
      ],
      en: [
        'Madagascar Fragrances Company is a company incorporated in Madagascar. It buys directly from cooperatives and growers, checks every lot and handles the preparation: vanilla curing, distillation, sorting and drying of spices.',
        'Its quality team follows every step from harvest to shipment, and prepares the documents professional buyers ask for: technical sheets, certificates of analysis, origin.',
        'Sample text: the final presentation of MFC will be supplied and approved by the company.',
      ],
    },
    facts: {
      fr: [
        { label: 'Activités', value: 'Vanille, huiles essentielles, épices' },
        { label: 'Approvisionnement', value: 'SAVA, Nosy Be, côte est' },
        { label: 'Implantation', value: 'Antananarivo' },
        { label: 'Clients', value: 'Professionnels, à l’export' },
      ],
      en: [
        { label: 'Activities', value: 'Vanilla, essential oils, spices' },
        { label: 'Sourcing', value: 'SAVA, Nosy Be, east coast' },
        { label: 'Based in', value: 'Antananarivo' },
        { label: 'Customers', value: 'Professional buyers, for export' },
      ],
    },
    address: { fr: 'Antananarivo\nMadagascar', en: 'Antananarivo\nMadagascar' },
  },
  {
    key: 'eac',
    shortName: 'EAC',
    name: 'EURUSA AFRASIA CORPORATION',
    initials: 'EAC',
    colour: '#8a6226',
    cover: 'journal-conserver-epices',
    order: 2,
    email: 'eac@demo.local',
    phone: '+33 1 00 00 00 00',
    registeredAddress: 'France — adresse complète à compléter / full address to be provided',
    country: { fr: 'France', en: 'France' },
    tagline: {
      fr: 'Import, distribution et relations commerciales en Europe',
      en: 'Import, distribution and commercial relations in Europe',
    },
    summary: {
      fr: 'Établie en France, EAC importe et distribue en Europe une sélection de produits naturels de Madagascar. Elle accompagne les clients professionnels — échantillons, devis, logistique — et prépare une boutique en ligne.',
      en: 'Based in France, EAC imports and distributes a selection of natural products from Madagascar across Europe. It looks after professional customers — samples, quotations, logistics — and is preparing an online store.',
    },
    body: {
      fr: [
        'EURUSA AFRASIA CORPORATION est une société de droit français. Elle est l’interlocuteur des clients européens : demandes de devis, envoi d’échantillons, organisation des livraisons et suivi après-vente.',
        'EAC prépare également une boutique en ligne, qui permettra de commander certains produits directement. Les fiches produits du site pourront y renvoyer dès son ouverture.',
        'Texte de démonstration : la présentation définitive d’EAC sera fournie et validée par la société.',
      ],
      en: [
        'EURUSA AFRASIA CORPORATION is a company incorporated in France. It is the point of contact for European customers: quotation requests, samples, delivery arrangements and after-sales follow-up.',
        'EAC is also preparing an online store, where some products can be ordered directly. The product pages on this site will be able to link to it as soon as it opens.',
        'Sample text: the final presentation of EAC will be supplied and approved by the company.',
      ],
    },
    facts: {
      fr: [
        { label: 'Activités', value: 'Import, distribution, service client' },
        { label: 'Clients', value: 'Industriels, artisans, épiceries fines' },
        { label: 'Marchés', value: 'Union européenne' },
        { label: 'Boutique en ligne', value: 'En préparation' },
      ],
      en: [
        { label: 'Activities', value: 'Import, distribution, customer service' },
        { label: 'Customers', value: 'Manufacturers, artisans, delicatessens' },
        { label: 'Markets', value: 'European Union' },
        { label: 'Online store', value: 'In preparation' },
      ],
    },
    address: { fr: 'France', en: 'France' },
  },
]

export const legalPlaceholders = { legalForm: TBC, registration: 'À compléter / To be provided' }

// --- team -------------------------------------------------------------------------

export type TeamSeed = {
  name: string
  initials: string
  colour: string
  company: 'mfc' | 'eac' | null
  founder?: boolean
  order: number
  role: Bilingual
  bio: Bilingual
}

export const team: TeamSeed[] = [
  {
    name: 'Nom du fondateur · Founder’s name',
    initials: 'GJ',
    colour: '#15301b',
    company: null,
    founder: true,
    order: 0,
    role: { fr: 'Fondateur de GROUPE JAOVAZAHA', en: 'Founder of GROUPE JAOVAZAHA' },
    bio: {
      fr: 'Emplacement réservé. La présentation du fondateur — son parcours, sa vision pour le Groupe et ses sociétés — sera rédigée et validée par GROUPE JAOVAZAHA.\n\nCe texte se modifie dans l’administration : Groupe et sociétés → Fondateur et direction.',
      en: 'Placeholder. The founder’s presentation — background, and vision for the Group and its companies — will be written and approved by GROUPE JAOVAZAHA.\n\nThis text is edited in the administration area: Group and companies → Founder and management.',
    },
  },
  {
    name: 'Mialy Razafindrabe',
    initials: 'MR',
    colour: '#2b5633',
    company: null,
    order: 1,
    role: { fr: 'Coordinatrice du Groupe', en: 'Group coordinator' },
    bio: {
      fr: 'Profil fictif. Veille à la cohérence de la marque commune et à la coordination entre les sociétés.',
      en: 'Fictional profile. Looks after the shared brand and coordination between the companies.',
    },
  },
  {
    name: 'Hanta Rakoto',
    initials: 'HR',
    colour: '#1d3d23',
    company: 'mfc',
    order: 2,
    role: { fr: 'Directrice générale', en: 'Managing Director' },
    bio: {
      fr: 'Profil fictif. Dirige les opérations de MFC à Madagascar, des achats à l’expédition.',
      en: 'Fictional profile. Runs MFC’s operations in Madagascar, from purchasing to shipment.',
    },
  },
  {
    name: 'Tojo Andrianaivo',
    initials: 'TA',
    colour: '#4f6b3a',
    company: 'mfc',
    order: 3,
    role: { fr: 'Responsable qualité et approvisionnement', en: 'Head of quality and sourcing' },
    bio: {
      fr: 'Profil fictif. Suit les producteurs partenaires et le contrôle de chaque lot.',
      en: 'Fictional profile. Works with partner growers and oversees the checks on every lot.',
    },
  },
  {
    name: 'Léa Marchand',
    initials: 'LM',
    colour: '#8a6226',
    company: 'eac',
    order: 4,
    role: { fr: 'Directrice commerciale Europe', en: 'Sales Director, Europe' },
    bio: {
      fr: 'Profil fictif. Accompagne les clients professionnels européens, du premier échantillon à la livraison.',
      en: 'Fictional profile. Looks after European business customers, from the first sample to delivery.',
    },
  },
]

// --- projects -----------------------------------------------------------------------

export type ProjectSeed = {
  cover: string
  status: 'planned' | 'in-progress' | 'completed'
  company: 'mfc' | 'eac' | null
  order: number
  fr: { title: string; summary: string; location: string; period: string; body: string[] }
  en: { title: string; summary: string; location: string; period: string; body: string[] }
}

export const projects: ProjectSeed[] = [
  {
    cover: 'vanille-bourbon-2',
    status: 'in-progress',
    company: 'mfc',
    order: 1,
    fr: {
      title: 'Traçabilité de la vanille de la SAVA',
      summary: 'Identifier chaque lot de vanille, du village de production jusqu’au client final.',
      location: 'Région SAVA, Madagascar',
      period: '2025 – 2027',
      body: [
        'Projet fictif, présenté pour la démonstration.',
        'Chaque lot reçoit un identifiant dès l’achat auprès des producteurs. Les étapes de préparation — échaudage, étuvage, séchage, affinage — y sont rattachées, ainsi que les résultats des contrôles.',
        'Les clients professionnels pourront consulter ces informations avec la fiche technique de leur commande.',
      ],
    },
    en: {
      title: 'SAVA vanilla traceability',
      summary: 'Identifying every lot of vanilla, from the growing village to the end customer.',
      location: 'SAVA region, Madagascar',
      period: '2025 – 2027',
      body: [
        'Fictional project, shown for the demonstration.',
        'Every lot is given an identifier when it is bought from growers. Each preparation step — blanching, sweating, drying, conditioning — is linked to it, together with the results of quality checks.',
        'Professional customers will be able to see this information alongside the technical sheet for their order.',
      ],
    },
  },
  {
    cover: 'ylang-ylang-2',
    status: 'planned',
    company: 'mfc',
    order: 2,
    fr: {
      title: 'Modernisation de la distillation d’ylang-ylang',
      summary: 'Des alambics plus économes en bois et un meilleur contrôle des fractions.',
      location: 'Nosy Be, Madagascar',
      period: '2026 – 2028',
      body: [
        'Projet fictif, présenté pour la démonstration.',
        'Avec des distillateurs partenaires, MFC étudie le remplacement d’alambics anciens par des équipements consommant moins de bois, et un suivi plus précis de chaque fraction.',
      ],
    },
    en: {
      title: 'Upgrading ylang-ylang distillation',
      summary: 'Stills that burn less wood, and better control of each fraction.',
      location: 'Nosy Be, Madagascar',
      period: '2026 – 2028',
      body: [
        'Fictional project, shown for the demonstration.',
        'With partner distillers, MFC is studying how to replace old stills with equipment that uses less wood, and how to monitor each fraction more precisely.',
      ],
    },
  },
  {
    cover: 'gingembre-2',
    status: 'planned',
    company: 'eac',
    order: 3,
    fr: {
      title: 'Logistique européenne et boutique en ligne',
      summary: 'Un stock en France pour livrer plus vite, et une boutique en ligne pour certains produits.',
      location: 'France',
      period: '2026',
      body: [
        'Projet fictif, présenté pour la démonstration.',
        'EAC prévoit un stock tampon en France afin de raccourcir les délais de livraison en Europe, ainsi qu’une boutique en ligne. Les fiches produits de ce site pourront y renvoyer.',
      ],
    },
    en: {
      title: 'European logistics and online store',
      summary: 'Stock in France for faster delivery, and an online store for selected products.',
      location: 'France',
      period: '2026',
      body: [
        'Fictional project, shown for the demonstration.',
        'EAC plans to hold buffer stock in France to shorten delivery times across Europe, and to open an online store. The product pages on this site will be able to link to it.',
      ],
    },
  },
  {
    cover: 'clous-de-girofle-2',
    status: 'completed',
    company: null,
    order: 4,
    fr: {
      title: 'Charte qualité commune',
      summary: 'Des exigences partagées par toutes les sociétés du Groupe.',
      location: 'Madagascar et France',
      period: '2025',
      body: [
        'Projet fictif, présenté pour la démonstration.',
        'La charte fixe des règles communes : relations avec les producteurs, contrôles avant expédition, documentation remise aux clients. Chaque société l’applique sous sa propre responsabilité.',
      ],
    },
    en: {
      title: 'Shared quality charter',
      summary: 'Standards shared by every company in the Group.',
      location: 'Madagascar and France',
      period: '2025',
      body: [
        'Fictional project, shown for the demonstration.',
        'The charter sets common rules: relations with growers, checks before shipment, documentation provided to customers. Each company applies it under its own responsibility.',
      ],
    },
  },
]

// --- partners -----------------------------------------------------------------------

export type PartnerSeed = {
  name: string
  initials: string
  colour: string
  type: 'cooperative' | 'logistics' | 'laboratory' | 'distributor' | 'institutional' | 'other'
  order: number
  country: Bilingual
  description: Bilingual
}

export const partners: PartnerSeed[] = [
  {
    name: 'Coopérative Tsara Vanilla',
    initials: 'TV',
    colour: '#2b5633',
    type: 'cooperative',
    order: 1,
    country: { fr: 'Madagascar', en: 'Madagascar' },
    description: {
      fr: 'Partenaire fictif. Une centaine de producteurs de vanille de la SAVA.',
      en: 'Fictional partner. Around a hundred vanilla growers in SAVA.',
    },
  },
  {
    name: 'Nosy Fleurs Distillation',
    initials: 'NF',
    colour: '#6b4f8a',
    type: 'cooperative',
    order: 2,
    country: { fr: 'Madagascar', en: 'Madagascar' },
    description: {
      fr: 'Partenaire fictif. Cueillette et distillation d’ylang-ylang à Nosy Be.',
      en: 'Fictional partner. Ylang-ylang picking and distillation on Nosy Be.',
    },
  },
  {
    name: 'Océan Indien Fret',
    initials: 'OI',
    colour: '#2f5d7c',
    type: 'logistics',
    order: 3,
    country: { fr: 'Madagascar et France', en: 'Madagascar and France' },
    description: {
      fr: 'Partenaire fictif. Transport maritime et aérien entre Toamasina et l’Europe.',
      en: 'Fictional partner. Sea and air freight between Toamasina and Europe.',
    },
  },
  {
    name: 'Laboratoire Qualis Analyse',
    initials: 'QA',
    colour: '#8a6226',
    type: 'laboratory',
    order: 4,
    country: { fr: 'France', en: 'France' },
    description: {
      fr: 'Partenaire fictif. Analyses de vanilline, d’humidité et de résidus.',
      en: 'Fictional partner. Testing for vanillin, moisture and residues.',
    },
  },
  {
    name: 'Maison Épices Europe',
    initials: 'ME',
    colour: '#7a3b2a',
    type: 'distributor',
    order: 5,
    country: { fr: 'Belgique', en: 'Belgium' },
    description: {
      fr: 'Partenaire fictif. Distribution auprès des épiceries fines du Benelux.',
      en: 'Fictional partner. Distribution to delicatessens across the Benelux.',
    },
  },
]

// --- gallery ------------------------------------------------------------------------

export type AlbumSeed = { photos: string[]; date: string; order: number; title: Bilingual; description: Bilingual }

export const albums: AlbumSeed[] = [
  {
    photos: ['journal-vanille-affinage', 'vanille-bourbon', 'vanille-bourbon-2', 'vanille-bourbon-3', 'vanille-bourbon-4'],
    date: '2026-07-01',
    order: 1,
    title: { fr: 'Vanille, de la gousse à l’affinage', en: 'Vanilla, from pod to curing' },
    description: {
      fr: 'Photographies de démonstration. Elles seront remplacées par les photographies officielles du Groupe.',
      en: 'Sample photographs. They will be replaced by the Group’s official photography.',
    },
  },
  {
    photos: ['ylang-ylang', 'ylang-ylang-3', 'clous-de-girofle', 'clous-de-girofle-3', 'poivre-noir', 'poivre-noir-3', 'baies-roses', 'curcuma-2'],
    date: '2026-05-01',
    order: 2,
    title: { fr: 'Huiles essentielles et épices', en: 'Essential oils and spices' },
    description: {
      fr: 'Ylang-ylang, girofle, poivres et curcuma.',
      en: 'Ylang-ylang, cloves, peppers and turmeric.',
    },
  },
  {
    photos: ['journal-cacao-fermentation', 'cacao', 'cacao-2', 'cacao-3', 'cacao-4'],
    date: '2026-03-01',
    order: 3,
    title: { fr: 'Cacao du Sambirano', en: 'Sambirano cocoa' },
    description: {
      fr: 'Cabosses, fermentation et fèves séchées.',
      en: 'Pods, fermentation and dried beans.',
    },
  },
]

// --- news ---------------------------------------------------------------------------

export type InlineImageSeed = {
  afterParagraph: number
  image: string
  alt: Bilingual
}

export type NewsSeed = {
  slug: string
  cover: string
  coverAlt: Bilingual
  daysAgo: number
  inlineImages?: InlineImageSeed[]
  fr: { title: string; excerpt: string; body: string[] }
  en: { title: string; excerpt: string; body: string[] }
}

export const NEWS_AUTHOR = { name: 'Communication GROUPE JAOVAZAHA', initials: 'GJ', colour: '#15301b' }

export const news: NewsSeed[] = [
  {
    slug: 'identite-commune',
    cover: 'journal-conserver-epices',
    coverAlt: { fr: 'Bocaux d’épices en verre sur une étagère', en: 'Glass jars of spices on a shelf' },
    daysAgo: 3,
    fr: {
      title: 'GROUPE JAOVAZAHA, une identité commune pour MFC et EAC',
      excerpt:
        'Une marque partagée relie désormais nos activités à Madagascar et en France, sans rien changer à l’indépendance juridique de chaque société.',
      body: [
        'Actualité fictive, présentée pour la démonstration.',
        'GROUPE JAOVAZAHA rassemble sous une même identité Madagascar Fragrances Company (MFC), à Madagascar, et EURUSA AFRASIA CORPORATION (EAC), en France.',
        'Ce n’est pas une société holding : chaque société conserve sa propre existence juridique, ses responsables et ses engagements. Les devis, contrats et factures sont toujours émis par la société concernée.',
        'Le nouveau site présente cette organisation, les produits proposés et les projets en cours.',
      ],
    },
    en: {
      title: 'GROUPE JAOVAZAHA, a shared identity for MFC and EAC',
      excerpt:
        'A shared brand now connects our activities in Madagascar and in France, without changing the legal independence of either company.',
      body: [
        'Fictional news item, shown for the demonstration.',
        'GROUPE JAOVAZAHA brings Madagascar Fragrances Company (MFC), in Madagascar, and EURUSA AFRASIA CORPORATION (EAC), in France, together under one identity.',
        'It is not a holding company: each company keeps its own legal existence, management and commitments. Quotations, contracts and invoices are always issued by the company concerned.',
        'The new website presents this organisation, the products on offer and the projects under way.',
      ],
    },
  },
  {
    slug: 'campagne-vanille',
    cover: 'journal-vanille-affinage',
    coverAlt: { fr: 'Gousses de vanille noires et souples', en: 'Supple black vanilla pods' },
    daysAgo: 12,
    fr: {
      title: 'Ouverture de la campagne de préparation de la vanille dans la SAVA',
      excerpt: 'Échaudage, étuvage, séchage : MFC et ses producteurs partenaires lancent la préparation de la nouvelle récolte.',
      body: [
        'Actualité fictive, présentée pour la démonstration.',
        'La récolte terminée, les gousses vertes sont échaudées, mises à suer en caisses, puis séchées au soleil pendant plusieurs semaines. L’affinage se poursuit ensuite pendant deux à trois mois.',
        'Cette année, chaque lot est suivi dans le cadre du programme de traçabilité lancé par MFC.',
      ],
    },
    en: {
      title: 'The vanilla curing season opens in SAVA',
      excerpt: 'Blanching, sweating, drying: MFC and its partner growers begin preparing the new harvest.',
      body: [
        'Fictional news item, shown for the demonstration.',
        'Once harvested, the green pods are blanched, sweated in boxes, then dried in the sun over several weeks. Conditioning then continues for two to three months.',
        'This year every lot is followed through MFC’s traceability programme.',
      ],
    },
  },
  {
    slug: 'cacao-fermentation',
    cover: 'journal-cacao-fermentation',
    coverAlt: { fr: 'Cabosse de cacao ouverte, fèves dans leur pulpe', en: 'An open cacao pod, beans in their pulp' },
    daysAgo: 26,
    fr: {
      title: 'Cacao : un suivi renforcé de la fermentation',
      excerpt: 'Avec ses partenaires du Sambirano, MFC contrôle désormais chaque lot par une coupe d’échantillons avant séchage.',
      body: [
        'Actualité fictive, présentée pour la démonstration.',
        'Une fève bien fermentée est brune et fissurée à l’intérieur ; une fève grise et compacte ne l’a pas été. Le test de coupe permet de le vérifier sur chaque lot avant le séchage.',
        'Les résultats sont joints à la documentation remise aux clients professionnels.',
      ],
    },
    en: {
      title: 'Cocoa: closer checks on fermentation',
      excerpt: 'With its partners in the Sambirano, MFC now checks every lot with a cut test before drying.',
      body: [
        'Fictional news item, shown for the demonstration.',
        'A well-fermented bean is brown and cracked inside; a grey, dense bean was not fermented. The cut test checks this on every lot before drying.',
        'The results are included in the documents provided to professional customers.',
      ],
    },
  },
  {
    slug: 'salon-professionnel',
    cover: 'journal-ceylan-cassia',
    coverAlt: { fr: 'Bâtons d’épices sur un linge clair', en: 'Spice sticks on pale linen' },
    daysAgo: 40,
    fr: {
      title: 'EAC présentera la sélection du Groupe à un salon professionnel',
      excerpt: 'Vanille, huiles essentielles et épices : rendez-vous avec les acheteurs européens.',
      body: [
        'Actualité fictive, présentée pour la démonstration.',
        'L’équipe d’EAC y présentera la sélection de produits du Groupe et recevra les demandes d’échantillons et de devis.',
        'Les rendez-vous peuvent être demandés à l’avance depuis la page Contact.',
      ],
    },
    en: {
      title: 'EAC to present the Group’s selection at a trade fair',
      excerpt: 'Vanilla, essential oils and spices: meeting European buyers.',
      body: [
        'Fictional news item, shown for the demonstration.',
        'EAC’s team will present the Group’s selection and take requests for samples and quotations.',
        'Meetings can be booked in advance from the Contact page.',
      ],
    },
  },

  {
    slug: 'distillation-ylang-nosy-be',
    cover: 'journal-trois-facons',
    coverAlt: { fr: 'Fleurs d’ylang-ylang fraîchement récoltées', en: 'Freshly harvested ylang-ylang flowers' },
    daysAgo: 55,
    inlineImages: [
      { afterParagraph: 2, image: 'inline-fleurs-tropicales', alt: { fr: 'Fleurs tropicales jaunes fraîchement cueillies', en: 'Freshly picked yellow tropical flowers' } },
      { afterParagraph: 6, image: 'inline-huile-essentielle', alt: { fr: 'Flacons d’huile essentielle ambre', en: 'Amber essential oil bottles' } },
    ],
    fr: {
      title: 'Distillation de l’ylang-ylang à Nosy Be : de la fleur au flacon',
      excerpt:
        'MFC supervise chaque étape, de la cueillette avant l’aube à la distillation fractionnée, pour garantir la qualité « extra » de son huile essentielle.',
      body: [
        'Actualité fictive, présentée pour la démonstration.',
        'À Nosy Be, les fleurs d’ylang-ylang sont cueillies avant le lever du soleil, quand leur teneur en composés aromatiques est la plus concentrée. Elles sont ensuite transportées en moins d’une heure vers l’alambic.',
        'La distillation à la vapeur d’eau dure entre douze et vingt heures. Elle est fractionnée : la première fraction, dite « extra », recueille les molécules les plus légères et les plus florales. C’est cette fraction que recherche la parfumerie haut de gamme.',
        'L’équipe qualité de MFC prélève un échantillon de chaque lot pour analyse. Les fiches techniques — profil olfactif, densité, indice de réfraction — accompagnent chaque expédition vers EAC en France.',
        'Ce suivi rigoureux permet au Groupe de proposer une huile essentielle traçable, du champ au client professionnel.',
        'L’alambic utilisé à Nosy Be est un équipement traditionnel en cuivre ou en inox, alimenté par un foyer à bois ou à gaz. Le distillateur, souvent formé par transmission familiale, surveille la température et le débit de vapeur tout au long du processus. Son expérience est déterminante : une chauffe trop forte brûle les fleurs, une chauffe trop faible laisse échapper les molécules les plus délicates.',
        'Outre l’huile essentielle, la distillation produit de l’eau florale, aussi appelée hydrolat d’ylang-ylang. Cet hydrolat contient une faible concentration de composés aromatiques et peut être utilisé en cosmétique naturelle — lotions toniques, brumes corporelles — ou comme ingrédient d’appoint pour des formulations légères.',
        'La fraction « extra », récoltée durant les premières heures de distillation, est la plus prisée en parfumerie fine. Les fractions suivantes — Première, Deuxième et Troisième — trouvent leurs débouchés dans les savons, détergents parfumés et produits d’hygiène corporelle, où un profil olfactif plus lourd est acceptable.',
        'MFC veille à ce que chaque lot soit accompagné d’un certificat d’origine, d’un chromatogramme et d’une fiche de sécurité (FDS). Ces documents garantissent la conformité aux réglementations européennes, notamment le règlement REACH et les normes IFRA qui encadrent l’utilisation des matières premières dans la parfumerie.',
        'Pour les producteurs locaux, la distillation de l’ylang-ylang représente une source de revenus stable durant la saison de floraison, qui s’étend généralement de novembre à juin. MFC collabore directement avec ces cueilleurs et distillateurs, contribuant ainsi à maintenir un savoir-faire artisanal tout en assurant un niveau de qualité constant.',
      ],
    },
    en: {
      title: 'Ylang-ylang distillation in Nosy Be: from flower to bottle',
      excerpt:
        'MFC oversees every step, from pre-dawn picking to fractional distillation, to guarantee the “extra” grade of its essential oil.',
      body: [
        'Fictional news item, shown for the demonstration.',
        'On Nosy Be, ylang-ylang flowers are picked before sunrise, when their concentration of aromatic compounds is at its peak. They are then transported to the still in under an hour.',
        'Steam distillation takes between twelve and twenty hours. It is fractional: the first fraction, known as “extra”, captures the lightest and most floral molecules. This is the fraction that high-end perfumery looks for.',
        'MFC’s quality team takes a sample from every lot for analysis. The technical sheets — olfactory profile, density, refractive index — accompany each shipment to EAC in France.',
        'This careful tracking allows the Group to offer a fully traceable essential oil, from the field to the professional buyer.',
        'The still used on Nosy Be is a traditional piece of equipment, made of copper or stainless steel, heated by a wood or gas fire. The distiller, often trained through family knowledge passed down over generations, monitors the temperature and the steam flow throughout the process. Experience is decisive: too much heat scorches the flowers, while too little lets the most delicate molecules escape.',
        'Besides essential oil, the distillation also produces floral water, known as ylang-ylang hydrolat. This hydrolat contains a low concentration of aromatic compounds and can be used in natural cosmetics — toning lotions, body mists — or as a supporting ingredient in light formulations.',
        'The \u201Cextra\u201D fraction, collected during the first hours of distillation, is the most prized in fine perfumery. The subsequent fractions — First, Second and Third — find their markets in soaps, scented detergents and personal-care products, where a heavier olfactory profile is acceptable.',
        'MFC ensures that every lot is accompanied by a certificate of origin, a chromatogram and a safety data sheet (SDS). These documents guarantee compliance with European regulations, in particular the REACH regulation and the IFRA standards that govern the use of raw materials in perfumery.',
        'For local producers, ylang-ylang distillation provides a stable source of income during the flowering season, which generally runs from November to June. MFC works directly with these pickers and distillers, helping to preserve artisanal know-how while maintaining a consistent level of quality.',
      ],
    },
  },
  {
    slug: 'epices-europe-eac',
    cover: 'journal-chocolat-chaud',
    coverAlt: { fr: 'Épices et cacao prêts à l’expédition', en: 'Spices and cocoa ready for shipment' },
    daysAgo: 68,
    fr: {
      title: 'De Madagascar à l’Europe : comment EAC distribue les épices du Groupe',
      excerpt:
        'Vanille, girofle, poivre, cacao — EAC réceptionne, contrôle et distribue les produits de MFC aux professionnels européens.',
      body: [
        'Actualité fictive, présentée pour la démonstration.',
        'Lorsqu’un lot de vanille, de girofle ou de cacao quitte Madagascar, il est accompagné de sa documentation : certificat d’origine, fiche technique, résultats d’analyse.',
        'À son arrivée en France, l’équipe d’EAC vérifie la conformité du lot : poids, humidité, aspect visuel. Chaque produit est stocké dans des conditions adaptées — la vanille au sec et à l’abri de la lumière, les huiles essentielles en flacons ambrés à température stable.',
        'EAC gère ensuite les échantillons, les devis et la logistique pour les acheteurs professionnels en Europe : importateurs, épiceries fines, chocolatiers, laboratoires cosmétiques.',
        'L’objectif est simple : que le professionnel reçoive un produit dont il connaît l’origine exacte, la préparation et les caractéristiques techniques, avec un interlocuteur en France.',
      ],
    },
    en: {
      title: 'From Madagascar to Europe: how EAC distributes the Group’s spices',
      excerpt:
        'Vanilla, cloves, pepper, cocoa — EAC receives, inspects and distributes MFC’s products to European professionals.',
      body: [
        'Fictional news item, shown for the demonstration.',
        'When a lot of vanilla, cloves or cocoa leaves Madagascar, it comes with full documentation: certificate of origin, technical sheet, analysis results.',
        'On arrival in France, EAC’s team checks the lot for compliance: weight, moisture, visual appearance. Each product is stored in the right conditions — vanilla kept dry and away from light, essential oils in amber bottles at a stable temperature.',
        'EAC then handles samples, quotations and logistics for professional buyers across Europe: importers, fine grocers, chocolatiers, cosmetics laboratories.',
        'The goal is straightforward: the professional buyer receives a product whose exact origin, preparation and technical characteristics are known, with a contact in France.',
      ],
    },
  },

  {
    slug: 'mfc-matieres-premieres-naturelles',
    cover: 'journal-trois-facons',
    coverAlt: { fr: 'Alambic traditionnel et fleurs d’ylang-ylang', en: 'Traditional still and ylang-ylang flowers' },
    daysAgo: 82,
    fr: {
      title: 'MFC, fournisseur de matières premières naturelles de Madagascar',
      excerpt:
        'Madagascar Fragrances Company ne fabrique pas de parfum fini — elle fournit l’huile essentielle d’ylang-ylang et les épices qui alimentent les industries de la parfumerie, de la cosmétique et de l’agroalimentaire.',
      body: [
        'Actualité fictive, présentée pour la démonstration.',
        'MFC a pour vocation première d’approvisionner le marché professionnel en matières premières naturelles originaires de Madagascar. L’huile essentielle d’ylang-ylang, produite par distillation à la vapeur sur l’île de Nosy Be, est destinée aux parfumeurs et aux laboratoires cosmétiques.',
        'Le procédé est ancestral : les fleurs fraîches sont placées dans un alambic, traversées par la vapeur d’eau. La vapeur entraîne les composés aromatiques, puis elle est refroidie et condensée. L’huile essentielle se sépare alors de l’eau florale.',
        'Plusieurs fractions sont collectées au cours de la distillation — Extra, Première, Deuxième et Troisième — chacune possédant un profil olfactif et des usages différents selon la durée de distillation et les exigences de l’acheteur.',
        'Au-delà de l’ylang-ylang, MFC s’approvisionne en vanille, girofle et cacao, destinés aux industries alimentaires, aromatiques et aux professionnels du commerce équitable.',
        'EAC, implantée en France, assure la promotion et la distribution internationale de ces produits. Ensemble, les deux sociétés du Groupe couvrent l’intégralité de la chaîne : de la récolte à Madagascar à la livraison chez le client professionnel en Europe.',
      ],
    },
    en: {
      title: 'MFC, a supplier of natural raw materials from Madagascar',
      excerpt:
        'Madagascar Fragrances Company does not manufacture finished perfume — it supplies the ylang-ylang essential oil and spices that feed the perfumery, cosmetics and food industries.',
      body: [
        'Fictional news item, shown for the demonstration.',
        'MFC’s core mission is to supply the professional market with natural raw materials from Madagascar. Ylang-ylang essential oil, produced by steam distillation on the island of Nosy Be, is intended for perfumers and cosmetics laboratories.',
        'The process is time-honoured: fresh flowers are placed inside a still and steam passes through them. The steam carries the aromatic compounds, which are then cooled and condensed. The essential oil separates from the floral water.',
        'Several fractions are collected during distillation — Extra, First, Second and Third — each with a different olfactory profile and use, depending on the distillation period and the buyer’s requirements.',
        'Beyond ylang-ylang, MFC sources vanilla, cloves and cocoa, intended for the food, flavouring and fair-trade industries.',
        'EAC, based in France, handles the international promotion and distribution of these products. Together, the Group’s two companies cover the entire chain: from harvest in Madagascar to delivery to the professional buyer in Europe.',
      ],
    },
  },

  {
    slug: 'nosy-be-ile-aux-parfums',
    cover: 'nosy-be-island',
    coverAlt: { fr: 'Vue panoramique de Nosy Iranja près de Nosy Be, Madagascar', en: 'Panoramic view of Nosy Iranja near Nosy Be, Madagascar' },
    daysAgo: 95,
    inlineImages: [
      { afterParagraph: 3, image: 'inline-jardin-tropical', alt: { fr: 'Plage tropicale de Nosy Be, Madagascar', en: 'Tropical beach of Nosy Be, Madagascar' } },
      { afterParagraph: 9, image: 'inline-epices', alt: { fr: 'Épices variées de Madagascar', en: 'Assorted spices from Madagascar' } },
    ],
    fr: {
      title: 'Nosy Be, l’île aux parfums : berceau de l’ylang-ylang de MFC',
      excerpt:
        'Située au nord-ouest de Madagascar, Nosy Be est le point de départ de toute l’activité du Groupe. C’est là que MFC produit l’huile essentielle d’ylang-ylang, matière première destinée à la parfumerie et à la cosmétique professionnelle.',
      body: [
        'Actualité fictive, présentée pour la démonstration.',
        'Nosy Be est une île tropicale et touristique située au large de la côte nord-ouest de Madagascar. Elle est traditionnellement surnommée \u00ab\u00a0l’île aux parfums\u00a0\u00bb, principalement en raison de ses plantations d’ylang-ylang et d’autres plantes aromatiques.',
        'Lorsque les ylang-ylang sont en fleurs, leurs pétales jaunes libèrent un parfum puissant, doux et exotique. Dans les zones où poussent de nombreux arbres, leur fragrance se répand dans l’air ambiant. Ce parfum naturel fait partie de l’identité, de l’histoire et de la réputation de Nosy Be.',
        'Depuis des générations, les producteurs locaux récoltent les fleurs fraîches, souvent tôt le matin, et les distillent pour obtenir l’huile essentielle d’ylang-ylang. Le procédé repose sur la distillation à la vapeur d’eau : les fleurs sont placées dans un alambic, traversées par la vapeur qui entraîne les composés aromatiques. La vapeur est ensuite refroidie et condensée, permettant à l’huile essentielle de se séparer de l’eau florale.',
        'Différentes fractions sont collectées au cours de la distillation \u2014 Extra, Première, Deuxième et Troisième \u2014 chacune possédant un profil olfactif et des usages différents selon la durée de distillation et les exigences de l’acheteur.',
        'MFC ne fabrique pas de parfum fini. Sa vocation est d’approvisionner, contrôler, conditionner et commercialiser l’huile essentielle d’ylang-ylang naturelle en tant que matière première. Au-delà de l’ylang-ylang, MFC fournit également de la vanille, du girofle et du cacao, destinés aux industries alimentaires et aromatiques.',
        'EAC, basée en France, assure la promotion et la distribution internationale de ces produits. Ensemble, les deux sociétés du Groupe couvrent toute la chaîne : de la récolte à Madagascar à la livraison chez le client professionnel en Europe.',
        'L’ylang-ylang (Cananga odorata) est un arbre tropical qui prospère dans le climat chaud et humide de Nosy Be. Il peut atteindre vingt mètres de hauteur à l’état sauvage, mais les cultivateurs le maintiennent généralement à une taille plus basse, autour de trois à cinq mètres, afin de faciliter la cueillette manuelle des fleurs.',
        'La floraison s’étend sur une grande partie de l’année, avec un pic entre novembre et mars, lorsque la chaleur et l’humidité sont les plus intenses. Les fleurs passent du vert au jaune vif en mûrissant : c’est à ce stade précis qu’elles dégagent le parfum le plus concentré et sont récoltées.',
        'Au-delà de l’ylang-ylang, Nosy Be abrite également des plantations de poivre, de café, de cacao et de vétiver. Cette diversité agricole contribue à l’économie locale et fait de l’île un territoire aromatique unique. Pour de nombreuses familles, la cueillette et la distillation constituent une activité saisonnière essentielle.',
        'Le Groupe s’inscrit dans cette réalité locale. En travaillant avec les producteurs de Nosy Be, MFC participe au maintien d’une filière artisanale qui allie savoir-faire ancestral et exigences du marché international. Chaque flacon d’huile essentielle porte en lui une partie de l’histoire de l’île.',
      ],
    },
    en: {
      title: 'Nosy Be, the Perfume Island: birthplace of MFC’s ylang-ylang',
      excerpt:
        'Located off the north-west coast of Madagascar, Nosy Be is the starting point of the Group’s entire activity. It is here that MFC produces the ylang-ylang essential oil intended for the professional perfumery and cosmetics industries.',
      body: [
        'Fictional news item, shown for the demonstration.',
        'Nosy Be is a beautiful tropical and tourist island located off the north-west coast of Madagascar. It is traditionally known as \u201CThe Perfume Island,\u201D mainly because of its ylang-ylang plantations and other aromatic plants.',
        'When the ylang-ylang trees are in bloom, their yellow flowers release a powerful, sweet and exotic fragrance. In areas where many trees grow, their scent can spread through the surrounding air. This natural perfume has become part of the identity, history and reputation of Nosy Be.',
        'For generations, local producers have harvested the fresh flowers, often early in the day, and distilled them to obtain ylang-ylang essential oil. The process relies on steam distillation: fresh flowers are placed inside a still and steam passes through them, carrying the aromatic compounds. The steam is then cooled and condensed, allowing the essential oil to separate from the floral water.',
        'Different fractions may be collected during the distillation \u2014 Extra, First, Second and Third grades \u2014 each with different fragrance characteristics and uses depending on the distillation period and the buyer’s requirements.',
        'MFC does not manufacture finished perfume. Its core role is to source, control, package and commercialise natural ylang-ylang essential oil as a raw material. Beyond ylang-ylang, MFC also supplies vanilla, cloves and cocoa, intended for the food and flavouring industries.',
        'EAC, based in France, handles the international promotion and distribution of these products. Together, the Group’s two companies cover the entire chain: from harvest in Madagascar to delivery to the professional buyer in Europe.',
        'Ylang-ylang (Cananga odorata) is a tropical tree that thrives in Nosy Be’s warm, humid climate. It can reach twenty metres in the wild, but growers typically keep it at a more manageable height of three to five metres so the flowers can be picked by hand.',
        'Flowering extends over much of the year, peaking between November and March when heat and humidity are at their strongest. The flowers turn from green to bright yellow as they mature: it is at this precise stage that they release their most concentrated fragrance and are harvested.',
        'Beyond ylang-ylang, Nosy Be is also home to plantations of pepper, coffee, cocoa and vetiver. This agricultural diversity supports the local economy and makes the island a unique aromatic territory. For many families, picking and distilling are an essential seasonal livelihood.',
        'The Group is embedded in this local reality. By working with Nosy Be’s producers, MFC helps sustain an artisanal supply chain that combines ancestral know-how with the demands of the international market. Every bottle of essential oil carries a piece of the island’s story.',
      ],
    },
  },

  {
    slug: 'parfumerie-matieres-premieres-madagascar',
    cover: 'parfumerie-artisanale',
    coverAlt: { fr: 'Flacons de parfum artisanal sur une étagère en bois', en: 'Artisan perfume bottles on a wooden shelf' },
    daysAgo: 40,
    inlineImages: [
      { afterParagraph: 3, image: 'inline-parfumeur', alt: { fr: 'Parfumeur artisan prélevant une essence', en: 'Artisan perfumer sampling an essence' } },
      { afterParagraph: 7, image: 'inline-flacons-parfum', alt: { fr: 'Flacons de matières premières aromatiques', en: 'Bottles of aromatic raw materials' } },
    ],
    fr: {
      title: 'La parfumerie, débouché naturel des matières premières de Madagascar',
      excerpt:
        'L’ylang-ylang, la vanille et le vétiver de Madagascar figurent parmi les ingrédients les plus recherchés par l’industrie de la parfumerie. MFC fournit ces matières premières brutes, qu’EAC distribue en Europe.',
      body: [
        'Actualité fictive, présentée pour la démonstration.',
        'Madagascar occupe une place à part dans le monde de la parfumerie. L’île produit certaines des matières premières les plus prisées des parfumeurs : l’ylang-ylang, la vanille Bourbon, le vétiver, le poivre noir et le girofle. Ces ingrédients naturels entrent dans la composition de nombreuses créations olfactives, des eaux de toilette aux parfums de niche.',
        'L’huile essentielle d’ylang-ylang, produite à Nosy Be, est l’une des pièces maîtresses de la parfumerie florale. Sa fraîcheur, sa douceur et son caractère exotique en font un ingrédient incontournable. La fraction «\u00a0extra\u00a0», recueillie dès les premières heures de distillation, est la plus légère et la plus florale : c’est celle que recherchent les maisons de parfumerie haut de gamme.',
        'Le travail du parfumeur consiste à assembler des dizaines, parfois des centaines d’ingrédients pour composer un accord harmonieux. Chaque matière première apporte une note particulière : l’ylang-ylang déploie des facettes florales et jasminées, la vanille ajoute de la rondeur et de la chaleur, le vétiver ancre la composition avec des notes boisées et terreuses.',
        'MFC ne formule pas de parfum fini. Son rôle est en amont : s’approvisionner auprès des producteurs malgaches, contrôler la qualité de chaque lot par analyse chromatographique, conditionner l’huile essentielle dans des contenants adaptés et l’expédier vers l’Europe.',
        'Chaque lot est accompagné de sa documentation technique : certificat d’origine, fiche de données de sécurité (FDS), chromatogramme en phase gazeuse et bulletin d’analyse. Ces documents permettent au parfumeur ou au laboratoire de connaître précisément le profil olfactif, la pureté et la composition chimique de ce qu’il va utiliser.',
        'EAC, implantée en France, assure la distribution commerciale. Elle gère les échantillons, les cotations et la logistique pour les acheteurs professionnels — maisons de parfumerie, laboratoires cosmétiques, fabricants de bougies et de produits d’ambiance.',
        'Au-delà de la parfumerie, ces matières premières alimentent d’autres filières. La vanille et le cacao intéressent les industries alimentaires. Les huiles essentielles de girofle et de ravintsara sont utilisées en aromathérapie et en cosmétique naturelle. Le poivre noir et le curcuma trouvent leur place aussi bien dans la gastronomie que dans les formulations bien-être.',
        'Le marché mondial de la parfumerie connaît un intérêt croissant pour les ingrédients naturels et traçables. Les consommateurs veulent savoir d’où viennent les matières premières qu’ils portent sur leur peau. Cette exigence de transparence renforce la pertinence du modèle du Groupe : une chaîne courte, de la récolte à Madagascar à la livraison en Europe, avec une traçabilité complète à chaque étape.',
        'En reliant les producteurs malgaches aux professionnels européens de la parfumerie, MFC et EAC contribuent à valoriser un patrimoine naturel unique. Chaque flacon d’huile essentielle d’ylang-ylang, chaque gousse de vanille, chaque épice raconte une histoire qui commence sur les terres de Madagascar.',
      ],
    },
    en: {
      title: 'Perfumery, the natural outlet for Madagascar’s raw materials',
      excerpt:
        'Ylang-ylang, vanilla and vetiver from Madagascar rank among the most sought-after ingredients in the perfumery industry. MFC supplies these raw materials, which EAC distributes across Europe.',
      body: [
        'Fictional news item, shown for the demonstration.',
        'Madagascar holds a special place in the world of perfumery. The island produces some of the raw materials most prized by perfumers: ylang-ylang, Bourbon vanilla, vetiver, black pepper and cloves. These natural ingredients feature in a wide range of olfactory creations, from eau de toilette to niche fragrances.',
        'Ylang-ylang essential oil, produced on Nosy Be, is one of the cornerstones of floral perfumery. Its freshness, sweetness and exotic character make it an indispensable ingredient. The \u201Cextra\u201D fraction, collected in the first hours of distillation, is the lightest and most floral: it is the one that high-end perfume houses seek out.',
        'The perfumer’s craft involves blending dozens, sometimes hundreds of ingredients to compose a harmonious accord. Each raw material brings a particular note: ylang-ylang unfolds floral and jasmine-like facets, vanilla adds roundness and warmth, vetiver anchors the composition with woody, earthy notes.',
        'MFC does not formulate finished perfume. Its role is upstream: sourcing from Malagasy producers, checking each lot’s quality through chromatographic analysis, packaging the essential oil in suitable containers and shipping it to Europe.',
        'Every lot comes with its technical documentation: certificate of origin, safety data sheet (SDS), gas chromatogram and analysis bulletin. These documents let the perfumer or laboratory know exactly the olfactory profile, purity and chemical composition of what they are about to use.',
        'EAC, based in France, handles commercial distribution. It manages samples, quotations and logistics for professional buyers — perfume houses, cosmetics laboratories, candle makers and home-fragrance manufacturers.',
        'Beyond perfumery, these raw materials feed other industries. Vanilla and cocoa interest the food sector. Clove and ravintsara essential oils are used in aromatherapy and natural cosmetics. Black pepper and turmeric find their place in gastronomy as well as in wellness formulations.',
        'The global perfumery market is seeing growing interest in natural, traceable ingredients. Consumers want to know where the raw materials they wear on their skin come from. This demand for transparency reinforces the relevance of the Group’s model: a short chain, from harvest in Madagascar to delivery in Europe, with complete traceability at every stage.',
        'By connecting Malagasy producers with European perfumery professionals, MFC and EAC help to showcase a unique natural heritage. Every bottle of ylang-ylang essential oil, every vanilla pod, every spice tells a story that begins on the lands of Madagascar.',
      ],
    },
  },
]

// --- page texts -------------------------------------------------------------------

export const siteSettings = {
  fr: {
    tagline: 'Relier Madagascar au monde',
    footerNote:
      'GROUPE JAOVAZAHA est une identité commune réunissant MADAGASCAR FRAGRANCES COMPANY (MFC), à Madagascar, et EURUSA AFRASIA CORPORATION (EAC), en France, deux entreprises juridiquement indépendantes.',
    newsletterHeading: 'Recevez les actualités\ndu Groupe et de ses sociétés',
    address: 'Nosy Be, Madagascar • Choisy-le-Roi, France',
  },
  en: {
    tagline: 'Connecting Madagascar to the world',
    footerNote:
      'GROUPE JAOVAZAHA is a shared brand. Madagascar Fragrances Company (Madagascar) and EURUSA AFRASIA CORPORATION (France) are legally independent companies.',
    newsletterHeading: 'Get news from the Group\nand its companies',
    address: 'Nosy Be, Madagascar • Choisy-le-Roi, France',
  },
}

export const homePage = {
  fr: {
    hero: {
      eyebrow: 'Madagascar · France',
      title: 'Relier Madagascar au monde',
      text: 'GROUPE JAOVAZAHA réunit, sous une même marque, des sociétés indépendantes qui sélectionnent, préparent et distribuent la vanille, les huiles essentielles et les épices de Madagascar.',
    },
    structure: {
      title: 'Une marque commune, des sociétés indépendantes',
      text: 'GROUPE JAOVAZAHA est l’identité commune qui relie nos activités à Madagascar et en France. Chaque société conserve sa propre existence juridique, ses responsables et ses engagements.',
      note: 'GROUPE JAOVAZAHA est une marque commune et non une société holding. Madagascar Fragrances Company (MFC), immatriculée à Madagascar, et EURUSA AFRASIA CORPORATION (EAC), immatriculée en France, sont des entreprises juridiquement indépendantes. Les devis, contrats et factures sont toujours émis par la société concernée.',
    },
    closing: {
      title: 'Un projet, une demande de devis ?',
      text: 'Dites-nous ce dont vous avez besoin — produit, volume, conditionnement, destination. La société du Groupe concernée vous répond.',
    },
  },
  en: {
    hero: {
      eyebrow: 'Madagascar · France',
      title: 'Connecting Madagascar to the world',
      text: 'GROUPE JAOVAZAHA brings together, under one brand, independent companies that select, prepare and distribute vanilla, essential oils and spices from Madagascar.',
    },
    structure: {
      title: 'One shared brand, independent companies',
      text: 'GROUPE JAOVAZAHA is the shared identity that connects our activities in Madagascar and in France. Each company keeps its own legal existence, management and commitments.',
      note: 'GROUPE JAOVAZAHA is a shared brand, not a holding company. Madagascar Fragrances Company (MFC), registered in Madagascar, and EURUSA AFRASIA CORPORATION (EAC), registered in France, are legally independent businesses. Quotations, contracts and invoices are always issued by the company concerned.',
    },
    closing: {
      title: 'A project or a quotation request?',
      text: 'Tell us what you need — product, volume, packaging, destination. The Group company concerned will answer you.',
    },
  },
  heroImage: 'journal-vanille-affinage',
  featured: ['vanille-bourbon', 'ylang-ylang', 'clous-de-girofle', 'cacao', 'poivre-noir', 'baies-roses'],
}

export const aboutPage = {
  image: 'journal-ceylan-cassia',
  fr: {
    title: 'À propos de GROUPE JAOVAZAHA',
    intro:
      'Une identité commune au service de la valorisation des matières premières naturelles de Madagascar, dans le respect des producteurs, des partenaires et des clients.',
    body: [
      'GROUPE JAOVAZAHA est né d’une conviction : les matières premières naturelles de Madagascar — notamment la vanille, les huiles essentielles, les épices et le cacao — méritent d’être sélectionnées, préparées, valorisées et commercialisées avec exigence, traçabilité et transparence.',
      'GROUPE JAOVAZAHA n’est ni une société holding ni une entité juridique distincte. Il constitue une identité commune qui réunit aujourd’hui deux entreprises juridiquement indépendantes : MADAGASCAR FRAGRANCES COMPANY (MFC), établie à Madagascar, et EURUSA AFRASIA CORPORATION (EAC), établie en France. D’autres entreprises et projets pourront ultérieurement s’associer à cette identité, sous réserve d’une présentation claire de leur statut.',
      'Ces entreprises partagent une même ambition : valoriser les produits naturels de Madagascar, construire des relations durables avec les producteurs et les partenaires, et répondre avec sérieux aux attentes des clients professionnels.',
    ],
    values: [
      { title: 'Intégrité', text: 'Des engagements clairs, des informations exactes et des relations transparentes avec nos producteurs, partenaires, prestataires et clients.' },
      { title: 'Qualité', text: 'Une attention constante portée à la qualité, à la traçabilité et à la conformité des produits, de leur sélection à leur expédition.' },
      { title: 'Partenariat', text: 'Construire des relations durables, équilibrées et respectueuses avec les producteurs, les prestataires, les partenaires et les clients.' },
      { title: 'Durabilité', text: 'Favoriser progressivement des pratiques responsables qui contribuent à préserver les ressources naturelles et les savoir-faire de Madagascar.' },
    ],
  },
  en: {
    title: 'About GROUPE JAOVAZAHA',
    intro:
      'A shared identity for companies with the same standards: bringing Madagascar’s natural products to the world, with respect for growers and customers.',
    body: [
      'Sample text. The final presentation of the Group will be supplied and approved by GROUPE JAOVAZAHA.',
      'GROUPE JAOVAZAHA grew from one conviction: Madagascar’s vanilla, essential oils and spices deserve a demanding supply chain, from the plantation to the customer.',
      'The Group is not a holding company. It is a shared brand that today connects two legally independent companies: Madagascar Fragrances Company (MFC) in Madagascar, and EURUSA AFRASIA CORPORATION (EAC) in France. Further projects may join it.',
      'What brings them together: shared values, a common quality charter and the same care for partner growers.',
    ],
    values: [
      { title: 'Integrity', text: 'Commitments kept, accurate information, clear relations with everyone.' },
      { title: 'Quality', text: 'Checks at every step, from harvest to shipment.' },
      { title: 'Partnership', text: 'Lasting relations with growers, service providers and customers.' },
      { title: 'Sustainability', text: 'Practices that protect Madagascar’s resources and know-how.' },
    ],
  },
}

export const legalPages = {
  fr: {
    legalNotice: {
      title: 'Mentions légales',
      body: [
        'Site de démonstration — contenu fictif. Les mentions ci-dessous sont à compléter et à faire valider par un juriste avant la mise en ligne définitive.',
        'Éditeur du site : à compléter (société éditrice, forme juridique, capital, numéro d’immatriculation, adresse du siège).',
        'Directeur de la publication : à compléter.',
        'Hébergeur : Vercel Inc. — coordonnées complètes à reporter depuis la page légale de l’hébergeur.',
        'GROUPE JAOVAZAHA est une marque commune. Madagascar Fragrances Company (MFC) et EURUSA AFRASIA CORPORATION (EAC) sont des sociétés juridiquement indépendantes ; leurs informations légales figurent sur leurs pages respectives.',
        'Propriété intellectuelle : les textes, logos et photographies de ce site ne peuvent être reproduits sans autorisation.',
      ],
    },
    privacy: {
      title: 'Politique de confidentialité',
      body: [
        'Site de démonstration — contenu fictif. Cette politique est à compléter et à faire valider par un juriste avant la mise en ligne définitive.',
        'Responsable du traitement : à compléter (la société du Groupe qui reçoit les demandes).',
        'Données collectées : celles saisies dans le formulaire de contact (nom, société, adresse e-mail, téléphone, pays, message) et, pour la lettre d’information, l’adresse e-mail.',
        'Finalité : répondre aux demandes de devis, demandes commerciales et propositions de partenariat ; envoyer la lettre d’information aux personnes inscrites.',
        'Durée de conservation : à définir (par exemple trois ans après le dernier contact).',
        'Vos droits : accès, rectification, effacement, opposition et portabilité, en écrivant à l’adresse de contact du site. Vous pouvez également saisir l’autorité de protection des données compétente (en France, la CNIL).',
        'Cookies : ce site de démonstration n’utilise aucun cookie de mesure d’audience ni de publicité.',
      ],
    },
  },
  en: {
    legalNotice: {
      title: 'Legal notice',
      body: [
        'Demonstration site — sample content. The information below must be completed and checked by a lawyer before the final launch.',
        'Publisher: to be provided (publishing company, legal form, share capital, registration number, registered office).',
        'Publication director: to be provided.',
        'Host: Vercel Inc. — full details to be copied from the host’s legal page.',
        'GROUPE JAOVAZAHA is a shared brand. Madagascar Fragrances Company (MFC) and EURUSA AFRASIA CORPORATION (EAC) are legally independent companies; their legal details are on their own pages.',
        'Intellectual property: the texts, logos and photographs on this site may not be reproduced without permission.',
      ],
    },
    privacy: {
      title: 'Privacy policy',
      body: [
        'Demonstration site — sample content. This policy must be completed and checked by a lawyer before the final launch.',
        'Data controller: to be provided (the Group company that receives the requests).',
        'Data collected: what is entered in the contact form (name, company, email address, phone, country, message) and, for the newsletter, the email address.',
        'Purpose: answering quotation requests, commercial enquiries and partnership proposals; sending the newsletter to subscribers.',
        'Retention: to be defined (for example three years after the last contact).',
        'Your rights: access, rectification, erasure, objection and portability, by writing to the site’s contact address. You may also contact the competent data protection authority (in France, the CNIL).',
        'Cookies: this demonstration site uses no analytics or advertising cookies.',
      ],
    },
  },
}

export const sectionIntros = {
  fr: {
    companies: {
      title: 'Nos sociétés',
      intro: 'Deux sociétés juridiquement indépendantes, réunies sous la marque GROUPE JAOVAZAHA.',
    },
    leadership: {
      title: 'Fondateur et direction',
      intro: 'Les personnes qui portent le Groupe et ses sociétés, à Madagascar et en France.',
    },
    projects: {
      title: 'Nos projets',
      intro: 'Ce que le Groupe et ses sociétés construisent, aujourd’hui et pour demain.',
    },
    partnerships: {
      title: 'Partenariats',
      intro: 'Producteurs, transporteurs, laboratoires, distributeurs : ceux avec qui nous travaillons.',
    },
    products: {
      title: 'Nos produits',
      intro: 'Un catalogue professionnel de produits naturels de Madagascar. Pour un devis, un échantillon ou une fiche technique, contactez notre équipe.',
    },
    news: {
      title: 'Actualités',
      intro: 'Les nouvelles du Groupe, de MFC et d’EAC : récoltes, projets, rendez-vous professionnels.',
      statement: 'De Madagascar à l’Europe :',
      accent: 'les nouvelles du Groupe et de ses sociétés.',
    },
    gallery: {
      title: 'Galerie',
      intro: 'Plantations, préparation, produits : quelques images de nos activités.',
    },
    contact: {
      title: 'Contact',
      intro: 'Une demande de devis, une question commerciale, une proposition de partenariat ? Écrivez-nous : la société du Groupe concernée vous répondra.',
    },
  },
  en: {
    companies: {
      title: 'Our companies',
      intro: 'Two legally independent companies, brought together under the GROUPE JAOVAZAHA brand.',
    },
    leadership: {
      title: 'Founder and management',
      intro: 'The people behind the Group and its companies, in Madagascar and in France.',
    },
    projects: {
      title: 'Our projects',
      intro: 'What the Group and its companies are building, today and for the future.',
    },
    partnerships: {
      title: 'Partnerships',
      intro: 'Growers, carriers, laboratories, distributors: the people we work with.',
    },
    products: {
      title: 'Our products',
      intro: 'A professional catalogue of natural products from Madagascar. For a quotation, a sample or a technical sheet, contact our team.',
    },
    news: {
      title: 'News',
      intro: 'News from the Group, MFC and EAC: harvests, projects, trade events.',
      statement: 'From Madagascar to Europe:',
      accent: 'news from the Group and its companies.',
    },
    gallery: {
      title: 'Gallery',
      intro: 'Plantations, preparation, products: a few pictures of what we do.',
    },
    contact: {
      title: 'Contact',
      intro: 'A quotation request, a commercial question, a partnership proposal? Write to us: the Group company concerned will answer.',
    },
  },
}

// --- sample enquiries ---------------------------------------------------------------

export const enquiries = [
  {
    type: 'quote' as const,
    product: 'vanille-bourbon',
    name: 'Claire Dumont',
    company: 'Atelier pâtissier (fictif)',
    email: 'claire.dumont@example.com',
    country: 'France',
    volume: '2 kg par mois',
    message:
      'Bonjour, nous cherchons de la vanille Bourbon catégorie gourmet pour notre atelier. Pourriez-vous nous envoyer un devis et la fiche technique ? Merci.',
    language: 'fr' as const,
    status: 'new' as const,
    daysAgo: 1,
  },
  {
    type: 'partnership' as const,
    product: null,
    name: 'James Whitfield',
    company: 'Fine foods importer (fictitious)',
    email: 'james.whitfield@example.com',
    country: 'United Kingdom',
    volume: '',
    message:
      'Hello, we import fine foods into the UK and would like to discuss distributing your essential oils and spices. Could we arrange a call?',
    language: 'en' as const,
    status: 'in-progress' as const,
    notes: 'Exemple : appel prévu la semaine prochaine avec EAC.',
    daysAgo: 6,
  },
]
