import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/SearchPage.css';

const SearchPage = () => {
  const { token, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    searchProfiles();
  }, []);

  const searchProfiles = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/users/search', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfiles(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch profiles:', error);
      setLoading(false);
    }
  };

  const handleViewProfile = (userId) => {
    navigate(`/profile/${userId}`);
  };

  if (loading) {
    return <div className="loading">Loading profiles...</div>;
  }

  return (
    <div className="search-container">
      <h1>Find Your Love</h1>
      <div className="profiles-grid">
        {profiles.map(profile => (
          <div key={profile._id} className="profile-card">
            <img
              src={profile.profilePhoto || 'https://via.placeholder.com/200'}
              alt={`${profile.firstName} ${profile.lastName}`}
            />
            <div className="profile-info">
              <h3>{profile.firstName} {profile.lastName}</h3>
              <p className="age">{profile.age} years old</p>
              <p className="location">{profile.country}</p>
              <p className="bio">{profile.bio || 'No bio yet'}</p>
              <button
                className="view-btn"
                onClick={() => handleViewProfile(profile._id)}
              >
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>
      {profiles.length === 0 && (
        <div className="no-profiles">
          <p>No profiles found at the moment</p>
        </div>
      )}
    </div>
  );
};

export default SearchPage;
