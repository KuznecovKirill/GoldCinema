// import React, { useState } from 'react'
// import { useDispatch } from 'react-redux';
// import {useFormik} from "formik";
// import * as Yup from "yup";
// import userModule from "../../api/modules/userModule";
// import { setUser } from '../../redux/slices/userSlice';
// import { setAuthModalOpen } from '../../redux/slices/authModalSlice';
// import { toast } from "react-toastify";
// import { Alert, Box, Button, Stack, TextField } from '@mui/material';
// import {LoadingButton} from "@mui/lab";
// const SignIn = ({ switchAuthState }) => {
//     const dispatch = useDispatch();
//     const [isLoginRequest, setIsLoginRequest] = useState(false);
//     const [errorMessage, setErrorMessage] = useState();

//     const SignIn = useFormik({
//         initialValues: {
//             username: "",
//             password: ""
//         },
//         validationSchema: Yup.object({
//             username: Yup.string().min(6, "Имя пользователя минимум из 6 символов")
//             .required("необходимо имя пользователя"),
//             password: Yup.string().min(6, "Пароль минимум из 6 символов")
//             .required("Необходим пароль")

//         }),
//         onSubmit: async values => {
//             setErrorMessage(undefined);
//             setIsLoginRequest(true);
//             const {response, err} = await userModule.signIn(values);
//             console.log(response);
//             setIsLoginRequest(false);

//             if (response) {
//                 SignIn.resetForm();
//                 dispatch(setUser(response.data));
//                 dispatch(setAuthModalOpen(false));
//                 toast.success("Вход успешен");
//             }
//             if (err) setErrorMessage(err.message);
//         }
//     });
//   return (
//     <Box component="form" onSubmit={SignIn.handleSubmit}>
//         <Stack spacing={3}>
//         <TextField 
//             type='username'
//             placeholder='Имя пользователя'
//             name='username'
//             fullWidth
//             value={SignIn.values.username}
//             onChange={SignIn.handleChange}
//             color="success"
//             error={SignIn.touched.username && SignIn.errors.username !== undefined}
//             helperText={SignIn.touched.username && SignIn.errors.username}
//             />
//             <TextField 
//             type='password'
//             placeholder='Пароль'
//             name='password'
//             fullWidth
//             value={SignIn.values.password}
//             onChange={SignIn.handleChange}
//             color="success"
//             error={SignIn.touched.password && SignIn.errors.password !== undefined}
//             helperText={SignIn.touched.password && SignIn.errors.password}
//             />
//         </Stack>
//         <LoadingButton
//         type="submit"
//         fullWidth
//         size="large"
//         variant="contained"
//         sx={{ marginTop: 4 }}
//         loading={isLoginRequest}
//         >
//             Вход
//         </LoadingButton>
//         <Button
//         fullWidth
//         sx={{ marginTop: 1 }}
//         onClick={() => switchAuthState()}
//       >
//         Регистрация
//       </Button>
//       {errorMessage && (
//         <Box sx={{ marginTop: 2 }}>
//           <Alert severity="error" variant="outlined" >{errorMessage}</Alert>
//         </Box>
//       )}
//     </Box>
//   )
// }

// export default SignIn

import React, { useState } from 'react';
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { Alert, Box, Button, Stack, TextField } from '@mui/material';
import { LoadingButton } from "@mui/lab";

import userModule from "../../api/modules/userModule";
import { setUser } from '../../redux/slices/userSlice';
import { setAuthModalOpen } from '../../redux/slices/authModalSlice';
import { useAppDispatch } from '../../redux/hooks';

interface SignInProps {
  switchAuthState: () => void;
}

interface SignInFormValues {
  username: string;
  password: string;
}

const SignIn: React.FC<SignInProps> = ({ switchAuthState }) => {
  const dispatch = useAppDispatch();
  const [isLoginRequest, setIsLoginRequest] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | undefined>(undefined);

  const formik = useFormik<SignInFormValues>({
    initialValues: {
      username: "",
      password: ""
    },
    validationSchema: Yup.object({
      username: Yup.string()
        .min(3, "Имя пользователя минимум из 3 символов")
        .required("Необходимо имя пользователя"),
      password: Yup.string()
        .min(8, "Пароль минимум из 8 символов")
        .required("Необходим пароль")
    }),
    onSubmit: async values => {
      setErrorMessage(undefined);
      setIsLoginRequest(true);
      const { response, err } = await userModule.signIn(values);
      console.log(response);
      setIsLoginRequest(false);

      if (response) {
        formik.resetForm();
        // response уже является AuthResponse (axiosClient распаковывает data)
        dispatch(setUser(response));
        dispatch(setAuthModalOpen(false));
        toast.success("Вход успешен");
      }
      if (err) setErrorMessage(err.message || "Ошибка входа");
    }
  });

  return (
    <Box component="form" onSubmit={formik.handleSubmit}>
      <Stack spacing={3}>
        <TextField
          type='username'
          placeholder='Имя пользователя'
          name='username'
          fullWidth
          value={formik.values.username}
          onChange={formik.handleChange}
          color="success"
          error={formik.touched.username && formik.errors.username !== undefined}
          helperText={formik.touched.username && formik.errors.username}
        />
        <TextField
          type='password'
          placeholder='Пароль'
          name='password'
          fullWidth
          value={formik.values.password}
          onChange={formik.handleChange}
          color="success"
          error={formik.touched.password && formik.errors.password !== undefined}
          helperText={formik.touched.password && formik.errors.password}
        />
      </Stack>
      <LoadingButton
        type="submit"
        fullWidth
        size="large"
        variant="contained"
        sx={{ marginTop: 4 }}
        loading={isLoginRequest}
      >
        Вход
      </LoadingButton>
      <Button
        fullWidth
        sx={{ marginTop: 1 }}
        onClick={() => switchAuthState()}
      >
        Регистрация
      </Button>
      {errorMessage && (
        <Box sx={{ marginTop: 2 }}>
          <Alert severity="error" variant="outlined">{errorMessage}</Alert>
        </Box>
      )}
    </Box>
  );
};

export default SignIn;