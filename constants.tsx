
import React from 'react';
import { Task, ActivityItem, TeamMember, EventItem } from './types';

export const PHRASES = [
  { text: "Ready for impact?", color: "text-blue-400" },
  { text: "Let's make today count.", color: "text-emerald-400" },
  { text: "Your growth matters.", color: "text-purple-400" },
  { text: "You're doing great!", color: "text-cyan-400" },
  { text: "Keep shining.", color: "text-amber-400" }
];

export const TASKS: Task[] = [
  { id: '1', title: 'Q4 Strategy Document Review', priority: 'high', status: 'todo' },
  { id: '2', title: 'Onboard new designer', priority: 'medium', status: 'todo' },
  { id: '3', title: 'Update project timeline', priority: 'low', status: 'in-progress' },
  { id: '4', title: 'Weekly sync with DevOps', priority: 'medium', status: 'in-progress' },
  { id: '5', title: 'Submit expenses for June', priority: 'low', status: 'done' },
  { id: '6', title: 'Finalize brand guidelines', priority: 'high', status: 'done' },
];

export const ACTIVITIES: ActivityItem[] = [
  { id: '1', type: 'assignment', text: 'Sarah assigned you to Client Alpha Pitch', time: '10m ago' },
  { id: '2', type: 'comment', text: 'Mark commented on your PR #234', time: '45m ago' },
  { id: '3', type: 'file', text: 'New asset uploaded: logo_v2.png', time: '1h ago' },
  { id: '4', type: 'deadline', text: 'Quarterly review deadline in 2 days', time: '3h ago' },
  { id: '5', type: 'approval', text: 'Vacation request approved', time: '5h ago' },
  { id: '6', type: 'comment', text: 'New discussion in Engineering channel', time: 'Yesterday' },
];

export const TEAM: TeamMember[] = [
  { id: '1', name: 'Alex Rivera', role: 'Lead Dev', status: 'online', avatar: 'https://picsum.photos/seed/alex/100' },
  { id: '2', name: 'Jasmine Chen', role: 'Product Manager', status: 'online', avatar: 'https://picsum.photos/seed/jasmine/100' },
  { id: '3', name: 'Liam O’Shea', role: 'UX Designer', status: 'busy', avatar: 'https://picsum.photos/seed/liam/100' },
  { id: '4', name: 'Sarah Miller', role: 'Marketing', status: 'offline', avatar: 'https://picsum.photos/seed/sarah/100' },
  { id: '5', name: 'David Kim', role: 'Backend Dev', status: 'online', avatar: 'https://picsum.photos/seed/david/100' },
  { id: '6', name: 'Elena Rossi', role: 'HR Manager', status: 'busy', avatar: 'https://picsum.photos/seed/elena/100' },
  { id: '7', name: 'Tom Hiddleston', role: 'Sales Lead', status: 'offline', avatar: 'https://picsum.photos/seed/tom/100' },
  { id: '8', name: 'Zoe Wright', role: 'Fullstack Dev', status: 'online', avatar: 'https://picsum.photos/seed/zoe/100' },
];

export const SCHEDULE: EventItem[] = [
  { id: '1', time: '09:00 AM', title: 'Daily Standup', attendees: ['AR', 'JC', 'LO'] },
  { id: '2', time: '11:30 AM', title: 'Design Review', attendees: ['LO', 'JC'] },
  { id: '3', time: '02:00 PM', title: 'Client Workshop', attendees: ['AR', 'SM', 'DK'] },
  { id: '4', time: '04:30 PM', title: 'Weekly Retro', attendees: ['Team'] },
];
