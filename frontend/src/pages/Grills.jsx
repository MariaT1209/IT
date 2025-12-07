import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../index.css';

const Grills = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showButton, setShowButton] = useState(false);
  const [selectedGrill, setSelectedGrill] = useState(null);

  const { user } = useAuth();
  const navigate = useNavigate();

  const longDesc = "Descriere detaliată a grătarului. Aici poți pune rețeta, tipul de cărbuni folosiți și alte secrete. ".repeat(5);

  const initialData = [
    { 
      id: 'g1', 
      pimpName: 'GrillMaster', 
      grillName: 'Grătarul Meu (Test Owner)', 
      score: 5000, 
      desc: 'Acesta este grătarul meu, deci pot să îl editez.', 
      fullDesc: longDesc, 
      image: '/images/Grill.png', 
      liked: true 
    },
    { id: 'g2', pimpName: '$GrillKing', grillName: 'Legendary Grill', score: 4200, desc: 'Un alt grătar foarte popular.', fullDesc: longDesc, image: '/images/Grill.png', liked: true },
    { id: 'g3', pimpName: '$ChefBoii', grillName: 'Super Smoker', score: 3100, desc: 'Fumegă bine.', fullDesc: longDesc, image: '/images/Grill.png', liked: true },
    { id: 'g4', pimpName: '$MeatLover', grillName: 'Big Daddy', score: 2900, desc: 'Pentru petreceri mari.', fullDesc: longDesc, image: '/images/Grill.png', liked: true },
    { id: 'g5', pimpName: '$NewUser', grillName: 'Grătar Standard', score: 10, desc: 'Un grătar obișnuit.', fullDesc: longDesc, image: '/images/Grill.png', liked: false },
    { id: 'g6', pimpName: '$Beginner', grillName: 'Micul Mititel', score: 5, desc: 'Abia postat.', fullDesc: longDesc, image: '/images/Grill.png', liked: false },
    { id: 'g7', pimpName: '$SundayCook', grillName: 'Rusty', score: 2, desc: 'Vechi dar bun.', fullDesc: longDesc, image: '/images/Grill.png', liked: false },
    { id: 'g8', pimpName: '$VeganNoMore', grillName: 'Iron Beast', score: 0, desc: 'Așteaptă primul like.', fullDesc: longDesc, image: '/images/Grill.png', liked: false },
  ];

  const bestGrillsBase = [{ id: 'best1', pimpName: '$Boss', grillName: 'The ULTIMATE', score: 999999, desc: 'Cel mai tare grătar.', fullDesc: longDesc, image: '/images/Grill.png', liked: true }];
  const bestGrillsList = Array(12).fill(bestGrillsBase).flat().map((item, i) => ({...item, id: `best-${i}`}));

  const [grillsList, setGrillsList] = useState(initialData);

  const filterBySearch = (grill) => {
      if (searchTerm === "") return true;
      return grill.grillName.toLowerCase().includes(searchTerm.toLowerCase());
  };

  const toggleLike = (id) => {
    if (!user) {
        alert("Trebuie să fii logat pentru a da Like!");
        navigate('/login'); 
        return;
    }
    setGrillsList(currentGrills => 
      currentGrills.map(grill => {
        if (grill.id === id) {
          const newScore = grill.liked ? grill.score - 1 : grill.score + 1;
          return { ...grill, liked: !grill.liked, score: newScore };
        }
        return grill;
      })
    );
  };

  const openModal = (grill) => {
      setSelectedGrill(grill);
      document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
      setSelectedGrill(null);
      document.body.style.overflow = 'auto';
  };

  const handleEdit = () => {
      alert("Edit functionality loading...");
  };

  const handleRemove = () => {
      if(window.confirm("Ești sigur că vrei să ștergi acest grătar?")) {
          alert("Grătar șters!");
          closeModal();
      }
  };

  const likedGrills = grillsList.filter(g => g.liked === true && filterBySearch(g));
  const unlikedGrills = grillsList.filter(g => g.liked === false && filterBySearch(g));

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) setShowButton(true);
      else setShowButton(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="grills-page-wrapper">
      <div className="container">

        <div className="search-bar-container">
            <div className="search-input-wrapper">
                <input 
                    type="text" 
                    placeholder="Search" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <i className="fa-solid fa-magnifying-glass search-icon"></i>
            </div>
        </div>

        <div className="grills-content-layout">

            <div className="grills-section pimp-section">
                <h2 className="section-title">Grills for pimps</h2>
                <div className="pimp-grid-split">
                    <div className="pimp-col-half">
                        <div className="grills-list">
                            {likedGrills.length > 0 ? (
                                likedGrills.map(grill => (
                                    <div key={grill.id} className="grill-market-card">
                                        <div className="card-header">Pimp: {grill.pimpName}</div>
                                        <div className="card-image"><img src={grill.image} alt="Grill" /></div>
                                        <div className="card-footer">
                                            <h3>{grill.grillName}</h3>
                                            <div className="grill-score">
                                                <img src="/images/mic2.png" alt="Liked" className="mic-score-icon" onClick={() => toggleLike(grill.id)} style={{ cursor: 'pointer' }} />
                                                {grill.score}
                                            </div>
                                            <p className="grill-desc clickable-desc" onClick={() => openModal(grill)}>
                                                {grill.desc}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p style={{color:'white', opacity:0.8}}>Nimic găsit.</p>
                            )}
                        </div>
                    </div>
                    <div className="pimp-col-half">
                        <div className="grills-list">
                            {unlikedGrills.length > 0 ? (
                                unlikedGrills.map(grill => (
                                    <div key={grill.id} className="grill-market-card">
                                        <div className="card-header">Pimp: {grill.pimpName}</div>
                                        <div className="card-image"><img src={grill.image} alt="Grill" /></div>
                                        <div className="card-footer">
                                            <h3>{grill.grillName}</h3>
                                            <div className="grill-score">
                                                <img src="/images/mic1.png" alt="Unliked" className="mic-score-icon" onClick={() => toggleLike(grill.id)} style={{ cursor: 'pointer' }} />
                                                {grill.score}
                                            </div>
                                            <p className="grill-desc clickable-desc" onClick={() => openModal(grill)}>
                                                {grill.desc}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p style={{color:'white', opacity:0.8}}>Nimic găsit.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="grills-section best-section">
                <h2 className="section-title uppercase">THE BEST GRILLS</h2>
                <div className="grills-list">
                    {bestGrillsList.map(grill => (
                        <div key={grill.id} className="grill-market-card">
                            <div className="card-header">Pimp: {grill.pimpName}</div>
                            <div className="card-image"><img src={grill.image} alt="Grill" /></div>
                            <div className="card-footer">
                                <h3>{grill.grillName}</h3>
                                <div className="grill-score">
                                    <img src="/images/mic2.png" alt="Best" className="mic-score-icon" />
                                    {grill.score}
                                </div>
                                <p className="grill-desc clickable-desc" onClick={() => openModal(grill)}>
                                    {grill.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {showButton && (
            <button onClick={scrollToTop} className="back-to-top-btn">
                <img src="/images/s.png" alt="Up" className="back-to-top-image" />
            </button>
        )}

      </div>

      {selectedGrill && (
        <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={closeModal}>&times;</button>
                
                <div className="modal-body">
                    <div className="modal-image-col">
                        <div className="modal-img-wrapper">
                            <img src={selectedGrill.image} alt={selectedGrill.grillName} />
                        </div>
                    </div>

                    <div className="modal-details-col">
                        <h2 className="modal-grill-title">{selectedGrill.grillName}</h2>
                        <div className="modal-pimp-info">
                            Pimp: <br/> 
                            <span className="pimp-name-large">{selectedGrill.pimpName}</span>
                        </div>

                        <div className="modal-score-badge">
                            <span className="modal-score-lines">||||</span> 
                            {selectedGrill.score} Mici
                        </div>

                        <div className="modal-actions">
                            {user && (user.name === selectedGrill.pimpName || user.role === 'admin') ? (
                                <>
                                    <button className="modal-btn edit-post-btn" onClick={handleEdit}>Edit post</button>
                                    <button className="modal-btn remove-post-btn" onClick={handleRemove}>
                                        {user.role === 'admin' && user.name !== selectedGrill.pimpName 
                                            ? "Delete (Admin)" 
                                            : "Remove post"}
                                    </button>
                                </>
                            ) : null}
                        </div>

                        <div className="modal-description-box">
                            {selectedGrill.fullDesc || selectedGrill.desc}
                        </div>
                    </div>
                </div>
            </div>
        </div>
      )}

    </div>
  );
};

export default Grills;