export interface ClientSector {
  id: string;
  name: string;
  detail: string;
}

export interface SolutionDomain {
  id: string;
  index: string;
  title: string;
  summary: string;
  partnerBrand: string;
  equipmentList: string[];
  standards: string;
  image: string;
  imageAlt: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  origin: string;
  specialty: string;
  summary: string;
  details: string[];
  applications: string[];
  keySystems: string[];
  image: string;
  imageAlt: string;
}

export interface ServiceOffering {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
}

export interface PrincipleItem {
  id: string;
  title: string;
  description: string;
}

export const HERO_VIDEO_URL = '/assets/aistudio/LAB_e9fe1b34.mp4';

export const LEGACY_IMAGES = {
  clinicalTubes: '/assets/aistudio/image_f1c5d5f0.png',
  pharmaMortar: '/assets/aistudio/image__1__aace658b.png',
  metrologyComparator: '/assets/aistudio/image__2__7ae0bc11.png',
  researchChemist: '/assets/aistudio/image__3__ab59034f.png',
  supportBulbs: '/assets/aistudio/image__4__24754d31.png',
  turnkeyLab: '/assets/aistudio/image__5__a88c8777.png',
  trainingCenter: '/assets/aistudio/image__6__49263a40.png',
};

export const COMPANY_INFO = {
  name: 'TechnoLab',
  legalTitle: 'TechnoLab — Technologie et Laboratoire',
  address: '10, Rue des Ottomans, 2091 — 2037 El Menzah 5, Tunis, Tunisie',
  email: 'contact@technolab.com.tn',
  phone: '+216 71 766 745',
  yearsExperience: '25+',
  foundedNote:
    'Plus de 25 ans au service des laboratoires de biologie clinique, pharmaceutiques, agroalimentaires, de métrologie et de recherche scientifique en Tunisie.',
};

export const KEY_METRICS = [
  {value: '25+ ans', label: 'Expérience terrain en Tunisie'},
  {value: '4 leaders', label: 'Partenaires technologiques mondiaux'},
  {value: '9 secteurs', label: 'Public, clinique, pharma et recherche'},
  {value: 'ISO & BPF', label: 'Accompagnement normatif et métrologique'},
];

export const CLIENT_SECTORS: ClientSector[] = [
  {
    id: 'public-hospitals',
    name: 'Hôpitaux de la santé publique',
    detail: 'Plateaux techniques de biochimie, hématologie et immunologie à haut débit.',
  },
  {
    id: 'military-hospitals',
    name: 'Hôpitaux militaires',
    detail: 'Automates de diagnostic critique et continuité de service garantie.',
  },
  {
    id: 'private-labs',
    name: 'Laboratoires d’analyses médicales privés',
    detail: 'Solutions modulaires pour réduire les délais de rendu de résultats.',
  },
  {
    id: 'cnss-polyclinics',
    name: 'Polycliniques CNSS',
    detail: 'Systèmes intégrés adaptés aux flux quotidiens de patients.',
  },
  {
    id: 'pharma',
    name: 'Industries pharmaceutiques',
    detail: 'Instruments de contrôle qualité conformes aux pharmacopées et BPF.',
  },
  {
    id: 'agri-food',
    name: 'Industries agroalimentaires',
    detail: 'Analyse d’humidité, titrage, pH, densimétrie et sécurité sanitaire.',
  },
  {
    id: 'academia',
    name: 'Enseignement supérieur et recherche scientifique',
    detail: 'Équipements d’analyse thermique, spectrométrie et électrochimie.',
  },
  {
    id: 'metrology',
    name: 'Laboratoires de métrologie',
    detail: 'Masses étalons OIML et comparateurs de masse haute résolution.',
  },
  {
    id: 'diverse-industry',
    name: 'Industries diverses',
    detail: 'Laboratoires de contrôle procédé, chimie, matériaux et environnement.',
  },
];

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Expertise spécialisée',
    description:
      'TechnoLab a fait le choix de l’hyperspécialisation dans l’instrumentation de laboratoire en concentrant son ingénierie sur des leaders mondiaux reconnus : Beckman Coulter, METTLER TOLEDO, SCIEX et Immunotech CZ.',
  },
  {
    index: '02',
    title: 'Vision orientée performance',
    description:
      'Positionnée dans une dynamique d’innovation continue et de partenariat durable, notre équipe assure un suivi rigoureux afin que les laboratoires tunisiens opèrent au même standard que leurs homologues internationaux.',
  },
  {
    index: '03',
    title: 'Mission d’accompagnement',
    description:
      'Au-delà de la fourniture d’équipements, nos ingénieurs d’application et techniciens certifiés conseillent, installent, qualifient, forment et maintiennent chaque système tout au long de son cycle de vie.',
  },
];

