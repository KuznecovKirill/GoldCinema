import axiosClient from "../client/axiosClient";
import { Favorite } from "../../types";
import { BackendFavorite } from "../../types/backend";

const favoriteEndpoints = {
  list: "user/favorites", 
  add: "user/favorites",
  remove: (id_favorite: number) => `user/favorites/${id_favorite}`,
};

interface AddFavoriteParams {
  id_media: number;
}

interface RemoveFavoriteParams {
  id_favorite: number;
}

const mapFavorite = (raw: BackendFavorite): Favorite => ({
  id_favorite: raw.id_favorite,
  id_user: raw.id_user,
  id_media: raw.id_media
});

const favoriteModule = {
  getList: async (): Promise<{ response?: Favorite[]; err?: any }> => {
    try {
      const raw = await axiosClient.get<any>(favoriteEndpoints.list);
      // Бэкенд отдаёт { success, msg, favorites: [...] } или массив
      const list: BackendFavorite[] = Array.isArray(raw) ? raw : raw?.favorites || [];
      console.log(list);
      return { response: list.map(mapFavorite) };
    } catch (err) {
      return { err };
    }
  },

  add: async ({ id_media }: AddFavoriteParams): Promise<{ response?: Favorite; err?: any }> => {
    try {
      const raw = await axiosClient.post<any>(favoriteEndpoints.add, { id_media });
      // Бэкенд может вернуть { success, msg, favorite: {...} } или сам объект
      const fav: BackendFavorite = raw?.favorite ?? raw;
      return { response: mapFavorite(fav) };
    } catch (err) {
      return { err };
    }
  },

  remove: async ({ id_favorite }: RemoveFavoriteParams): Promise<{ response?: unknown; err?: any }> => {
    try {
      const response = await axiosClient.delete(favoriteEndpoints.remove(id_favorite));
      return { response };
    } catch (err) {
      return { err };
    }
  },
};

export default favoriteModule;