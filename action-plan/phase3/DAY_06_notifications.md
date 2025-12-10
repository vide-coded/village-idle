# 📅 Phase 3 - Day 6: Notification System

**Goal**: Implement comprehensive toast notification system  
**Estimated Time**: 8 hours  
**Priority**: 🟡 High

---

## 🎯 Objectives

By end of day:
- ✅ Toast notification system with queue
- ✅ Multiple notification types (success, info, warning, error)
- ✅ Auto-dismiss with configurable duration
- ✅ Manual dismiss option
- ✅ Position and stacking options
- ✅ Smooth animations

---

## 📋 Pre-Flight Checklist

Before starting:
- [ ] Week 1 completed (Days 1-5)
- [ ] All tests passing
- [ ] Research system functional
- [ ] Tailwind CSS configured
- [ ] No TypeScript errors

---

## 🔨 Implementation Tasks

### Task 1: Create Notification Store (1.5 hours)

#### 1.1 Define Notification Types

Create `src/types/notifications.ts`:

```typescript
export type NotificationType = 'success' | 'info' | 'warning' | 'error';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message?: string;
  duration?: number; // milliseconds, 0 = no auto-dismiss
  timestamp: number;
  icon?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export interface NotificationOptions {
  type?: NotificationType;
  title: string;
  message?: string;
  duration?: number;
  icon?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}
```

#### 1.2 Create Notification Store

Create `src/store/notificationStore.ts`:

```typescript
import { create } from 'zustand';
import { Notification, NotificationOptions } from '../types/notifications';

interface NotificationState {
  notifications: Notification[];
  maxNotifications: number;
  
  // Actions
  addNotification: (options: NotificationOptions) => string;
  removeNotification: (id: string) => void;
  clearAll: () => void;
  
  // Convenience methods
  success: (title: string, message?: string) => string;
  info: (title: string, message?: string) => string;
  warning: (title: string, message?: string) => string;
  error: (title: string, message?: string) => string;
}

let notificationId = 0;

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],
  maxNotifications: 5,
  
  addNotification: (options) => {
    const id = `notification-${++notificationId}`;
    const notification: Notification = {
      id,
      type: options.type || 'info',
      title: options.title,
      message: options.message,
      duration: options.duration ?? 3000,
      timestamp: Date.now(),
      icon: options.icon,
      action: options.action
    };
    
    set(state => {
      let newNotifications = [...state.notifications, notification];
      
      // Limit number of notifications
      if (newNotifications.length > state.maxNotifications) {
        newNotifications = newNotifications.slice(-state.maxNotifications);
      }
      
      return { notifications: newNotifications };
    });
    
    // Auto-dismiss if duration > 0
    if (notification.duration > 0) {
      setTimeout(() => {
        get().removeNotification(id);
      }, notification.duration);
    }
    
    console.log(`[Notification] Added: ${notification.title}`);
    return id;
  },
  
  removeNotification: (id) => {
    set(state => ({
      notifications: state.notifications.filter(n => n.id !== id)
    }));
  },
  
  clearAll: () => {
    set({ notifications: [] });
  },
  
  // Convenience methods
  success: (title, message) => {
    return get().addNotification({
      type: 'success',
      title,
      message,
      icon: '✅'
    });
  },
  
  info: (title, message) => {
    return get().addNotification({
      type: 'info',
      title,
      message,
      icon: 'ℹ️'
    });
  },
  
  warning: (title, message) => {
    return get().addNotification({
      type: 'warning',
      title,
      message,
      icon: '⚠️',
      duration: 5000 // Warnings stay longer
    });
  },
  
  error: (title, message) => {
    return get().addNotification({
      type: 'error',
      title,
      message,
      icon: '❌',
      duration: 0 // Errors require manual dismiss
    });
  }
}));
```

#### Deliverable
- [ ] Notification types defined
- [ ] Notification store created
- [ ] Queue management implemented

---

### Task 2: Create Toast Components (2.5 hours)

#### 2.1 Toast Component

Create `src/components/notifications/Toast.tsx`:

