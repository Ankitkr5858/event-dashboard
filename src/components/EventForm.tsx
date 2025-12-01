import { EventData } from '../types/event';

interface EventFormProps {
  eventData: EventData;
  onFieldChange: (field: keyof EventData, value: string) => void;
}

export function EventForm({ eventData, onFieldChange }: EventFormProps) {
  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-900 mb-2">
          Event Title
        </label>
        <input
          type="text"
          id="title"
          value={eventData.title}
          onChange={(e) => onFieldChange('title', e.target.value)}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter event title"
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-900 mb-2">
          Description
        </label>
        <textarea
          id="description"
          value={eventData.description}
          onChange={(e) => onFieldChange('description', e.target.value)}
          rows={4}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          placeholder="Describe your event"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-900 mb-2">
            Date
          </label>
          <input
            type="date"
            id="date"
            value={eventData.date}
            onChange={(e) => onFieldChange('date', e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label htmlFor="time" className="block text-sm font-medium text-gray-900 mb-2">
            Time
          </label>
          <input
            type="time"
            id="time"
            value={eventData.time}
            onChange={(e) => onFieldChange('time', e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div>
        <label htmlFor="location" className="block text-sm font-medium text-gray-900 mb-2">
          Location
        </label>
        <input
          type="text"
          id="location"
          value={eventData.location}
          onChange={(e) => onFieldChange('location', e.target.value)}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter location"
        />
      </div>
    </div>
  );
}
