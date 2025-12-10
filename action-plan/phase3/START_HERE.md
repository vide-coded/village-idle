# 🚀 Phase 3 Quick Start Guide

**For**: Frontend Engineer (AI Agent or Human)  
**Phase**: Progression & UI (FEATURE_008 + FEATURE_009)  
**Duration**: 10 days (2 weeks)  
**Difficulty**: ⭐⭐⭐ Intermediate to Advanced

---

## 📋 What You'll Build

By the end of Phase 3, you will have:

✅ **Working Research System**
- Production bonuses that actually affect gameplay (+10% wheat, etc.)
- Building unlocks gated behind research
- Feature flags for gameplay mechanics
- Visual tech tree with progress indicators
- Research completion notifications

✅ **Polished User Interface**
- Professional HUD with tooltips
- Toast notification system
- Enhanced building/villager detail panels
- Smooth animations and transitions
- Mobile-responsive design
- Accessibility compliant (WCAG AA)

---

## 🎯 Before You Start

### Prerequisites Checklist

- [ ] Sprint 2 completed (Firebase, Settings system)
- [ ] Development environment set up (`npm install` works)
- [ ] Game runs without errors (`npm run dev`)
- [ ] Familiar with React, TypeScript, Zustand
- [ ] Access to all feature documentation

### Required Knowledge

**Must Know**:
- React hooks (useState, useEffect, custom hooks)
- TypeScript basics (types, interfaces)
- Zustand state management
- Tailwind CSS
- Git basics (commit, push, branch)

**Good to Know**:
- CSS animations
- Accessibility best practices
- Performance optimization
- Game development concepts

---

## 📂 Project Structure Overview

```
src/
├── components/        # React components
│   ├── building/     # Building UI
│   ├── hud/          # Heads-up display
│   ├── research/     # Tech tree
│   ├── ui/           # Reusable UI components
│   └── villager/     # Villager UI
├── config/           # Game data (buildings, technologies)
├── hooks/            # Custom React hooks
├── store/            # Zustand stores (game state)
├── types/            # TypeScript type definitions
└── utils/            # Helper functions
```

**Key Files You'll Work With**:
```
src/store/researchStore.ts        # Research state management
src/utils/productionUtils.ts      # Production calculations
src/config/technologies.ts        # Tech tree definitions
src/components/research/TechTree.tsx  # Visual tech tree
src/components/building/BuildingInfoPanel.tsx  # Building details
```

---

## 🗺️ Implementation Roadmap

### Week 1: Research System (Days 1-5)

```
Day 1: Research Effects
├─ Create researchEffects.ts utility
├─ Fix production bonus application
└─ Add bonus visualization in UI

Day 2: Building Unlocks
├─ Create buildingRequirements.ts config
├─ Filter locked buildings from menu
└─ Add "Requires: X" indicators

Day 3: Feature Flags
├─ Create featureFlags.ts utility
├─ Apply to fatigue system
└─ Apply to building placement

Day 4: Research UI
├─ Enhance notifications
├─ Add progress bar
└─ Create research log

Day 5: Testing & Fixes
├─ Test all bonuses
├─ Test all unlocks
└─ Fix discovered bugs
```

### Week 2: UI Polish (Days 6-10)

```
Day 6: Notification System
├─ Create Toast component
├─ Implement queue system
└─ Add notification types

Day 7: HUD Improvements
├─ Redesign layout
├─ Add resource tooltips
└─ Add quick actions

Day 8: Panel Enhancements
├─ Improve building panel
├─ Improve villager panel
└─ Add animations

Day 9: Animations
├─ Page transitions
├─ Modal effects
└─ Button states

Day 10: Final Polish
├─ Cross-browser testing
├─ Mobile testing
└─ Documentation
```

---

## 🔥 Getting Started (Right Now!)

### Step 1: Read the Documentation (30 minutes)

**Must Read**:
1. `/action-plan/phase3/PHASE_3_PROGRESSION_UI.md` - Master plan
2. `/FEATURE_008_research_system.md` - Research specs
3. `/FEATURE_009_user_interface.md` - UI specs
4. `/code-review/ISSUE_009_research_effects_not_applied.md` - Bug details

