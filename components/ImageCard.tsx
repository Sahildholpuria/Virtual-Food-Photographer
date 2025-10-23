import React, { useState } from 'react';
import { MenuItem } from '../types';
import { editImage } from '../services/geminiService';
import Spinner from './Spinner';
import { IconPencil, IconSparkles, IconDownload } from './IconComponents';

interface ImageCardProps {
  item: MenuItem;
  onImageUpdate: (id: string, newImageUrl: string) => void;
}

const ImageCard: React.FC<ImageCardProps> = ({ item, onImageUpdate }) => {
  const [editPrompt, setEditPrompt] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  const handleEdit = async () => {
    if (!editPrompt.trim() || !item.imageUrl) return;
    setIsEditing(true);
    setEditError(null);
    try {
      const newImage = await editImage(item.imageUrl, editPrompt);
      onImageUpdate(item.id, newImage);
      setEditPrompt('');
    } catch (err: any) {
      setEditError(err.message || 'Failed to edit image.');
    } finally {
      setIsEditing(false);
    }
  };

  const handleDownload = () => {
    if (!item.imageUrl) return;
    const link = document.createElement('a');
    link.href = `data:image/jpeg;base64,${item.imageUrl}`;
    const fileName = `${item.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.jpeg`;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderContent = () => {
    switch (item.status) {
      case 'generating':
        return (
          <div className="flex flex-col items-center justify-center h-full">
            <Spinner className="w-12 h-12 text-amber-400" />
            <p className="mt-4 text-gray-400">Generating...</p>
          </div>
        );
      case 'done':
        return (
          item.imageUrl && (
            <div className="relative group">
              <img
                src={`data:image/jpeg;base64,${item.imageUrl}`}
                alt={item.name}
                className={`w-full h-full object-cover transition-all duration-300 ${isEditing ? 'blur-sm brightness-50' : ''}`}
              />
              {isEditing && (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <Spinner className="w-10 h-10 text-white" />
                  <p className="mt-2 text-white font-semibold">Editing in progress...</p>
                </div>
              )}
            </div>
          )
        );
      case 'error':
        return (
          <div className="flex flex-col items-center justify-center h-full p-4 text-center">
            <p className="text-red-400 font-semibold">Generation Failed</p>
            <p className="text-sm text-gray-500 mt-1">{item.error}</p>
          </div>
        );
      case 'pending':
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full">
            <IconSparkles className="w-12 h-12 text-gray-600" />
            <p className="mt-4 text-gray-500">Pending</p>
          </div>
        );
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col transition-all duration-300 hover:shadow-amber-500/20 hover:ring-1 hover:ring-gray-700">
      <div className="aspect-w-4 aspect-h-3 bg-gray-900 flex items-center justify-center">
        {renderContent()}
      </div>
      <div className="p-4 flex-grow flex flex-col">
        <h3 className="font-bold text-lg text-white truncate">{item.name}</h3>
        {item.status === 'done' && item.imageUrl && (
          <div className="mt-4 pt-4 border-t border-gray-700 flex flex-col space-y-2">
             <div className="relative">
                <IconPencil className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                    type="text"
                    value={editPrompt}
                    onChange={(e) => setEditPrompt(e.target.value)}
                    placeholder="e.g., 'Add a sprig of parsley'"
                    className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 pl-10 pr-4 text-white placeholder-gray-500 focus:ring-amber-500 focus:border-amber-500 transition"
                    disabled={isEditing}
                    onKeyDown={(e) => e.key === 'Enter' && handleEdit()}
                />
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={handleEdit}
                disabled={isEditing || !editPrompt.trim()}
                className="flex-grow flex items-center justify-center px-4 py-2 bg-amber-600 text-white font-semibold rounded-md hover:bg-amber-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
              >
                {isEditing ? <Spinner className="w-5 h-5" /> : 'Apply Edit'}
              </button>
              <button
                onClick={handleDownload}
                className="flex-shrink-0 flex items-center justify-center p-2.5 bg-gray-700 text-gray-300 font-semibold rounded-md hover:bg-gray-600 hover:text-white transition-colors"
                aria-label="Download image"
                title="Download Image"
              >
                <IconDownload className="w-5 h-5" />
              </button>
            </div>
            {editError && <p className="text-sm text-red-400 mt-2 text-center">{editError}</p>}
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageCard;