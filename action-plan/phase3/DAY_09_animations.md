# 📅 Phase 3 - Day 9: Animations & Micro-interactions

**Goal**: Add smooth animations and delightful micro-interactions  
**Estimated Time**: 8 hours  
**Priority**: 🟡 High

---

## 🎯 Objectives

By end of day:
- ✅ Smooth transitions between states
- ✅ Loading animations
- ✅ Hover effects and interactions
- ✅ Success/completion animations
- ✅ Counter animations for resources
- ✅ Professional polish

---

## 📋 Pre-Flight Checklist

Before starting:
- [ ] Day 8 completed (Panels enhanced)
- [ ] All components functional
- [ ] Tailwind CSS configured
- [ ] No TypeScript errors

---

## 🔨 Implementation Tasks

### Task 1: Resource Counter Animations (1.5 hours)

#### 1.1 Animated Counter Component

Create `src/components/ui/AnimatedCounter.tsx`:

```typescript
import React, { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  decimals?: number;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  duration = 500,
  decimals = 0,
  className = ''
}) => {
  const [displayValue, setDisplayValue] = useState(value);
  const prevValueRef = useRef(value);
  const animationRef = useRef<number>();
  
  useEffect(() => {
    const startValue = prevValueRef.current;
    const endValue = value;
    const startTime = Date.now();
    
    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function (ease-out)
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      
      const currentValue = startValue + (endValue - startValue) * easedProgress;
      setDisplayValue(currentValue);
      
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        prevValueRef.current = value;
      }
    };
    
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [value, duration]);
  
  return (
    <span className={className}>
      {displayValue.toFixed(decimals)}
    </span>
  );
};
```

#### 1.2 Add Flash Effect for Resource Changes

Create `src/components/ui/FlashOnChange.tsx`:

```typescript
import React, { useEffect, useRef, useState } from 'react';

interface FlashOnChangeProps {
  value: any;
  children: React.ReactNode;
  flashColor?: string;
  duration?: number;
}

export const FlashOnChange: React.FC<FlashOnChangeProps> = ({
  value,
  children,
  flashColor = 'bg-yellow-300',
  duration = 300
}) => {
  const [isFlashing, setIsFlashing] = useState(false);
  const prevValueRef = useRef(value);
  
  useEffect(() => {
    if (prevValueRef.current !== value) {
      setIsFlashing(true);
      const timer = setTimeout(() => {
        setIsFlashing(false);
      }, duration);
      
      prevValueRef.current = value;
      
      return () => clearTimeout(timer);
    }
  }, [value, duration]);
  
  return (
    <span 
      className={`
        transition-all duration-${duration}
        ${isFlashing ? flashColor : ''}
      `}
    >
      {children}
    </span>
  );
};
```

#### 1.3 Update Resource Display

Update `src/components/hud/ResourceCard.tsx`:

```typescript
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { FlashOnChange } from '../ui/FlashOnChange';

export const ResourceCard: React.FC<ResourceCardProps> = ({ resource }) => {
  const amount = useResourceStore(state => state.resources[resource]);
  const productionRate = useResourceStore(state => state.productionRates?.[resource] || 0);
  
  return (
    <div className="resource-card ...">
      {/* ... */}
      
      {/* Animated Amount */}
      <FlashOnChange value={Math.floor(amount)}>
        <div className="flex items-baseline gap-1">
          <AnimatedCounter 
            value={amount} 
            decimals={0}
            className="text-2xl font-bold"
          />
          {/* ... */}
        </div>
      </FlashOnChange>
      
      {/* ... */}
    </div>
  );
};
```

#### Deliverable
- [ ] Animated counters for resources
- [ ] Flash effect on resource changes
- [ ] Smooth, professional animations

---

### Task 2: Loading States & Spinners (1.5 hours)

#### 2.1 Loading Spinner Component

Create `src/components/ui/LoadingSpinner.tsx`:

