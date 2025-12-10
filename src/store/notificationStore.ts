import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { Notification, NotificationOptions } from '../types/notifications';

interface NotificationState {
  notifications: Notification[];
  
  // Actions
  addNotification: (options: NotificationOptions) => void;
  removeNotification: (id: string) => void;
  clearAll: () => void;
}

const DEFAULT_DURATION = 5000; // 5 seconds

export const useNotificationStore = create<NotificationState>()(
  devtools(
    (set) => ({
      notifications: [],
      
      addNotification: (options) => {
        const notification: Notification = {
          id: `notification-${Date.now()}-${Math.random()}`,
          type: options.type || 'info',
          title: options.title,
          message: options.message,
          duration: options.duration ?? DEFAULT_DURATION,
          icon: options.icon,
          timestamp: Date.now(),
        };
        
        set((state) => ({
          notifications: [...state.notifications, notification],
        }));
        
        // Auto-dismiss after duration (if not persistent)
        if (notification.duration !== undefined && notification.duration > 0) {
          setTimeout(() => {
            set((state) => ({
              notifications: state.notifications.filter((n) => n.id !== notification.id),
            }));
          }, notification.duration);
        }
      },
      
      removeNotification: (id) => {
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        }));
      },
      
      clearAll: () => {
        set({ notifications: [] });
      },
    })
  )
);

// Convenience functions for common notification types
export const showSuccess = (title: string, message: string, duration?: number) => {
  useNotificationStore.getState().addNotification({
    type: 'success',
    title,
    message,
    duration,
    icon: '✅',
  });
};

export const showError = (title: string, message: string, duration?: number) => {
  useNotificationStore.getState().addNotification({
    type: 'error',
    title,
    message,
    duration,
    icon: '❌',
  });
};

export const showInfo = (title: string, message: string, duration?: number) => {
  useNotificationStore.getState().addNotification({
    type: 'info',
    title,
    message,
    duration,
    icon: 'ℹ️',
  });
};

export const showWarning = (title: string, message: string, duration?: number) => {
  useNotificationStore.getState().addNotification({
    type: 'warning',
    title,
    message,
    duration,
    icon: '⚠️',
  });
};
