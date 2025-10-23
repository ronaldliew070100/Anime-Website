import { useQuery } from "@tanstack/react-query";
import { fetchAnimeList } from "@/api";
import {
  Box,
  TextField,
  InputAdornment,
  Pagination,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import type { Anime, AnimeListResponse } from "./interface";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setSearchTerm,
  setDebouncedSearchTerm,
  setPage,
} from "@/feature/animeSlice";
import type { RootState } from "@/store";
import { useNavigate } from "react-router-dom";

const AnimeList = () => {
  const searchTerm = useSelector((state: RootState) => state.anime.searchTerm);
  const debouncedSearchTerm = useSelector(
    (state: RootState) => state.anime.debouncedSearchTerm
  );
  const page = useSelector((state: RootState) => state.anime.page);
  const limit = useSelector((state: RootState) => state.anime.limit);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // Debounce effect - waits 250ms after user stops typing
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setDebouncedSearchTerm(searchTerm));
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm, dispatch]);

  const {
    data: animeList,
    isLoading,
    error,
  } = useQuery<AnimeListResponse>({
    queryKey: ["animeList", debouncedSearchTerm, page],
    queryFn: () => fetchAnimeList(debouncedSearchTerm, page, limit),
    enabled: true, // Always enabled, but will refetch when debouncedSearchTerm changes
  });

  if (error) {
    return (
      <Box sx={{ color: "red", textAlign: "center", padding: 4 }}>
        Error loading anime data
      </Box>
    );
  }
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, padding: 3 }}>
      <Box sx={{ marginBottom: 3 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search for anime..."
          value={searchTerm}
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
          sx={{
            "& .MuiOutlinedInput-root": {
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              color: "white",
              "& fieldset": {
                borderColor: "rgba(255, 255, 255, 0.3)",
              },
              "&:hover fieldset": {
                borderColor: "rgba(255, 255, 255, 0.5)",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#E50914",
              },
            },
            "& .MuiInputBase-input": {
              color: "white",
              "&::placeholder": {
                color: "rgba(255, 255, 255, 0.7)",
                opacity: 1,
              },
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "rgba(255, 255, 255, 0.7)" }} />
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>
      {isLoading ? (
        <Box sx={{ color: "white", textAlign: "center", padding: 4 }}>
          {debouncedSearchTerm ? "Searching..." : "Loading anime..."}
        </Box>
      ) : (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: 2,
            padding: 2,
          }}
        >
          {animeList?.data?.map((anime: Anime) => (
            <Box
              onClick={() => {
                navigate(`/anime/detail/${anime.mal_id}`, { state: { anime } });
              }}
              key={anime.mal_id}
              sx={{
                aspectRatio: "3/4",
                borderRadius: 2,
                overflow: "hidden",
                position: "relative",
                transition: "transform 0.2s ease-in-out",
                "&:hover": {
                  transform: "scale(1.05)",
                },
              }}
            >
              <img
                src={anime.images?.jpg?.large_image_url}
                alt={
                  anime.title || anime.title_english || `Anime ${anime.mal_id}`
                }
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  cursor: "pointer",
                }}
                onError={(e) => {
                  // Fallback for broken images
                  const target = e.currentTarget;
                  target.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                  target.style.display = "flex";
                  target.style.alignItems = "center";
                  target.style.justifyContent = "center";
                  target.style.color = "white";
                  target.style.fontSize = "0.9rem";
                  target.style.fontWeight = "bold";
                  target.alt = "Image not available";
                  target.src = "";
                }}
              />
            </Box>
          ))}
        </Box>
      )}

      {/* Pagination Bar */}
      {animeList?.pagination && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 2,
            padding: 3,
            flexDirection: { xs: "column", sm: "row" },
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: "rgba(255, 255, 255, 0.7)",
              fontSize: "0.9rem",
            }}
          >
            Page {page} of {animeList.pagination.last_visible_page}
          </Typography>

          <Pagination
            count={animeList.pagination.last_visible_page}
            page={page}
            onChange={(_, value) => dispatch(setPage(value))}
            color="primary"
            size="large"
            sx={{
              "& .MuiPaginationItem-root": {
                color: "white",
                borderColor: "rgba(255, 255, 255, 0.3)",
                "&:hover": {
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                },
                "&.Mui-selected": {
                  backgroundColor: "#E50914",
                  color: "white",
                  "&:hover": {
                    backgroundColor: "#B81D13",
                  },
                },
              },
              "& .MuiPaginationItem-previousNext": {
                color: "white",
                "&:hover": {
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                },
              },
            }}
          />

          <Typography
            variant="body2"
            sx={{
              color: "rgba(255, 255, 255, 0.7)",
              fontSize: "0.9rem",
            }}
          >
            {animeList.pagination.items.total} total results
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default AnimeList;
