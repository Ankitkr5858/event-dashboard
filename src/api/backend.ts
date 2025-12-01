export interface BackendResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface EventResponse {
  id: string;
  phoneNumber: string;
  createdAt: string;
  status: 'draft' | 'live';
}

export const saveDraft = async (phoneNumber: string): Promise<BackendResponse<EventResponse>> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  return {
    success: true,
    data: {
      id: `draft-${Date.now()}`,
      phoneNumber,
      createdAt: new Date().toISOString(),
      status: 'draft',
    },
  };
};

export const uploadEventImage = async (
  imageBase64: string,
  _type: 'flyer' | 'background'
): Promise<BackendResponse<{ url: string }>> => {
  await new Promise(resolve => setTimeout(resolve, 200));
  
  return {
    success: true,
    data: {
      url: imageBase64,
    },
  };
};

export const publishEvent = async (eventData: {
  phoneNumber: string;
  dateTime: string;
  location: string;
  cost: string;
  description: string;
  flyerImage: string;
}): Promise<BackendResponse<{ eventId: string; shareUrl: string }>> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  if (!eventData.phoneNumber) {
    return {
      success: false,
      error: 'Phone number is required',
    };
  }
  
  return {
    success: true,
    data: {
      eventId: `evt-${Date.now()}`,
      shareUrl: `https://letshang.app/event/${Date.now()}`,
    },
  };
};

export const fetchCustomizableModules = async (): Promise<
  BackendResponse<Array<{ id: string; name: string; type: string }>>
> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  return {
    success: true,
    data: [],
  };
};

export const addCustomModule = async (
  _eventId: string,
  _moduleData: Record<string, unknown>
): Promise<BackendResponse<{ moduleId: string }>> => {
  await new Promise(resolve => setTimeout(resolve, 250));
  
  return {
    success: true,
    data: {
      moduleId: `module-${Date.now()}`,
    },
  };
};

export const updateEvent = async (
  _eventId: string,
  _updates: Record<string, unknown>
): Promise<BackendResponse<{ success: boolean }>> => {
  await new Promise(resolve => setTimeout(resolve, 200));
  
  return {
    success: true,
    data: { success: true },
  };
};
