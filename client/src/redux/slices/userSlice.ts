import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import axiosClient from "../../api/client/axiosClient";
import { AuthResponse, User, Favorite } from "../../types";

interface UserState {
  user: User | null;
  listFavorites: Favorite[];
}

const initialState: UserState = {
  user: null,
  listFavorites: [],
};

export const userSlice = createSlice({
  name: "User",
  initialState,
  reducers: {
    // payload может быть AuthResponse (при логине), User (при getInfo) или null (при логауте)
    setUser: (state, action: PayloadAction<AuthResponse | User | null>) => {
      const payload = action.payload;

      if (payload === null) {
        localStorage.removeItem("abcde");
        state.user = null;
        return;
      }

      // Пришёл ответ логина/регистрации (есть токен и вложенный user)
      if ("pass_token" in payload) {
        localStorage.setItem("abcde", payload.pass_token);
        state.user = payload.user;
      } else {
        // Пришёл сам User (например, из /user/info при перезагрузке)
        state.user = payload;
      }
    },
    setListFavorites: (state, action: PayloadAction<Favorite[]>) => {
      state.listFavorites = action.payload;
    },
    addFavorite: (state, action: PayloadAction<Favorite>) => {
      state.listFavorites = [action.payload, ...state.listFavorites];
    },
    removeFavorite: (
      state,
      action: PayloadAction<{ id_media: number | string }>,
    ) => {
      const { id_media } = action.payload;
      state.listFavorites = state.listFavorites.filter(
        (e) => e.id_media.toString() !== id_media.toString(),
      );
    },
  },
});

export const { setUser, setListFavorites, addFavorite, removeFavorite } = userSlice.actions;
export default userSlice.reducer;

// Функция для восстановления состояния пользователя (вызывается при перезагрузке)
export const restoreUserState = async () => {
  const token = localStorage.getItem("abcde");
  if (token) {
    try {
      // axiosClient.get возвращает сразу data, поэтому типизируем как User
      const response = await axiosClient.get<User>("/user/info");
      return setUser(response);
    } catch (error) {
      console.error("Ошибка при восстановлении данных пользователя:", error);
      return setUser(null);
    }
  } else {
    return setUser(null);
  }
};