```typescript
import React from 'react';
import { Notification, NotificationType } from '../../types/notifications';
import { useNotificationStore } from '../../store/notificationStore';

interface ToastProps {
  notification: Notification;
}

export const Toast: React.FC<ToastProps> = ({ notification }) => {
  const removeNotification = useNotificationStore(state => state.removeNotification);
  
  const getTypeStyles = (type: NotificationType) => {
    switch (type) {
      case 'success':
        return 'bg-green-500 border-green-600';
      case 'info':
        return 'bg-blue-500 border-blue-600';
      case 'warning':
        return 'bg-yellow-500 border-yellow-600';
      case 'error':
        return 'bg-red-500 border-red-600';
      default:
        return 'bg-gray-500 border-gray-600';
    }
  };
  
  const handleDismiss = () => {
    removeNotification(notification.id);
  };
  
  return (
    <div 
      className={`
        toast
        ${getTypeStyles(notification.type)}
        text-white rounded-lg shadow-lg border-l-4 p-4 mb-3
        min-w-[300px] max-w-[400px]
        animate-slide-in-right
      `}
      role="alert"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          {/* Title */}
          <div className="flex items-center gap-2 mb-1">
            {notification.icon && (
              <span className="text-xl">{notification.icon}</span>
            )}
            <h4 className="font-semibold">{notification.title}</h4>
          </div>
          
          {/* Message */}
          {notification.message && (
            <p className="text-sm text-white/90 mt-1">
              {notification.message}
            </p>
          )}
          
          {/* Action Button */}
          {notification.action && (
            <button
              onClick={notification.action.onClick}
              className="text-sm underline mt-2 hover:text-white/80"
            >
              {notification.action.label}
            </button>
          )}
        </div>
        
        {/* Dismiss Button */}
        <button
          onClick={handleDismiss}
          className="ml-4 text-white/80 hover:text-white text-xl leading-none"
          aria-label="Dismiss notification"
        >
          ×
        </button>
      </div>
      
      {/* Progress Bar for Auto-dismiss */}
      {notification.duration > 0 && (
        <div className="mt-2 h-1 bg-white/20 rounded-full overflow-hidden">
          <div 
            className="h-full bg-white/60 animate-shrink-width"
            style={{ animationDuration: `${notification.duration}ms` }}
          />
        </div>
      )}
    </div>
  );
};
```

#### 2.2 Toast Container

Create `src/components/notifications/ToastContainer.tsx`:

```typescript
import React from 'react';
import { useNotificationStore } from '../../store/notificationStore';
import { Toast } from './Toast';

export const ToastContainer: React.FC = () => {
  const notifications = useNotificationStore(state => state.notifications);
  
  if (notifications.length === 0) {
    return null;
  }
  
  return (
    <div 
      className="fixed top-4 right-4 z-50 flex flex-col items-end"
      aria-live="polite"
      aria-atomic="true"
    >
      {notifications.map(notification => (
        <Toast key={notification.id} notification={notification} />
      ))}
    </div>
  );
};
```

#### Deliverable
- [ ] Toast component created
- [ ] Toast container created
- [ ] Proper styling and animations

---

### Task 3: Add Animations (1 hour)

#### 3.1 CSS Animations

Add to `src/index.css`:

```css
/* Toast Animations */
@keyframes slide-in-right {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes slide-out-right {
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
}

@keyframes shrink-width {
  from {
    width: 100%;
  }
  to {
    width: 0%;
  }
}

.animate-slide-in-right {
  animation: slide-in-right 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.animate-slide-out-right {
  animation: slide-out-right 0.2s cubic-bezier(0.7, 0, 0.84, 0);
}

.animate-shrink-width {
  animation: shrink-width linear;
}

/* Toast hover pause */
.toast:hover .animate-shrink-width {
  animation-play-state: paused;
}
```

#### 3.2 Enhanced Toast with Exit Animation

Update `Toast.tsx` to add exit animation:

