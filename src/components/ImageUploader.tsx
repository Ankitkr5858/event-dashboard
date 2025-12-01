import { Upload, X } from 'lucide-react';

interface ImageUploaderProps {
  label: string;
  currentImage: string | null;
  onImageChange: (url: string) => void;
  onImageRemove: () => void;
  aspectRatio?: string;
}

export function ImageUploader({
  label,
  currentImage,
  onImageChange,
  onImageRemove,
  aspectRatio = 'aspect-video',
}: ImageUploaderProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlSubmit = () => {
    const url = prompt('Enter image URL:');
    if (url) {
      onImageChange(url);
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-900 mb-2">
        {label}
      </label>

      {currentImage ? (
        <div className="relative">
          <div className={`${aspectRatio} w-full overflow-hidden rounded-lg border border-gray-300`}>
            <img
              src={currentImage}
              alt={label}
              className="w-full h-full object-cover"
            />
          </div>
          <button
            onClick={onImageRemove}
            className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-4 h-4 text-gray-700" />
          </button>
          <button
            onClick={handleUrlSubmit}
            className="mt-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Change Image
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-gray-400 transition-colors">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Upload className="w-8 h-8 text-gray-400 mb-2" />
              <p className="text-sm text-gray-600">
                <span className="font-medium">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 10MB</p>
            </div>
            <input
              type="file"
              className="hidden"
              accept="image/*"
              onChange={handleFileChange}
            />
          </label>
          <button
            onClick={handleUrlSubmit}
            className="w-full text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Or enter image URL
          </button>
        </div>
      )}
    </div>
  );
}