export const SOLUTION_DOMAINS: SolutionDomain[] = [
  {
    id: 'clinical-biology',
    index: '01',
    title: 'Équipement de laboratoire pour la biologie clinique',
    summary:
      'Chaînes analytiques intégrées, automates compacts et logiciels experts pour la continuité diagnostique des hôpitaux et laboratoires privés.',
    partnerBrand: 'Beckman Coulter · Immunotech CZ',
    standards: 'ISO 15189 · Traçabilité SIL/LIS',
    image: LEGACY_IMAGES.clinicalTubes,
    imageAlt: 'Tubes de prélèvement sanguin sur portoir en laboratoire de biologie clinique',
    equipmentList: [
      'Chimie clinique',
      'Hématologie',
      'Immunoanalyse',
      'Microbiologie',
      'Analyse urinaire',
      'Immunohématologie',
      'Chimie des protéines',
      'Cytométrie en flux',
      'IT et logiciels experts',
    ],
  },
  {
    id: 'pharma-agrifood',
    index: '02',
    title: 'Industrie pharmaceutique et agroalimentaire',
    summary:
      'Instrumentation de contrôle qualité analytique et de pesage réglementaire garantissant la conformité des lots et l’intégrité des données.',
    partnerBrand: 'METTLER TOLEDO · SCIEX',
    standards: 'BPF / GMP · 21 CFR Part 11 · Ph. Eur. & USP',
    image: LEGACY_IMAGES.pharmaMortar,
    imageAlt: 'Mortier en porcelaine et comprimés de contrôle qualité pharmaceutique',
    equipmentList: [
      'Titrateur Karl Fischer',
      'Titrateur automatique',
      'pH-mètre et électrodes',
      'Solutions tampon et conductimètre',
      'Densimètre',
      'Réfractomètre',
      'Balances industrielles',
      'Balances d’analyse et de précision',
      'Microbalances',
      'Dessiccateurs',
      'Dosage automatisé de poudre et de liquide',
      'Point de fusion et de goutte',
      'Logiciels de laboratoire LabX',
      'Instruments d’analyse thermique',
    ],
  },
  {
    id: 'metrology',
    index: '03',
    title: 'Métrologie et étalonnage de masse',
    summary:
      'Solutions de référence primaire et secondaire pour laboratoires nationaux, centres d’étalonnage accrédités et services métrologie internes.',
    partnerBrand: 'METTLER TOLEDO',
    standards: 'ISO/CEI 17025 · OIML R111',
    image: LEGACY_IMAGES.metrologyComparator,
    imageAlt: 'Comparateur de masse haute précision avec masses étalons OIML en laboratoire de métrologie',
    equipmentList: [
      'Masses étalons certifiées (classes E1, E2, F1, F2, M1)',
      'Comparateurs de masse manuels et automatisés',
      'Logiciels de gestion métrologique et calcul d’incertitude',
      'Accessoires d’environnement et manipulation antistatique',
    ],
  },
  {
    id: 'research-education',
    index: '04',
    title: 'Enseignement supérieur et recherche scientifique',
    summary:
      'Plateformes d’analyse physico-chimique, thermique et spectrométrique destinées aux universités, écoles d’ingénieurs et centres de R&D.',
    partnerBrand: 'METTLER TOLEDO · SCIEX · Beckman Coulter',
    standards: 'ASTM · ISO · Protocoles R&D',
    image: LEGACY_IMAGES.researchChemist,
    imageAlt: 'Chercheuse en blouse blanche manipulant de la verrerie scientifique en laboratoire de recherche',
    equipmentList: [
      'Instruments d’analyse thermique',
      'Calorimétrie différentielle à balayage (DSC)',
      'Analyse mécanique dynamique (DMA)',
      'Analyse thermomécanique (TMA)',
      'Analyse thermogravimétrique (TGA et TGA/DSC)',
      'Spectrophotomètre UV-Visible',
      'pH-mètre et conductimètre de recherche',
      'Spectrométrie de masse LC-MS/MS et électrophorèse capillaire',
    ],
  },
];

