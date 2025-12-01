import { X } from 'lucide-react';
import { useState } from 'react';
import { useRecoilState } from 'recoil';
import { eventDataAtom } from '../state/atoms';

interface Module {
  id: string;
  name: string;
  type: string;
  content: string;
}

interface CustomizeModuleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CustomizeModuleModal = ({ isOpen, onClose }: CustomizeModuleModalProps) => {
  const [eventData, setEventData] = useRecoilState(eventDataAtom);
  const [modules] = useState<Module[]>([
    { id: '1', name: 'RSVP Form', type: 'rsvp', content: 'Enable RSVP responses' },
    { id: '2', name: 'Guest List', type: 'guests', content: 'Display guest list' },
    { id: '3', name: 'Live Updates', type: 'updates', content: 'Send live updates' },
  ]);

  const [selectedModules, setSelectedModules] = useState<string[]>(eventData.customModules || []);

  const toggleModule = (id: string) => {
    setSelectedModules(prev =>
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const handleSave = () => {
    // Save to event data
    setEventData(prev => ({
      ...prev,
      customModules: selectedModules
    }));
    
    console.log('Modules saved:', selectedModules);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-gray-800/90 backdrop-blur-md rounded-2xl p-8 border border-white/20 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6 sticky top-0">
          <h2 className="text-2xl font-semibold text-white">Customize Your Event</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-all"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <p className="text-white/60 mb-6">
          Select additional features to customize your event experience
        </p>

        <div className="space-y-4 mb-8">
          {modules.map(module => (
            <div
              key={module.id}
              onClick={() => toggleModule(module.id)}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                selectedModules.includes(module.id)
                  ? 'border-blue-500 bg-blue-500/10'
                  : 'border-white/10 bg-white/5 hover:bg-white/10'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-6 h-6 rounded border-2 mt-1 flex items-center justify-center ${
                  selectedModules.includes(module.id)
                    ? 'bg-blue-500 border-blue-500'
                    : 'border-white/30'
                }`}>
                  {selectedModules.includes(module.id) && (
                    <span className="text-white text-sm">✓</span>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold">{module.name}</h3>
                  <p className="text-white/60 text-sm mt-1">{module.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 pt-4">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all border border-white/20"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-3 bg-blue-500/60 text-white rounded-lg hover:bg-blue-500/80 transition-all border border-blue-400/40 font-medium"
          >
            Apply Customization
          </button>
        </div>
      </div>
    </div>
  );
};

