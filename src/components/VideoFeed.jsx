import { Grid, Card, CardMedia, CardContent, Typography } from "@mui/material";
import { Link } from "react-router-dom";

function VideoFeed({ videos }) {
  if (!videos || videos.length === 0) return <Typography>Loading videos...</Typography>;

  return (
    <Grid container spacing={3}>
      {videos.map((video) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={video.id.videoId}>
          <Link to="/video" state={{ video }} style={{ textDecoration: "none" }}>
            <Card sx={{ cursor: "pointer", height: "100%", transition: "0.3s", "&:hover": { transform: "scale(1.05)" } }}>
              <CardMedia
                component="img"
                height="180"
                image={video.snippet?.thumbnails?.high?.url}
                alt={video.snippet?.title}
              />
              <CardContent>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  {video.snippet?.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {video.snippet.channelTitle}
                </Typography>
              </CardContent>
            </Card>
          </Link>
        </Grid>
      ))}
    </Grid>
  );
}

export default VideoFeed;
