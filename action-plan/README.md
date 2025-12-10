# 🚀 Action Plan - Village Idle Game Issue Resolution

**Created**: November 20, 2025  
**Based on**: Code Review (11 identified issues)  
**Target**: Production-ready MVP in 3-4 weeks

---

## 📋 Overview

This folder contains **actionable development plans** to resolve all issues identified in the code review. Each sprint is designed to be completed by a small team (1-3 developers) working in parallel where possible.

---

## 📁 Folder Structure

```
action-plan/
├── README.md                          # This file
├── START_HERE.md                      # Quick navigation guide
├── SPRINT_1_CRITICAL.md              # Week 1: Critical fixes
├── SPRINT_2_INFRASTRUCTURE.md        # Week 2: Infrastructure & polish
├── SPRINT_3_ENHANCEMENT.md           # Week 3: Enhancements
├── EXTERNAL_ACTIONS_REQUIRED.md      # Non-code tasks for project owner
├── TESTING_STRATEGY.md               # How to verify fixes
├── DEVELOPER_ASSIGNMENTS.md          # Recommended task distribution
├── phase3/                           # ⭐ NEW: Phase 3 implementation guides
│   ├── README.md                     # Phase 3 overview
│   ├── START_HERE.md                 # Quick start for Phase 3
│   ├── PHASE_3_PROGRESSION_UI.md     # Complete 10-day plan
│   ├── CHECKLIST.md                  # Daily progress tracker
│   ├── SUMMARY.md                    # Architect's summary
│   └── DAY_01_research_effects.md    # Day 1 detailed guide
└── templates/
    ├── PR_TEMPLATE.md                # Template for pull requests
    └── ISSUE_CHECKLIST.md            # Checklist for each issue fix
```

---

## 🎯 Quick Start

### For Team Lead:
1. Read [EXTERNAL_ACTIONS_REQUIRED.md](./EXTERNAL_ACTIONS_REQUIRED.md) **FIRST**
2. Assign developers using [DEVELOPER_ASSIGNMENTS.md](./DEVELOPER_ASSIGNMENTS.md)
3. Brief team on [SPRINT_1_CRITICAL.md](./SPRINT_1_CRITICAL.md)
4. Set up testing process from [TESTING_STRATEGY.md](./TESTING_STRATEGY.md)

### For Developers:
1. Check your assignment in [DEVELOPER_ASSIGNMENTS.md](./DEVELOPER_ASSIGNMENTS.md)
2. Open the relevant sprint document for detailed instructions
3. Follow the step-by-step implementation guide
4. Use [templates/ISSUE_CHECKLIST.md](./templates/ISSUE_CHECKLIST.md) before submitting PR

### For Project Owner:
1. **START HERE**: [EXTERNAL_ACTIONS_REQUIRED.md](./EXTERNAL_ACTIONS_REQUIRED.md)
2. Complete external setup (Firebase, etc.) before developers start
3. Review sprint plans to understand timeline and scope

---

## 📊 Sprint Breakdown

### 🚨 Sprint 1: Critical Fixes (Week 1)
**Goal**: Core mechanics functional  
**Duration**: 5 days  
**Blockers Removed**: Game-breaking bugs  

| Day | Issue | Developer | Effort | Priority |
|-----|-------|-----------|--------|----------|
| 1 | [ISSUE_007](../code-review/ISSUE_007_dev_mode_bypass_breaks_testing.md) | Junior | 6h | 🔴 Critical |
| 1-2 | [ISSUE_008](../code-review/ISSUE_008_transformation_building_no_consumption.md) | Mid | 2d | 🔴 Critical |
| 2-3 | [ISSUE_009](../code-review/ISSUE_009_research_effects_not_applied.md) | Senior | 1-2d | 🔴 Critical |
| 4 | [ISSUE_006](../code-review/ISSUE_006_schedule_validation_weekend_bug.md) | Junior | 4h | 🟡 High |
| 5 | Integration Testing | QA | 1d | - |

**[View Detailed Plan →](./SPRINT_1_CRITICAL.md)**

---

### ⚡ Sprint 2: Infrastructure (Week 2)
**Goal**: Production-ready infrastructure  
**Duration**: 5 days  
**Outcome**: Cloud saves, clean architecture  

