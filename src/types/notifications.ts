/**
 * Notification System Types
 * Defines types for the toast notification system
 */

export type NotificationType = 'success' | 'info' | 'warning' | 'error';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  duration?: number; // milliseconds, 0 = persistent
  icon?: string;
  timestamp: number;
}

export interface NotificationOptions {
  type?: NotificationType;
  title: string;
  message: string;
  duration?: number;
  icon?: string;
}
