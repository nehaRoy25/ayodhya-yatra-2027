export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  createdAt?: string;
  error?: boolean;
}

export interface Course {
  id: string;
  title: string;
  category: string;
  duration: string;
  mode: 'Online' | 'Onsite' | 'Both';
  startDate?: string;
  endDate?: string;
  description: string;
  books?: string[];
  prerequisites?: string;
  image?: string;
}

export interface Teacher {
  name: string;
  title: string;
  role?: string;
  image: string;
  description: string;
}

export interface Testimonial {
  name: string;
  designation: string;
  location: string;
  quote: string;
  course: string;
}
