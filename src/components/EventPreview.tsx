import { Calendar, Clock, MapPin, ExternalLink } from 'lucide-react';
import { EventData } from '../types/event';

interface EventPreviewProps {
  eventData: EventData;
}

export function EventPreview({ eventData }: EventPreviewProps) {
  return (
    <div className="h-full overflow-y-auto">
      <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 z-10">
        <h2 className="text-lg font-semibold text-gray-900">Preview</h2>
        <p className="text-sm text-gray-500 mt-1">See how your event will look</p>
      </div>

      <div className="p-6">
        <div
          className="rounded-xl overflow-hidden shadow-lg"
          style={{
            backgroundImage: eventData.backgroundImage
              ? `url(${eventData.backgroundImage})`
              : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="bg-black bg-opacity-40 backdrop-blur-sm p-8">
            {eventData.flyerImage && (
              <div className="mb-6">
                <img
                  src={eventData.flyerImage}
                  alt="Event flyer"
                  className="w-full h-64 object-cover rounded-lg shadow-lg"
                />
              </div>
            )}

            <div className="bg-white rounded-lg p-6 shadow-xl">
              {eventData.title ? (
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  {eventData.title}
                </h1>
              ) : (
                <div className="h-9 bg-gray-200 rounded-md mb-4 animate-pulse" />
              )}

              {eventData.description ? (
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {eventData.description}
                </p>
              ) : (
                <div className="space-y-2 mb-6">
                  <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-5/6" />
                </div>
              )}

              <div className="space-y-3 mb-6">
                {eventData.date && (
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-5 h-5 mr-3 text-blue-600" />
                    <span>{new Date(eventData.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}</span>
                  </div>
                )}

                {eventData.time && (
                  <div className="flex items-center text-gray-600">
                    <Clock className="w-5 h-5 mr-3 text-blue-600" />
                    <span>{eventData.time}</span>
                  </div>
                )}

                {eventData.location && (
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-5 h-5 mr-3 text-blue-600" />
                    <span>{eventData.location}</span>
                  </div>
                )}
              </div>

              {eventData.modules.length > 0 && (
                <div className="border-t border-gray-200 pt-6 space-y-4">
                  {eventData.modules.map((module) => (
                    <div key={module.id}>
                      {module.type === 'text' && module.content && (
                        <p className="text-gray-700 leading-relaxed">
                          {module.content}
                        </p>
                      )}

                      {module.type === 'link' && module.content && (
                        <a
                          href={module.content.split('|')[1] || '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          {module.content.split('|')[0] || 'Link'}
                          <ExternalLink className="w-4 h-4 ml-2" />
                        </a>
                      )}

                      {module.type === 'image' && module.content && (
                        <img
                          src={module.content}
                          alt="Module content"
                          className="w-full rounded-lg"
                        />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
