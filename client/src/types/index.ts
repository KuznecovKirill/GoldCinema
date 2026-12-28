// src/types/index.ts
// Добавил основные интерфейсы для работы
export interface User {
  id_user: number;
  username: string;
  role: string;
  id_role: number;
}

export interface Media {
  id_media: number;
  title: string;
  media_type: string;
  year: string | null;
  running_time: number | null;
  rars: string | null;
  rating: number | null;
  description: string | null;
  cover: string;
  genres: string;
  countries?: string;
  score?: number; // для поиска
}

export interface MediaDetails extends Media {
  genres_list: Genre[];
  countries_list: Country[];
  images: Image[];
  reviews: Review[];
  keywords: string | null;
  similar: Media[];
  is_favorite: boolean;
}

export interface AuthResponse {
  success: boolean;
  msg: string;
  pass_token: string;
  user: User;
}

export interface Genre {
  id_genre: number;
  name_genre: string;
}

export interface Country {
  id_country: number;
  name_country: string;
}

export interface Image {
  id_image: number;
  id_media: number;
  image_url: string;
  is_analyzed?: boolean | null;
}

export interface Review {
  id_review: number;
  id_media: number;
  // id_user: number;
  rating_user: number;
  comment_text: string;
  created_at: string;
  user: {
    id_user: number;
    username: string;
  };
}

export interface Favorite {
  id_favorite: number;
  id_user: number;
  id_media: number;
  media?: Media;
}

