import React from 'react';
import { Stack, Typography, Box, SxProps, Theme } from '@mui/material';

//пропс для AdminPage
interface ContainerProps {
  header?: string;
  title?: string;
  children?: React.ReactNode;
  sx?: SxProps<Theme>;
}

const Container: React.FC<ContainerProps> = ({ header, title, children, sx }) => {
  const displayHeader = header || title;

  return (
    <Box
      sx={{
        marginTop: "5rem",
        marginX: "auto",
        color: "text.primary",
        ...sx
      }}
    >
      <Stack spacing={4}>
        {displayHeader && (
          <Box
            sx={{
              position: "relative",
              paddingX: { xs: "20px", md: 0 },
              maxWidth: "1366px",
              marginX: "auto",
              width: "100%",
              "&::before": {
                content: '""',
                position: "absolute",
                left: { xs: "20px", md: "0" },
                top: "100%",
                height: "5px",
                width: "100px",
                backgroundColor: "primary.main"
              }
            }}
          >
            <Typography variant="h6" fontWeight="700" textTransform="uppercase">
              {displayHeader}
            </Typography>
          </Box>
        )}
        {children}
      </Stack>
    </Box>
  );
};

export default Container;