### Step 2: Set Up Your Workspace (15 minutes)

```bash
# 1. Create feature branch
git checkout -b feat/phase-3-progression-ui

# 2. Ensure everything works
npm run dev
# Open http://localhost:5173
# Game should load without errors

# 3. Open key files in editor
code src/store/researchStore.ts
code src/utils/productionUtils.ts
code src/config/technologies.ts
```

### Step 3: Start Day 1 Implementation (Rest of day)

**Open the detailed guide**:
```
/action-plan/phase3/DAY_01_research_effects.md
```

**Follow the task breakdown**:
1. Audit current implementation (1 hour)
2. Create research effects utility (2 hours)
3. Update production calculation (2 hours)
4. Add UI visualization (2 hours)
5. Testing & validation (1 hour)

**Use the checklist**:
```
/action-plan/phase3/CHECKLIST.md
```

---

## 🎯 Daily Workflow

### Morning Routine (15 minutes)

1. **Review today's plan**
   - Open daily guide (e.g., `DAY_01_research_effects.md`)
   - Review task breakdown
   - Understand objectives

2. **Check prerequisites**
   - [ ] Branch up to date (`git pull`)
   - [ ] Dev server runs (`npm run dev`)
   - [ ] No existing errors

3. **Update checklist**
   - Mark today as "In Progress"
   - Review tasks to complete

### During Work (Throughout day)

1. **Follow task breakdown**
   - Complete tasks in order
   - Check off each task as done
   - Test after each major change

2. **Commit frequently**
   ```bash
   git add .
   git commit -m "feat(research): implement bonus application"
   ```

3. **Test continuously**
   - Manual testing after each feature
   - Check console for errors
   - Verify in browser

4. **Take breaks**
   - Every 90 minutes: 10-minute break
   - Every 3 hours: 30-minute break
   - Stay hydrated, stretch

### End of Day (30 minutes)

1. **Final testing**
   - [ ] Code compiles without errors
   - [ ] No console errors
   - [ ] Manual testing passes

2. **Commit and push**
   ```bash
   git add .
   git commit -m "feat: complete day 1 - research effects"
   git push origin feat/phase-3-progression-ui
   ```

3. **Update progress**
   - Mark today as "Complete" in checklist
   - Add notes about what worked/didn't work
   - Document any blockers

4. **Prepare for tomorrow**
   - Skim tomorrow's daily guide
   - Note any preparation needed

---

## 🧪 Testing Strategy

### After Each Feature

**Quick Test**:
```
1. Save your work
2. Reload browser (Cmd/Ctrl + R)
3. Test the specific feature you just added
4. Check console for errors
5. Fix any issues immediately
```

### End of Day

**Comprehensive Test**:
```
1. Start new game (or load save)
2. Test all features implemented so far
3. Verify no regressions (old features still work)
4. Check all console logs (should be clean)
5. Test on mobile viewport (Chrome DevTools)
```

### End of Week

**Full Integration Test**:
```
1. Play through complete game loop
2. Research → Build → Assign → Produce
3. Test all bonuses
4. Test all unlocks
5. Test all UI interactions
6. Test save/load
7. Document any issues
```

---

## 🐛 Debugging Guide

### Common Issues

#### Issue: "Research bonus not applying"

**Check**:
1. Is research completed? (Check `researchStore.unlockedTechs`)
2. Is bonus defined correctly? (Check `technologies.ts`)
3. Is `applyProductionBonus` called? (Add console.log)
4. Is resource type matching? (Check exact string match)

**Solution**: Add logging, verify data flow

---

#### Issue: "Building not unlocking"

**Check**:
1. Is research completed?
2. Is building requirement defined? (Check `buildingRequirements.ts`)
3. Is build menu filtering correctly?
4. Are IDs matching exactly?

**Solution**: Console.log the filtering logic

---

#### Issue: "UI not updating"

**Check**:
1. Is Zustand store updated?
2. Is component subscribed to correct state?
3. Is React re-rendering? (Add console.log in render)
4. Is conditional rendering hiding element?

**Solution**: Check Zustand subscription, verify state changes

