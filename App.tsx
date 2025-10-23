
import React, { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Header from './components/Header';
import ImageCard from './components/ImageCard';
import Spinner from './components/Spinner';
import { PHOTO_STYLE_OPTIONS, STYLE_PROMPTS } from './constants';
import { generateFoodImage } from './services/geminiService';
import { MenuItem, PhotoStyle } from './types';
import { IconSparkles } from './components/IconComponents';

const App: React.FC = () => {
  const [menuText, setMenuText] = useState<string>('Spaghetti Carbonara\nMargherita Pizza\nClassic Caesar Salad');
  const [selectedStyle, setSelectedStyle] = useState<PhotoStyle>(PhotoStyle.RUSTIC_DARK);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGeneratePhotos = async () => {
    const dishes = menuText.split('\n').map(d => d.trim()).filter(d => d.length > 0);
    if (dishes.length === 0) {
      setError("Please enter at least one menu item.");
      return;
    }

    setIsGenerating(true);
    setError(null);

    const initialItems: MenuItem[] = dishes.map(name => ({
      id: uuidv4(),
      name,
      imageUrl: null,
      status: 'pending',
    }));
    setMenuItems(initialItems);

    for (const item of initialItems) {
      setMenuItems(prev => prev.map(i => i.id === item.id ? { ...i, status: 'generating' } : i));
      try {
        const imageUrl = await generateFoodImage(item.name, selectedStyle);
        setMenuItems(prev => prev.map(i => i.id === item.id ? { ...i, status: 'done', imageUrl } : i));
      } catch (err: any) {
        setMenuItems(prev => prev.map(i => i.id === item.id ? { ...i, status: 'error', error: err.message } : i));
      }
    }

    setIsGenerating(false);
  };
  
  const handleImageUpdate = useCallback((id: string, newImageUrl: string) => {
    setMenuItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, imageUrl: newImageUrl } : item
      )
    );
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto bg-gray-800/50 rounded-lg p-6 shadow-2xl border border-gray-700">
          
          {/* Step 1: Menu Input */}
          <div className="mb-6">
            <label htmlFor="menu-input" className="block text-lg font-semibold text-white mb-2">
              1. Paste Your Menu
            </label>
            <textarea
              id="menu-input"
              rows={5}
              value={menuText}
              onChange={(e) => setMenuText(e.target.value)}
              placeholder="One dish per line..."
              className="w-full bg-gray-900 border border-gray-600 rounded-md p-3 text-gray-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition"
            />
          </div>

          {/* Step 2: Style Selection */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-3">2. Choose a Photographic Style</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PHOTO_STYLE_OPTIONS.map(style => (
                <button
                  key={style}
                  onClick={() => setSelectedStyle(style)}
                  className={`p-4 rounded-lg border-2 text-left transition-all duration-200 ${
                    selectedStyle === style
                      ? 'border-amber-500 bg-amber-500/10'
                      : 'border-gray-600 hover:border-gray-500 bg-gray-800'
                  }`}
                >
                  <p className="font-bold text-white">{style}</p>
                  <p className="text-sm text-gray-400 mt-1">{STYLE_PROMPTS[style].split(',').slice(0, 3).join(', ')}</p>
                </button>
              ))}
            </div>
          </div>
          
          {/* Step 3: Generate Button */}
          <div className="text-center">
            <button
              onClick={handleGeneratePhotos}
              disabled={isGenerating}
              className="inline-flex items-center justify-center px-8 py-3 bg-amber-600 text-white font-bold text-lg rounded-md hover:bg-amber-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-transform duration-200 transform hover:scale-105"
            >
              {isGenerating ? (
                <>
                  <Spinner className="w-6 h-6 mr-3" />
                  Generating...
                </>
              ) : (
                <>
                  <IconSparkles className="w-6 h-6 mr-3" />
                  Generate Photos
                </>
              )}
            </button>
            {error && <p className="text-red-400 mt-4">{error}</p>}
          </div>
        </div>

        {menuItems.length > 0 && (
          <div className="mt-12">
            <h2 className="text-3xl font-bold text-center mb-8">Your Food Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {menuItems.map(item => (
                <ImageCard key={item.id} item={item} onImageUpdate={handleImageUpdate} />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
