import React from 'react';
import Grid from '@mui/material/GridLegacy';
import MediaItem from './MediaItem';
import { Media } from '../../types';

interface MediaGridProps {
  medias: Media[];
  mediaType: string;
}

const MediaGrid: React.FC<MediaGridProps> = ({ medias, mediaType }) => {
  return (
    <Grid container spacing={1} sx={{ marginRight: "-8px!important" }}>
      {medias.map((med) => (
        <Grid item xs={6} sm={4} md={3} key={med.id_media}>
          <MediaItem media={med} mediaType={mediaType} />
        </Grid>
      ))}
    </Grid>
  );
};

export default MediaGrid;