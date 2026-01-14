# Zed Rules Usage Examples

This document provides practical examples of how to use Ralph's Zed Rules in various scenarios using Zed's Agent Panel.

## Table of Contents
- [Basic Workflows](#basic-workflows)
  - [Simple Feature Addition](#simple-feature-addition)
  - [Bugfix](#bugfix)
  - [Refactoring](#refactoring)
- [Advanced Workflows](#advanced-workflows)
  - [New Project](#new-project)
  - [Multi-PRD Feature](#multi-prd-feature)
- [Rule Reference](#rule-reference)
- [Common Patterns](#common-patterns)

---

## Basic Workflows

### Simple Feature Addition

**Scenario**: Add user profile page to existing webapp

**Step 1 - Start Interview Thread**

Create new thread in Agent Panel:
```
@prd-interview I need to add a user profile page where users can view and edit their profile information
```

**Agent Response**: Conducts 9-question interview
```
**Q1:** What type of work is this?
**You:** New Feature

**Q2:** What is a short, descriptive title for this work?
**You:** User Profile Page

**Q3:** Provide a detailed description of what needs to be done.
**You:** Create a profile page where users can view and edit their information including name, email, bio, and profile picture

**Q4:** What are the acceptance criteria?
**You:** 
1. Profile page displays user information
2. Users can edit their profile
3. Profile picture upload functionality
4. Data persists to database
5. Form validation for all fields
**You:** That's all.

**Q5:** What is the priority level?
**You:** 2

**Q6:** Are there any dependencies?
**You:** None

**Q7:** What technologies are involved?
**You:** React, Node.js, MongoDB

**Q8:** Are there any constraints?
**You:** Must be responsive

**Q9:** Any additional notes?
**You:** Use existing user authentication
```

**Agent**: Presents recap, you approve.

**Step 2 - Create PRD Files**

```
@prd-creation Create PRD files for the interview
```

**Agent Response**:
```
## ✅ PRD Created Successfully

**PRD ID:** PRD-20250115-143022
**Title:** User Profile Page
**Type:** New Feature
**Priority:** 2

**Files Created:**
📄 Interview: /interviews/INT-20250115-143022.md
📝 PRD Updated: /prd/prd.json (appended)
📋 PRD Data: /prd/runs/PRD-20250115-143022/PRD-20250115-143022.json
🔧 Scripts: /prd/runs/PRD-20250115-143022/
📊 Log: /prd/logs/PRD-20250115-143022.md

**Next Steps:**
Create a new thread for this PRD and reference: @prd-execution PRD-20250115-143022
```

**Step 3 - Execute PRD (New Thread)**

Create new thread:
```
@prd-execution PRD-20250115-143022
```

**Agent**: Implements profile page
- Creates ProfilePage.tsx component
- Adds API endpoints: GET/PUT /api/profile
- Implements form validation with Yup
- Adds profile picture upload with Multer
- Updates database schema for user profiles

**Agent**: Tests each criterion
- Profile page displays user info ✓
- Edit form works ✓
- Picture upload successful ✓
- Data saves to MongoDB ✓
- Validation works ✓

**Agent**: Runs full test suite
```
Running: npm test
All tests passed ✓
```

**Step 4 - Verify Work**

```
@prd-testing PRD-20250115-143022
```

**Agent Response**:
```
## ✅ PRD Testing Passed

**PRD ID:** PRD-20250115-143022
**Title:** User Profile Page

**Testing Results:**
- Total Acceptance Criteria: 5
- Criteria Passed: 5
- Criteria Failed: 0
- Full Test Suite: PASS
- Regressions: None
- Code Quality: PASS

**Status:** PRD marked as DONE

**Next Steps:**
1. PRD is ready for production deployment
2. Review implementation if desired
```

**Step 5 - Track Completion**

```
@prd-tracking COMPLETED for PRD-20250115-143022
```

**Agent Response**:
```
## ✅ PRD Completed

**PRD ID:** PRD-20250115-143022
**Status:** DONE

**Summary:**
- Implemented 5 acceptance criteria
- Created 3 new files
- Modified 2 existing files
- All tests passing
- No regressions detected
- Code quality verified

**Log Updated:** /prd/logs/PRD-20250115-143022.md
```

---

### Bugfix

**Scenario**: Fix login form not accepting valid passwords

**Step 1 - Interview Thread**

```
@prd-interview The login form is rejecting valid passwords and showing "Invalid credentials" even for correct passwords
```

**Agent conducts interview for Bugfix type:
```
**Type:** Bugfix
**Title:** Login Password Validation Bug
**Description:** Login form incorrectly rejects valid passwords, preventing users from logging in
**Acceptance Criteria:**
1. Login form accepts valid passwords
2. Appropriate error message for invalid passwords
3. Test covers both scenarios
**Priority:** 1 (Highest)
**Dependencies:** None
**Technologies:** React, Express, bcrypt
**Constraints:** Urgent - users cannot access accounts
**Notes:** Issue reported by multiple users
```

**Step 2 - Create Bugfix PRD**

```
@prd-creation Create PRD files for the bugfix
```

**Step 3 - Fix Bug (New Thread)**

```
@prd-execution PRD-20250115-150030
```

**Agent**: 
- Identifies bug in password comparison: `bcrypt.compare(password, hash)` was inverted
- Fixes comparison: changes to `bcrypt.compare(hash, password)`
- Creates test to reproduce bug
- Verifies fix resolves issue
- Tests with various password formats

**Step 4 - Verify Fix**

```
@prd-testing PRD-20250115-150030
@prd-tracking COMPLETED for PRD-20250115-150030
```

---

### Refactoring

**Scenario**: Refactor user service to use async/await instead of callbacks

**Step 1 - Interview Thread**

```
@prd-interview I need to refactor user service from callback hell to async/await pattern for better maintainability
```

**Agent conducts interview for Refactor type:
```
**Type:** Refactor
**Title:** User Service Async Refactor
**Description:** Convert user service from callback-based to async/await for improved readability and error handling
**Acceptance Criteria:**
1. All user service functions use async/await
2. Error handling improved with try/catch
3. Existing tests still pass
4. No functional changes
5. Code is more readable
**Priority:** 3
**Dependencies:** None
**Technologies:** Node.js, JavaScript
**Constraints:** Must not break existing functionality
```

**Step 2 - Create Refactor PRD**

```
@prd-creation Create PRD files for the refactor
```

**Step 3 - Refactor Code (New Thread)**

```
@prd-execution PRD-20250115-151545
```

**Agent**:
- Identifies all callback-based functions in userService.js
- Converts `getUserById(cb)` to `async getUserById()`
- Converts `createUser(data, cb)` to `async createUser(data)`
- Converts `updateUser(id, data, cb)` to `async updateUser(id, data)`
- Improves error handling with try/catch blocks
- Updates function signatures where needed

**Step 4 - Verify Refactor**

```
@prd-testing PRD-20250115-151545
```

**Agent verifies**:
- All tests still pass (no functional changes) ✓
- Code is cleaner and more maintainable ✓
- Performance is not degraded ✓
- Error handling is improved ✓

```
@prd-tracking COMPLETED for PRD-20250115-151545
```

---

## Advanced Workflows

### New Project

**Scenario**: Create a complete e-commerce platform from scratch

**Step 1 - Interview Thread**

```
@prd-interview I want to create a new e-commerce platform with product catalog, shopping cart, checkout, and payment processing
```

**Agent conducts interview for New Project type:
```
**Type:** New Project
**Title:** E-commerce Platform
**Description:** Full-featured e-commerce platform with product management, shopping cart, checkout process, and payment integration
**Acceptance Criteria:**
1. Product catalog with categories
2. Product search and filtering
3. Shopping cart functionality
4. User authentication
5. Checkout process
6. Payment integration with Stripe
7. Order management
8. Admin dashboard
9. Email notifications
10. Responsive design
11. SEO optimization
12. Product reviews and ratings
13. Wishlist functionality
14. Discount codes
15. Inventory management
**Priority:** 2
**Dependencies:** None
**Technologies:** React, Node.js, MongoDB, Stripe
**Constraints:** Must be production-ready
**Notes:** Need secure payment handling
```

**Step 2 - Plan PRDs (New Thread)**

Agent detects big ask (>10 criteria):
```
Based on your requirements, this appears to be a large piece of work. Would you like me to use @prd-planning to break this down into multiple well-sized PRDs? (yes/no)
```

**You**: yes

```
@prd-planning Break this down into multiple PRDs
```

**Agent Response**:
```
## PRD PLAN

This work has been split into 5 PRDs:

### PRD 1: Database Schema & Core Models (Priority: 1)
**Focus:** Setup database, create user, product, and order models
**Acceptance Criteria:**
- Database schema designed
- User model with authentication
- Product model with categories
- Order model with items
- Review and rating model
**Dependencies:** None

### PRD 2: Authentication System (Priority: 1)
**Focus:** User authentication, registration, and authorization
**Acceptance Criteria:**
- User registration
- Login/logout functionality
- Password reset
- JWT authentication
- Role-based authorization
**Dependencies:** PRD-001

### PRD 3: Product Management (Priority: 2)
**Focus:** Product catalog, search, filtering, and inventory
**Acceptance Criteria:**
- Product catalog with categories
- Product search functionality
- Filter by price, category, rating
- Inventory tracking
- Admin product management
**Dependencies:** PRD-001

### PRD 4: Shopping Cart & Checkout (Priority: 2)
**Focus:** Shopping cart, wishlist, and checkout process
**Acceptance Criteria:**
- Add/remove from cart
- Cart quantity management
- Wishlist functionality
- Checkout process
- Order calculation
**Dependencies:** PRD-002, PRD-003

### PRD 5: Payment & Order Management (Priority: 2)
**Focus:** Payment integration and order management
**Acceptance Criteria:**
- Stripe payment integration
- Order management
- Email notifications
- Discount codes
- Admin dashboard
**Dependencies:** PRD-004

---
**Total PRDs:** 5
**Estimated Complexity:** High
**Recommended Execution Order:** [1, 2, 3, 4, 5]

**DO YOU APPROVE THIS PRD PLAN?**
Type "yes" to proceed, or "no" to cancel.
```

**You**: yes

**Step 3 - Create All PRDs**

```
@prd-creation Create all PRD files for the plan
```

**Agent Response**:
```
## ✅ PRD Plan Created Successfully

**Interview ID:** INT-20250115-160030
**Original Title:** E-commerce Platform
**Type:** New Project
**Priority:** 2

**PRDs Created:** 5

**Files Created:**
📄 Interview: /interviews/INT-20250115-160030.md
📝 PRDs Updated: /prd/prd.json (5 entries appended)
📋 PRD Data: /prd/runs/PRD-20250115-160030-001/PRD-20250115-160030-001.json (and so on)
📄 Prompts: /prd/runs/PRD-20250115-160030-001/PRD-20250115-160030-001-prompt.md (and so on)
⚙️ Configs: /prd/runs/PRD-20250115-160030-001/PRD-20250115-160030-001-config.json (and so on)
📊 Logs: /prd/logs/PRD-20250115-160030-001.md (and so on)

**Recommended Execution Order:**
1. PRD-001 (no dependencies)
2. PRD-002 (depends on PRD-001)
3. PRD-003 (depends on PRD-001)
4. PRD-004 (depends on PRD-002, PRD-003)
5. PRD-005 (depends on PRD-004)

**Next Steps:**
For each PRD (in order), create a new thread and reference: @prd-execution <prd-id>
```

**Step 4 - Execute PRDs (Separate Threads for Each)**

**Thread 1 - PRD-001: Database Schema & Core Models**

```
@prd-execution PRD-20250115-160030-001
```

Agent implements:
- MongoDB connection setup
- User schema with authentication fields
- Product schema with categories and reviews
- Order schema with items and status
- Review and rating schema
- Database migrations

After completion:
```
@prd-testing PRD-20250115-160030-001
@prd-tracking COMPLETED for PRD-20250115-160030-001
```

**Thread 2 - PRD-002: Authentication System** (After PRD-001 is DONE)

```
@prd-execution PRD-20250115-160030-002
```

Agent implements:
- User registration API
- Login/logout endpoints
- Password reset with email
- JWT token generation and validation
- Role-based middleware

After completion:
```
@prd-testing PRD-20250115-160030-002
@prd-tracking COMPLETED for PRD-20250115-160030-002
```

**Thread 3 - PRD-003: Product Management** (After PRD-001 is DONE)

```
@prd-execution PRD-20250115-160030-003
```

Agent implements:
- Product catalog API
- Search functionality with Elasticsearch
- Filtering by category, price, rating
- Inventory tracking
- Admin product CRUD interface

After completion:
```
@prd-testing PRD-20250115-160030-003
@prd-tracking COMPLETED for PRD-20250115-160030-003
```

**Thread 4 - PRD-004: Shopping Cart & Checkout** (After PRD-002 and PRD-003 are DONE)

```
@prd-execution PRD-20250115-160030-004
```

Agent implements:
- Shopping cart CRUD API
- Cart quantity management
- Wishlist functionality
- Checkout process API
- Order calculation with taxes and shipping

After completion:
```
@prd-testing PRD-20250115-160030-004
@prd-tracking COMPLETED for PRD-20250115-160030-004
```

**Thread 5 - PRD-005: Payment & Order Management** (After PRD-004 is DONE)

```
@prd-execution PRD-20250115-160030-005
```

Agent implements:
- Stripe payment integration
- Order management API
- Email notifications with SendGrid
- Discount code system
- Admin dashboard for orders

After completion:
```
@prd-testing PRD-20250115-160030-005
@prd-tracking COMPLETED for PRD-20250115-160030-005
```

**Project Complete!** All 5 PRDs completed in dependency order, e-commerce platform is ready for deployment.

---

### Multi-PRD Feature

**Scenario**: Add comprehensive comments system to blog

**Step 1 - Interview Thread**

```
@prd-interview I need to add a full-featured comments system to my blog with nested replies, moderation, and notifications
```

**Agent conducts interview (12 criteria collected):

**Step 2 - Plan PRDs**

```
@prd-planning Break this into multiple PRDs
```

Agent creates 3 PRDs:
- PRD-001: Comment Model & Database
- PRD-002: Comment API & Frontend
- PRD-003: Moderation & Notifications

**Step 3 - Create All PRDs**

```
@prd-creation Create all PRD files
```

**Step 4 - Execute Each PRD (Separate Threads)**

**Thread 1 - PRD-001: Comment Model & Database**

```
@prd-execution PRD-20250115-170000-001
```

Agent implements:
- Comment schema with nested structure (parent/child)
- Database indexes for performance
- Pagination support
- Markdown support for content

After completion:
```
@prd-testing PRD-20250115-170000-001
@prd-tracking COMPLETED for PRD-20250115-170000-001
```

**Thread 2 - PRD-002: Comment API & Frontend**

```
@prd-execution PRD-20250115-170000-002
```

Agent implements:
- Comment CRUD API endpoints
- Nested reply API
- Comment components for React
- Real-time updates with WebSocket
- Rich text editor for comments

After completion:
```
@prd-testing PRD-20250115-170000-002
@prd-tracking COMPLETED for PRD-20250115-170000-002
```

**Thread 3 - PRD-003: Moderation & Notifications**

```
@prd-execution PRD-20250115-170000-003
```

Agent implements:
- Admin moderation panel
- Comment flagging system
- Email notifications for replies
- Spam filtering
- User blocking

After completion:
```
@prd-testing PRD-20250115-170000-003
@prd-tracking COMPLETED for PRD-20250115-170000-003
```

**Feature Complete!** Comments system with nested replies, moderation, and notifications fully implemented.

---

## Rule Reference

### @prd-interview

**Purpose**: Conduct structured interview to gather requirements

**Usage**:
```
@prd-interview [brief description of what you want to do]
```

**Example**:
```
@prd-interview I need to add user authentication to my webapp
```

**Use when**: Starting any new work (Project, Feature, Refactor, Bugfix, Other)

---

### @prd-planning

**Purpose**: Break large asks into multiple PRDs

**Usage**:
```
@prd-planning [request to break down work]
```

**Example**:
```
@prd-planning Break this down into multiple PRDs
```

**Use when**: 
- 10+ acceptance criteria
- Description >500 words
- Multiple independent features
- New Project type
- High complexity

---

### @prd-creation

**Purpose**: Generate PRD files and update database

**Usage**:
```
@prd-creation [request to create PRD files]
```

**Example** (single PRD):
```
@prd-creation Create PRD files for the interview
```

**Example** (multi-PRD):
```
@prd-creation Create all PRD files for the plan
```

**Use when**: After interview is complete and approved

---

### @prd-execution

**Purpose**: Implement work on a specific PRD

**Usage**:
```
@prd-execution <prd-id>
```

**Example**:
```
@prd-execution PRD-20250115-143022
```

**Use when**: Implementing a specific PRD after creation (create new thread for each PRD)

---

### @prd-testing

**Purpose**: Verify all acceptance criteria with tests

**Usage**:
```
@prd-testing <prd-id>
```

**Example**:
```
@prd-testing PRD-20250115-143022
```

**Use when**: After execution is complete, before marking PRD as DONE

---

### @prd-tracking

**Purpose**: Log progress, achievements, and issues

**Usage** (various event types):

**Track progress**:
```
@prd-tracking PROGRESS for PRD-<id>
```

**Log issue**:
```
@prd-tracking ISSUE for PRD-<id>
Issue: Database connection timeout
Severity: High
```

**Mark complete**:
```
@prd-tracking COMPLETED for PRD-<id>
```

**Check status**:
```
@prd-tracking QUERY for PRD-<id>
```

**Event Types**: STARTED, PROGRESS, ISSUE, COMPLETED, FAILED, PAUSED, RESUMED, TESTED, QUERY

---

## Common Patterns

### Pattern 1: Single PRD Workflow

**Thread 1 - Interview & Create**
```
@prd-interview I need to add a feature...
[Agent conducts interview]

@prd-creation Create PRD files for the interview
[Agent generates PRD-001]
```

**Thread 2 - Execute PRD**
```
@prd-execution PRD-20250115-143022
[Agent implements feature]

@prd-testing PRD-20250115-143022
[Agent verifies all criteria]

@prd-tracking COMPLETED for PRD-20250115-143022
[Agent marks as DONE]
```

---

### Pattern 2: Multi-PRD Workflow

**Thread 1 - Interview & Plan**
```
@prd-interview I want to create a large project...
[Agent conducts interview]

@prd-planning Break this down into multiple PRDs
[Agent creates plan with N PRDs]

@prd-creation Create all PRD files for the plan
[Agent generates all PRD files]
```

**Thread 2 - PRD-001**
```
@prd-execution PRD-20250115-160030-001
[Agent implements PRD-001]

@prd-testing PRD-20250115-160030-001
@prd-tracking COMPLETED for PRD-20250115-160030-001
```

**Thread 3 - PRD-002** (After PRD-001 is DONE)
```
@prd-execution PRD-20250115-160030-002
[Agent implements PRD-002]

@prd-testing PRD-20250115-160030-002
@prd-tracking COMPLETED for PRD-20250115-160030-002
```

**Continue for remaining PRDs...**

---

### Pattern 3: Track Progress Mid-Execution

**Thread - PRD Execution**
```
@prd-execution PRD-20250115-143022

[Agent starts implementing...]

@prd-tracking PROGRESS for PRD-20250115-143022
Achievement: Implemented user authentication
Criteria completed: 1, 2
Files created: 3

[Agent continues implementation...]

@prd-tracking ISSUE for PRD-20250115-143022
Issue: Email service not responding
Severity: Medium
Resolution: Pending - switching to backup provider

[Agent fixes issue and continues...]

@prd-testing PRD-20250115-143022
@prd-tracking COMPLETED for PRD-20250115-143022
```

---

### Pattern 4: Retry Failed PRD

**Thread - PRD Execution (Failed)**
```
@prd-execution PRD-20250115-143022
[Agent tries to implement but encounters blocking issue]

@prd-tracking FAILED for PRD-20250115-143022
Reason: Database schema conflicts with existing data
Blockers: Cannot migrate without data loss
```

**Thread - Fix Issues**
```
@prd-execution PRD-20250115-143022
[Agent retries with manual data backup strategy]

@prd-testing PRD-20250115-143022
[All tests pass now]

@prd-tracking COMPLETED for PRD-20250115-143022
```

---

## Tips and Best Practices

### Workflow Tips

1. **One rule per thread**: Reference only one rule in each message
2. **Use separate threads**: Create new thread for each PRD execution
3. **Be specific**: Provide clear, detailed answers during interview
4. **Check dependencies**: Ensure dependent PRDs are DONE before starting new ones
5. **Review logs**: Check `/prd/logs/<prd-id>.md` for progress details
6. **Test thoroughly**: Always run `@prd-testing` before marking DONE

### Thread Management

1. **Interview thread**: Use for initial requirements gathering
2. **Execution threads**: Create new thread for each PRD (keeps conversations focused)
3. **Testing thread**: Can be same as execution thread or separate
4. **Tracking events**: Can be done in execution thread or dedicated tracking thread

### Success Indicators

- **Interview**: All 9 questions answered, recap approved
- **Planning**: Logical groupings, clear dependencies, user approved
- **Creation**: All files created, PRD database updated
- **Execution**: All acceptance criteria implemented, code builds
- **Testing**: All criteria pass, full test suite passes, no regressions
- **Tracking**: Logs updated, status reflects actual progress

---

## Troubleshooting

### Rule not found

**Symptom**: Agent doesn't recognize `@prd-interview` or other rules

**Solution**: 
1. Check that rules are in `.zed/rules/` directory
2. Verify each rule is in its own folder with `.md` file
3. Restart Zed to reload rules

### PRD files not created

**Symptom**: `@prd-creation` says files created but they're missing

**Solution**:
1. Check write permissions for `/prd/` directory
2. Ensure parent directories exist
3. Try running `@prd-creation` again

### Tests failing after PRD

**Symptom**: `@prd-testing` shows failed criteria

**Solution**:
1. Review which criteria failed
2. Use `@prd-execution` in same thread to fix issues
3. Re-run `@prd-testing` after fixes
4. Use `@prd-tracking` to log any issues

### Dependencies not satisfied

**Symptom**: `@prd-execution` says dependencies not met

**Solution**:
1. Check status of dependent PRDs in `/prd/prd.json`
2. Complete dependent PRDs first
3. Verify they are marked as DONE
4. Retry `@prd-execution` for this PRD

### Permission denied when creating files

**Symptom**: Agent can't write to `/prd/` directory

**Solution**:
1. Check file permissions on `/prd/` directory
2. Ensure directory exists or create it manually
3. Try running Zed with elevated permissions (last resort)

### Progress not being tracked

**Symptom**: `/prd/logs/<prd-id>.md` is not being updated

**Solution**:
1. Verify you're using `@prd-tracking` with correct PRD ID
2. Check that log file exists
3. Ensure log file is writable
4. Use `@prd-tracking QUERY for PRD-<id>` to check status

---

## Advanced Usage

### Parallel PRD Execution

When you have PRDs with no dependencies between them, you can execute them in parallel:

**Thread 1 - PRD-002** (no dependencies)
```
@prd-execution PRD-20250115-160030-002
[Working on PRD-002...]
```

**Thread 2 - PRD-003** (no dependencies)
```
@prd-execution PRD-20250115-160030-003
[Working on PRD-003 simultaneously...]
```

This speeds up development when PRDs are independent.

### Iterative Testing

Test incrementally during execution:

```
@prd-execution PRD-20250115-143022

[Agent implements first criterion]

@prd-testing PRD-20250115-143022
[Run tests just for first criterion]

[Agent continues with second criterion]

@prd-testing PRD-20250115-143022
[Run tests again]
```

### Manual Intervention

If agent is going in wrong direction:

```
Actually, let's change the approach. Instead of using Redux, let's use Zustand for state management.

@prd-tracking ISSUE for PRD-20250115-143022
Issue: User requested different state management approach
Severity: Low
Resolution: Switching from Redux to Zustand

@prd-execution PRD-20250115-143022
[Agent implements with Zustand instead]
```

---

Happy coding with Ralph's Zed Rules! 🚀