export interface CatBreed {
  id: number;
  name: string;
  temperament: string;
  life_span: string;
  origin: string;
  image: string;
  description: string; 
  wikipedia_url?: string; 
  alt_names?: string;
  adaptability?: number;
  affection_level?: number;
  child_friendly?: number;
  dog_friendly?: number;
  energy_level?: number;
  grooming?: number;
  health_issues?: number;
  intelligence?: number;
  shedding_level?: number;
  social_needs?: number;
  stranger_friendly?: number;
  vocalisation?: number;
  experimental?: number;
  weight: {
    imperial: string;
    metric: string;
  };
}

export interface CatApiResponse {
  statusCode: number; 
  message: string;
  success: boolean;
  data: CatBreed;
}
