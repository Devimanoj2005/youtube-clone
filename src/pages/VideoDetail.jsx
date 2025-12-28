import { useLocation } from "react-router-dom";
import { Box, Typography, Paper } from "@mui/material";

function VideoDetail() {
  const location = useLocation();
  const video = location.state?.video;

  if (!video) return <Typography>No video selected</Typography>;

  return (
    <Box p={3}>
      <Paper elevation={3} sx={{ p: 2 }}>
        <iframe
          width="100%"
          height="500px"
          src={`https://www.youtube.com/embed/${video.id.videoId}`}
          title={video.snippet.title}
          frameBorder="0"
          allowFullScreen
        />
        <Typography variant="h5" sx={{ mt: 2, fontWeight: "bold" }}>
          {video.snippet.title}
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          {video.snippet.channelTitle}
        </Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          {video.snippet.description}
        </Typography>
      </Paper>
    </Box>
  );
}

export default VideoDetail;
