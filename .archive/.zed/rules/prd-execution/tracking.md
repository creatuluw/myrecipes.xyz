# PRD Tracking Rule

## Purpose
Track and log progress for PRDs by updating log files with current status, recording achievements and milestones, documenting issues and challenges, maintaining execution history, and providing visibility into PRD progress.

## When to Use
Throughout the PRD lifecycle to document progress:
- When PRD execution starts (mark as IN_PROGRESS)
- When significant progress is made
- When issues or blockers arise
- When PRD is completed (mark as DONE)
- When PRD fails (mark as FAILED)
- To check current status of a PRD
- After testing is complete

User will reference this rule like: `@prd-tracking [event] for PRD-20250115-143022`

## Prerequisites
Before using this rule, ensure:
1. PRD exists in `/prd/prd.json`
2. Log file exists at `/prd/logs/<prd-id>.md`
3. You have an event/action to log

## Event Types

### STARTED
PRD execution has begun.

User reference: `@prd-tracking STARTED for PRD-<id>`

**Event Data:**
- Started by: Agent or user
- Dependencies checked: true/false
- Dependencies met: true/false

### PROGRESS
Significant progress made.

User reference: `@prd-tracking PROGRESS for PRD-<id>`

**Event Data:**
- Achievement: description of progress
- Criteria completed: [list of criterion numbers]
- Files created: count
- Files modified: count

### ISSUE
Issue or blocker encountered.

User reference: `@prd-tracking ISSUE for PRD-<id>`

**Event Data:**
- Issue: description of issue
- Severity: Low/Medium/High/Critical
- Impact: how it affects progress
- Resolution: how resolved or "Pending"

### COMPLETED
PRD execution finished successfully.

User reference: `@prd-tracking COMPLETED for PRD-<id>`

**Event Data:**
- Test results: summary
- Files created: count
- Files modified: count
- Regressions: count

### FAILED
PRD execution could not be completed.

User reference: `@prd-tracking FAILED for PRD-<id>`

**Event Data:**
- Reason: why it failed
- Blockers: list of blocking issues
- Can retry: true/false

### PAUSED
PRD execution paused.

User reference: `@prd-tracking PAUSED for PRD-<id>`

**Event Data:**
- Reason: why paused
- Expected resume: ISO timestamp or null
- Current state: description of work in progress

### RESUMED
PRD execution resumed after pause.

User reference: `@prd-tracking RESUMED for PRD-<id>`

**Event Data:**
- Resumed by: Agent or user

### TESTED
Testing phase completed.

User reference: `@prd-tracking TESTED for PRD-<id>`

**Event Data:**
- Test results: summary
- Issues found: count
- Status: current status

### QUERY
Check current status without logging.

User reference: `@prd-tracking QUERY for PRD-<id>`

**Event Data:** (none)

## Step-by-Step Process

### Step 1: Load Current PRD Data

Read `/prd/prd.json` and find the PRD:
- Extract current status
- Get existing metadata
- Note last known state
- Check for any existing log entries

### Step 2: Load Current Log File

Read `/prd/logs/<prd-id>.md`:
- Parse existing sections
- Get current timeline entries
- Review existing achievements and issues
- Note last status change

### Step 3: Process Event Based on Type

#### Event Type: STARTED
Add to timeline:
```markdown
### Execution Started
- **Timestamp:** <ISO timestamp>
- **Event:** PRD execution has begun
- **Action:** Started implementing PRD
- **Status:** IN_PROGRESS
```

Update status changes:
```markdown
- IN_PROGRESS: <timestamp> - Execution started
```

#### Event Type: PROGRESS
Add to timeline:
```markdown
### Progress Update
- **Timestamp:** <ISO timestamp>
- **Event:** Progress milestone reached
- **Details:** [progress description]
- **Work Completed:** [what was accomplished]
```

Add to achievements:
```markdown
- [achievement description]
```

#### Event Type: ISSUE
Add to timeline:
```markdown
### Issue Encountered
- **Timestamp:** <ISO timestamp>
- **Event:** Issue or blocker identified
- **Issue:** [issue description]
- **Severity:** [Low/Medium/High/Critical]
- **Impact:** [how it affects progress]
- **Resolution:** [how it was resolved, or "Pending"]
```

Add to issues:
```markdown
- [issue description] (Severity: [severity])
```

#### Event Type: COMPLETED
Add to timeline:
```markdown
### Execution Completed
- **Timestamp:** <ISO timestamp>
- **Event:** PRD implementation completed successfully
- **Action:** All acceptance criteria implemented and tested
- **Test Results:** [summary of test results]
- **Status:** DONE
```

