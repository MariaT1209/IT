import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';

const AddGrill = () => {
  const navigate = useNavigate();
  
  const [grillName, setGrillName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedImage, setSelectedImage] = useState(null); 
  const [imageBase64, setImageBase64] = useState('');       

  const fileInputRef = useRef(null);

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

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!imageBase64) {
        alert("Te rugăm să încarci o poză cu grătarul!");
        return;
    }

    const token = localStorage.getItem('pimpToken');
    console.log("Token trimis la backend:", token); 

    if (!token) {
        alert("Trebuie să fii logat pentru a posta! Te redirecționăm...");
        navigate('/login');
        return;
    }

    try {
        const response = await fetch('http://localhost:4000/api/grills', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-auth-token': token 
            },
            body: JSON.stringify({
                grillName: grillName,
                description: description,
                image: imageBase64 
            }),
        });

        const data = await response.json();

        if (response.ok) {
            alert("Grătarul a fost salvat cu succes!");
            navigate('/grills'); 
        } else {
            const errorMessage = data.message || data.msg || 'Eroare necunoscută de la server';
            
            console.error("Eroare Backend:", data);

            if (response.status === 401) {
                alert("Sesiunea a expirat. Te rugăm să te loghezi din nou.");
                localStorage.removeItem('pimpToken');
                navigate('/login');
            } else {
                alert(`Eroare: ${errorMessage}`);
            }
        }

    } catch (err) {
        console.error("Eroare Rețea:", err);
        alert("Nu s-a putut conecta la server. Verifică dacă backend-ul rulează pe portul 4000.");
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-modal add-grill-modal">
        
        <form onSubmit={handleSubmit}>
            
            <div className="add-grill-group">
                <label>Grill name:</label>
                <input 
                    type="text" 
                    className="add-grill-input" 
                    value={grillName} 
                    onChange={(e) => setGrillName(e.target.value)} 
                    required 
                />
            </div>

            <div className="add-grill-group">
                <label>Description:</label>
                <input 
                    type="text" 
                    className="add-grill-input" 
                    value={description} 
                    onChange={(e) => setDescription(e.target.value)} 
                    required 
                />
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