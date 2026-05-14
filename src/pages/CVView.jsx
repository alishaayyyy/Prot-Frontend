import React from 'react';
import { ChevronLeft, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CVView = () => {
  const navigate = useNavigate();

  // Cloudinary URL variable
  const cvImageUrl = "https://res.cloudinary.com/dm87yaqxh/image/upload/v1778610369/c784f5f3-08a6-4720-8188-47e0e7500dab_ojzejg.jpg";

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#0b1120] p-6 flex flex-col items-center">
      <div className="w-full max-w-4xl flex justify-between items-center mb-8">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-accent-cyan transition-colors"
        >
          <ChevronLeft size={20}/> Back to Portfolio
        </button>
        
        {/* Download button ke liye bhi Cloudinary link use kar sakte hain */}
        <a 
          href={cvImageUrl} 
          target="_blank" 
          rel="noreferrer"
          download="Alisha_Amir_CV.jpg" 
          className="bg-accent-cyan text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-all shadow-lg shadow-accent-cyan/20"
        >
          <Download size={18}/> Download CV
        </a>
      </div>

      <div className="w-full max-w-4xl bg-white shadow-2xl rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
        <img 
          src={cvImageUrl} 
          alt="Alisha Amir CV" 
          className="w-full h-auto display-block"
          loading="lazy"
        />
      </div>
    </div>
  );
};

export default CVView;