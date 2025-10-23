import { useParams } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import type { Anime } from "../anime-home/interface";
import { fetchAnimeDetail } from "@/api";
import { useQuery } from "@tanstack/react-query";

const AnimeDetail = () => {
  const { id } = useParams<{ id: string }>();

  const {
    data: animeDetail,
    isLoading,
    error,
  } = useQuery<Anime>({
    queryKey: ["animeDetail", id],
    queryFn: () => fetchAnimeDetail(id || ""),
  });

  if (isLoading) {
    return (
      <Box sx={{ padding: 3, color: "white", textAlign: "center" }}>
        <Typography variant="h4">Loading anime details...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ padding: 3, color: "red", textAlign: "center" }}>
        <Typography variant="h4">Error loading anime details</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ padding: 3, color: "white" }}>
      {animeDetail ? (
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 3,
          }}
        >
          {/* Anime Image */}
          <Box sx={{ flex: { xs: "1", md: "0 0 300px" } }}>
            <img
              src={
                animeDetail.images?.jpg?.large_image_url ||
                animeDetail.images?.jpg?.image_url
              }
              alt={animeDetail.title || "Anime poster"}
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "8px",
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
              }}
              onError={(e) => {
                const target = e.currentTarget;
                target.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                target.style.display = "flex";
                target.style.alignItems = "center";
                target.style.justifyContent = "center";
                target.style.color = "white";
                target.style.fontSize = "1rem";
                target.style.fontWeight = "bold";
                target.style.minHeight = "400px";
                target.alt = "Image not available";
                target.src = "";
              }}
            />
          </Box>

          {/* Anime Details */}
          <Box sx={{ flex: 1 }}>
            <Typography variant="h4" sx={{ marginBottom: 2, color: "#E50914" }}>
              {animeDetail.title}
            </Typography>

            {animeDetail.title_english && (
              <Typography variant="h6" sx={{ marginBottom: 1, opacity: 0.8 }}>
                {animeDetail.title_english}
              </Typography>
            )}

            {animeDetail.title_japanese && (
              <Typography
                variant="body1"
                sx={{ marginBottom: 2, opacity: 0.7 }}
              >
                {animeDetail.title_japanese}
              </Typography>
            )}

            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 2,
                marginBottom: 3,
              }}
            >
              {animeDetail.score && (
                <Box
                  sx={{
                    backgroundColor: "rgba(229, 9, 20, 0.2)",
                    padding: "8px 16px",
                    borderRadius: "20px",
                    border: "1px solid #E50914",
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                    ⭐ {animeDetail.score}/10
                  </Typography>
                </Box>
              )}

              {animeDetail.episodes && (
                <Box
                  sx={{
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    padding: "8px 16px",
                    borderRadius: "20px",
                    border: "1px solid rgba(255, 255, 255, 0.3)",
                  }}
                >
                  <Typography variant="body2">
                    📺 {animeDetail.episodes} episodes
                  </Typography>
                </Box>
              )}

              {animeDetail.status && (
                <Box
                  sx={{
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    padding: "8px 16px",
                    borderRadius: "20px",
                    border: "1px solid rgba(255, 255, 255, 0.3)",
                  }}
                >
                  <Typography variant="body2">
                    📊 {animeDetail.status}
                  </Typography>
                </Box>
              )}
            </Box>

            {animeDetail.synopsis && (
              <Box>
                <Typography variant="h6" sx={{ marginBottom: 1 }}>
                  Synopsis
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    lineHeight: 1.6,
                    opacity: 0.9,
                    textAlign: "justify",
                  }}
                >
                  {animeDetail.synopsis}
                </Typography>
              </Box>
            )}
          </Box>
        </Box>
      ) : (
        <Box sx={{ textAlign: "center", padding: 4 }}>
          <Typography variant="h4">No anime data found</Typography>
          <Typography variant="body1" sx={{ marginTop: 2, opacity: 0.7 }}>
            Anime ID: {id}
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default AnimeDetail;
