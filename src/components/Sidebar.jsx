import { Box, Button, Typography } from "@mui/material";

function Sidebar({ setSearchTerm }) {
  const categories = ["Trending", "Music", "Games", "News", "Movies", "Sports"];

  return (
    <Box
      sx={{
        width: 200,
        bgcolor: "#fff",
        borderRight: "1px solid #ddd",
        display: "flex",
        flexDirection: "column",
        p: 2,
        height: "100vh",
        position: "sticky",
        top: 0,
      }}
    >
      <Typography variant="h6" sx={{ mb: 2 }}>
        Categories
      </Typography>
      {categories.map((category) => (
        <Button
          key={category}
          variant="outlined"
          sx={{
            mb: 1,
            textTransform: "none",
            color: "#555",
            "&:hover": { bgcolor: "#f0f0f0" },
          }}
          onClick={() => setSearchTerm(category)}
        >
          {category}
        </Button>
      ))}
    </Box>
  );
}

export default Sidebar;
