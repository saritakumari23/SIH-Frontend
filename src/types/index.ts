export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'alumni' | 'student' | 'admin';
  phone?: string;
  linkedin?: string;
  graduationYear?: string;
  department?: string;
  currentCompany?: string;
  jobTitle?: string;
  bio?: string;
  profileImage?: string;
  location?: string;
  industry?: string;
  dateJoined: string;
  isActive: boolean;
}

export interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  type: 'networking' | 'workshop' | 'reunion' | 'conference' | 'other';
  capacity: number;
  currentRegistrations: number;
  createdBy: User;
  image?: string;
  isPublic: boolean;
  registrationDeadline?: string;
  requirements?: string;
}

export interface EventRegistration {
  id: number;
  event: Event;
  user: User;
  registeredAt: string;
  status: 'registered' | 'attended' | 'cancelled';
}

export interface MentorshipRequest {
  id: number;
  mentor: User;
  mentee: User;
  message: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  requestedAt: string;
  expertiseAreas: string[];
  expectedDuration: string;
  goals: string;
}

export interface JobPosting {
  id: number;
  title: string;
  description: string;
  company: string;
  location: string;
  salaryRange?: string;
  employmentType: 'full-time' | 'part-time' | 'contract' | 'internship';
  experienceLevel: 'entry' | 'mid' | 'senior' | 'executive';
  postedBy: User;
  postedAt: string;
  applicationDeadline?: string;
  requirements: string[];
  benefits: string[];
  isActive: boolean;
}

export interface FundraisingCampaign {
  id: number;
  title: string;
  description: string;
  goalAmount: number;
  raisedAmount: number;
  startDate: string;
  endDate: string;
  createdBy: User;
  donationsCount: number;
  progressPercentage: number;
  category: 'scholarship' | 'infrastructure' | 'research' | 'events' | 'other';
  image?: string;
  isActive: boolean;
}

export interface Donation {
  id: number;
  donor: User;
  campaign: FundraisingCampaign;
  amount: number;
  date: string;
  message?: string;
  isAnonymous: boolean;
}

export interface Message {
  id: number;
  sender: User;
  recipient: User;
  content: string;
  timestamp: string;
  isRead: boolean;
  type: 'text' | 'file' | 'image';
  attachmentUrl?: string;
}

export interface Conversation {
  id: number;
  participants: User[];
  lastMessage?: Message;
  unreadCount: number;
  updatedAt: string;
}

export interface Announcement {
  id: number;
  title: string;
  content: string;
  createdBy: User;
  createdAt: string;
  targetAudience: 'all' | 'alumni' | 'students' | 'specific';
  isActive: boolean;
  priority: 'low' | 'medium' | 'high';
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface LoginData {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  role: 'alumni' | 'student' | 'admin';
  phone?: string;
  linkedin?: string;
  graduationYear?: string;
  department?: string;
  currentCompany?: string;
  jobTitle?: string;
  bio?: string;
  location?: string;
  industry?: string;
}

export interface DashboardStats {
  totalAlumni: number;
  totalStudents: number;
  totalEvents: number;
  activeMentorships: number;
  totalDonations: number;
  recentRegistrations: number;
}

export interface SearchFilters {
  searchTerm: string;
  graduationYear?: string;
  department?: string;
  industry?: string;
  location?: string;
  role?: string;
}

export interface EventFilters {
  searchTerm: string;
  eventType?: string;
  dateRange?: {
    start: string;
    end: string;
  };
  location?: string;
  status?: 'upcoming' | 'past' | 'all';
}

