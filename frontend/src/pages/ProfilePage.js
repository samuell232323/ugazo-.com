import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../styles/ProfilePage.css';

const ProfilePage = () => {
  const { userId } = useParams();
  const { token, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPayment, setShowPayment] = useState(false);
  const [exemptionCode, setExemptionCode] = useState('');

  useEffect(() => {
    fetchProfile();
    fetchUserMedia();
  }, [userId]);

  const fetchProfile = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/users/profile/${userId}`);
      setProfile(response.data);
    } catch (error) {
      console.error('Failed to fetch profile:', error);
    }
  };

  const fetchUserMedia = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/media/user/${userId}`);
      setMedia(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch media:', error);
      setLoading(false);
    }
  };

  const handleSendMatchRequest = async () => {
    try {
      const response = await axios.post(
        'http://localhost:5000/api/match/send',
        { toUserId: userId, exemptionCode },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.requiresPayment) {
        setShowPayment(true);
      } else {
        alert('Match request sent!');
        navigate('/');
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to send request');
    }
  };

  if (loading) {
    return <div className="loading">Loading profile...</div>;
  }

  return (
    <div className="profile-container">
      <button className="back-btn" onClick={() => navigate('/search')}>← Back</button>

      {profile && (
        <>
          <div className="profile-header">
            <div className="profile-photo">
              <img
                src={profile.profilePhoto || 'https://via.placeholder.com/300'}
                alt={`${profile.firstName} ${profile.lastName}`}
              />
            </div>
            <div className="profile-details">
              <h1>{profile.firstName} {profile.lastName}</h1>
              <p className="age">{profile.age} years old</p>
              <p className="location">{profile.country}</p>
              <p className="bio">{profile.bio}</p>

              {user?.gender === 'male' && (
                <button
                  className="match-btn"
                  onClick={() => setShowPayment(true)}
                >
                  💝 Send Love Request
                </button>
              )}
            </div>
          </div>

          <div className="profile-media">
            <h2>Photos & Videos</h2>
            <div className="media-grid">
              {media.map(item => (
                <div key={item._id} className="media-item">
                  {item.mediaType === 'image' ? (
                    <img src={`http://localhost:5000${item.filePath}`} alt="Media" />
                  ) : (
                    <video controls>
                      <source src={`http://localhost:5000${item.filePath}`} />
                    </video>
                  )}
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {showPayment && (
        <div className="modal-overlay">
          <div className="payment-modal">
            <h2>Send Love Request</h2>
            <div className="payment-info">
              <p>Cost: €50</p>
              <input
                type="text"
                placeholder="Enter exemption code (optional)"
                value={exemptionCode}
                onChange={(e) => setExemptionCode(e.target.value)}
              />
            </div>
            <div className="payment-actions">
              <button onClick={handleSendMatchRequest}>Proceed</button>
              <button onClick={() => setShowPayment(false)} className="cancel-btn">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
