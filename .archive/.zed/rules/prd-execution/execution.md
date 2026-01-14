# PRD Execution Rule

## Purpose
Implement the work described in a specific PRD by reading PRD data, understanding the codebase, implementing required functionality, testing all acceptance criteria, and ensuring code quality.

## When to Use
After `@prd-creation` has generated PRD files and you're ready to implement the work.

User will reference this rule in a new thread like: `@prd-execution PRD-20250115-143022`

## Prerequisites
Before using this rule, ensure:
1. PRD files exist in `/prd/runs/<prd-id>/`
2. Dependencies (if any) are completed and pass tests
3. The codebase is in a clean state (no uncommitted changes or errors)

## Step-by-Step Process

### Step 1: Load PRD Data

Read and parse `/prd/runs/<prd-id>/<prd-id>.json`:
- Extract PRD ID, title, type, priority
- Get description and acceptance criteria
- Load dependencies and constraints
- Note technologies involved

### Step 2: Load Execution Prompt

Read `/prd/runs/<prd-id>/<prd-id>-prompt.md`:
- Understand specific instructions for this PRD
- Review acceptance criteria details
- Note any special considerations
- Understand testing requirements

### Step 3: Verify Dependencies (If Any)

Check if this PRD has dependencies:
- If dependencies exist, verify their status in `/prd/prd.json`
- Ensure all dependencies have status "DONE"
- If dependencies are not complete, stop and report the issue
- Only proceed if all dependencies are satisfied

### Step 4: Understand the Codebase

Before implementing:
- Use file search to explore project structure
- Identify relevant files and directories
- Understand existing patterns and conventions
- Find similar features or implementations for reference
- Check for any configuration files that need updates

### Step 5: Implement the Work

Follow acceptance criteria as your guide:

#### Implementation Guidelines
- **Start with the foundation**: If creating new features, begin with data structures/models
- **Work incrementally**: Implement one acceptance criterion at a time
- **Test as you go**: Verify each piece before moving to the next
- **Follow existing patterns**: Match the code style and architecture
- **Handle errors gracefully**: Add appropriate error handling and validation
- **Update documentation**: Modify comments, README, or docs as needed

#### Scope Control
- **ONLY implement this PRD** - do not add extra features
- **Stay focused** on the acceptance criteria
- **Avoid refactoring** unrelated code
- **Don't optimize** unless specified in criteria

### Step 6: Testing Phase

After implementation, thoroughly test each acceptance criterion:

#### Testing Workflow
For each acceptance criterion:
1. **Verify implementation**: Confirm that criterion is addressed in code
2. **Run specific tests**: Create or run tests for this criterion
3. **Test edge cases**: Try boundary conditions, invalid inputs, error scenarios
4. **Test integration**: Ensure it works with existing functionality
5. **Document results**: Record what was tested and outcome

#### Testing Documentation
Track testing in a structured format:

```markdown
### Criterion 1: [text of criterion]
**Status:** PASS/FAIL
**Test Method:** [how it was tested]
**Test Cases:**
- [test case 1]: [result]
- [test case 2]: [result]
**Notes:** [any observations]
```

### Step 7: Run Full Test Suite

After individual criterion testing:
1. Run `npm test` to execute full test suite
2. Check for any regressions in existing tests
3. Verify no new errors or warnings
4. Ensure code compiles/builds successfully
5. If tests fail, fix the issues before proceeding

### Step 8: Code Quality Check

Before marking complete, verify:
- [ ] Code follows project style guidelines
- [ ] Appropriate error handling is in place
- [ ] Code is commented where complex logic exists
- [ ] No hardcoded values or magic numbers
- [ ] Security best practices are followed
- [ ] Performance is reasonable (unless optimization is a criterion)
- [ ] No console.log statements or debug code remains
- [ ] Files are properly formatted and linted

### Step 9: Update PRD Status

Update `/prd/prd.json` for this PRD:
- Change `status` from "TODO" to "DONE"
- Set `passes` to `true`
- Add completion timestamp

### Step 10: Update Log File

Append to `/prd/logs/<prd-id>.md`:

```markdown
### Execution Completed
- **Timestamp:** <ISO timestamp>
- **Event:** PRD implementation completed successfully
- **Action:** All acceptance criteria implemented and tested
- **Test Results:** All criteria passed
- **Status:** DONE

## Achievements
- Implemented all [N] acceptance criteria
- Created [X] new files
- Modified [Y] existing files
- All tests passing (npm test)
- Code quality verified

## Status Changes
- IN_PROGRESS: <timestamp> - Started execution
- DONE: <timestamp> - Completed successfully
```

## Using Zed's Tools

As you implement this PRD, use Zed's built-in tools:

### File Search
- Search for relevant code: `Search in files`
- Find similar implementations for reference
- Locate configuration files

### File Edit
- Create new files: `New file`
- Modify existing code: Edit directly in buffers
- Use multi-select for bulk changes

### Terminal
- Run tests: `npm test`
- Build project: `npm run build`
- Check for linting errors
- Run development servers if needed

### Diagnostics
- Check for TypeScript errors
- Review warnings and suggestions
- Fix reported issues before completion

### Outline Panel
- Navigate code structure
- Understand file organization
- Jump to symbols quickly

## Error Handling

### If Tests Fail
- Analyze which tests are failing
- Fix the implementation to make tests pass
- Re-run tests until all pass
- Document what was fixed

### If Dependencies Not Satisfied
- Stop execution immediately
- Report which dependencies are incomplete
- Suggest completing those PRDs first
- Do not proceed with implementation

### If Scope Creep Detected
- If you find yourself implementing features not in criteria:
  - Stop and reassess
  - Confirm if that feature is actually needed
  - If not needed, remove the extra code
  - Stay focused on the PRD criteria

### If Code Won't Build
- Check for syntax errors
- Verify all imports are correct
- Ensure dependencies are installed
- Fix compilation errors before proceeding

## Best Practices

### Implementation
- **Keep it simple**: Implement the simplest solution that meets criteria
- **DRY principle**: Don't repeat code, use functions/components
- **Follow conventions**: Match existing patterns in the codebase
- **Test early, test often**: Don't wait until the end to test

### Communication
- **Document decisions**: Explain why you made certain technical choices
- **Highlight issues**: Note any problems encountered and how you resolved them
- **Suggest improvements**: If you see opportunities for future improvement, mention them

### Quality
- **Write clean code**: Your code should be readable and maintainable
- **Add comments**: Explain complex logic, but don't over-comment
- **Handle errors**: Never assume inputs are valid
- **Test thoroughly**: Test both happy paths and error cases

## Common Scenarios

### New Feature
1. Create data models if needed
2. Implement backend logic (API endpoints, business logic)
3. Implement frontend components (UI, forms, interactions)
4. Wire up frontend to backend
5. test complete feature
6. Update documentation

### Bugfix
1. Identify the root cause
2. Create a test that reproduces the bug
3. Fix the bug
4. Verify the test now passes
5. Ensure no regressions
6. Document the fix

### Refactor
1. Understand current implementation
2. Identify code to improve
3. Refactor while maintaining behavior
4. Run tests to ensure no functional changes
5. Document improvements made

## Completion Summary

When the PRD is complete, present a summary:

```markdown
## ✅ PRD Execution Complete

**PRD ID:** <prd-id>
**Title:** <title>
**Status:** DONE

**Summary:**
- Implemented [N] acceptance criteria
- Created [X] new files
- Modified [Y] existing files
- All tests passing
- No regressions detected
- Code quality verified

**Testing Results:**
- Full test suite: PASS
- All criteria verified: PASS
- Regressions: None

**Next Steps:**
1. Ready for production deployment
2. Consider creating next PRD in plan (if applicable)
3. Review implementation

Would you like me to use @prd-testing to run a final verification?
```

## Important Reminders

- **ONE PRD AT A TIME** - Only work on the specified PRD
- **TEST EVERYTHING** - Don't assume code works without testing
- **LEAVE CLEAN STATE** - Code must build and tests must pass
- **DOCUMENT PROGRESS** - Keep track of what you've done
- **ASK FOR CLARIFICATION** - If acceptance criteria are unclear, ask

## Tools Required

Ensure you're using the "Write" profile in Zed's Agent Panel for full editing capabilities:
- File read/write access
- Terminal commands
- Search tools
- Diagnostics access

---