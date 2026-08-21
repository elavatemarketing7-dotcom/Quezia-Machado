export interface QuizQuestion {
  id: number;
  question: string;
  subtitle?: string;
  options: {
    label: string;
    description?: string;
    icon?: string;
  }[];
}

export interface QuizAnswer {
  questionId: number;
  question: string;
  selectedOption: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  category?: string;
  imageUrl: string;
  description?: string;
}

export interface ExpertProfile {
  name: string;
  title: string;
  location: string;
  whatsappUrl: string;
  instagramUrl: string;
  videoUrl: string;
  photos: {
    hero: string;
    about1: string;
    about2: string;
  };
}