```typescript
import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  text?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  color = 'border-blue-600',
  text
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4'
  };
  
  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <div 
        className={`
          ${sizeClasses[size]}
          ${color}
          border-t-transparent
          rounded-full
          animate-spin
        `}
      />
      {text && (
        <p className="text-sm text-gray-600">{text}</p>
      )}
    </div>
  );
};
```

#### 2.2 Progress Bar Component

Create `src/components/ui/ProgressBar.tsx`:

```typescript
import React from 'react';

interface ProgressBarProps {
  progress: number; // 0-100
  height?: string;
  color?: string;
  backgroundColor?: string;
  animated?: boolean;
  showPercentage?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  height = 'h-4',
  color = 'bg-blue-600',
  backgroundColor = 'bg-gray-200',
  animated = true,
  showPercentage = false
}) => {
  const clampedProgress = Math.min(Math.max(progress, 0), 100);
  
  return (
    <div className="progress-bar-container">
      <div className={`relative ${height} ${backgroundColor} rounded-full overflow-hidden`}>
        <div 
          className={`
            absolute inset-y-0 left-0 ${color}
            ${animated ? 'transition-all duration-300 ease-out' : ''}
            flex items-center justify-center
          `}
          style={{ width: `${clampedProgress}%` }}
        >
          {showPercentage && clampedProgress > 10 && (
            <span className="text-xs text-white font-semibold">
              {Math.round(clampedProgress)}%
            </span>
          )}
        </div>
      </div>
      
      {showPercentage && clampedProgress <= 10 && (
        <span className="text-xs text-gray-600 mt-1 block text-center">
          {Math.round(clampedProgress)}%
        </span>
      )}
    </div>
  );
};
```

#### 2.3 Building Construction Progress

Update building to show animated progress:

```typescript
import { ProgressBar } from '../ui/ProgressBar';

export const BuildingInConstruction: React.FC<{ building: Building }> = ({ building }) => {
  const progress = (building.constructionProgress / building.constructionTime) * 100;
  
  return (
    <div className="building-construction p-3 bg-yellow-50 border-2 border-yellow-400 rounded-lg">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-2xl">🚧</span>
        <div className="flex-1">
          <h4 className="font-semibold">Building {building.type}...</h4>
          <p className="text-xs text-gray-600">
            {Math.ceil(building.constructionTime - building.constructionProgress)}s remaining
          </p>
        </div>
      </div>
      
      <ProgressBar
        progress={progress}
        color="bg-yellow-500"
        animated={true}
        showPercentage={true}
      />
    </div>
  );
};
```

#### Deliverable
- [ ] Loading spinner component
- [ ] Progress bar component
- [ ] Construction progress animated
- [ ] Research progress animated

---

### Task 3: Hover Effects & Interactions (2 hours)

#### 3.1 Enhanced Button Component

Create `src/components/ui/Button.tsx`:

```typescript
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning';
  size?: 'sm' | 'md' | 'lg';
  icon?: string;
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  loading = false,
  className = '',
  disabled,
  ...props
}) => {
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white',
    secondary: 'bg-gray-600 hover:bg-gray-700 active:bg-gray-800 text-white',
    success: 'bg-green-600 hover:bg-green-700 active:bg-green-800 text-white',
    danger: 'bg-red-600 hover:bg-red-700 active:bg-red-800 text-white',
    warning: 'bg-yellow-600 hover:bg-yellow-700 active:bg-yellow-800 text-white'
  };
  
  const sizes = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg'
  };
  
  return (
    <button
      className={`
        ${variants[variant]}
        ${sizes[size]}
        ${className}
        font-semibold rounded-lg
        transition-all duration-150
        transform hover:scale-105 active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
        shadow-md hover:shadow-lg
        ${loading ? 'cursor-wait' : ''}
      `}
      disabled={disabled || loading}
      {...props}
    >
      <span className="flex items-center justify-center gap-2">
        {loading && (
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
        )}
        {icon && !loading && <span>{icon}</span>}
        {children}
      </span>
    </button>
  );
};
```

