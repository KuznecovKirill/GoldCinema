import React, { useEffect } from 'react';
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import { toast } from "react-toastify";
import GlobalLoading from '../common/GlobalLoading';
import Footer from '../common/Footer';
import Topbar from '../common/Topbar';
import AuthModal from '../common/AuthModal';

import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { setListFavorites, setUser } from '../../redux/slices/userSlice';
import userModule from '../../api/modules/userModule';
import favoriteModule from "../../api/modules/favoriteModule";

const Layout: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.user);

  // Восстановление сессии при перезагрузке
  useEffect(() => {
    const authUser = async () => {
      const { response, err } = await userModule.getInfo();
      
      if (response) {
        // Благодаря обновленному userSlice, мы можем передать просто объект User
        dispatch(setUser(response));
      } else {
        console.warn("Не удалось восстановить сеанс:", err?.message);
      }
    };

    void authUser(); // void тут для исправление ворнинга
  }, [dispatch]);

  // Получение избранного при наличии пользователя
  useEffect(() => {
    const getFavorites = async () => {
      const { response, err } = await favoriteModule.getList();
      if (response) dispatch(setListFavorites(response));
      if (err) toast.error(err.message || "Ошибка загрузки избранного");
    };

    if (user) {
      void getFavorites();
    } else {
      dispatch(setListFavorites([]));
    }
  }, [user, dispatch]);

  return (
    <>
      <GlobalLoading />
      <AuthModal />
      <Box display="flex" minHeight="100vh">
        <Topbar />
        <Box 
          component="main"
          flexGrow={1}
          overflow="hidden"
          minHeight="100vh"
        >
          <Outlet />
        </Box>
      </Box>
      <Footer />
    </>
  );
};

export default Layout;