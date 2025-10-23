
import React from 'react';
import { IconCamera } from './IconComponents';

const Header: React.FC = () => {
  return (
    <header className="text-center p-6 border-b border-gray-700">
      <div className="flex items-center justify-center gap-4 mb-2">
        <IconCamera className="w-10 h-10 text-amber-400" />
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Virtual Food Photographer
        </h1>
      </div>
      <p className="mt-2 text-lg text-gray-400 max-w-2xl mx-auto">
        Turn your text menu into a gallery of stunning, professional-quality food photos. Select a style and let AI bring your dishes to life.
      </p>
    </header>
  );
};

export default Header;
