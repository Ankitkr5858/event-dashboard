export interface EventModule {
  id: string;
  type: 'text' | 'image' | 'link' | 'custom';
  content: string;
  order: number;
}

export interface EventData {
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  flyerImage: string | null;
  backgroundImage: string | null;
  modules: EventModule[];
}
