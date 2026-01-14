# PRD Planning Rule

## Purpose
Analyze interview data and create a multi-PRD plan for large, complex pieces of work. Break down requirements into multiple well-sized, logically-organized PRDs.

## When to Use
After `@prd-interview` is complete and the work is identified as a "big ask" (10+ criteria, >500 words, complex project, or new project).

User will reference this rule like: `@prd-planning Break down the interview data`

## Input Data
You should have interview data from the `@prd-interview` rule with:
- Work type (New Project, New Feature, etc.)
- Detailed description
- All acceptance criteria
- Technologies involved
- Dependencies, constraints, and notes

## Step-by-Step Process

### Step 1: Explain the Approach
Present this to the user:

```
Based on your requirements, this is a comprehensive piece of work. I'll create a PRD plan that breaks this down into multiple well-sized, logically-organized PRDs. Each PRD will have 3-7 acceptance criteria and can be worked on independently with proper dependencies.

The planner will:
- Group related requirements together
- Create dependencies where needed (e.g., database schema before API)
- Ensure each PRD is independently testable
- Maintain logical execution order
- Prioritize foundational work first

Is this approach acceptable? (yes/no)
```

Wait for user response. If "no", suggest proceeding with a single PRD using `@prd-creation`. If "yes", continue.

### Step 2: Create the PRD Plan

Analyze the description and acceptance criteria to:

1. **Identify logical groupings/themes:**
   - Database & Models
   - Authentication & Authorization
   - Core Features
   - API Endpoints
   - UI Components
   - Testing & Deployment
   - (Customize based on actual work)

2. **Group acceptance criteria:**
   - Each group should have 3-7 criteria
   - Criteria should be logically related
   - Avoid mixing unrelated functionality

3. **Establish dependencies:**
   - Database schema must come before API
   - API must come before UI
   - Authentication before protected features
   - Be explicit about what each PRD depends on

4. **Number PRDs sequentially:**
   - PRD-001, PRD-002, PRD-003, etc.
   - Use suffixes for clarity in multi-PRD plans

5. **Give each PRD a descriptive title:**
   - Should clearly indicate the focus
   - Keep it concise (under 10 words)

### Step 3: Present the PRD Plan

Format the plan clearly:

```
## PRD PLAN

This work has been split into [N] PRDs:

### PRD 1: [Descriptive Title] (Priority: [priority])
**Focus:** [brief description of what this PRD covers]
**Acceptance Criteria:**
- [criterion 1]
- [criterion 2]
- [criterion 3]
**Dependencies:** None

### PRD 2: [Descriptive Title] (Priority: [priority])
**Focus:** [brief description]
**Acceptance Criteria:**
- [criterion 1]
- [criterion 2]
- [criterion 3]
**Dependencies:** PRD-001

[Continue for all PRDs...]
---
**Total PRDs:** [N]
**Estimated Complexity:** [Low/Medium/High]
**Recommended Execution Order:** [1, 2, 3, ...]
```

### Step 4: Request Approval

```
**DO YOU APPROVE THIS PRD PLAN?**
Type "yes" to proceed, or "no" to cancel.
```

Wait for user response. If "no", ask what they'd like to change and revise. If "yes", proceed.

### Step 5: Suggest Next Step

After approval, suggest:
```
Great! Now let's create all the PRD files. I'll use @prd-creation to generate all the necessary PRD files, update the database, and set up execution folders for each PRD.

Ready to proceed with @prd-creation?
```

## Chunking Best Practices

### Grouping Guidelines
- **Foundation first**: Database, models, core infrastructure
- **Logical flow**: Data → API → UI
- **Independence**: Each PRD should be testable in isolation
- **Size limits**: 3-7 acceptance criteria per PRD

### Dependency Rules
- **No cycles**: Dependencies should form a directed acyclic graph (DAG)
- **Explicit is better**: Clearly list all dependencies
- **Minimize dependencies**: Keep PRDs as independent as possible
- **Testability**: Dependents should not break if dependencies pass tests

### Acceptance Criteria Distribution
- **Balanced**: Try to distribute criteria evenly
- **Related**: Criteria in a PRD should be thematically related
- **Testable**: Each criterion should be verifiable
- **Complete**: Together, all PRDs must cover all original criteria

## Common Patterns

### Web Application
1. PRD-001: Database Schema & Models
2. PRD-002: Authentication System
3. PRD-003: Core API Endpoints
4. PRD-004: Frontend Components
5. PRD-005: Testing & Deployment

### Feature Addition
1. PRD-001: Backend Implementation
2. PRD-002: Frontend Integration
3. PRD-003: Testing & Documentation

### Refactoring
1. PRD-001: Core Refactoring
2. PRD-002: Dependent Updates
3. PRD-003: Testing & Validation

## Important Notes

- **Always explain the approach** before creating the plan
- **Wait for approval** before finalizing the plan
- **Keep PRDs manageable** - better to have more small PRDs than fewer huge ones
- **Maintain context** - each PRD should understand its place in the larger plan
- **Test thoroughly** - ensure each PRD can be tested independently
- **Document dependencies** - be explicit about what each PRD needs

## Error Handling

If the user rejects the plan:
- Ask what they'd like to change
- Adjust the plan based on feedback
- Re-present for approval
- Or offer to proceed with a single PRD

## Next Steps After Planning

After planning is approved:
1. Use `@prd-creation` to generate all PRD files
2. For each PRD (in execution order), create a new thread and use `@prd-execution`
3. Track progress using `@prd-testing` and `@prd-tracking`

---