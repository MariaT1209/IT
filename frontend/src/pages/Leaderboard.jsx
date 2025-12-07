import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Leaderboard = () => {
  const [topGrills, setTopGrills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await axios.get('http://localhost:4000/api/grills/leaderboard');
        setTopGrills(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Eroare leaderboard:", err);
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  const getMedal = (index) => {
    switch(index) {
      case 0: return '🥇';
      case 1: return '🥈';
      case 2: return '🥉';
      default: return '🍖';
    }
  };

  const getBorderColor = (index) => {
    switch(index) {
      case 0: return 'border-yellow-400 shadow-yellow-500/50';
      case 1: return 'border-gray-300 shadow-gray-400/50';
      case 2: return 'border-orange-400 shadow-orange-500/50';
      default: return 'border-gray-700';
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-5xl font-extrabold text-center text-white mb-4">HALL OF FAME 🏆</h1>
      <p className="text-center text-gray-400 mb-12 text-xl">Cei mai mari maeștri ai grătarului</p>

      {loading ? (
        <div className="text-center text-white text-2xl animate-pulse">Calculăm voturile...</div>
      ) : (
        <div className="flex flex-col gap-6 max-w-4xl mx-auto">
          {topGrills.map((grill, index) => (
            <div 
              key={grill._id} 
              className={`bg-gray-800 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 border-2 shadow-xl transform hover:scale-105 transition duration-300 ${getBorderColor(index)}`}
            >
              <div className="text-6xl font-bold text-white min-w-[80px] text-center">
                {getMedal(index)}
              </div>

              <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden flex-shrink-0">
                <img 
                  src={grill.imageUrl || "https://images.unsplash.com/photo-1544025162-d76690b67f66?auto=format&fit=crop&w=800&q=80"} 
                  alt={grill.name} 
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-grow text-center md:text-left">
                <h2 className="text-2xl font-bold text-white mb-2">{grill.name}</h2>
                <p className="text-gray-400 mb-2 italic">"{grill.description.substring(0, 100)}..."</p>
                <div className="text-sm font-semibold text-red-400 uppercase tracking-wider">
                  Chef: {grill.creator?.username || 'Necunoscut'}
                </div>
              </div>

              <div className="bg-gray-900/50 p-4 rounded-xl text-center min-w-[100px]">
                <div className="text-3xl font-bold text-yellow-400">{grill.rating}</div>
                <div className="text-xs text-gray-500 uppercase">Mici (Voturi)</div>
              </div>
            </div>
          ))}

          {topGrills.length === 0 && (
            <p className="text-center text-gray-500 text-xl">Încă nu există grătare votate. Fii tu primul!</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Leaderboard;