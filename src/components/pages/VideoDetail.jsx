import { useParams } from "react-router-dom";

function VideoDetail() {
  const { id } = useParams();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Video Player</h2>
      <iframe
        width="100%"
        height="500"
        src={`https://www.youtube.com/embed/${id}`}
        title="YouTube video player"
        allowFullScreen
      ></iframe>
    </div>
  );
}

export default VideoDetail;