```typescript
import React, { useState, useEffect } from 'react';

export const Toast: React.FC<ToastProps> = ({ notification }) => {
  const [isExiting, setIsExiting] = useState(false);
  const removeNotification = useNotificationStore(state => state.removeNotification);
  
  const handleDismiss = () => {
    setIsExiting(true);
    setTimeout(() => {
      removeNotification(notification.id);
    }, 200); // Match exit animation duration
  };
  
  return (
    <div 
      className={`
        toast
        ${getTypeStyles(notification.type)}
        ${isExiting ? 'animate-slide-out-right' : 'animate-slide-in-right'}
        text-white rounded-lg shadow-lg border-l-4 p-4 mb-3
        min-w-[300px] max-w-[400px]
      `}
      role="alert"
    >
      {/* ... rest of component ... */}
    </div>
  );
};
```

#### Deliverable
- [ ] Smooth enter/exit animations
- [ ] Progress bar animation
- [ ] Hover to pause auto-dismiss

---

### Task 4: Integrate Notifications System-Wide (2 hours)

#### 4.1 Add ToastContainer to App

Update `src/App.tsx`:

```typescript
import { ToastContainer } from './components/notifications/ToastContainer';

export const App: React.FC = () => {
  return (
    <div className="app">
      {/* ... existing app structure ... */}
      
      <ToastContainer />
    </div>
  );
};
```

#### 4.2 Add Notifications to Research Events

Update `src/store/researchStore.ts`:

```typescript
import { useNotificationStore } from './notificationStore';

// In completeResearch
completeResearch: (techId) => {
  const tech = technologies[techId];
  
  set(state => ({
    completed: [...state.completed, techId],
    current: null,
    progress: 0
  }));
  
  // Notification for completion
  useNotificationStore.getState().success(
    'Research Complete!',
    `${tech.name}: ${tech.description}`
  );
  
  // Notification for each effect
  tech.effects.forEach(effect => {
    if (effect.type === 'feature') {
      useNotificationStore.getState().info(
        'Feature Unlocked!',
        effect.description
      );
    } else if (effect.type === 'bonus') {
      useNotificationStore.getState().info(
        'Bonus Gained!',
        effect.description
      );
    } else if (effect.type === 'unlock') {
      useNotificationStore.getState().success(
        'Building Unlocked!',
        effect.description
      );
    }
  });
  
  console.log(`[Research] Completed: ${tech.name}`);
},

// In startResearch
startResearch: (techId) => {
  const tech = technologies[techId];
  const resourceStore = useResourceStore.getState();
  
  if (!resourceStore.canAfford(tech.cost)) {
    useNotificationStore.getState().warning(
      'Insufficient Resources',
      'Cannot start research'
    );
    return;
  }
  
  // ... existing logic ...
  
  useNotificationStore.getState().info(
    'Research Started',
    `Researching ${tech.name}...`
  );
}
```

#### 4.3 Add Notifications to Resource Events

Update `src/store/resourceStore.ts`:

```typescript
import { useNotificationStore } from './notificationStore';

// In addResource when storage full
if (hasStorageFeature && remaining <= 0) {
  useNotificationStore.getState().warning(
    'Storage Full',
    `${resource} production is being wasted!`
  );
  return;
}

// In consumeResources when insufficient
if (!canAfford(cost)) {
  const missing = Object.entries(cost)
    .filter(([resource, amount]) => 
      state.resources[resource as ResourceType] < amount
    )
    .map(([resource, amount]) => 
      `${amount - state.resources[resource as ResourceType]} ${resource}`
    );
  
  useNotificationStore.getState().error(
    'Insufficient Resources',
    `Need: ${missing.join(', ')}`
  );
  return false;
}
```

#### 4.4 Add Notifications to Building Events

Update `src/store/buildingStore.ts`:

```typescript
import { useNotificationStore } from './notificationStore';

// When building completed
completeBuilding: (buildingId) => {
  const building = get().buildings.find(b => b.id === buildingId);
  if (!building) return;
  
  set(state => ({
    buildings: state.buildings.map(b =>
      b.id === buildingId
        ? { ...b, constructionProgress: 100, isConstructed: true }
        : b
    )
  }));
  
  useNotificationStore.getState().success(
    'Building Complete!',
    `${building.type} is now operational`
  );
},

// When building destroyed
destroyBuilding: (buildingId) => {
  const building = get().buildings.find(b => b.id === buildingId);
  if (!building) return;
  
  set(state => ({
    buildings: state.buildings.filter(b => b.id !== buildingId)
  }));
  
  useNotificationStore.getState().info(
    'Building Destroyed',
    `${building.type} has been removed`
  );
}
```

