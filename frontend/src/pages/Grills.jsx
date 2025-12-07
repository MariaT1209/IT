import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; 
import '../index.css';

const Grills = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showButton, setShowButton] = useState(false);
  const [selectedGrill, setSelectedGrill] = useState(null);
  const [grillsList, setGrillsList] = useState([]);
  const [loading, setLoading] = useState(true);

  const { user, updateBudget } = useAuth();
  const navigate = useNavigate();

  const fetchGrills = async () => {
    try {
      const res = await fetch('http://localhost:4000/api/grills');
      const data = await res.json();
      setGrillsList(data);
      setLoading(false);
    } catch (err) {
      console.error("Eroare la încărcare:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGrills();
  }, []);

  const toggleLike = async (id) => {
    if (!user) {
        alert("Trebuie să fii logat pentru a da Like!");
        navigate('/login'); 
        return;
    }

    try {
        const token = localStorage.getItem('pimpToken');
        const res = await fetch(`http://localhost:4000/api/grills/like/${id}`, {
            method: 'PUT',
            headers: { 'x-auth-token': token }
        });

        const data = await res.json();

        if (res.ok) {
            updateBudget(data.newBudget);

            setGrillsList(currentGrills => 
                currentGrills.map(grill => {
                    if (grill._id === id) {
                        return {
                            ...grill,
                            likedBy: data.likedBy,
                            score: data.newScore
                        };
                    }
                    return grill;
                })
            );
        } else {
            alert(data.message || "Eroare la like.");
        }
    } catch (err) {
        console.error("Eroare la like:", err);
    }
  };

  const handleRemove = async () => {
      const confirmMessage = (user.role === 'admin' && user.name !== selectedGrill.pimpName)
        ? "ATENȚIE ADMIN: Sigur vrei să ștergi postarea acestui utilizator?"
        : "Ești sigur că vrei să ștergi acest grătar?";

      if(window.confirm(confirmMessage)) {
          try {
              const token = localStorage.getItem('pimpToken');
              const res = await fetch(`http://localhost:4000/api/grills/${selectedGrill._id}`, {
                  method: 'DELETE',
                  headers: { 'x-auth-token': token }
              });

              if (res.ok) {
                  alert("Grătar șters!");
                  setGrillsList(grillsList.filter(g => g._id !== selectedGrill._id));
                  closeModal();
              } else {
                  const errData = await res.json();
                  alert(errData.message || "Eroare la ștergere.");
              }
          } catch (err) { console.error(err); }
      }
  };

  const openModal = (grill) => { setSelectedGrill(grill); document.body.style.overflow = 'hidden'; };
  const closeModal = () => { setSelectedGrill(null); document.body.style.overflow = 'auto'; };
  const handleEdit = () => { navigate(`/edit-grill/${selectedGrill._id}`); };

  const filterBySearch = (grill) => {
      if (searchTerm === "") return true;
      return grill.grillName.toLowerCase().includes(searchTerm.toLowerCase());
  };

  const isLikedByUser = (grill) => user && grill.likedBy && grill.likedBy.includes(user.id);

  const likedGrills = grillsList.filter(g => isLikedByUser(g) && filterBySearch(g));
  const unlikedGrills = grillsList.filter(g => !isLikedByUser(g) && filterBySearch(g));
  const bestGrillsList = grillsList.filter(g => g.score > 5 && filterBySearch(g)); 

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) setShowButton(true);
      else setShowButton(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => { window.scrollTo({ top: 0, behavior: 'smooth' }); };

  if (loading) return <div className="container" style={{color:'white', marginTop: '100px'}}>Se încarcă...</div>;

  return (
    <div className="grills-page-wrapper">
      <div className="container">

        {user && (
            <div style={{
                position: 'fixed', 
                top: '80px', 
                right: '20px', 
                background: '#fff', 
                padding: '10px 15px', 
                borderRadius: '25px',
                boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
                zIndex: 900,
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontWeight: 'bold',
                color: '#333'
            }}>
                <span>Mici disponibili:</span>
                <span style={{color: '#d35400', fontSize:'1.2rem'}}>{user.miciBudget ?? 50}</span>
                <img src="/images/mic1.png" style={{width:'20px'}}/>
            </div>
        )}

        <div className="search-bar-container">
            <div className="search-input-wrapper">
                <input type="text" placeholder="Search" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                <i className="fa-solid fa-magnifying-glass search-icon"></i>
            </div>
        </div>

        <div className="grills-content-layout">
            <div className="grills-section pimp-section">
                <h2 className="section-title">Grills for pimps</h2>
                <div className="pimp-grid-split">
                    <div className="pimp-col-half">
                        <div className="grills-list">
                            {likedGrills.map(grill => (
                                <div key={grill._id} className="grill-market-card">
                                    <div className="card-header">Pimp: {grill.pimpName}</div>
                                    <div className="card-image"><img src={grill.image || '/images/Grill.png'} alt="Grill" /></div>
                                    <div className="card-footer">
                                        <h3>{grill.grillName}</h3>
                                        <div className="grill-score">
                                            <img src="/images/mic2.png" className="mic-score-icon" onClick={() => toggleLike(grill._id)} style={{cursor:'pointer'}} />
                                            {grill.score}
                                        </div>
                                        <p className="grill-desc clickable-desc" onClick={() => openModal(grill)}>{grill.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="pimp-col-half">
                        <div className="grills-list">
                            {unlikedGrills.map(grill => (
                                <div key={grill._id} className="grill-market-card">
                                    <div className="card-header">Pimp: {grill.pimpName}</div>
                                    <div className="card-image"><img src={grill.image || '/images/Grill.png'} alt="Grill" /></div>
                                    <div className="card-footer">
                                        <h3>{grill.grillName}</h3>
                                        <div className="grill-score">
                                            <img src="/images/mic1.png" className="mic-score-icon" onClick={() => toggleLike(grill._id)} style={{cursor:'pointer'}} />
                                            {grill.score}
                                        </div>
                                        <p className="grill-desc clickable-desc" onClick={() => openModal(grill)}>{grill.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="grills-section best-section">
                <h2 className="section-title uppercase">THE BEST GRILLS</h2>
                <div className="grills-list">
                    {bestGrillsList.map(grill => (
                        <div key={grill._id} className="grill-market-card">
                            <div className="card-header">Pimp: {grill.pimpName}</div>
                            <div className="card-image"><img src={grill.image || '/images/Grill.png'} alt="Grill" /></div>
                            <div className="card-footer">
                                <h3>{grill.grillName}</h3>
                                <div className="grill-score">
                                    <img src="/images/mic2.png" className="mic-score-icon" />
                                    {grill.score}
                                </div>
                                <p className="grill-desc clickable-desc" onClick={() => openModal(grill)}>{grill.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {showButton && <button onClick={scrollToTop} className="back-to-top-btn"><img src="/images/s.png" className="back-to-top-image" /></button>}
      </div>

      {selectedGrill && (
        <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={closeModal}>&times;</button>
                <div className="modal-body">
                    <div className="modal-image-col">
                        <div className="modal-img-wrapper"><img src={selectedGrill.image || '/images/Grill.png'} /></div>
                    </div>
                    <div className="modal-details-col">
                        <h2 className="modal-grill-title">{selectedGrill.grillName}</h2>
                        <div className="modal-pimp-info">Pimp: <br/> <span className="pimp-name-large">{selectedGrill.pimpName}</span></div>
                        <div className="modal-score-badge"><span className="modal-score-lines">||||</span> {selectedGrill.score} Mici</div>
                        <div className="modal-actions">
                            {user && (user.name === selectedGrill.pimpName || user.role === 'admin') ? (
                                <>
                                    <button className="modal-btn edit-post-btn" onClick={handleEdit}>Edit post</button>
                                    <button className="modal-btn remove-post-btn" onClick={handleRemove}>
                                        {user.role === 'admin' && user.name !== selectedGrill.pimpName ? "Delete (Admin)" : "Remove post"}
                                    </button>
                                </>
                            ) : null}
                        </div>
                        <div className="modal-description-box">{selectedGrill.description}</div>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default Grills;