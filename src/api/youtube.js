import axios from "axios";

// Paste your API key as a string
const API_KEY = "AIzaSyAd2KFQy5cvtOkvpLpxMHSjC4_x51mNsi0";

export default axios.create({
  baseURL: "https://www.googleapis.com/youtube/v3",
  params: {
    part: "snippet",
    maxResults: 10,
    key: API_KEY,
  },
});
