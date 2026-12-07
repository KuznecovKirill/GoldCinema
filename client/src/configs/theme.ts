import { createTheme, Theme } from '@mui/material/styles';
import { colors, PaletteMode } from "@mui/material";

export type ThemeMode = "dark" | "light";

export const themeModes = {
    dark: "dark",
    light: "light"
} as const;

interface CustomThemeProps {
    mode: ThemeMode;
}

const themeConfigs = {
    custom: ({ mode }: CustomThemeProps): Theme => { 
      const customPalette = mode === themeModes.dark ? {
        primary: {
          main: "#FFD700",
          contrastText: "#000000"
        },
        secondary: {
          main: "#FFD736",
          contrastText: "#ffffff"
        },
        background: {
          default: "#000000",
          paper: "#131313"
        }
      } : {
        primary: {
          main: "#FFD700"
        },
        secondary: {
          main: "#FFD736"
        },
        background: {
          default: colors.grey["100"],
        }
      };

      return createTheme({
        palette: {
          mode: mode as PaletteMode, // MUI ожидает свой тип PaletteMode
          ...customPalette
        },
        components: {
          MuiButton: {
            defaultProps: { disableElevation: true }
          }
        }
      });
    }
};
  
export default themeConfigs;