import { useEffect, useState } from "react";
import youtube from "../api/youtube";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import VideoFeed from "../components/VideoFeed";
import { Box } from "@mui/material";

function Home() {
  const [videos, setVideos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("react js"); // default search

  const fetchVideos = async (query) => {
    try {
      const response = await youtube.get("/search", {
        params: { q: query },
      });
      setVideos(response.data.items);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchVideos(searchTerm);
  }, [searchTerm]);

  return (
    <Box sx={{ bgcolor: "#f9f9f9", minHeight: "100vh" }}>
      <Navbar setSearchTerm={setSearchTerm} />
      <Box display="flex">
        <Sidebar setSearchTerm={setSearchTerm} />
        <Box flex={1} p={3}>
          <VideoFeed videos={videos} />
        </Box>
      </Box>
    </Box>
  );
}

export default Home;
