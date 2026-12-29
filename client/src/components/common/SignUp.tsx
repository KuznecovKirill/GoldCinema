import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import {
  Alert,
  Box,
  Button,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";
import { LoadingButton } from "@mui/lab";

import userModule from "../../api/modules/userModule";
import { setUser } from "../../redux/slices/userSlice";
import { setAuthModalOpen } from "../../redux/slices/authModalSlice";
import { useAppDispatch } from "../../redux/hooks";

interface SignUpProps {
  switchAuthState: () => void;
}

interface SignUpFormValues {
  username: string;
  password: string;
  confirmPassword: string;
  role: string;
}

const SignUp: React.FC<SignUpProps> = ({ switchAuthState }) => {
  const dispatch = useAppDispatch();
  const [isLoginRequest, setIsLoginRequest] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | undefined>(undefined);

  const formik = useFormik<SignUpFormValues>({
    initialValues: {
      username: "",
      password: "",
      confirmPassword: "",
      role: "",
    },
    validationSchema: Yup.object({
      username: Yup.string()
        .min(3, "имя пользователя минимум из 3 символов")
        .required("необходимо имя пользователя"),
      password: Yup.string()
        .min(8, "пароль минимум из 8 символов")
        .required("Необходим пароль"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Неправильное подтверждение пароля")
        .min(8, "Пароль минимум из 8 символов")
        .required("Необходимо подтвердить пароль"),
      role: Yup.string()
        .required("Выберите роль"),
    }),
    onSubmit: async (values) => {
      setErrorMessage(undefined);
      setIsLoginRequest(true);
      const { response, err } = await userModule.signUp(values);
      setIsLoginRequest(false);

      if (response) {
        formik.resetForm();
        dispatch(setUser(response));
        dispatch(setAuthModalOpen(false));
        toast.success("Вход успешен");
      }
      if (err) setErrorMessage(err.message || "Ошибка регистрации");
    },
  });

  return (
    <Box component="form" onSubmit={formik.handleSubmit}>
      <Stack spacing={3}>
        <TextField
          type="username"
          placeholder="Имя пользователя"
          name="username"
          fullWidth
          value={formik.values.username}
          onChange={formik.handleChange}
          color="success"
          error={formik.touched.username && formik.errors.username !== undefined}
          helperText={formik.touched.username && formik.errors.username}
        />
        <TextField
          type="password"
          placeholder="Пароль"
          name="password"
          fullWidth
          value={formik.values.password}
          onChange={formik.handleChange}
          color="success"
          error={formik.touched.password && formik.errors.password !== undefined}
          helperText={formik.touched.password && formik.errors.password}
        />
        <TextField
          type="password"
          placeholder="Подтвердите пароль"
          name="confirmPassword"
          fullWidth
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
          color="success"
          error={
            formik.touched.confirmPassword &&
            formik.errors.confirmPassword !== undefined
          }
          helperText={
            formik.touched.confirmPassword && formik.errors.confirmPassword
          }
        />
        <Select
          name="role"
          fullWidth
          value={formik.values.role}
          onChange={formik.handleChange}
          error={formik.touched.role && formik.errors.role !== undefined}
          displayEmpty // Отображает пустое значение
        >
          <MenuItem value="" disabled>
            <em>Выберите роль</em>
          </MenuItem>
          <MenuItem value="Пользователь">Пользователь</MenuItem>
          <MenuItem value="Администратор">Администратор</MenuItem>
        </Select>
        {formik.touched.role && formik.errors.role && (
          <Box sx={{ color: "error.main" }}>{formik.errors.role}</Box>
        )}
      </Stack>
      <LoadingButton
        type="submit"
        fullWidth
        size="large"
        variant="contained"
        sx={{ marginTop: 4 }}
        loading={isLoginRequest}
      >
        Зарегистрироваться
      </LoadingButton>
      <Button fullWidth sx={{ marginTop: 1 }} onClick={() => switchAuthState()}>
        Вход
      </Button>
      {errorMessage && (
        <Box sx={{ marginTop: 2 }}>
          <Alert severity="error" variant="outlined">
            {errorMessage}
          </Alert>
        </Box>
      )}
    </Box>
  );
};

export default SignUp;
