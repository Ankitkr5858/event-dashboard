import { X, ArrowLeft } from 'lucide-react';
import { EventData } from '../state/atoms';

interface EventDetailsPageProps {
  event: EventData;
  onClose: () => void;
}

export const EventDetailsPage = ({ event, onClose }: EventDetailsPageProps) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm overflow-y-auto">
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-lg transition-all"
              >
                <ArrowLeft className="w-6 h-6 text-white" />
              </button>
              <h1 className="text-4xl font-bold text-white">{event.eventName || 'Event Details'}</h1>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-lg transition-all"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Main Details Table */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden mb-8">
            <table className="w-full">
              <tbody>
                <tr className="border-b border-white/10">
                  <td className="px-6 py-4 font-semibold text-white/80 bg-white/5">Event Name</td>
                  <td className="px-6 py-4 text-white">{event.eventName || 'N/A'}</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="px-6 py-4 font-semibold text-white/80 bg-white/5">Phone Number</td>
                  <td className="px-6 py-4 text-white">{event.phoneNumber || 'N/A'}</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="px-6 py-4 font-semibold text-white/80 bg-white/5">Date & Time</td>
                  <td className="px-6 py-4 text-white">{event.dateTime || 'N/A'}</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="px-6 py-4 font-semibold text-white/80 bg-white/5">Location</td>
                  <td className="px-6 py-4 text-white">{event.location || 'N/A'}</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="px-6 py-4 font-semibold text-white/80 bg-white/5">Cost per Person</td>
                  <td className="px-6 py-4 text-white">{event.cost || 'N/A'}</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="px-6 py-4 font-semibold text-white/80 bg-white/5">Description</td>
                  <td className="px-6 py-4 text-white max-w-xl">{event.description || 'N/A'}</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="px-6 py-4 font-semibold text-white/80 bg-white/5">Max Guests</td>
                  <td className="px-6 py-4 text-white">{event.capacity?.maxGuests || 0} guests</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="px-6 py-4 font-semibold text-white/80 bg-white/5">Status</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      event.status === 'live'
                        ? 'bg-green-500/30 text-green-200'
                        : 'bg-yellow-500/30 text-yellow-200'
                    }`}>
                      {event.status === 'live' ? '🔴 Live' : '📝 Draft'}
                    </span>
                  </td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="px-6 py-4 font-semibold text-white/80 bg-white/5">Created</td>
                  <td className="px-6 py-4 text-white">
                    {event.createdAt ? new Date(event.createdAt).toLocaleString() : 'N/A'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Photo Gallery Section */}
          {event.photos && event.photos.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">📷 Photo Gallery ({event.photos.length})</h2>
              <div className="grid grid-cols-4 gap-4">
                {event.photos.map((photo) => (
                  <div key={photo.id} className="relative group">
                    <img
                      src={photo.url}
                      alt="Event"
                      className="w-full h-40 object-cover rounded-lg border border-white/20 group-hover:border-white/40 transition-all"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Social Links Section */}
          {event.socialLinks && event.socialLinks.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">🔗 Social Links ({event.socialLinks.length})</h2>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/5">
                      <th className="px-6 py-4 text-left font-semibold text-white">Platform</th>
                      <th className="px-6 py-4 text-left font-semibold text-white">Link</th>
                    </tr>
                  </thead>
                  <tbody>
                    {event.socialLinks.map((link) => (
                      <tr key={link.id} className="border-b border-white/10 hover:bg-white/5 transition-all">
                        <td className="px-6 py-4 text-white font-medium">{link.platform}</td>
                        <td className="px-6 py-4">
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-300 hover:text-blue-200 underline truncate max-w-lg block"
                          >
                            {link.url}
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Active Modules Section */}
          {event.customModules && event.customModules.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">🎯 Active Modules ({event.customModules.length})</h2>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-4">
                <div className="flex flex-wrap gap-3">
                  {event.customModules.map((moduleId) => {
                    const moduleNames: { [key: string]: { name: string; emoji: string } } = {
                      '1': { name: 'RSVP Form', emoji: '📋' },
                      '2': { name: 'Guest List', emoji: '👥' },
                      '3': { name: 'Live Updates', emoji: '📢' }
                    };
                    const module = moduleNames[moduleId];
                    return (
                      <div
                        key={moduleId}
                        className="px-4 py-2 bg-blue-500/20 border border-blue-400/40 rounded-lg text-white"
                      >
                        <span className="text-sm font-medium">{module?.emoji} {module?.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Flyer Image */}
          {event.flyerImage && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">🎟️ Event Flyer</h2>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-4 overflow-hidden">
                <img
                  src={event.flyerImage}
                  alt="Event flyer"
                  className="w-full max-h-96 object-cover rounded-lg"
                />
              </div>
            </div>
          )}

          {/* Close Button */}
          <div className="flex justify-center pt-8">
            <button
              onClick={onClose}
              className="px-8 py-3 bg-white/20 text-white rounded-full hover:bg-white/30 transition-all border border-white/40 font-medium"
            >
              Close Event Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

