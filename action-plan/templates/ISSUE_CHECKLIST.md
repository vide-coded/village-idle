# Issue Fix Checklist: ISSUE_XXX

**Issue**: [Title]  
**Developer**: [Your Name]  
**Date Started**: [Date]  
**Target Completion**: [Date]

---

## 📋 Phase 1: Understanding

- [ ] Read issue document thoroughly
- [ ] Read related feature specification (FEATURE_XXX)
- [ ] Understand acceptance criteria
- [ ] Identify affected files
- [ ] Check for related issues
- [ ] Understand "why" not just "what"

**Questions/Clarifications Needed**:
- [ ] [Question 1?]
- [ ] [Question 2?]

---

## 🔧 Phase 2: Planning

- [ ] Sketched implementation approach
- [ ] Identified necessary changes:
  - [ ] Type definitions
  - [ ] Store modifications
  - [ ] Utility functions
  - [ ] Component updates
  - [ ] Config changes
- [ ] Estimated time: [X hours/days]
- [ ] Identified dependencies/blockers
- [ ] Created feature branch: `fix/issue-XXX-brief-name`

**Implementation Plan**:
1. [Step 1]
2. [Step 2]
3. [Step 3]

---

## 💻 Phase 3: Implementation

### Core Changes:
- [ ] Types updated (`src/types/`)
- [ ] Store actions implemented (`src/store/`)
- [ ] Utility functions created/updated (`src/utils/`)
- [ ] Components modified (`src/components/`)
- [ ] Config updated if needed (`src/config/`)

### Code Quality:
- [ ] No `any` types used
- [ ] Proper error handling
- [ ] Meaningful variable names
- [ ] Code commented where complex
- [ ] No console.log left in production code
- [ ] Follows existing code style

### Git Commits:
- [ ] Commits are atomic (one logical change per commit)
- [ ] Commit messages are descriptive
- [ ] Code compiles at each commit

**Commit Messages**:
```
feat: Add building storage type definitions
feat: Implement storage accumulation logic
feat: Create storage UI component
fix: Handle edge case of full storage
docs: Add comments to storage system
```

---

## 🧪 Phase 4: Testing

### Self-Testing:
- [ ] Feature works in happy path
- [ ] Edge cases tested:
  - [ ] Edge case 1
  - [ ] Edge case 2
  - [ ] Edge case 3
- [ ] Error states handled
- [ ] Console shows no errors
- [ ] TypeScript compiles: `npm run build`

### Integration Testing:
- [ ] Feature works with existing features
- [ ] Doesn't break other functionality
- [ ] Tested in multiple browsers:
  - [ ] Chrome
  - [ ] Firefox
  - [ ] Safari (if available)
- [ ] Performance acceptable

### Acceptance Criteria from Issue:
- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

**Bugs Found During Testing**:
1. [Bug 1] - [Status: Fixed/Open]
2. [Bug 2] - [Status: Fixed/Open]

---

## 📝 Phase 5: Documentation

- [ ] Added JSDoc comments to new functions
- [ ] Updated type definitions
- [ ] Inline comments for complex logic
- [ ] Updated README if needed
- [ ] Prepared PR description

**Documentation Notes**:
- [Important notes for team]

---

## 👀 Phase 6: Code Review Prep

### Before Creating PR:
- [ ] Code is clean and readable
- [ ] No unnecessary changes included
- [ ] Branch is up to date with main
- [ ] All commits are meaningful
- [ ] Screenshots/demo prepared
- [ ] Testing results documented

### PR Description Includes:
- [ ] Clear summary of changes
- [ ] Link to issue document
- [ ] Testing performed
- [ ] Screenshots/demo
- [ ] Any known limitations
- [ ] Questions for reviewers

---

## 🔄 Phase 7: Code Review

- [ ] PR created and linked to issue
- [ ] Reviewer assigned
- [ ] Review comments addressed:
  - [ ] Comment 1 - [Status]
  - [ ] Comment 2 - [Status]
- [ ] Requested changes implemented
- [ ] Follow-up review completed
- [ ] Approved by reviewer(s)

**Reviewer Feedback**:
- [Key feedback point 1]
- [Key feedback point 2]

---

## 🚀 Phase 8: Merge & Deploy

- [ ] All checks passing
- [ ] No merge conflicts
- [ ] Final manual test performed
- [ ] PR merged to main
- [ ] Branch deleted
- [ ] Deployed to [staging/production]
- [ ] Verified in deployed environment

**Deployment Notes**:
- [Any special deployment steps?]

---

## 📊 Phase 9: Post-Merge

- [ ] Issue marked as resolved
- [ ] Team notified in standup
- [ ] Known limitations documented
- [ ] Added to release notes
- [ ] Monitored for issues in production

**Follow-up Items**:
- [ ] [Follow-up task 1]
- [ ] [Follow-up task 2]

---

## 🎓 Lessons Learned

**What went well**:
- [Thing 1]
- [Thing 2]

**What was challenging**:
- [Challenge 1 and how I solved it]
- [Challenge 2 and how I solved it]

**What I learned**:
- [Learning 1]
- [Learning 2]

**Would do differently next time**:
- [Improvement 1]
- [Improvement 2]

---

## 📈 Metrics

**Time Spent**:
- Planning: [X hours]
- Implementation: [X hours]
- Testing: [X hours]
- Review/Fixes: [X hours]
- **Total**: [X hours]

**Estimated**: [X hours]  
**Actual**: [X hours]  
**Variance**: [+/- X hours]

**Lines Changed**:
- Added: [X lines]
- Removed: [X lines]
- Modified: [X files]

---

## ✅ Issue Complete!

**Date Completed**: [Date]  
**PR**: #XXX  
**Status**: ✅ Merged

**Final Notes**:
- [Any final thoughts or notes for future reference]

---

## 🔗 Quick Links

- Issue Document: [../code-review/ISSUE_XXX.md](../code-review/ISSUE_XXX.md)
- Pull Request: [#XXX](https://github.com/user/repo/pull/XXX)
- Feature Spec: [../FEATURE_XXX.md](../FEATURE_XXX.md)
- Related Issues: [#XXX, #XXX]

---

**Next Issue**: [ISSUE_XXX - Title]
