import { AppBar, Toolbar, InputBase, IconButton, Typography, Box } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useState } from "react";

function Navbar({ setSearchTerm }) {
  const [input, setInput] = useState("");

  const handleSearch = () => {
    if (input.trim() !== "") setSearchTerm(input);
  };

  return (
    <AppBar position="sticky" color="primary">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h5" sx={{ fontWeight: "bold", cursor: "pointer" }}>
          MyYouTube
        </Typography>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            bgcolor: "white",
            borderRadius: 2,
            px: 2,
            py: 0.5,
            width: { xs: "60%", sm: "40%", md: "30%" },
          }}
        >
          <InputBase
            placeholder="Search videos..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            sx={{ ml: 1, flex: 1 }}
          />
          <IconButton onClick={handleSearch} color="primary">
            <SearchIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
