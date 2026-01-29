import React, { useEffect } from "react";
import { getNews } from "../../Hooks/Redux-Toolkit/Slice/news.slice";
import {
  Box,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  CardMedia,
  Container,
  IconButton,
  Typography,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShareIcon from "@mui/icons-material/Share";
import { useAppDispatch, useAppSeletor } from "../../Hooks/utils/redux";

const NewsList: React.FC = () => {
  const dispatch = useAppDispatch();
  const { loading, news, error } = useAppSeletor((state) => state.news);

  useEffect(() => {
    dispatch(getNews());
  }, [dispatch]);

  return (
    <Container maxWidth="xl" sx={{ py: 5 }}>
      <Typography
        variant="h3"
        sx={{
          mb: 4,
          fontWeight: 700,
          textAlign: "center",
          color: "primary.main",
        }}
      >
        Latest News
      </Typography>

      {loading ? (
        <Typography variant="h6" textAlign="center">
          Loading...
        </Typography>
      ) : error ? (
        <Typography variant="h6" textAlign="center" color="error">
          {error}
        </Typography>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
            justifyContent: "center",
          }}
        >
          {news?.map((item) => (
            <Card
              key={item._id}
              sx={{
                width: 300,
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.3s, box-shadow 0.3s",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: 6,
                },
              }}
            >
              <CardHeader
                title={item.title}
                // subheader={new Date(item.createdAt).toLocaleDateString()}
                titleTypographyProps={{ variant: "h6", fontWeight: 600 }}
              />
              <CardMedia
                component="img"
                height="180"
                image={
                  item?.image?.url ||
                  "https://media.istockphoto.com/id/1222357475/vector/image-preview-icon-picture-placeholder-for-website-or-ui-ux-design-vector-illustration.jpg?s=612x612&w=0&k=20&c=KuCo-dRBYV7nz2gbk4J9w1WtTAgpTdznHu55W9FjimE="
                }
                alt={item.title}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  {item.content.length > 120
                    ? item.content.substring(0, 120) + "..."
                    : item.content}
                </Typography>
              </CardContent>
              <CardActions
                disableSpacing
                sx={{ justifyContent: "space-between" }}
              >
                <IconButton aria-label="add to favorites">
                  <FavoriteIcon />
                </IconButton>
                <IconButton aria-label="share">
                  <ShareIcon />
                </IconButton>
              </CardActions>
            </Card>
          ))}
        </Box>
      )}
    </Container>
  );
};

export default NewsList;
