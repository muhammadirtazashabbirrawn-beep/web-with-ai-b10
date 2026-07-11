export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Lawyer {
  id: string;
  name: string;
  title: string;
  bio: string;
  photo: string;
  qualifications: string[];
  experience: number; // Years
  practiceAreas: string[];
  languages: string[];
  location: string;
  reviews: Review[];
  consultationFee: number; // in PKR
  rating: number;
  court: string; // e.g. "Advocate High Court"
}

export interface Appointment {
  id: string;
  lawyerId: string;
  lawyerName: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  dateTime: string;
  practiceArea: string;
  description: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  documents: Array<{ name: string; size: string; content: string }>;
  messages?: Array<{ sender: 'client' | 'lawyer'; text: string; timestamp: string }>;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  practiceArea: string;
  subject: string;
  message: string;
  status: 'New' | 'Contacted' | 'Closed';
  date: string;
}

export interface LegalArticle {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  urduTitle?: string;
  urduSummary?: string;
  urduContent?: string;
  courtProcedure?: string;
  relevantLaw?: string;
}

export interface DocumentTemplate {
  id: string;
  title: string;
  category: string;
  description: string;
  fields: { key: string; label: string; placeholder: string; defaultValue: string }[];
  templateText: string;
}

export interface PracticeAreaDetail {
  id: string;
  name: string;
  urduName: string;
  description: string;
  urduDescription: string;
  icon: string;
  details: string[];
  urduDetails: string[];
}