export const PARTNER_BRANDS: PartnerBrand[] = [
  {
    id: 'beckman-coulter',
    name: 'Beckman Coulter',
    origin: 'Brea, Californie (Danaher Corporation)',
    specialty: 'Diagnostic biomédical et automatisation de laboratoire',
    summary:
      'Beckman Coulter développe des systèmes de diagnostic clinique de référence mondiale utilisés dans les hôpitaux, les laboratoires de référence et les structures de soins critiques.',
    image: LEGACY_IMAGES.clinicalTubes,
    imageAlt: 'Analyse biomédicale et tubes de biologie clinique Beckman Coulter',
    details: [
      'Société opérationnelle du groupe Danaher Corporation depuis 2011, Beckman Coulter mobilise plus de 11 000 collaborateurs à travers le monde pour améliorer la précision du diagnostic médical.',
      'En Tunisie, TechnoLab assure le déploiement, la réactovigilance, la maintenance préventive et l’interfaçage informatique des gammes chimie clinique, hématologie, immunoanalyse, microbiologie et cytométrie en flux.',
    ],
    applications: [
      'Biochimie et immunoanalyse à cadence élevée',
      'Numération formule sanguine et morphologie cellulaire',
      'Cytométrie en flux clinique et recherche',
      'Automatisation pré-analytique et post-analytique',
    ],
    keySystems: ['Gamme AU (Chimie clinique)', 'Gamme DxI (Immunoanalyse)', 'Gamme DxH (Hématologie)', 'CytoFLEX & Navios'],
  },
  {
    id: 'mettler-toledo',
    name: 'METTLER TOLEDO',
    origin: 'Greifensee, Suisse',
    specialty: 'Instruments de précision, pesage, analyse et métrologie',
    summary:
      'METTLER TOLEDO est le leader mondial des instruments et services de précision pour la recherche et le développement, le contrôle qualité, la production industrielle et la métrologie.',
    image: LEGACY_IMAGES.metrologyComparator,
    imageAlt: 'Comparateur de masse et métrologie de précision METTLER TOLEDO',
    details: [
      'Ses solutions accompagnent toute la chaîne de valeur du laboratoire : de la réception des matières premières à la libération des lots finis sous contraintes réglementaires strictes.',
      'TechnoLab déploie en Tunisie les gammes complètes de pesage analytique (GWP), titrage Karl Fischer et potentiométrique, densimétrie, réfractométrie, analyse thermique et comparateurs de masse.',
    ],
    applications: [
      'Pesage analytique, micro-pesage et métrologie de masse',
      'Titrage Karl Fischer volumétrique et coulométrique',
      'Caractérisation thermique des matériaux (DSC, TGA, DMA, TMA)',
      'Intégrité des données sous environnement LabX',
    ],
    keySystems: ['Balances XPR / XSR', 'Titrateurs Excellence T5/T7/T9', 'Analyse thermique Flash DSC & TGA/DSC', 'Comparateurs de masse'],
  },
  {
    id: 'sciex',
    name: 'SCIEX',
    origin: 'Framingham, Massachusetts (Danaher Corporation)',
    specialty: 'Spectrométrie de masse LC-MS/MS et électrophorèse capillaire',
    summary:
      'Les solutions de spectrométrie de masse et d’électrophorèse capillaire SCIEX répondent aux exigences les plus pointues du diagnostic in vitro, de la toxicologie et de l’analyse alimentaire.',
    image: LEGACY_IMAGES.researchChemist,
    imageAlt: 'Recherche analytique avancée en chimie et spectrométrie SCIEX',
    details: [
      'Conçus pour les analyses de routine à haut débit comme pour les protocoles de recherche complexes, les systèmes SCIEX offrent une sensibilité et une reproductibilité exceptionnelles.',
      'Avec TechnoLab, les laboratoires tunisiens bénéficient d’un accompagnement complet : développement de méthodes, qualification sur site et formation applicative des analystes.',
    ],
    applications: [
      'Toxicologie clinique, suivi thérapeutique et dépistage néonatal',
      'Analyse des résidus de pesticides, mycotoxines et contaminants',
      'Contrôle des produits biologiques et biosimilaires',
      'Protéomique, métabolomique et recherche académique',
    ],
    keySystems: ['Triple Quadripôle (QTRAP / Triple Quad)', 'Masse haute résolution ZenoTOF', 'Électrophorèse capillaire PA 800 Plus / BioPhase'],
  },
  {
    id: 'immunotech-cz',
    name: 'IMMUNOTECH CZ',
    origin: 'Prague, République Tchèque (Groupe Beckman Coulter)',
    specialty: 'Kits de diagnostic in vitro RIA / IRMA et LIA / ELISA',
    summary:
      'Immunotech Prague conçoit et fabrique une large gamme de coffrets de diagnostic in vitro manuels reconnus mondialement pour leur sensibilité et leur fiabilité analytique.',
    image: LEGACY_IMAGES.pharmaMortar,
    imageAlt: 'Préparation et dosage spécialisé en diagnostic pharmaceutique et biochimique',
    details: [
      'Membre du groupe mondial Beckman Coulter, Immunotech CZ fournit aux hôpitaux et laboratoires spécialisés des réactifs couvrant l’endocrinologie de reproduction, les marqueurs tumoraux, le diabète et le métabolisme osseux.',
      'Ses kits sont également utilisés dans les centres de recherche pour l’exploration de voies biochimiques complexes et la mise au point de nouvelles stratégies thérapeutiques.',
    ],
    applications: [
      'Dosages hormonaux et endocrinologie spécialisée',
      'Marqueurs tumoraux et suivi oncologique',
      'Exploration du diabète et du métabolisme',
      'Recherche biochimique et études cliniques',
    ],
    keySystems: ['Kits RIA / IRMA haute spécificité', 'Gamme LIA / ELISA manuelle', 'Réactifs endocrinologie & oncologie'],
  },
];

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'supports',
    index: '01',
    title: 'Support technique et maintenance certifiée',
    subtitle: 'Continuité analytique et réactivité sur site',
    description:
      'TechnoLab dispose d’une équipe d’ingénieurs et de techniciens qualifiés et certifiés directement par nos constructeurs partenaires pour garantir la disponibilité maximale de vos instruments.',
    image: LEGACY_IMAGES.supportBulbs,
    imageAlt: 'Éclairage chaleureux illustrant la réactivité et la continuité du support technique TechnoLab',
    deliverables: [
      'Interventions préventives planifiées et curatives rapides sur tout le territoire tunisien',
      'Stock local de pièces d’origine et d’accessoires critiques pour limiter les temps d’arrêt',
      'Contrôles métrologiques, vérifications de justesse et protocoles de qualification IQ / OQ / PQ',
      'Assistance applicative dédiée pour garantir un rendu de résultats fiable et dans les délais',
    ],
  },
  {
    id: 'turnkey',
    index: '02',
    title: 'Solutions clés en main pour laboratoires',
    subtitle: 'De la définition du besoin à la mise en production',
    description:
      'Nous accompagnons nos clients depuis l’étude de faisabilité et la conception architecturale jusqu’à l’aménagement complet et la mise en route de laboratoires de biologie clinique, pharmaceutiques ou industriels.',
    image: LEGACY_IMAGES.turnkeyLab,
    imageAlt: 'Laboratoire moderne aménagé clé en main avec paillasses, hotte à flux laminaire et centrifugeuse',
    deliverables: [
      'Audit des flux pré-analytiques, analytiques et post-analytiques selon votre capacité cible',
      'Dimensionnement des équipements, utilités, paillasses et contraintes environnementales',
      'Installation, interfaçage informatique (SIL / LIMS / LabX) et validation des méthodes',
      'Accompagnement vers les référentiels ISO 15189, ISO/CEI 17025 et BPF / GMP',
    ],
  },
  {
    id: 'training',
    index: '03',
    title: 'Formations pratiques et Training Center',
    subtitle: 'Montée en compétence des biologistes, ingénieurs et techniciens',
    description:
      'Chaque installation s’accompagne d’une formation complète sur site assurée par nos spécialistes d’application, complétée par des sessions avancées dans notre Training Center dédié.',
    image: LEGACY_IMAGES.trainingCenter,
    imageAlt: 'Salle de formation vitrée du Training Center TechnoLab pour les ateliers pratiques',
    deliverables: [
      'Prise en main opérationnelle des automates et bonnes pratiques de maintenance de premier niveau',
      'Perfectionnement applicatif en métrologie, titrage, analyse thermique et spectrométrie',
      'Ateliers sur l’intégrité des données, le contrôle qualité interne et le calcul d’incertitudes',
      'Programmes personnalisés selon le niveau des équipes et les contraintes de votre secteur',
    ],
  },
];

