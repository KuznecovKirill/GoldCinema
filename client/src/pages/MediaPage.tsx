import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import favoriteModule from "../api/modules/favoriteModule";
import { setGlobalLoading } from "../redux/slices/globalLoadingSlice";
import { setAuthModalOpen } from "../redux/slices/authModalSlice";
import { addFavorite, removeFavorite } from "../redux/slices/userSlice";
import UI from "../configs/UI";

import mediaModule from "../api/modules/mediaModule";
import HeaderPoster from "../components/common/HeaderPoster";
import ImageSlide from "../components/common/ImageSlide";
import Container from "../components/common/Container";
import configs from "../api/configs/configs";
import { Box, Button, Chip, Divider, Stack, Typography } from "@mui/material";
import { LoadingButton } from "@mui/lab";

import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

import CircleRate from "../components/common/CircleRate";
import SimilarSlide from "../components/common/SimilarSlide";
import MediaReview from "../components/common/MediaReview";
import { useAppDispatch, useAppSelector } from "../redux/hooks";

const MediaPage: React.FC = () => {
  const { mediaType, id_media } = useParams<{ mediaType: string; id_media: string }>();
  const [isFav, setIsFav] = useState<boolean>(false);

  const [media, setMedia] = useState<any>(null);
  const [images, setImages] = useState<any[] | null>(null);
  const [similars, setSimilars] = useState<any[] | null>(null);
  const [reviews, setReviews] = useState<any[] | null>(null);
  const [onRequest, setOnRequest] = useState<boolean>(false);
  const [genres, setGenres] = useState<any[]>([]);
  const { user, listFavorites } = useAppSelector((state) => state.user);

  const dispatch = useAppDispatch();

  useEffect(() => {
    window.scrollTo(0, 0);
    const getMedia = async () => {
      dispatch(setGlobalLoading(true));

      const { response, err } = await mediaModule.getInfo({
        id_media: Number(id_media),
      });
      dispatch(setGlobalLoading(false));

      if (response) {
        setMedia(response);
        setIsFav(response.is_favorite);
        setGenres(response.genres_list);
        setImages(response.images);
        setSimilars(response.similar);
        setReviews(response.reviews);
      }
      if (err) toast.error(err.message);
    };
    getMedia();
  }, [mediaType, id_media, dispatch]);

  useEffect(() => {
    if (genres.length > 0) {
      console.log("Обновленный images:", images); // Сработает при изменении media
    }
  }, [genres]);

  // очистка данных после перехода на новый медиа
  useEffect(() => {
    setMedia(null);
    setIsFav(false);
    setGenres([]);
    setImages(null);
    setSimilars(null);
    setReviews(null);
  }, [id_media]);

  //Добавление медиа в избранное через клик
  const addFavClick = async () => {
    if (!user) return dispatch(setAuthModalOpen(true)); //без авторизации нельзя добавить в избранное

    if (onRequest || !media) return;

    if (isFav) {
      removeFavClick();
      return;
    }

    setOnRequest(true);

    const { response, err } = await favoriteModule.add({
      id_media: media.id_media,
    });

    setOnRequest(false);

    if (err) toast.error(err.message);
    if (response) {
      dispatch(addFavorite(response));
      setIsFav(true);
      toast.success("Медиа добавлен в избранное успешно!");
    }
  };

  const removeFavClick = async () => {
    if (onRequest || !media) return;
    setOnRequest(true);

    const favorite = listFavorites.find(
      (e) => e.id_media.toString() === media.id_media.toString(),
    );
    if (!favorite) {
      setOnRequest(false);
      return;
    }

    const { response, err } = await favoriteModule.remove({
      id_favorite: favorite.id_favorite,
    });

    setOnRequest(false);

    if (err) toast.error(err.message);
    if (response) {
      dispatch(removeFavorite({ id_media: favorite.id_media }));
      setIsFav(false);
      toast.success("Медиа удалён из избранного!");
    }
  };

  return media ? (
    <>
      <HeaderPoster posterPath={media.cover} />
      <Box
        sx={{
          marginTop: { xs: "-8rem", md: "-14rem", lg: "-25rem" },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { md: "row", xs: "column" },
            gap: { xs: 2, md: 4 },
          }}
        >
          {/* Картинка */}
          <Box
            sx={{
              width: { xs: "60%", sm: "45%", md: "35%" },
              margin: { xs: "0 auto 2rem", md: "0 2rem 0 0" },
              borderRadius: "8px",
              overflow: "hidden", //Обрезание выхода за границы
            }}
          >
            <Box
              sx={{
                paddingTop: "120%",
                //height: 0,
                ...UI.style.backgroundImage(
                  media.cover || (configs as any).posterPath(media.id_media),
                ),
              }}
            />
          </Box>
          {/* Картинка */}
          {/* Медиа */}
          <Box
            sx={{
              width: { xs: "100%", md: "60%" },
              color: "text.primary",
            }}
          >
            <Stack spacing={4}>
              {/* Название */}
              <Typography
                variant="h4"
                fontSize={{ xs: "2rem", md: "2rem", lg: "4rem" }}
                fontWeight="700"
                sx={{ ...UI.style.typoLines(2, "left"), lineHeight: 1.1 }}
              >
                {`${media.title} ${media.year}`}
              </Typography>
              {/* Название */}

              <Stack direction="row" spacing={1} alignItems="center">
                {/* Рейтинг */}
                <CircleRate value={media.rating} />
                {/* Рейтинг */}
                <Divider orientation="vertical" />
                {/* Жанры */}
                {genres.map((genre, index) => (
                  <Chip
                    label={genre.name_genre}
                    variant="filled"
                    color="primary"
                    key={index}
                  />
                ))}
                {/* Жанры */}
              </Stack>

              {/* Описание */}
              <Typography variant="body1" sx={{ ...UI.style.typoLines(5) }}>
                {media.description}
              </Typography>
              {/* Описание */}

              {/* Кнопки */}
              <Stack direction="row" spacing={1}>
                <LoadingButton
                  variant="text"
                  sx={{
                    width: "max-content",
                    "& .MuiButon-starIcon": { marginRight: "0" },
                  }}
                  size="large"
                  startIcon={
                    isFav ? <FavoriteIcon /> : <FavoriteBorderOutlinedIcon />
                  }
                  loadingPosition="start"
                  loading={onRequest}
                  onClick={addFavClick}
                />
                {/* Кнопки просмотра */}
                <Button
                  variant="contained"
                  sx={{ width: "max-content" }}
                  size="large"
                  startIcon={<PlayArrowIcon />}
                >
                  Смотреть
                </Button>
                {/* Кнопки просмотра */}
              </Stack>
              {/* Кнопки */}
              {/* Похожие проекты */}
              <Container header="Похожие медиа">
                <SimilarSlide similars={similars || []} />
              </Container>
              {/* Похожие проекты */}
            </Stack>
          </Box>
          {/* Медиа */}
        </Box>
        {/* Картинки медиа */}
        {images && images.length > 0 ? (
          <Container
            header="Изображения"
            sx={{
              marginTop: "2rem",
              maxWidth: "1366px",
              paddingX: { xs: "1rem", md: "2rem" },
            }}
          >
            <ImageSlide images={images} />
          </Container>
        ) : null}
        {/* Картинки медиа */}
        <MediaReview reviews={(reviews || []) as any} media={media as any} />
      </Box>
    </>
  ) : null;
};

export default MediaPage;