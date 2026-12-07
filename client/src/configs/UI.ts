import { SxProps, Theme } from "@mui/material";

// Тип для возвращаемых стилей MUI
type MuiStyles = SxProps<Theme>;

interface UIConfigs {
  style: {
    gradientBgImage: Record<"dark" | "light", MuiStyles>;
    horizontalGradientBgImage: Record<"dark" | "light", MuiStyles>;
    typoLines: (lines: number, textAlign?: React.CSSProperties["textAlign"]) => MuiStyles;
    mainContent: MuiStyles;
    backgroundImage: (imgPath: string) => MuiStyles;
  };
  size: {
    sidebarWith: string;
    contentMaxWidth: string;
  };
}

const uiConfigs: UIConfigs = {
  style: { //настройка стилей
    gradientBgImage: { //градиентные фоновые изображения
      dark: {
        backgroundImage: "linear-gradient(to top, rgba(0,0,0,1), rgba(0,0,0,0))"
      },
      light: {
        backgroundImage: "linear-gradient(to top, rgba(245,245,245,1), rgba(0,0,0,0))"
      }
    },
    horizontalGradientBgImage: {
      dark: {
        backgroundImage: "linear-gradient(to right, rgba(0,0,0,1), rgba(0,0,0,0))"
      },
      light: {
        backgroundImage: "linear-gradient(to right, rgba(245,245,245,1), rgba(0,0,0,0))"
      }
    },
    typoLines: (lines, textAlign) => ({
      textAlign: textAlign || "justify",
      display: "-webkit-box",
      overflow: "hidden",
      WebkitBoxOrient: "vertical",
      WebkitLineClamp: lines
    }),
    mainContent: {
      maxWidth: "1400px",
      margin: "auto",
      padding: 2
    },
    backgroundImage: (imgPath) => ({ //для обрезки многострочного текста
      position: "relative",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundColor: "darkgrey",
      backgroundImage: `url(${imgPath})`
    })
  },
  size: {
    sidebarWith: "300px",
    contentMaxWidth: "1400px"
  }
};

export default uiConfigs;