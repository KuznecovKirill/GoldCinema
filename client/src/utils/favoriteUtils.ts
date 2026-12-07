import { Favorite } from "../types";

interface CheckFavoriteParams {
  listFavorites?: Favorite[] | null;
  id_media: number | string;
}

const favoriteUtils = {
  check: ({ listFavorites, id_media }: CheckFavoriteParams): boolean => {
    if (!listFavorites) return false;
    
    return (
      listFavorites.find(
        (e) => e.id_media.toString() === id_media.toString()
      ) !== undefined
    );
  },
};

export default favoriteUtils;