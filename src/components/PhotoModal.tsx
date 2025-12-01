import { useState } from 'react';
import { X, Upload, Trash2 } from 'lucide-react';
import { useRecoilState } from 'recoil';
import { eventDataAtom, PhotoItem } from '../state/atoms';

interface PhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PhotoModal = ({ isOpen, onClose }: PhotoModalProps) => {
  const [eventData, setEventData] = useRecoilState(eventDataAtom);
  const [photos, setPhotos] = useState<PhotoItem[]>(eventData.photos || []);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const newPhoto: PhotoItem = {
            id: `photo-${Date.now()}-${Math.random()}`,
            url: reader.result as string,
          };
          setPhotos(prev => [...prev, newPhoto]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removePhoto = (id: string) => {
    setPhotos(prev => prev.filter(p => p.id !== id));
  };

  const handleSave = () => {
    setEventData(prev => ({
      ...prev,
      photos: photos
    }));
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-gray-800/90 backdrop-blur-md rounded-2xl p-8 border border-white/20 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6 sticky top-0">
          <h2 className="text-2xl font-semibold text-white">Photo Gallery</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-all"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Upload Area */}
          <label className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-white/30 rounded-lg hover:border-white/50 transition-all cursor-pointer bg-white/5">
            <Upload className="w-8 h-8 text-white/60 mb-2" />
            <span className="text-white/80">Click to upload photos</span>
            <span className="text-white/50 text-sm">or drag and drop</span>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
          </label>

          {/* Photos Grid */}
          {photos.length > 0 && (
            <div>
              <h3 className="text-white/80 text-sm mb-3">Uploaded Photos ({photos.length})</h3>
              <div className="grid grid-cols-3 gap-3">
                {photos.map((photo) => (
                  <div key={photo.id} className="relative group">
                    <img
                      src={photo.url}
                      alt="Gallery"
                      className="w-full h-24 object-cover rounded-lg border border-white/20"
                    />
                    <button
                      onClick={() => removePhoto(photo.id)}
                      className="absolute top-1 right-1 p-1 bg-red-500/80 opacity-0 group-hover:opacity-100 transition-all rounded"
                    >
                      <Trash2 className="w-4 h-4 text-white" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex-1 px-4 py-3 bg-blue-500/60 text-white rounded-lg hover:bg-blue-500/80 transition-all border border-blue-400/40"
            >
              Save Photos
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