#### 3.2 Card Hover Effects

Add to `src/index.css`:

```css
/* Card Hover Effects */
.card-hover {
  @apply transition-all duration-300 ease-out;
}

.card-hover:hover {
  @apply transform -translate-y-1 shadow-xl;
}

/* Pulse Animation for Important Items */
@keyframes pulse-subtle {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.02);
    opacity: 0.95;
  }
}

.pulse-subtle {
  animation: pulse-subtle 2s ease-in-out infinite;
}

/* Shimmer Effect for Loading */
@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}

.shimmer {
  background: linear-gradient(
    to right,
    #f0f0f0 0%,
    #e0e0e0 20%,
    #f0f0f0 40%,
    #f0f0f0 100%
  );
  background-size: 1000px 100%;
  animation: shimmer 2s linear infinite;
}

/* Bounce Animation */
@keyframes bounce-in {
  0% {
    transform: scale(0.8);
    opacity: 0;
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.bounce-in {
  animation: bounce-in 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}
```

#### 3.3 Apply Hover Effects to Cards

Update cards with hover effects:

```typescript
<div className="card-hover cursor-pointer">
  {/* Card content */}
</div>
```

#### Deliverable
- [ ] Enhanced button component
- [ ] Card hover effects
- [ ] Smooth scaling transitions
- [ ] Professional interactions

---

### Task 4: Success Animations (2 hours)

#### 4.1 Confetti Effect Component

Create `src/components/ui/Confetti.tsx`:

```typescript
import React, { useEffect, useState } from 'react';

interface ConfettiProps {
  duration?: number;
  particleCount?: number;
}

export const Confetti: React.FC<ConfettiProps> = ({
  duration = 3000,
  particleCount = 50
}) => {
  const [particles, setParticles] = useState<Array<{
    id: number;
    left: number;
    delay: number;
    color: string;
  }>>([]);
  
  useEffect(() => {
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
    
    const newParticles = Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 1000,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    
    setParticles(newParticles);
    
    const timer = setTimeout(() => {
      setParticles([]);
    }, duration);
    
    return () => clearTimeout(timer);
  }, [duration, particleCount]);
  
  if (particles.length === 0) return null;
  
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute w-3 h-3 rounded-full animate-fall"
          style={{
            left: `${particle.left}%`,
            top: '-10px',
            backgroundColor: particle.color,
            animationDelay: `${particle.delay}ms`,
            animationDuration: '3s'
          }}
        />
      ))}
    </div>
  );
};
```

Add animation to CSS:

```css
@keyframes fall {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) rotate(720deg);
    opacity: 0;
  }
}

.animate-fall {
  animation: fall linear forwards;
}
```

#### 4.2 Achievement Toast

Create `src/components/ui/AchievementToast.tsx`:

```typescript
import React from 'react';

interface AchievementToastProps {
  title: string;
  description: string;
  icon: string;
  onClose: () => void;
}

export const AchievementToast: React.FC<AchievementToastProps> = ({
  title,
  description,
  icon,
  onClose
}) => {
  return (
    <div className="achievement-toast fixed top-20 right-4 z-50 bounce-in">
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-lg shadow-2xl p-4 max-w-sm border-4 border-yellow-300">
        <div className="flex items-start gap-3">
          <span className="text-5xl">{icon}</span>
          <div className="flex-1">
            <h3 className="font-bold text-lg mb-1">🎉 {title}</h3>
            <p className="text-sm text-white/90">{description}</p>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white text-xl"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
};
```

#### 4.3 Add Success Animations to Events

Update research completion:

```typescript
import { Confetti } from '../ui/Confetti';
import { AchievementToast } from '../ui/AchievementToast';

// In research store or component
const [showConfetti, setShowConfetti] = useState(false);
const [achievement, setAchievement] = useState(null);

// On research complete
completeResearch: (techId) => {
  // ... existing logic ...
  
  setShowConfetti(true);
  setAchievement({
    title: 'Research Complete!',
    description: `You've unlocked ${tech.name}`,
    icon: tech.icon
  });
  
  setTimeout(() => {
    setShowConfetti(false);
    setAchievement(null);
  }, 3000);
}