---

#### Issue: "TypeScript errors"

**Check**:
1. Run `npm run build` to see all errors
2. Read error messages carefully
3. Check type definitions in `src/types/`
4. Ensure imports are correct

**Solution**: Fix types one at a time, start with critical ones

---

## 📚 Resources

### Documentation Links

- **Phase 3 Master Plan**: `/action-plan/phase3/PHASE_3_PROGRESSION_UI.md`
- **Daily Guides**: `/action-plan/phase3/DAY_0X_*.md`
- **Checklist**: `/action-plan/phase3/CHECKLIST.md`
- **Feature Specs**: `/FEATURE_008_research_system.md`, `/FEATURE_009_user_interface.md`
- **Issue Details**: `/code-review/ISSUE_009_research_effects_not_applied.md`

### External Resources

- **React Docs**: https://react.dev/
- **TypeScript**: https://www.typescriptlang.org/docs/
- **Zustand**: https://docs.pmnd.rs/zustand/
- **Tailwind**: https://tailwindcss.com/docs

### Getting Help

**If you're stuck (>30 minutes)**:
1. Re-read the relevant documentation
2. Check similar code in codebase
3. Add extensive logging to debug
4. Search for error messages online
5. Document the blocker in CHECKLIST.md
6. Ask for help with specific details

---

## 📊 Success Metrics

### Daily Goals

✅ **Day 1**: Research bonuses work, visible in UI  
✅ **Day 2**: Building unlocks enforced, clear UI  
✅ **Day 3**: Feature flags functional  
✅ **Day 4**: Research UI polished  
✅ **Day 5**: All research tests passing  
✅ **Day 6**: Notification system working  
✅ **Day 7**: HUD improved  
✅ **Day 8**: Panels enhanced  
✅ **Day 9**: Animations smooth  
✅ **Day 10**: Production-ready  

### Phase 3 Complete When:

- [ ] Research bonuses affect production (measurable)
- [ ] Buildings locked until research complete
- [ ] Features unlocked via research
- [ ] UI is professional and polished
- [ ] Mobile responsive
- [ ] Accessibility compliant
- [ ] No TypeScript errors
- [ ] No console errors
- [ ] All manual tests passing
- [ ] Documentation complete

---

## 🎉 Motivation

### You're Building Something Amazing!

This phase transforms the game from:
- ❌ Functional prototype → ✅ **Playable experience**
- ❌ Placeholder UI → ✅ **Professional interface**
- ❌ Static gameplay → ✅ **Progressive depth**

### Impact of Your Work

- **Players** will feel progression and achievement
- **Research** becomes meaningful, not cosmetic
- **UI** rivals commercial idle games
- **Foundation** set for future features

### Tips for Success

1. **Focus on one task at a time** - Don't overwhelm yourself
2. **Test early, test often** - Catch bugs immediately
3. **Commit frequently** - Never lose more than 1 hour of work
4. **Take breaks** - Fresh eyes catch bugs faster
5. **Celebrate wins** - Each completed feature is progress!
6. **Ask for help** - Blockers waste time, questions save time
7. **Trust the plan** - The architecture is solid, follow it

---

## 🚀 Let's Begin!

### Your Next Steps:

1. ✅ Read this guide (you're almost done!)
2. ⬜ Read Phase 3 Master Plan (30 min)
3. ⬜ Read Day 1 guide (15 min)
4. ⬜ Set up workspace (15 min)
5. ⬜ Start implementing! (Rest of day)

### Open These Files Now:

```bash
# Main reference
code /action-plan/phase3/PHASE_3_PROGRESSION_UI.md

# Today's work
code /action-plan/phase3/DAY_01_research_effects.md

# Progress tracker
code /action-plan/phase3/CHECKLIST.md
```

---

**You've got this! 💪**

Phase 3 is challenging but rewarding. Follow the plan, test frequently, and you'll build an amazing feature.

**Good luck, and happy coding! 🎮✨**

---

**Questions?**
- Review documentation first
- Check similar code in project
- Document specific blockers
- Ask for help with context

**Remember**: You're not alone. The architecture is designed to guide you. Trust the process!