export const CORPORATE_PRINCIPLES: PrincipleItem[] = [
  {
    id: 'economic',
    title: 'Principes économiques',
    description:
      'La pérennité économique repose sur la valeur réelle apportée à nos clients. Elle reflète la qualité mesurable des équipements, des consommables et du support technique fournis par TechnoLab.',
  },
  {
    id: 'competition',
    title: 'Concurrence loyale',
    description:
      'TechnoLab encourage une concurrence ouverte et saine, conduite dans le respect strict des lois tunisiennes, de l’éthique professionnelle et de la transparence des marchés publics et privés.',
  },
  {
    id: 'ethics',
    title: 'Éthique d’entreprise',
    description:
      'Nous plaçons l’honnêteté, l’intégrité et l’équité au cœur de toutes nos relations avec nos clients, nos fournisseurs partenaires et nos collaborateurs.',
  },
  {
    id: 'hse',
    title: 'Hygiène, sécurité et environnement',
    description:
      'TechnoLab intègre systématiquement les exigences de biosécurité, de radioprotection et de maîtrise environnementale dans le choix et la maintenance de ses solutions de laboratoire.',
  },
  {
    id: 'communication',
    title: 'Communication et engagement',
    description:
      'Nous nous engageons à fournir une information technique exacte, documentée et transparente à l’ensemble des parties prenantes, dans le respect absolu de la confidentialité client.',
  },
  {
    id: 'conduct',
    title: 'Respect de nos principes de conduite',
    description:
      'Le respect d’autrui et la rigueur scientifique guident nos interventions quotidiennes depuis plus de 25 ans, constituant le socle de la confiance accordée à TechnoLab.',
  },
];
