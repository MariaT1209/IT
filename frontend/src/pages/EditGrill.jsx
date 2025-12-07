import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import '../index.css';

const EditGrill = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [grillName, setGrillName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedImage, setSelectedImage] = useState(null); 
  const [imageBase64, setImageBase64] = useState('');       

  const fileInputRef = useRef(null);

  useEffect(() => {
      const fetchGrill = async () => {
          const res = await fetch('http://localhost:4000/api/grills');
          const data = await res.json();
          const foundGrill = data.find(g => g._id === id);
          
          if (foundGrill) {
              setGrillName(foundGrill.grillName);
              setDescription(foundGrill.description);
              setSelectedImage(foundGrill.image);
              setImageBase64(foundGrill.image);
          }
      };
      fetchGrill();
  }, [id]);

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const fileReader = new FileReader();
      fileReader.readAsDataURL(file);
      fileReader.onload = () => resolve(fileReader.result);
      fileReader.onerror = (error) => reject(error);
    });
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
      const base64 = await convertToBase64(file);
      setImageBase64(base64);
    }
  };

  const triggerFileInput = () => { fileInputRef.current.click(); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const token = localStorage.getItem('pimpToken');
        const response = await fetch(`http://localhost:4000/api/grills/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'x-auth-token': token 
            },
            body: JSON.stringify({ grillName, description, image: imageBase64 }),
        });

        if (response.ok) {
            alert("Grătar actualizat!");
            navigate('/profile'); 
        } else {
            const errData = await response.json();
            alert("Eroare: " + errData.message);
        }
    } catch (err) {
        console.error("Eroare:", err);
        alert("Nu s-a putut conecta la server.");
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-modal add-grill-modal">
        <h2 className="login-title" style={{marginBottom:'20px'}}>Edit Grill</h2>
        <form onSubmit={handleSubmit}>
            <div className="add-grill-group">
                <label>Grill name:</label>
                <input type="text" className="add-grill-input" value={grillName} onChange={(e) => setGrillName(e.target.value)} required />
            </div>
            <div className="add-grill-group">
                <label>Description:</label>
                <input type="text" className="add-grill-input" value={description} onChange={(e) => setDescription(e.target.value)} required />
            </div>
            <div className="upload-section">
                <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageChange} style={{ display: 'none' }} />
                <button type="button" className="upload-photo-btn" onClick={triggerFileInput}>
                    <i className="fa-solid fa-paperclip"></i> Change photo
                </button>
            </div>
            {selectedImage && (
                <div className="image-preview-container">
                    <img src={selectedImage} alt="Preview" className="preview-image" />
                </div>
            )}
            <button type="submit" className="login-btn" style={{backgroundColor:'#bfa15f'}}>Save Changes</button>
        </form>
      </div>
    </div>
  );
};

export default EditGrill;