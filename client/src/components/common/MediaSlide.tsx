import React, { useState, useEffect } from 'react';
import { SwiperSlide } from "swiper/react";
import { toast } from 'react-toastify';

import mediaModule from '../../api/modules/mediaModule';
import AutoSwiper from "../common/AutoSwiper";
import MediaItem from './MediaItem';
import { Media } from '../../types';

interface MediaSlideProps {
  mediaType: string;
  mediaCategory: string;
}

const MediaSlide: React.FC<MediaSlideProps> = ({ mediaType, mediaCategory }) => {
  const [medias, setMedias] = useState<Media[]>([]);

  useEffect(() => {
    const getMedias = async () => {
      const { response, err } = await mediaModule.getMedias({
        mediaType,
        mediaCategory,
        page: 1,
        limit: 10
      });
      
      if (response) {
        console.log(response.medias);
        setMedias(response.medias);
      }
      if (err) {
        toast.error(err.message || "Ошибка загрузки слайда");
      }
    };
    getMedias();
  }, [mediaType, mediaCategory]);

  return (
    <AutoSwiper>
      {medias.map((media, index) => (
        <SwiperSlide key={index}>
          <MediaItem media={media} mediaType={mediaType} />
        </SwiperSlide>
      ))}
    </AutoSwiper>
  );
};

export default MediaSlide;