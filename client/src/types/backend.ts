//для ответов с бэка
export interface BackendGenre {
  idGenre: number;
  nameGenre: string;
}

export interface BackendCountry {
  idCountry: number;
  nameCountry: string;
}

export interface BackendImage {
  idImage: number;
  idMedia: number;
  imageUrl: string;
  isAnalyzed: boolean | null;
}

export interface BackendReviewUser {
  idUser: number;
  username: string;
}

export interface BackendReview {
  idReview: number;
  ratingUser: number;
  commentText: string;
  createdAt: string;
  user: BackendReviewUser;
}

export interface BackendMedia {
  idMedia: number;
  title: string;
  mediaType: string;
  year: string | null;
  runningTime: number | null;
  rars: string | null;
  rating: string | number | null;
  description: string | null;
  cover: string;
}

export interface BackendMediaDetails extends BackendMedia {
  genres: BackendGenre[];
  countries: BackendCountry[];
  images: BackendImage[];
  reviews: BackendReview[];
  keywords: string | null;
  similar: BackendMedia[];
  isFavorite: boolean;
}

export interface BackendFavorite {
  idFavorite: number;
  idUser: number;
  idMedia: number;
}

export interface BackendAuthResponse {
  success: boolean;
  msg: string;
  pass_token: string;
  user: {
    id_user: number;
    username: string;
    role: string;
    id_role: number;
  };
}

export interface BackendFavorite {
  id_favorite: number;
  id_user: number;
  id_media: number;
}