// In render
{showConfetti && <Confetti />}
{achievement && (
  <AchievementToast
    title={achievement.title}
    description={achievement.description}
    icon={achievement.icon}
    onClose={() => setAchievement(null)}
  />
)}
```

#### Deliverable
- [ ] Confetti effect for major achievements
- [ ] Achievement toast notifications
- [ ] Success animations for completions

---

### Task 5: Skeleton Loaders (1 hour)

#### 5.1 Skeleton Component

Create `src/components/ui/Skeleton.tsx`:

```typescript
import React from 'react';

interface SkeletonProps {
  width?: string;
  height?: string;
  className?: string;
  variant?: 'rect' | 'circle' | 'text';
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = 'w-full',
  height = 'h-4',
  className = '',
  variant = 'rect'
}) => {
  const shapes = {
    rect: 'rounded',
    circle: 'rounded-full',
    text: 'rounded'
  };
  
  return (
    <div 
      className={`
        ${width} ${height} ${shapes[variant]}
        ${className}
        bg-gray-300 shimmer
      `}
    />
  );
};
```

#### 5.2 Card Skeleton

Create `src/components/ui/CardSkeleton.tsx`:

```typescript
import React from 'react';
import { Skeleton } from './Skeleton';

export const CardSkeleton: React.FC = () => {
  return (
    <div className="card-skeleton bg-white border border-gray-300 rounded-lg p-4">
      <div className="flex items-center gap-3 mb-3">
        <Skeleton width="w-12" height="h-12" variant="circle" />
        <div className="flex-1 space-y-2">
          <Skeleton width="w-3/4" height="h-4" />
          <Skeleton width="w-1/2" height="h-3" />
        </div>
      </div>
      <Skeleton width="w-full" height="h-3" className="mb-2" />
      <Skeleton width="w-5/6" height="h-3" />
    </div>
  );
};
```

#### 5.3 Use Skeletons for Loading States

```typescript
export const BuildingPanel: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Simulate loading
    setTimeout(() => setIsLoading(false), 1000);
  }, []);
  
  if (isLoading) {
    return (
      <div className="grid grid-cols-3 gap-4 p-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    );
  }
  
  // ... normal render ...
};
```

#### Deliverable
- [ ] Skeleton loading components
- [ ] Shimmer animation
- [ ] Applied to async content

---

## 🎯 End-of-Day Checklist

### Functionality
- [ ] All animations smooth
- [ ] No performance issues
- [ ] Animations enhance UX

### UI/UX
- [ ] Professional polish
- [ ] Delightful interactions
- [ ] Smooth transitions
- [ ] Loading states clear

### Code Quality
- [ ] No TypeScript errors
- [ ] Reusable components
- [ ] Performance optimized

### Documentation
- [ ] CHECKLIST.md updated
- [ ] Video/GIF of animations

---

## 🎯 Success Criteria

Day 9 complete when:
- ✅ All major interactions animated
- ✅ Loading states implemented
- ✅ Success celebrations work
- ✅ Smooth, professional feel
- ✅ No performance degradation

---

## 📚 References

**Files Created**:
- `src/components/ui/AnimatedCounter.tsx`
- `src/components/ui/FlashOnChange.tsx`
- `src/components/ui/LoadingSpinner.tsx`
- `src/components/ui/ProgressBar.tsx`
- `src/components/ui/Button.tsx`
- `src/components/ui/Confetti.tsx`
- `src/components/ui/AchievementToast.tsx`
- `src/components/ui/Skeleton.tsx`
- `src/components/ui/CardSkeleton.tsx`

**Next Day Preview**: Day 10 - Final Polish & Launch Prep

---

**Time to add that polish!** ✨🎨
