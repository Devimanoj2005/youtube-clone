import { Card, CardMedia, CardContent, Typography } from "@mui/material";

function VideoCard({ video }) {
  return (
    <Card>
      <CardMedia
        component="img"
        height="180"
        image={video.snippet.thumbnails.high.url}
        alt={video.snippet.title}
      />
      <CardContent>
        <Typography variant="subtitle1" fontWeight="bold">
          {video.snippet.title}
        </Typography>
        <Typography variant="subtitle2" color="gray">
          {video.snippet.channelTitle}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default VideoCard;
