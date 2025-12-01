import { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { useRecoilState } from 'recoil';
import { eventDataAtom, SocialLink } from '../state/atoms';

interface LinksModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PLATFORMS = ['Instagram', 'Facebook', 'Twitter', 'LinkedIn', 'YouTube', 'TikTok', 'Website'];

export const LinksModal = ({ isOpen, onClose }: LinksModalProps) => {
  const [eventData, setEventData] = useRecoilState(eventDataAtom);
  const [links, setLinks] = useState<SocialLink[]>(eventData.socialLinks || []);
  const [newLink, setNewLink] = useState({ platform: 'Instagram', url: '' });

  const addLink = () => {
    if (newLink.url) {
      const link: SocialLink = {
        id: `link-${Date.now()}`,
        platform: newLink.platform,
        url: newLink.url,
      };
      setLinks(prev => [...prev, link]);
      setNewLink({ platform: 'Instagram', url: '' });
    }
  };

  const removeLink = (id: string) => {
    setLinks(prev => prev.filter(l => l.id !== id));
  };

  const handleSave = () => {
    setEventData(prev => ({
      ...prev,
      socialLinks: links
    }));
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-gray-800/90 backdrop-blur-md rounded-2xl p-8 border border-white/20 max-w-md w-full mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-white">Social Links</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-all"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Add New Link */}
          <div className="space-y-3 p-4 bg-white/5 border border-white/10 rounded-lg">
            <h3 className="text-white/80 text-sm font-medium">Add New Link</h3>
            
            <select
              value={newLink.platform}
              onChange={(e) => setNewLink(prev => ({ ...prev, platform: e.target.value }))}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-white/40"
            >
              {PLATFORMS.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>

            <input
              type="url"
              value={newLink.url}
              onChange={(e) => setNewLink(prev => ({ ...prev, url: e.target.value }))}
              placeholder="https://example.com"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-white/50 text-sm focus:outline-none focus:border-white/40"
            />

            <button
              onClick={addLink}
              className="w-full px-3 py-2 bg-blue-500/60 text-white rounded-lg hover:bg-blue-500/80 transition-all border border-blue-400/40 text-sm flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Link
            </button>
          </div>

          {/* Existing Links */}
          {links.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-white/80 text-sm font-medium">Added Links ({links.length})</h3>
              {links.map(link => (
                <div key={link.id} className="flex items-center justify-between p-3 bg-white/5 border border-white/10 rounded-lg">
                  <div className="flex-1 min-w-0">
                    <p className="text-white/80 text-sm font-medium">{link.platform}</p>
                    <p className="text-white/50 text-xs truncate">{link.url}</p>
                  </div>
                  <button
                    onClick={() => removeLink(link.id)}
                    className="ml-2 p-1 hover:bg-red-500/20 rounded transition-all"
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              ))}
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
              Save Links
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

