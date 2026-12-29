import axiosClient from "../client/axiosClient";
import { AuthResponse, User } from "../../types";
import { BackendAuthResponse } from "../../types/backend";

//Шрифты стоит убрать, если я их использую в index.tsx
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

const userEndpoints = {
  signIn: "user/signIn",
  signUp: "user/signUp",
  getInfo: "user/info",
  updatePassword: "user/update-password",
};

interface SignInParams {
  username: string;
  password: string;
}

interface SignUpParams {
  username: string;
  password: string;
  confirmPassword: string;
  role: string;
}

interface UpdatePasswordParams {
  password: string;
  newPassword: string;
}
const mapAuthResponse = (raw: BackendAuthResponse): AuthResponse => ({
  success: raw.success,
  msg: raw.msg,
  pass_token: raw.pass_token,
  user: raw.user,
});

const userModule = {
  signIn: async (data: SignInParams): Promise<{ response?: AuthResponse; err?: any }> => {
    try {
      const raw = await axiosClient.post<BackendAuthResponse>(userEndpoints.signIn, data);
      return { response: mapAuthResponse(raw) };
    } catch (err) {
      return { err };
    }
  },

  signUp: async (data: SignUpParams): Promise<{ response?: AuthResponse; err?: any }> => {
    try {
      const raw = await axiosClient.post<BackendAuthResponse>(userEndpoints.signUp, data);
      return { response: mapAuthResponse(raw) };
    } catch (err) {
      return { err };
    }
  },

  getInfo: async (): Promise<{ response?: User; err?: any }> => {
    try {
      const response = await axiosClient.get<User>(userEndpoints.getInfo);
      return { response };
    } catch (err) {
      return { err };
    }
  },

  updatePassword: async (data: UpdatePasswordParams): Promise<{ response?: any; err?: any }> => {
    try {
      const response = await axiosClient.put(userEndpoints.updatePassword, data);
      return { response };
    } catch (err) {
      return { err };
    }
  },
};

export default userModule;