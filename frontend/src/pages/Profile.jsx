import React from 'react';
import { Link } from 'react-router-dom'; 
import { useAuth } from '../context/AuthContext';
import '../index.css'; 

const Profile = () => {
  const { user } = useAuth();

  const myGrills = [
    { id: 1, image: '/images/Grill.png' },
    { id: 2, image: '/images/Grill.png' },
    { id: 3, image: '/images/Grill.png' },
  ];

  return (
    <div className="profile-page-wrapper">
      <div className="container">

        <div className="profile-top-section">
          
          <div className="user-info-card">
            <div className="info-row">
                <label>Name:</label>
                <span>{user?.name || '$Username'}</span>
            </div>
            <div className="info-row">
                <label>E-mail:</label>
                <span>{user?.email || '@adresa_mail'}</span>
            </div>
            <div className="info-row">
                <label>Telephone:</label>
                <span>07xx xxx xxx</span>
            </div>
          </div>

          <div className="post-action-area">
             <Link to="/add-grill">
                <button className="post-grill-btn">Post a grill</button>
             </Link>
          </div>

        </div>

        <div className="my-grills-section">
            <h2 className="my-grills-title">My grills</h2>
            
            <div className="grills-grid">
                {myGrills.map((grill) => (
                    <div key={grill.id} className="grill-card">
                        <div className="grill-card-header">
                            Pimp: {user?.name || '$Username'}
                        </div>
                        <div className="grill-card-image">
                            <img src={grill.image} alt="Grill" />
                        </div>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;