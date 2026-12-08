import React, { useState } from 'react';
import { SCHOOL_IMAGES } from '../data/schoolData';

interface SchoolCrestProps {
  className?: string;
  withFrame?: boolean;
}

export const SchoolCrest: React.FC<SchoolCrestProps> = ({
  className = 'w-16 h-16',
  withFrame = false,
}) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <svg
        viewBox="0 0 72 78"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M36 6L11 14V36C11 52 21.5 64.5 36 69.5C50.5 64.5 61 52 61 36V14L36 6Z"
          fill="#0750AD"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <rect x="12" y="33.5" width="48" height="12" rx="2" fill="#D92832" />
      </svg>
    );
  }

  if (withFrame) {
    return (
      <div className={`bg-white rounded-xl p-1.5 shadow-sm inline-flex items-center justify-center ${className}`}>
        <img
          src={SCHOOL_IMAGES.officialLogo}
          alt="Missie Group of Christian Colleges Crest"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  return (
    <img
      src={SCHOOL_IMAGES.officialLogo}
      alt="Missie Group of Christian Colleges Crest"
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`object-contain ${className}`}
    />
  );
};
