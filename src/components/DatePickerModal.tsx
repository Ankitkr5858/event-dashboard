import { X } from 'lucide-react';

interface DatePickerModalProps {
  isOpen: boolean;
  value: string;
  onChange: (date: string) => void;
  onClose: () => void;
}

export const DatePickerModal = ({ isOpen, value, onChange, onClose }: DatePickerModalProps) => {
  if (!isOpen) return null;

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-gray-800/90 backdrop-blur-md rounded-2xl p-8 border border-white/20 max-w-sm w-full mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-white">Select Date & Time</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-all"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-white/80 text-sm mb-2">Date and Time</label>
            <input
              type="datetime-local"
              value={value}
              onChange={handleDateChange}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/40"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              Cancel
            </button>
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-blue-500/60 text-white rounded-lg hover:bg-blue-500/80 transition-all border border-blue-400/40"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

