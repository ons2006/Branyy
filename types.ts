export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string; // 'Concours' or 'Université'
  school?: string; // e.g., 'ISG', 'IHEC', 'Médecine', 'Prepa'
  subject: string;
  level: string;
  image: string;
  rating: number;
  previewUrl?: string; // Lien vers le dossier Drive (Aperçu/Extrait)
  features?: string[]; // Liste des détails du cours
  author?: string; // Qui a écrit le cours
  pages?: number; // Nombre de pages
  format?: 'PDF' | 'Drive' | 'Video' | 'Code + PDF';
}

export interface CartItem extends Product {
  quantity: number;
}

export enum Category {
  CONCOURS = 'Concours Réorientation',
  UNIVERSITE = 'Université & École',
  PREPA = 'Classes Préparatoires',
}

export enum School {
  MEDECINE = 'Médecine',
  PARAMEDICAL = 'Paramédical',
  IHEC = 'IHEC',
  ISG = 'ISG',
  TBS = 'TBS',
  ESSECT = 'ESSECT',
  INSAT = 'INSAT',
  PREPA = 'Prépa',
  AUTRE = 'Autre'
}