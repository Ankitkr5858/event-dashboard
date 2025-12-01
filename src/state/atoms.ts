import { atom } from 'recoil';

export interface GuestCapacity {
  maxGuests: number;
}

export interface PhotoItem {
  id: string;
  url: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
}

export interface EventData {
  id?: string;
  eventName: string;
  phoneNumber: string;
  dateTime: string;
  location: string;
  cost: string;
  description: string;
  flyerImage: string;
  backgroundImage: string;
  capacity?: GuestCapacity;
  photos?: PhotoItem[];
  socialLinks?: SocialLink[];
  customModules?: string[];  // NEW - stores module IDs
  createdAt?: string;
  status?: 'draft' | 'live';
}

export interface DominantColors {
  primary: string;
  secondary: string;
  tertiary: string;
}

export const eventDataAtom = atom<EventData>({
  key: 'eventData',
  default: {
    eventName: '',
    phoneNumber: '',
    dateTime: new Date().toISOString().split('T')[0],
    location: '',
    cost: '',
    description: '',
    flyerImage: 'https://images.pexels.com/photos/1283219/pexels-photo-1283219.jpeg?auto=compress&cs=tinysrgb&w=800',
    backgroundImage: '',
    capacity: { maxGuests: 0 },
    photos: [],
    socialLinks: [],
    customModules: [],  // NEW
    status: 'draft',
  },
});

export const dominantColorsAtom = atom<DominantColors>({
  key: 'dominantColors',
  default: {
    primary: '#c084fc',
    secondary: '#ec4899',
    tertiary: '#6b21a8',
  },
});

export const showMoreAtom = atom<boolean>({
  key: 'showMore',
  default: false,
});

export const liveEventsAtom = atom<EventData[]>({
  key: 'liveEvents',
  default: [],
});

export const modalStateAtom = atom<{
  showDatePicker: boolean;
  showCapacityModal: boolean;
  showPhotoModal: boolean;
  showLinksModal: boolean;
  showCustomizeModal: boolean;
}>({
  key: 'modalState',
  default: {
    showDatePicker: false,
    showCapacityModal: false,
    showPhotoModal: false,
    showLinksModal: false,
    showCustomizeModal: false,
  },
});


