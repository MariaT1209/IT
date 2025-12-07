import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';

const AddGrill = () => {
  const navigate = useNavigate();

  const [selectedImage, setSelectedImage] = useState(null);
  const fileInputRef = useRef(null); 

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!selectedImage) {
        alert("Te rugăm să încarci o poză cu grătarul!");
        return;
    }

    alert("Grătarul a fost postat cu succes!");
    navigate('/profile');
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-modal add-grill-modal">
        
        <form onSubmit={handleSubmit}>

            <div className="add-grill-group">
                <label>Grill name:</label>
                <input type="text" className="add-grill-input" required />
            </div>

            <div className="add-grill-group">
                <label>Description:</label>
                <input type="text" className="add-grill-input" required />
            </div>

            <div className="upload-section">
                <input 
                    type="file" 
                    accept="image/*" 
                    ref={fileInputRef} 
                    onChange={handleImageChange} 
                    style={{ display: 'none' }} 
                />

                <button type="button" className="upload-photo-btn" onClick={triggerFileInput}>
                    <i className="fa-solid fa-paperclip"></i> 
                    {selectedImage ? "Change photo" : "Upload photo"}
                </button>
            </div>

            {selectedImage && (
                <div className="image-preview-container">
                    <p>Preview:</p>
                    <img src={selectedImage} alt="Selected Grill" className="preview-image" />
                </div>
            )}

            <button type="submit" className="login-btn">Post this grill!</button>

        </form>
      </div>
    </div>
  );
};

export default AddGrill;