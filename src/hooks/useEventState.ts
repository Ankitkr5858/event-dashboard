import { useState } from 'react';
import { EventData, EventModule } from '../types/event';

const initialEventData: EventData = {
  title: '',
  description: '',
  date: '',
  time: '',
  location: '',
  flyerImage: null,
  backgroundImage: null,
  modules: [],
};

export function useEventState() {
  const [eventData, setEventData] = useState<EventData>(initialEventData);

  const updateField = (field: keyof EventData, value: string | null) => {
    setEventData(prev => ({ ...prev, [field]: value }));
  };

  const updateFlyerImage = (url: string) => {
    setEventData(prev => ({ ...prev, flyerImage: url }));
  };

  const updateBackgroundImage = (url: string) => {
    setEventData(prev => ({ ...prev, backgroundImage: url }));
  };

  const addModule = (module: EventModule) => {
    setEventData(prev => ({
      ...prev,
      modules: [...prev.modules, module],
    }));
  };

  const removeModule = (id: string) => {
    setEventData(prev => ({
      ...prev,
      modules: prev.modules.filter(m => m.id !== id),
    }));
  };

  const updateModule = (id: string, content: string) => {
    setEventData(prev => ({
      ...prev,
      modules: prev.modules.map(m =>
        m.id === id ? { ...m, content } : m
      ),
    }));
  };

  return {
    eventData,
    updateField,
    updateFlyerImage,
    updateBackgroundImage,
    addModule,
    removeModule,
    updateModule,
  };
}
