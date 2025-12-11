import { Product, Category, School } from './types';

export const BRAND_NAME = "Brainyy";
export const WHATSAPP_NUMBER = "21650853091";

export const MOCK_PRODUCTS: Product[] = [
  // --- CONCOURS REORIENTATION ---
  {
    id: '1',
    title: 'Pack Réorientation Médecine (Bio + Cellulaire)',
    description: 'Le guide complet pour réussir le concours de réo médecine. Contient les QCMs, résumés et anciens examens.',
    price: 45.000,
    category: Category.CONCOURS,
    school: School.MEDECINE,
    subject: 'Biologie',
    level: 'Concours',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800',
    rating: 5,
    previewUrl: 'https://drive.google.com/drive/folders/1RNNvQDL92UJH6--BBOgVIrJ7qnwcPai6',
    author: 'Yasmine (Étudiante 3ème année Médecine)',
    pages: 250,
    format: 'Drive',
    features: [
      'Résumés complets de Biologie Cellulaire',
      'QCMs corrigés types concours (2015-2023)',
      'Schémas explicatifs en HD',
      'Astuces mnémotechniques pour retenir',
      'Accès Drive à vie'
    ]
  },
  {
    id: '2',
    title: 'Kit Concours IHEC/ISG - Math & Culture',
    description: 'Résumé de culture générale et rappels mathématiques essentiels pour décrocher ta place à l\'IHEC ou l\'ISG.',
    price: 30.000,
    category: Category.CONCOURS,
    school: School.IHEC,
    subject: 'Culture Générale',
    level: 'Concours',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800',
    rating: 4,
    previewUrl: 'https://drive.google.com/drive/folders/1RNNvQDL92UJH6--BBOgVIrJ7qnwcPai6',
    author: 'Karim (Admis IHEC 2022)',
    pages: 120,
    format: 'PDF',
    features: [
      'Fiches Culture Générale par thème',
      'Rappels Mathématiques (Matrices, Probas)',
      '10 Sujets blancs corrigés',
      'Méthodologie de dissertation'
    ]
  },
  {
    id: '3',
    title: 'Pack TBS Entrance Exam - English & Math',
    description: 'Prépare ton test d\'admission TBS avec des exemples réels et du vocabulaire business avancé.',
    price: 25.000,
    category: Category.CONCOURS,
    school: School.TBS,
    subject: 'Anglais',
    level: 'Concours',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800',
    rating: 5,
    previewUrl: 'https://drive.google.com/drive/folders/1RNNvQDL92UJH6--BBOgVIrJ7qnwcPai6',
    author: 'Team TBS Seniors',
    pages: 90,
    format: 'Drive',
    features: [
      'Vocabulaire Business English avancé',
      'Tests de logique et Mathématiques',
      'Exemples d\'entretien oral',
      'Grammaire essentielle pour le test'
    ]
  },
  
  // --- UNIVERSITE / FAC ---
  {
    id: '4',
    title: 'Comptabilité Financière 1 - ISG Tunis',
    description: 'Les meilleurs résumés de cours et TDs corrigés pour valider la compta du premier semestre.',
    price: 15.000,
    category: Category.UNIVERSITE,
    school: School.ISG,
    subject: 'Comptabilité',
    level: '1ère Année',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800',
    rating: 5,
    author: 'Major Promo 2023',
    pages: 85,
    format: 'PDF',
    features: [
      'Cours complets simplifiés',
      '15 TDs corrigés détaillés',
      'États financiers expliqués',
      'Exercices d\'entrainement intensifs'
    ]
  },
  {
    id: '5',
    title: 'Marketing Fondamental - IHEC Carthage',
    description: 'Études de cas corrigées et fiches de révision pour le module marketing. Indispensable.',
    price: 18.000,
    category: Category.UNIVERSITE,
    school: School.IHEC,
    subject: 'Marketing',
    level: '2ème Année',
    image: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?auto=format&fit=crop&q=80&w=800',
    rating: 4,
    author: 'Groupe Marketing IHEC',
    pages: 60,
    format: 'PDF',
    features: [
      'Concepts clés du marketing',
      '3 Études de cas réelles corrigées',
      'Fiches de révision rapides',
      'Glossaire marketing'
    ]
  },
  {
    id: '6',
    title: 'Macroéconomie Avancée - ESSECT',
    description: 'Modèles IS-LM et graphiques expliqués simplement. Fait par un major de l\'ESSECT.',
    price: 20.000,
    category: Category.UNIVERSITE,
    school: School.ESSECT,
    subject: 'Économie',
    level: 'Licence',
    image: 'https://images.unsplash.com/photo-1580519542036-c47de6196ba5?auto=format&fit=crop&q=80&w=800',
    rating: 5,
    author: 'Professeur Assistant',
    pages: 110,
    format: 'PDF',
    features: [
      'Explication détaillée IS-LM',
      'Graphiques commentés',
      'Exercices d\'équilibre macroéconomique',
      'Sujets d\'examens ESSECT corrigés'
    ]
  },
  
  // --- PREPA ---
  {
    id: '7',
    title: 'Algèbre Prépa MP/PC - Pack Complet',
    description: 'Drive complet contenant les cours des meilleurs profs de prépa en Tunisie + TD corrigés.',
    price: 45.000,
    category: Category.PREPA,
    school: School.PREPA,
    subject: 'Mathématiques',
    level: '1ère Année',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=800',
    rating: 5,
    author: 'Anciens Élèves IPEST',
    pages: 500,
    format: 'Drive',
    features: [
      'Cours complets Algèbre 1 & 2',
      'Feuilles d\'exercices IPEST/IPEI',
      'Démonstrations classiques à connaître',
      'DS et Concours Blancs corrigés'
    ]
  },
  {
    id: '8',
    title: 'Physique : Thermodynamique & Optique',
    description: 'Fiches de révision condensées pour maîtriser la physique rapidement avant le concours.',
    price: 25.000,
    category: Category.PREPA,
    school: School.PREPA,
    subject: 'Physique',
    level: '2ème Année',
    image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?auto=format&fit=crop&q=80&w=800',
    rating: 4,
    author: 'Ingénieur Polytech',
    pages: 130,
    format: 'PDF',
    features: [
      'Fiches de synthèse Thermo',
      'Formulaires Optique Géométrique',
      'Méthodes de résolution rapides',
      'Erreurs classiques à éviter'
    ]
  },
  
  // --- DIVERS ---
  {
    id: '9',
    title: 'Anatomie P1 Médecine',
    description: 'Schémas, QCMs et notes de cours pour valider ton année de médecine sans stress.',
    price: 50.000,
    category: Category.UNIVERSITE,
    school: School.MEDECINE,
    subject: 'Médecine',
    level: '1ère Année',
    image: 'https://images.unsplash.com/photo-1576091160550-217358c7db81?auto=format&fit=crop&q=80&w=800',
    rating: 5,
    author: 'Résident en Chirurgie',
    pages: 300,
    format: 'Drive',
    features: [
      'Atlas d\'anatomie commenté',
      'QCMs classés par organe',
      'Notes de cours P1 Tunis/Sousse/Monastir',
      'Moyens mnémotechniques'
    ]
  },
  {
    id: '10',
    title: 'Algorithmique & C++ - INSAT',
    description: 'Projets corrigés et cours d\'algo pour les étudiants GPI/GL.',
    price: 22.000,
    category: Category.UNIVERSITE,
    school: School.INSAT,
    subject: 'Informatique',
    level: 'MPI',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800',
    rating: 5,
    author: 'Club Info INSAT',
    pages: 150,
    format: 'Code + PDF',
    features: [
      'Introduction Algorithmique',
      'Pointeurs et Structures en C++',
      'Projets GL corrigés',
      'Exercices de logique'
    ]
  },
   {
    id: '11',
    title: 'Business English for TBS',
    description: 'Vocabulaire essentiel et techniques de présentation pour les étudiants de Tunis Business School.',
    price: 15.000,
    category: Category.UNIVERSITE,
    school: School.TBS,
    subject: 'Anglais',
    level: 'Freshman',
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=800',
    rating: 4,
    author: 'Professeur Natif',
    pages: 80,
    format: 'PDF',
    features: [
      'Vocabulaire Finance & Marketing',
      'Templates de présentation',
      'Techniques de rédaction d\'emails',
      'Exercices d\'écoute'
    ]
  }
];

export const TESTIMONIALS = [
  {
    name: "Youssef B.",
    role: "Étudiant Médecine",
    text: "Grâce au pack réo, j'ai eu ma place en médecine Sousse. Les QCMs sont pépites !"
  },
  {
    name: "Sarah M.",
    role: "Étudiante IHEC",
    text: "C'est exactement ce qu'il me fallait pour mes partiels. Des documents clairs, pas de blabla."
  },
  {
    name: "Ahmed K.",
    role: "Élève Ingénieur",
    text: "Le rapport qualité/prix est incroyable. Je recommande à tous les prépas."
  }
];