| Day | Issue | Developer | Effort | Priority |
|-----|-------|-----------|--------|----------|
| 1-3 | [ISSUE_001](../code-review/ISSUE_001_missing_firebase_implementation.md) | Senior | 2-3d | 🔴 Critical |
| 2-3 | [ISSUE_005](../code-review/ISSUE_005_resource_limit_circular_dependency.md) | Senior | 1d | 🟡 High |
| 3-4 | [ISSUE_002](../code-review/ISSUE_002_missing_user_settings_gamestate.md) | Mid | 1d | 🟢 Medium |
| 5 | Integration Testing | QA | 1d | - |

**[View Detailed Plan →](./SPRINT_2_INFRASTRUCTURE.md)**

---

### 🎨 Sprint 3: Enhancement (Week 3)
**Goal**: Polish and quality improvements  
**Duration**: 5 days  
**Outcome**: Feature-complete MVP  

| Day | Issue | Developer | Effort | Priority |
|-----|-------|-----------|--------|----------|
| 1-2 | [ISSUE_004](../code-review/ISSUE_004_missing_building_storage.md) | Mid | 2d | 🟢 Medium |
| 2-3 | [ISSUE_010](../code-review/ISSUE_010_weak_typescript_types.md) | Mid | 2d | 🟢 Medium |
| 3 | [ISSUE_011](../code-review/ISSUE_011_no_home_assignment_logic.md) | Junior | 1d | 🟢 Medium |
| 4 | [ISSUE_003](../code-review/ISSUE_003_grid_chunk_initialization_bug.md) | Junior | 2h | 🟢 Low |
| 5 | Final Testing & Polish | Team | 1d | - |

**[View Detailed Plan →](./SPRINT_3_ENHANCEMENT.md)**

---

### 🚀 Phase 3: Progression & UI (Weeks 4-5) ⭐ NEW
**Goal**: Implement FEATURE_008 (Research) and FEATURE_009 (UI Polish)  
**Duration**: 10 days (2 weeks)  
**Outcome**: Production-ready MVP with polished UX  

**Week 1: Research System Integration**
- Day 1: Fix research effects (bonuses actually work)
- Day 2: Enforce building unlocks via research
- Day 3: Implement feature flag system
- Day 4: Polish research UI and notifications
- Day 5: Comprehensive testing

**Week 2: UI Polish**
- Day 6: Toast notification system
- Day 7: HUD improvements (tooltips, quick actions)
- Day 8: Enhanced building/villager panels
- Day 9: Animations and transitions
- Day 10: Final polish, testing, deployment

**[View Complete Phase 3 Plan →](./phase3/PHASE_3_PROGRESSION_UI.md)**  
**[Quick Start Guide →](./phase3/START_HERE.md)**  
**[Daily Checklist →](./phase3/CHECKLIST.md)**

---

## 🔧 External Actions Required

**⚠️ IMPORTANT**: Some issues cannot be fixed with code alone. The project owner must complete these tasks:

### ❗ BLOCKING (Required before Sprint 2)
- **Firebase Setup**: Create Firebase project, configure credentials
- **Environment Variables**: Set up `.env` files for dev/staging/prod

### 📋 Recommended (Before production)
- **Testing Infrastructure**: Set up CI/CD pipeline
- **Error Monitoring**: Configure Sentry or similar
- **Analytics**: Set up analytics platform

**[View Full List →](./EXTERNAL_ACTIONS_REQUIRED.md)**

---

## ✅ Success Metrics

### Sprint 1 Complete When:
- ✅ Transformation buildings consume resources correctly
- ✅ Research bonuses apply to production
- ✅ Schedule validation gives correct feedback
- ✅ Dev mode can be toggled without code changes
- ✅ All critical bugs fixed

### Sprint 2 Complete When:
- ✅ Firebase save/load functional
- ✅ Game settings (sound, language) work
- ✅ No circular dependencies in codebase
- ✅ Resource limits calculated correctly
- ✅ Cloud persistence working

### Sprint 3 Complete When:
- ✅ Building storage mechanic implemented
- ✅ Home assignment logic functional
- ✅ TypeScript strict mode enabled with no errors
- ✅ All identified bugs fixed
- ✅ MVP ready for playtesting

---

## 🧪 Testing Strategy

Each sprint includes **dedicated testing time**. Developers should:

1. **Unit Test**: Write tests for new utility functions
2. **Integration Test**: Verify feature works end-to-end
3. **Regression Test**: Ensure no existing features broke
4. **User Acceptance Test**: Playtest the actual game flow

**[View Testing Checklist →](./TESTING_STRATEGY.md)**

