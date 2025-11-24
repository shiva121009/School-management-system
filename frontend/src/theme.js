// src/theme.js
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#4A90E2", // Royal Blue
    },
    secondary: {
      main: "#F5A623", // Orange accent
    },
    background: {
      default: "#f4f7fc",
      paper: "#ffffff",
    },
    text: {
      primary: "#1a1a1a",
      secondary: "#4f4f4f",
    },
  },
  typography: {
    fontFamily: "'Poppins', sans-serif",
    h4: {
      fontWeight: 600,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 10,
  },
});

export default theme;
