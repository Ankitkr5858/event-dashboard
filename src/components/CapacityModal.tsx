import { useState } from 'react';
import { X } from 'lucide-react';
import { useRecoilState } from 'recoil';
import { eventDataAtom } from '../state/atoms';

interface CapacityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CapacityModal = ({ isOpen, onClose }: CapacityModalProps) => {
  const [eventData, setEventData] = useRecoilState(eventDataAtom);
  const [guests, setGuests] = useState(eventData.capacity?.maxGuests || 0);

  const handleSave = () => {
    setEventData(prev => ({
      ...prev,
      capacity: { maxGuests: guests }
    }));
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-gray-800/90 backdrop-blur-md rounded-2xl p-8 border border-white/20 max-w-md w-full mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-white">Event Capacity</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-all"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="space-y-4">
          <label className="block">
            <span className="text-white/80 text-sm mb-2 block">Maximum Guests</span>
            <input
              type="number"
              value={guests}
              onChange={(e) => setGuests(parseInt(e.target.value) || 0)}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-white/40"
              placeholder="Enter number of guests"
              min="0"
            />
          </label>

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
              Save Capacity
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

