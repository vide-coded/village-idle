# Pull Request: [ISSUE_XXX] Brief Description

## 🎯 Issue Reference
Fixes #XXX - [Link to issue document](../code-review/ISSUE_XXX_description.md)

**Sprint**: [1/2/3]  
**Priority**: [🔴 Critical / 🟡 High / 🟢 Medium / 🟢 Low]

---

## 📋 Summary

[Provide a clear, concise summary of what this PR does]

**What changed**:
- [Bullet point 1]
- [Bullet point 2]
- [Bullet point 3]

**Why it matters**:
[Explain the impact of this fix - what was broken, what now works]

---

## 🔍 Changes Made

### Files Modified:
- `src/path/to/file1.ts` - [Brief description of changes]
- `src/path/to/file2.tsx` - [Brief description of changes]
- `src/path/to/file3.ts` - [Brief description of changes]

### Files Created:
- `src/new/file.ts` - [Purpose of new file]

### Files Deleted:
- `src/old/file.ts` - [Reason for deletion]

---

## 🧪 Testing Performed

### Unit Tests:
- [ ] Test case 1: [Description]
- [ ] Test case 2: [Description]
- [ ] Test case 3: [Description]

### Integration Tests:
```
Scenario: [Name]
1. Step 1
2. Step 2
3. Expected result: [What should happen]
4. Actual result: ✅ Passed
```

### Edge Cases Tested:
- [ ] Edge case 1: [Description + Result]
- [ ] Edge case 2: [Description + Result]
- [ ] Edge case 3: [Description + Result]

### Browser Testing:
- [ ] Chrome (Version: )
- [ ] Firefox (Version: )
- [ ] Safari (Version: )
- [ ] Edge (Version: )

---

## 📸 Screenshots/Demo

### Before:
[Screenshot or description of bug/missing feature]

### After:
[Screenshot or description showing it fixed/working]

### Video Demo (if applicable):
[Link to Loom/recording showing the feature working]

---

## ✅ Acceptance Criteria

From issue document:

- [ ] Criterion 1 from spec
- [ ] Criterion 2 from spec
- [ ] Criterion 3 from spec
- [ ] No console errors
- [ ] No TypeScript errors
- [ ] Performance acceptable

---

## 🔗 Related Issues

**Depends on**:
- [ ] #XXX (must be merged first)

**Blocks**:
- [ ] #XXX (waiting on this PR)

**Related**:
- #XXX (similar issue)
- #XXX (connected functionality)

---

## 📝 Implementation Notes

### Design Decisions:
[Explain any non-obvious choices you made]

**Example**:
- Used computed properties instead of async imports to avoid circular dependencies
- Chose 1:1 ratio for bakery consumption for simplicity

### Alternative Approaches Considered:
[What else did you think about and why didn't you do it?]

**Example**:
- Considered using React Context but Zustand was already in use
- Thought about WebSocket for real-time sync but auto-save every 30s is sufficient for MVP

### Known Limitations:
[Anything that's not perfect but acceptable for now]

**Example**:
- Storage UI doesn't show real-time updates (only on collection)
- Conflict resolution is basic (could be smarter about merging)

---

## ⚠️ Breaking Changes

**Does this PR introduce breaking changes?** [Yes/No]

If yes:
- [ ] What breaks: [Description]
- [ ] Migration path: [How to fix existing code]
- [ ] Documented in CHANGELOG.md
- [ ] Team notified

---

## 🚀 Deployment Notes

**Does this require any external actions?**

- [ ] Environment variables changed
- [ ] Firebase configuration needed
- [ ] Database migration required
- [ ] Third-party service setup

**Steps for deployment**:
1. [Step 1]
2. [Step 2]

---

## 📚 Documentation Updates

- [ ] Updated README if needed
- [ ] Added inline code comments for complex logic
- [ ] Updated type definitions
- [ ] Added JSDoc comments to new functions

---

## 🎓 Learning/Notes for Team

[Share anything you learned or think the team should know]

**Example**:
- Firebase `serverTimestamp()` is different from `Date.now()` - it uses server time to avoid clock skew
- Zustand subscriptions can cause re-renders if not used carefully - use selectors!

---

## 👀 Review Checklist

**For Reviewers**:

- [ ] Code follows team conventions
- [ ] No console.log statements left in production code
- [ ] Error handling is appropriate
- [ ] TypeScript types are correct
- [ ] No security issues (XSS, injection, etc.)
- [ ] Performance is acceptable
- [ ] Tests cover the changes
- [ ] Documentation is clear

**Questions for Reviewer**:
1. [Any specific area you want feedback on?]
2. [Any decision you're uncertain about?]

---

## 📊 Impact Assessment

**Performance Impact**: [None/Minimal/Moderate/Significant]
- [Details if applicable]

**Bundle Size Impact**: [+/- X KB]
- [Run `npm run build` and compare sizes]

**User-Facing Changes**: [Yes/No]
- [What will users notice?]

---

## 🔄 Rollback Plan

**If this breaks production**:
1. Revert commit: `git revert [commit-hash]`
2. [Any manual cleanup needed?]
3. [How to verify rollback successful?]

---

## ✅ Pre-Merge Checklist

- [ ] All tests pass (`npm run build`)
- [ ] No console errors in browser
- [ ] Code reviewed by at least one team member
- [ ] All review comments addressed
- [ ] Branch is up to date with main
- [ ] Conflicts resolved
- [ ] Ready to merge

---

## 🎉 Ready for Review!

@mention-reviewer-username - Please review when you have a chance!

**Estimated review time**: [15 minutes / 30 minutes / 1 hour]

**Priority**: [Normal / High / Urgent]

---

**Merge Strategy**: [Squash and merge / Rebase / Create merge commit]
