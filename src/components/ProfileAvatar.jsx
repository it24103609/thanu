import { useState } from 'react';
import { personalInfo } from '../data/portfolio';

export default function ProfileAvatar({ className = '', initialsClassName = 'text-6xl', style }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`} style={style}>
      {!imageError && personalInfo.profileImage ? (
        <img
          src={personalInfo.profileImage}
          alt={personalInfo.name}
          className="w-full h-full object-cover object-top"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-cyan-500 via-violet-500 to-fuchsia-500 flex items-center justify-center">
          <span className={`font-bold text-white/90 ${initialsClassName}`} style={{ fontFamily: "'Outfit', sans-serif" }}>
            {personalInfo.initials}
          </span>
        </div>
      )}
    </div>
  );
}
