import { useEffect, useState } from "react";
import youtube from "../api/youtube";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import VideoFeed from "../components/VideoFeed";
import { Box } from "@mui/material";

function Home() {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const fetchVideos = async () => {
      const response = await youtube.get("/search", {
        params: {
          q: "react js",
        },
      });

      setVideos(response.data.items);
    };

    fetchVideos();
  }, []);

  return (
    <>
      <Navbar />
      <Box display="flex">
        <Sidebar />
        <Box p={2} flex={1}>
          <VideoFeed videos={videos} />
        </Box>
      </Box>
    </>
  );
}

export default Home;
