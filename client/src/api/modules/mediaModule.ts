import axiosClient from "../client/axiosClient";
import {
  Media,
  MediaDetails,
  Genre,
  Country,
  Image,
  Review,
} from "../../types";
import {
  BackendMedia,
  BackendMediaDetails,
  BackendGenre,
  BackendCountry,
  BackendImage,
  BackendReview,
} from "../../types/backend";




const mediaEndpoints = {
  allMedias: () => `/medias/allMedias`,
  medias: (mediaType: string, mediaCategory: string, page: number, limit: number) => `/medias/${mediaType}/${mediaCategory}?&page=${page}&limit=${limit}`, //curl GET "http://localhost:8000/medias/allMedias" 
  mediasByType: (mediaType: string) => `/Type?mediaType=${mediaType}`,  //curl GET "http://localhost:8000/medias/Type?mediaType=TV_SERIES" 
  info: (id_media: number) => `/medias/info/${id_media}`,
  search: (mediaType: string, query: string) => `/medias/search/${mediaType}?&query=${query}`,
};

interface GetMediasParams {
  mediaType: string;
  mediaCategory: string;
  page: number;
  limit: number;
}

interface MediaTypeParams {
  mediaType: string;
}

interface GetInfoParams {
  id_media: number;
}

interface SearchParams {
  mediaType: string;
  query: string;
}

// --- Строгие мапперы backend(camelCase) -> frontend(snake_case) ---

const mapGenre = (g: BackendGenre): Genre => ({
  id_genre: g.idGenre,
  name_genre: g.nameGenre,
});

const mapCountry = (c: BackendCountry): Country => ({
  id_country: c.idCountry,
  name_country: c.nameCountry,
});

const mapImage = (img: BackendImage): Image => ({
  id_image: img.idImage,
  id_media: img.idMedia,
  image_url: img.imageUrl,
  is_analyzed: img.isAnalyzed,
});

const mapReview = (r: BackendReview, mediaId: number): Review => ({
  id_review: r.idReview,
  id_media: mediaId,
  rating_user: r.ratingUser,
  comment_text: r.commentText,
  created_at: r.createdAt,
  user: {
    id_user: r.user?.idUser,
    username: r.user?.username,
  },
});

const mapMedia = (m: BackendMedia): Media => ({
  id_media: m.idMedia,
  title: m.title,
  media_type: m.mediaType,
  year: m.year,
  running_time: m.runningTime,
  rars: m.rars,
  rating: m.rating !== null && m.rating !== undefined ? Number(m.rating) : null,
  description: m.description,
  cover: m.cover,
  genres: "",
});

const mediaModule = {
  getAllMedias: async (): Promise<{ response?: Media[]; err?: any }> => {
    try {
      const response = await axiosClient.get<Media[]>(mediaEndpoints.allMedias());
      return { response };
    } catch (err) {
      return { err };
    }
  },

  getMedias: async ({
    mediaType,
    mediaCategory,
    page,
    limit,
  }: GetMediasParams): Promise<{ response?: any; err?: any }> => {
    try {
      const response = await axiosClient.get(
        mediaEndpoints.medias(mediaType, mediaCategory, page, limit),
      );
      return { response };
    } catch (err) {
      return { err };
    }
  },

  getMediasByType: async ({
    mediaType,
  }: MediaTypeParams): Promise<{ response?: Media[]; err?: any }> => {
    try {
      const response = await axiosClient.get<Media[]>(
        mediaEndpoints.mediasByType(mediaType),
      );
      return { response };
    } catch (err) {
      return { err };
    }
  },

  getInfo: async ({
    id_media,
  }: GetInfoParams): Promise<{ response?: MediaDetails; err?: any }> => {
    try {
      const raw = await axiosClient.get<BackendMediaDetails>(
        mediaEndpoints.info(id_media),
      );

      const genresList = raw.genres.map(mapGenre);
      const countriesList = raw.countries.map(mapCountry);
      const images = raw.images.map(mapImage);
      const reviews = raw.reviews.map((r) => mapReview(r, raw.idMedia));
      const similar = raw.similar.map(mapMedia);

      const response: MediaDetails = {
        ...mapMedia(raw),
        genres: genresList.map((g) => g.name_genre).join(", "),
        countries: countriesList.map((c) => c.name_country).join(", "),
        genres_list: genresList,
        countries_list: countriesList,
        images,
        reviews,
        keywords: raw.keywords,
        similar,
        is_favorite: raw.isFavorite,
      };

      return { response };
    } catch (err) {
      return { err };
    }
  },

  search: async ({
    mediaType,
    query,
  }: SearchParams): Promise<{ response?: Media[]; err?: any }> => {
    try {
      const response = await axiosClient.get<Media[]>(
        mediaEndpoints.search(mediaType, query),
      );
      return { response };
    } catch (err) {
      return { err };
    }
  },
};

export default mediaModule;