---

## 🤝 Developer Guidelines

### Before Starting Work:
1. Read the issue document in `code-review/`
2. Review the implementation plan in the relevant sprint doc
3. Create a feature branch: `fix/issue-XXX-short-description`
4. Check for related issues that might be affected

### During Development:
1. Follow the step-by-step implementation guide
2. Add console.log statements for debugging
3. Test incrementally (don't save all testing for the end)
4. Update types if you modify interfaces

### Before Submitting PR:
1. Complete the [ISSUE_CHECKLIST](./templates/ISSUE_CHECKLIST.md)
2. Run `npm run build` to check for TypeScript errors
3. Test the acceptance criteria from the issue document
4. Add before/after comparison in PR description

**[View Assignment Recommendations →](./DEVELOPER_ASSIGNMENTS.md)**

---

## 📞 Communication

### Daily Standups Should Cover:
- Progress on assigned issues
- Blockers encountered
- Dependencies between issues
- Testing results

### Code Review Focus:
- Did the fix address the root cause?
- Are acceptance criteria met?
- Any performance implications?
- Documentation/comments adequate?

---

## 🗓️ Timeline

```
Week 1: SPRINT 1 (Critical Fixes)
├─ Mon: ISSUE_007 + Start ISSUE_008
├─ Tue: Continue ISSUE_008, Start ISSUE_009
├─ Wed: Continue ISSUE_009
├─ Thu: ISSUE_006 + Testing
└─ Fri: Integration testing + Sprint review

Week 2: SPRINT 2 (Infrastructure)
├─ Mon: Start ISSUE_001 (Firebase setup required first!)
├─ Tue: Continue ISSUE_001, Start ISSUE_005
├─ Wed: Continue ISSUE_001, Continue ISSUE_005
├─ Thu: ISSUE_002 + Testing
└─ Fri: Integration testing + Sprint review

Week 3: SPRINT 3 (Enhancement)
├─ Mon: Start ISSUE_004
├─ Tue: Continue ISSUE_004, Start ISSUE_010
├─ Wed: Continue ISSUE_010, ISSUE_011
├─ Thu: ISSUE_003 + Testing
└─ Fri: Final testing + MVP ready

Week 4-5: PHASE 3 (Progression & UI) ⭐ NEW
Week 4 - Research System:
├─ Mon: Research effects foundation
├─ Tue: Building unlock system
├─ Wed: Feature flags implementation
├─ Thu: Research UI polish
└─ Fri: Research testing & bug fixes

Week 5 - UI Polish:
├─ Mon: Notification system
├─ Tue: HUD improvements
├─ Wed: Panel enhancements
├─ Thu: Animations & transitions
└─ Fri: Final polish & deployment

Week 6: Production Launch
├─ Mon-Wed: Bug fixes from playtesting
├─ Thu: Performance optimization
└─ Fri: Production deployment 🚀
```

---

## 📈 Progress Tracking

Track progress in your project management tool (Jira, Linear, GitHub Projects, etc.):

### Issue Status Labels:
- 🔴 **Blocked**: Waiting on external action
- 🟡 **In Progress**: Developer actively working
- 🟢 **In Review**: PR submitted, awaiting review
- ✅ **Done**: Merged and tested

### Sprint Status:
- **Sprint 1**: ⏳ Not Started
- **Sprint 2**: ⏳ Not Started  
- **Sprint 3**: ⏳ Not Started

---

## 🎓 Learning Resources

Issues provide learning opportunities:

- **ISSUE_001**: Learn Firebase integration patterns
- **ISSUE_005**: Learn to avoid circular dependencies
- **ISSUE_008**: Learn game economy balance
- **ISSUE_009**: Learn effect application patterns
- **ISSUE_010**: Learn advanced TypeScript typing

---

## 🚀 Let's Ship This!

With focused execution, this game can be production-ready in **3-4 weeks**.

**Key Success Factors**:
1. ✅ Complete external actions FIRST (Firebase setup)
2. ✅ Follow sprint order (don't skip critical fixes)
3. ✅ Test incrementally (don't defer all testing)
4. ✅ Communicate blockers immediately
5. ✅ Code review within 24 hours

---

**Next Step**: Read [EXTERNAL_ACTIONS_REQUIRED.md](./EXTERNAL_ACTIONS_REQUIRED.md) to unblock development.

**Questions?** Refer to the relevant issue document in `code-review/` or sprint document.
