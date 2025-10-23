import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
} from "@mui/material";
import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const Layout = () => {
  const navigate = useNavigate();
  return (
    <Box sx={{ backgroundColor: "#141414", minHeight: "100vh" }}>
      <AppBar
        position="static"
        sx={{
          backgroundColor: "black",
          boxShadow: "none",
        }}
      >
        <Toolbar>
          <Typography
            onClick={() => navigate("/")}
            variant="h6"
            component="div"
            sx={{
              flexGrow: 1,
              color: "#E50914",
              fontWeight: "bold",
              fontSize: "1.5rem",
              cursor: "pointer",
            }}
          >
            YO ANIME
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "white",
              marginRight: 2,
              fontSize: "0.9rem",
            }}
          >
            UNLIMITED TV SHOWS & MOVIES
          </Typography>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#E50914",
              color: "white",
              marginRight: 1,
              "&:hover": {
                backgroundColor: "#B81D13",
              },
            }}
          >
            Join Now
          </Button>
          <Button
            variant="outlined"
            sx={{
              color: "white",
              borderColor: "white",
              "&:hover": {
                borderColor: "white",
                backgroundColor: "rgba(255, 255, 255, 0.1)",
              },
            }}
          >
            Sign In
          </Button>
        </Toolbar>
      </AppBar>
      <Container sx={{ backgroundColor: "#141414" }}>
        <Outlet />
      </Container>
    </Box>
  );
};

export default Layout;