Update status changes:
```markdown
- DONE: <timestamp> - Completed successfully
```

Add to achievements:
```markdown
- PRD completed successfully
- All acceptance criteria implemented
- All tests passing
- Code quality verified
```

#### Event Type: FAILED
Add to timeline:
```markdown
### Execution Failed
- **Timestamp:** <ISO timestamp>
- **Event:** PRD execution could not be completed
- **Reason:** [failure reason]
- **Blockers:** [list of blocking issues]
- **Status:** FAILED
```

Update status changes:
```markdown
- FAILED: <timestamp> - Execution failed
```

Add to issues:
```markdown
- [failure reason] (Blocking)
```

#### Event Type: PAUSED
Add to timeline:
```markdown
### Execution Paused
- **Timestamp:** <ISO timestamp>
- **Event:** PRD execution paused
- **Reason:** [reason for pause]
- **Resume Date:** [expected resume date, if known]
- **Status:** PAUSED
```

Update status changes:
```markdown
- PAUSED: <timestamp> - Execution paused
```

#### Event Type: RESUMED
Add to timeline:
```markdown
### Execution Resumed
- **Timestamp:** <ISO timestamp>
- **Event:** PRD execution resumed after pause
- **Action:** Continuing implementation
- **Status:** IN_PROGRESS
```

Update status changes:
```markdown
- IN_PROGRESS: <timestamp> - Execution resumed
```

#### Event Type: TESTED
Add to timeline:
```markdown
### Testing Completed
- **Timestamp:** <ISO timestamp>
- **Event:** Testing phase completed
- **Test Results:** [summary]
- **Issues Found:** [count] issues
- **Status:** [current status]
```

#### Event Type: QUERY
Skip logging changes. Just return current status summary.

### Step 4: Update PRD Database

Update `/prd/prd.json` entry for this PRD:

```json
{
  "id": "<prd-id>",
  "status": "<new status>",
  "lastUpdated": "<ISO timestamp>",
  "passes": [boolean based on current state]
}
```

**Status Transitions:**
- TODO → IN_PROGRESS (when started)
- IN_PROGRESS → PAUSED (when paused)
- PAUSED → IN_PROGRESS (when resumed)
- IN_PROGRESS → DONE (when completed successfully)
- IN_PROGRESS → FAILED (when failed)
- FAILED → IN_PROGRESS (when retrying)

### Step 5: Save Updated Log File

Write updated content to `/prd/logs/<prd-id>.md`:
- Preserve existing structure
- Add new timeline entry
- Update status changes section
- Update achievements or issues as needed
- Maintain markdown formatting
- Ensure proper indentation

### Step 6: Generate Status Report

Create a current status summary:

```markdown
## Current Status Report

**PRD ID:** <prd-id>
**Title:** <title>
**Status:** <current status>
**Last Updated:** <ISO timestamp>

### Progress Summary
- Acceptance Criteria Total: [N]
- Acceptance Criteria Completed: [X]
- Percentage Complete: [X/N * 100]%

### Recent Activity
[Most recent timeline entries]

### Blockers
[Current blocking issues, if any]

### Next Steps
[What should be done next]
```

## Completion Summary

Present summary to user based on event type:

### Started Summary
```markdown
## 📊 PRD Execution Started

**PRD ID:** <prd-id>
**Title:** <title>
**Status:** IN_PROGRESS

**Progress:**
- Dependencies verified: [true/false]
- Ready to begin implementation

**Log Updated:** /prd/logs/<prd-id>.md

**Next Steps:**
Use @prd-execution to implement the PRD
```

### Progress Summary
```markdown
## 📈 Progress Update

**PRD ID:** <prd-id>
**Title:** <title>
**Status:** IN_PROGRESS

**Achievement:** [achievement description]
**Criteria Completed:** [count]
**Files Created:** [count]
**Files Modified:** [count]

**Log Updated:** /prd/logs/<prd-id>.md

**Next Steps:**
Continue implementation with @prd-execution
```

### Issue Summary
```markdown
## ⚠️ Issue Logged

**PRD ID:** <prd-id>
**Title:** <title>
**Status:** [current status]

**Issue:** [issue description]
**Severity:** [severity]
**Resolution:** [resolution or "Pending"]

**Log Updated:** /prd/logs/<prd-id>.md

**Next Steps:**
- Resolve the issue
- Use @prd-execution to continue
```

### Completed Summary
```markdown
## ✅ PRD Completed

**PRD ID:** <prd-id>
**Title:** <title>
**Status:** DONE

**Summary:**
- All acceptance criteria implemented
- All tests passing
- No regressions detected
- Code quality verified

**Database Updated:** /prd/prd.json
**Log Updated:** /prd/logs/<prd-id>.md

**Next Steps:**
- Ready for production deployment
- Consider next PRD in plan (if applicable)
```

