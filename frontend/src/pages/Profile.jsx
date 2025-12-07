import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../index.css'; 

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const [myGrills, setMyGrills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyGrills = async () => {
      try {
        const res = await fetch('http://localhost:4000/api/grills');
        const data = await res.json();

        if (user && data.length > 0) {
            const filtered = data.filter(g => g.user === user.id);
            setMyGrills(filtered);
        }
        setLoading(false);
      } catch (err) {
        console.error("Eroare la fetch:", err);
        setLoading(false);
      }
    };

    if (user) {
        fetchMyGrills();
    }
  }, [user]);

  const handleDelete = async (id) => {
      if(window.confirm("Sigur vrei să ștergi acest grătar?")) {
          try {
              const token = localStorage.getItem('pimpToken');
              
              const res = await fetch(`http://localhost:4000/api/grills/${id}`, {
                  method: 'DELETE',
                  headers: { 'x-auth-token': token }
              });

              if(res.ok) {
                  setMyGrills(myGrills.filter(g => g._id !== id));
                  alert("Grătar șters cu succes!");
              } else {
                  const errData = await res.json();
                  alert(errData.message || "Eroare la ștergere.");
              }
          } catch(err) { 
              console.error(err);
              alert("Eroare de conexiune.");
          }
      }
  };

  const handleEdit = (id) => {
      navigate(`/edit-grill/${id}`);
  };

  if (!user) return <div className="container" style={{color:'white', marginTop:'100px'}}>Te rugăm să te loghezi.</div>;
  if (loading) return <div className="container" style={{color:'white', marginTop:'100px'}}>Se încarcă profilul...</div>;

  return (
    <div className="profile-page-wrapper">
      <div className="container">

        <div className="profile-top-section">
          
          <div className="user-info-card">
            <h2 style={{borderBottom:'1px solid rgba(255,255,255,0.3)', paddingBottom:'10px', marginBottom:'20px'}}>
                Profilul Meu
            </h2>
            <div className="info-row">
                <label>Name:</label>
                <span>{user.name}</span>
            </div>
            <div className="info-row">
                <label>E-mail:</label>
                <span>{user.email}</span>
            </div>
            <div className="info-row">
                <label>Telephone:</label>
                <span>{user.telephone || "Nespecificat"}</span>
            </div>
            {user.role === 'admin' && (
                <div className="info-row" style={{color: '#f1c40f'}}>
                    <label>Role:</label> <span>ADMINISTRATOR</span>
                </div>
            )}
          </div>

          <div className="post-action-area">
             <Link to="/add-grill">
                <button className="post-grill-btn">
                    <i className="fa-solid fa-plus" style={{marginRight:'10px'}}></i>
                    Post a grill
                </button>
             </Link>
          </div>

        </div>

        <div className="my-grills-section">
            <h2 className="my-grills-title">My grills ({myGrills.length})</h2>
            
            <div className="grills-grid">
                {myGrills.length > 0 ? (
                    myGrills.map((grill) => (
                        <div key={grill._id} className="grill-card">
                            
                            <div className="grill-card-header">
                                Pimp: {grill.pimpName}
                            </div>
                            
                            <div className="grill-card-image">
                                <img src={grill.image || '/images/Grill.png'} alt="Grill" />
                            </div>
                            
                            <div className="card-footer" style={{textAlign:'center'}}>
                                <h3 style={{fontSize:'1rem', marginBottom:'5px'}}>{grill.grillName}</h3>
                                <div style={{display:'flex', alignItems:'center', justifyContent:'center', gap:'5px', marginBottom:'10px', fontWeight:'bold'}}>
                                    <img src="/images/mic2.png" style={{width:'20px'}} alt="Score"/> {grill.score}
                                </div>
                            </div>

                            <div style={{
                                padding: '10px', 
                                display: 'flex', 
                                gap: '10px', 
                                justifyContent: 'center', 
                                background: '#f9f9f9',
                                borderTop: '1px solid #ddd'
                            }}>
                                <button 
                                    onClick={() => handleEdit(grill._id)}
                                    style={{
                                        background: '#bfa15f', 
                                        border:'none', 
                                        color:'white', 
                                        padding:'8px 15px', 
                                        borderRadius:'4px', 
                                        cursor:'pointer',
                                        fontWeight: 'bold'
                                    }}
                                >
                                    Edit
                                </button>
                                <button 
                                    onClick={() => handleDelete(grill._id)}
                                    style={{
                                        background: '#a93226', 
                                        border:'none', 
                                        color:'white', 
                                        padding:'8px 15px', 
                                        borderRadius:'4px', 
                                        cursor:'pointer',
                                        fontWeight: 'bold'
                                    }}
                                >
                                    Delete
                                </button>
                            </div>

                        </div>
                    ))
                ) : (
                    <div style={{color:'white', fontSize:'1.2rem', textAlign:'center', width:'100%', padding:'40px'}}>
                        <p>Nu ai postat niciun grătar încă.</p>
                        <p style={{fontSize:'0.9rem', opacity: 0.8}}>Folosește butonul "Post a grill" pentru a începe!</p>
                    </div>
                )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;