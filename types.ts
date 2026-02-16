
export type Priority = 'low' | 'medium' | 'high';
export type Status = 'todo' | 'in-progress' | 'done';
export type ActivityType = 'approval' | 'comment' | 'assignment' | 'deadline' | 'file';

export interface Task {
  id: string;
  title: string;
  priority: Priority;
  status: Status;
  description?: string;
}

export interface ActivityItem {
  id: string;
  type: ActivityType;
  text: string;
  time: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  status: 'online' | 'busy' | 'offline';
  avatar: string;
}

export interface EventItem {
  id: string;
  time: string;
  title: string;
  attendees: string[];
}