#### Deliverable
- [ ] ToastContainer added to app
- [ ] Research events trigger notifications
- [ ] Resource events trigger notifications
- [ ] Building events trigger notifications

---

### Task 5: Testing & Polish (1 hour)

#### 5.1 Test Notification System

Test in browser console:

```javascript
const notify = useNotificationStore.getState();

// Test different types
notify.success('Success!', 'This is a success message');
notify.info('Info', 'This is an info message');
notify.warning('Warning!', 'This is a warning message');
notify.error('Error!', 'This is an error message');

// Test with action
notify.addNotification({
  type: 'info',
  title: 'New Quest',
  message: 'A new quest is available!',
  action: {
    label: 'View Quest',
    onClick: () => console.log('Quest opened')
  }
});

// Test queue (add many)
for (let i = 0; i < 10; i++) {
  notify.info(`Notification ${i + 1}`, 'Testing queue...');
}

// Test manual dismiss
const id = notify.info('Manual Dismiss', 'Click X to dismiss');

// Test clear all
notify.clearAll();
```

#### 5.2 Test Integration

- [ ] Complete research → Shows notifications
- [ ] Start research → Shows notification
- [ ] Insufficient resources → Shows error
- [ ] Storage full → Shows warning
- [ ] Building complete → Shows success

#### 5.3 Accessibility

Ensure notifications are accessible:

```typescript
// Add ARIA attributes
<div 
  role="alert"
  aria-live="polite"
  aria-atomic="true"
>
  {/* Toast content */}
</div>

// Keyboard navigation
<button
  onClick={handleDismiss}
  aria-label="Dismiss notification"
  onKeyDown={(e) => {
    if (e.key === 'Escape') {
      handleDismiss();
    }
  }}
>
  ×
</button>
```

#### Deliverable
- [ ] All notification types tested
- [ ] Queue management works
- [ ] Integration with events works
- [ ] Accessible to keyboard/screen readers

---

## 🎯 End-of-Day Checklist

### Functionality
- [ ] Toast notification system working
- [ ] Multiple notification types
- [ ] Auto-dismiss functional
- [ ] Manual dismiss works
- [ ] Queue management working
- [ ] Integrated with all events

### UI/UX
- [ ] Smooth animations
- [ ] Professional appearance
- [ ] Readable text
- [ ] Clear action buttons
- [ ] Responsive on mobile

### Code Quality
- [ ] No TypeScript errors
- [ ] Clean, reusable components
- [ ] Proper store pattern
- [ ] Type safety

### Documentation
- [ ] CHECKLIST.md updated
- [ ] Usage examples documented
- [ ] Commit with clear message

---

## 🐛 Common Issues & Solutions

### Issue: Notifications Stack Incorrectly

**Solution**: Check z-index and stacking context

### Issue: Animations Glitchy

**Solution**: Use `will-change: transform` for better performance

### Issue: Too Many Notifications

**Solution**: Adjust `maxNotifications` in store

---

## 🎯 Success Criteria

Day 6 complete when:
- ✅ Notification system fully functional
- ✅ All event types trigger appropriate notifications
- ✅ Smooth animations
- ✅ Professional appearance
- ✅ Accessible
- ✅ No performance issues
- ✅ Integrated system-wide

---

## 📚 References

**Files Created**:
- `src/types/notifications.ts`
- `src/store/notificationStore.ts`
- `src/components/notifications/Toast.tsx`
- `src/components/notifications/ToastContainer.tsx`

**Files Modified**:
- `src/App.tsx`
- `src/store/researchStore.ts`
- `src/store/resourceStore.ts`
- `src/store/buildingStore.ts`
- `src/index.css`

**Next Day Preview**: Day 7 - HUD Improvements

---

**Time to notify the users!** 🔔✨
