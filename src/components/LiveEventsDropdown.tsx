import { X } from 'lucide-react';
import { useState } from 'react';
import { useRecoilValue } from 'recoil';
import { liveEventsAtom, EventData } from '../state/atoms';
import { EventDetailsPage } from './EventDetailsPage';

export const LiveEventsDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null);
  const liveEvents = useRecoilValue(liveEventsAtom);

  const handleViewEvent = (event: EventData) => {
    setSelectedEvent(event);
    setIsOpen(false);
  };

  const handleCloseDetails = () => {
    setSelectedEvent(null);
  };

  if (selectedEvent) {
    return <EventDetailsPage event={selectedEvent} onClose={handleCloseDetails} />;
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 text-white/80 hover:text-white transition-colors text-sm relative"
      >
        <span>Live Events</span>
        {liveEvents.length > 0 && (
          <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
            {liveEvents.length}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-96 bg-gray-800/95 backdrop-blur-md border border-white/20 rounded-lg p-4 shadow-2xl z-40">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Live Events</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/10 rounded"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>

          {liveEvents.length === 0 ? (
            <p className="text-white/50 text-sm text-center py-4">No live events yet</p>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {liveEvents.map((event) => (
                <div
                  key={event.id}
                  className="p-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all cursor-pointer"
                >
                  <h4 className="text-white font-medium text-sm line-clamp-1">
                    {event.eventName || 'Untitled Event'}
                  </h4>
                  <div className="mt-2 space-y-1 text-xs text-white/60">
                    <p>📅 {event.dateTime || 'No date'}</p>
                    <p>📍 {event.location || 'No location'}</p>
                    <p>👥 {event.capacity?.maxGuests || 0} guests</p>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => handleViewEvent(event)}
                      className="flex-1 px-3 py-1 text-xs bg-blue-500/60 text-white rounded hover:bg-blue-500/80 transition-all"
                    >
                      View Details
                    </button>
                    <button className="flex-1 px-3 py-1 text-xs bg-white/10 text-white rounded hover:bg-white/20 transition-all">
                      Share
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

