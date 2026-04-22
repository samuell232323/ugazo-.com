import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import '../styles/MediaPage.css';

const MediaPage = () => {
  const { token } = useContext(AuthContext);
  const [mediaList, setMediaList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/media', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMediaList(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch media:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading media...</div>;
  }

  return (
    <div className="media-container">
      <h1>Media Feed</h1>
      <div className="media-grid">
        {mediaList.map(media => (
          <div key={media._id} className="media-item">
            {media.mediaType === 'image' ? (
              <img src={`http://localhost:5000${media.filePath}`} alt="Media" />
            ) : (
              <video
                controls={false}
                autoPlay
                muted
                onMouseEnter={(e) => e.target.play()}
                onMouseLeave={(e) => e.target.pause()}
              >
                <source src={`http://localhost:5000${media.filePath}`} />
              </video>
            )}
            <div className="media-info">
              <p>{media.userId?.firstName} {media.userId?.lastName}</p>
              <span>{media.likes.length} likes</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MediaPage;