### Failed Summary
```markdown
## ❌ PRD Failed

**PRD ID:** <prd-id>
**Title:** <title>
**Status:** FAILED

**Reason:** [failure reason]
**Blockers:** [list]

**Database Updated:** /prd/prd.json
**Log Updated:** /prd/logs/<prd-id>.md

**Next Steps:**
- Address blocking issues
- Retry with @prd-execution
```

## Error Handling

### If Log File Doesn't Exist
- Create log file with initial structure
- Use PRD data from database to populate initial metadata
- Then proceed with logging the event

### If PRD Not Found in Database
- Report error to user
- Check if PRD ID is correct
- Suggest running `@prd-creation` first
- Do not create log file

### If Status Transition Invalid
- Report invalid transition
- Explain why it's not allowed
- Do not update status
- Still log the event but note status issue

### If File Write Fails
- Report specific error
- Check file permissions
- Ensure directory exists
- Try again or suggest manual fix

## Best Practices

### Logging
- **Be specific**: Include detailed information in each log entry
- **Use timestamps**: Always include ISO timestamps
- **Document context**: Explain why events happened
- **Track blockers**: Clearly identify what's blocking progress
- **Celebrate achievements**: Log successes and milestones

### Status Management
- **Follow lifecycle**: Only use valid status transitions
- **Update consistently**: Always update both log and database
- **Be accurate**: Reflect actual state, not desired state
- **Track time**: Note when status changes occur

### Communication
- **Be transparent**: Don't hide issues or problems
- **Provide context**: Explain significance of events
- **Suggest actions**: Recommend next steps when logging issues
- **Summarize progress**: Give clear picture of overall state

## Log File Structure

The log file follows this structure:

```markdown
# PRD Log: <prd-id> - <title>

## Metadata
- **Created:** <ISO timestamp>
- **Interview ID:** <interview-id>
- **Type:** <type>
- **Status:** <current status>
- **Priority:** <priority>
- **Part of Plan:** <Yes/No>
- **Dependencies:** <list of dependencies>

## Timeline
[Chronological log entries]

### [Event Name]
- **Timestamp:** <ISO timestamp>
- **Event:** [description]
- **Action:** [what was done]
- **Status:** <status after event>

## Achievements
[Accomplishments and milestones]

## Issues
[Problems and challenges encountered]

## Status Changes
[Chronological list of status changes]
- <STATUS>: <timestamp> - [description]

## Execution History
[Summary of execution sessions]

## Notes
[Additional context and information]
```

## Using Zed's Tools

As you track progress, use Zed's built-in tools:

### File Search
- Find log files: `/prd/logs/<prd-id>.md`
- Locate PRD database: `/prd/prd.json`
- Find execution folders: `/prd/runs/<prd-id>/`

### File Edit
- Update log files with new entries
- Modify PRD database status
- Add achievements and issues

### Terminal
- Check file permissions if write fails
- Verify files exist with `ls` or `dir`
- Use git to track log changes

## Important Reminders

- **LOG EVERYTHING** - Keep detailed records of all PRD activity
- **BE ACCURATE** - Only log what actually happened
- **UPDATE BOTH** - Always update both log file and database
- **TRACK TIME** - Use timestamps to understand progress
- **DOCUMENT BLOCKERS** - Clearly identify what's blocking progress
- **CELEBRATE WINS** - Log achievements and milestones

## Example Usage

### Scenario 1: Starting a PRD
```
User: @prd-tracking STARTED for PRD-20250115-143022
Agent: Updates log and database, marks status as IN_PROGRESS
```

### Scenario 2: Making Progress
```
User: @prd-tracking PROGRESS for PRD-20250115-143022
Agent: Adds achievement to log, updates criteria completed count
```

### Scenario 3: Encountering Issues
```
User: @prd-tracking ISSUE for PRD-20250115-143022
Issue: Can't connect to database server
Severity: High
Resolution: Pending
Agent: Logs issue, updates status, suggests resolution
```

### Scenario 4: Completing a PRD
```
User: @prd-tracking COMPLETED for PRD-20250115-143022
Agent: Updates log with completion, marks status as DONE, celebrates achievement
```

## Next Steps After Tracking

Depending on the current status:
- **IN_PROGRESS**: Continue with `@prd-execution`
- **DONE**: Consider next PRD in plan or deployment
- **FAILED**: Address blockers and retry
- **PAUSED**: Resume when ready with `@prd-tracking RESUMED`

---

Ready to track PRD progress? Reference this rule with the event type and PRD ID!