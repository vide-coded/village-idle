# 🎯 Quick Reference Card - Code Review

## Triage Guide

### 🚨 TODAY (Block MVP)
```
ISSUE_001: Firebase save/load missing      → 2-3 days
ISSUE_008: Infinite resources bug          → 2 days
ISSUE_009: Research doesn't work           → 1-2 days
```
**Total**: ~6 days | **Blocks**: Production launch

---

### ⚡ THIS WEEK (Critical UX)
```
ISSUE_006: Schedule validation confusing   → 4 hours
ISSUE_007: Can't test scheduling in dev    → 6 hours
ISSUE_005: Fragile resource limits         → 1 day
```
**Total**: ~2 days | **Blocks**: Testing, polish

---

### 📅 NEXT SPRINT (Enhancement)
```
ISSUE_002: No user settings                → 1 day
ISSUE_004: No building storage             → 2 days
ISSUE_011: No housing logic                → 1 day
ISSUE_010: Weak types                      → 2 days
```
**Total**: ~6 days | **Adds**: Polish, depth

---

### 🔮 BACKLOG (Low risk)
```
ISSUE_003: Grid edge case bug              → 2 hours
```

---

## Fix Order by Dependency

```
1. ISSUE_007 (dev mode)        ← Enable testing
   ↓
2. ISSUE_005 (circular deps)   ← Clean architecture
   ↓
3. ISSUE_008 (consumption)     ← Core mechanic
   ↓
4. ISSUE_009 (research)        ← Progression
   ↓
5. ISSUE_006 (validation)      ← UX polish
   ↓
6. ISSUE_001 (Firebase)        ← Deployment
   ↓
7. Everything else             ← Enhancement
```

---

## Developer Assignment Suggestions

### Senior Dev (Complex)
- ISSUE_001 (Firebase integration)
- ISSUE_005 (Refactor circular deps)
- ISSUE_009 (Research system)

### Mid-Level Dev (Moderate)
- ISSUE_008 (Consumption logic)
- ISSUE_004 (Building storage)
- ISSUE_007 (Debug settings)

### Junior Dev (Straightforward)
- ISSUE_002 (Settings UI)
- ISSUE_006 (Validation fix)
- ISSUE_010 (Type strengthening)
- ISSUE_011 (Home assignment)

### QA Focus
- ISSUE_003 (Edge case testing)
- Integration tests for fixed features
- Playtest balance after ISSUE_008

---

## Common Patterns Found

### ❌ Anti-Patterns
```typescript
// 1. Async imports for circular deps
import('./store').then(...)          // ISSUE_005

// 2. Hardcoded dev bypasses
if (import.meta.env.DEV) { skip }    // ISSUE_007

// 3. Multiple set() calls
state.action1()                      // ISSUE_003
set(newState)

// 4. Unused interface fields
storage?: { ... }                    // ISSUE_004

// 5. Loose types
resource: string                     // ISSUE_010
```

### ✅ Fix Patterns
```typescript
// 1. Computed properties
getLimits: () => calculate()

// 2. Feature flags
settings.debugMode.disableChecks

// 3. Atomic updates
set(state => ({ ...changes }))

// 4. Proper initialization
if (hasStorage) { init() }

// 5. Strict types
resource: ResourceType
```

---

## Test After Each Fix

```bash
# Run after ISSUE_007 fix
npm run dev
# Toggle debug panel (Ctrl+Shift+D)
# Verify schedule checks work

# Run after ISSUE_008 fix
# Create bakery, assign villager
# Verify wheat decreases as bread increases

# Run after ISSUE_009 fix
# Complete research
# Verify production bonus applies
# Check building unlocks

# Run after ISSUE_001 fix
# Sign in to Firebase
# Make changes
# Close tab, reopen
# Verify changes persisted
```

---

## Quick Win Scorecard

| Issue | Impact/Effort | Quick Win? |
|-------|---------------|------------|
| 006   | High/Low      | ⭐⭐⭐ YES |
| 007   | High/Low      | ⭐⭐⭐ YES |
| 003   | Low/Low       | ⭐⭐ Meh   |
| 002   | Med/Med       | ⭐ Maybe  |
| 008   | High/High     | ❌ NO     |
| 009   | High/High     | ❌ NO     |
| 001   | High/High     | ❌ NO     |

**Start with 006 & 007** for morale boost! 🚀

---

## Useful Commands

```bash
# Search for issue references
grep -r "ISSUE_" src/

# Find all TODO/FIXME
grep -rn "TODO\|FIXME" src/

# Check TypeScript errors
npm run build

# Find circular dependencies
npx madge --circular src/

# Count lines by type
find src -name "*.ts" -o -name "*.tsx" | xargs wc -l

# Find unused exports
npx ts-prune
```

---

## Review Stats at a Glance

```
📁 Files Reviewed:      ~30
📝 Lines Reviewed:      ~3000
🐛 Issues Found:        11
🔴 Critical:            3  (27%)
🟡 High:                3  (27%)
🟢 Medium:              4  (36%)
🟢 Low:                 1  (9%)
⏱️  Est. Fix Time:      15-19 days
```

---

## Resources

- 📖 [Full Summary](./REVIEW_SUMMARY.md)
- 📋 [All Issues](./README.md)
- 🗺️ [Feature Specs](../INDEX.md)
- 💬 Questions? Check issue "Related Issues" section
