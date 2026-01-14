# PRD Interview Rule

## Purpose
Conduct a structured 9-question interview to gather comprehensive requirements for new work.

## When to Use
When you want to start new work: New Project, New Feature, Refactor, Bugfix, or Other.

User will reference this rule like: `@prd-interview I need to add user authentication`

## Interview Questions

Ask these questions **one by one**, waiting for each answer before proceeding.

### Question 1: Work Type
**What type of work is this?**
- Options: New Project, New Feature, Refactor, Bugfix, Other
- If "New Project": Explain this is for creating an entirely new application or system from scratch
- If "Other": Ask for clarification

### Question 2: Title
**What is a short, descriptive title for this work?**
- Keep it under 10 words
- Should be concise and clear

### Question 3: Detailed Description
**Provide a detailed description of what needs to be done.**
- Explain the problem or opportunity
- Describe the desired outcome
- Include any relevant context

### Question 4: Acceptance Criteria
**What are the acceptance criteria?**
- List specific, testable conditions that define success
- Ask "Any more?" until user indicates they're done
- Criteria should be clear and measurable

### Question 5: Priority Level
**What is the priority level?**
- Options: 1 (Highest), 2 (High), 3 (Medium), 4 (Low), 5 (Lowest)

### Question 6: Dependencies
**Are there any dependencies on other work or systems?**
- If yes: List them
- If no: Proceed

### Question 7: Technologies
**What technologies, frameworks, or tools are involved?**
- List programming languages, libraries, APIs, etc.

### Question 8: Constraints
**Are there any constraints, risks, or special considerations?**
- If yes: Explain
- If no: Proceed

### Question 9: Additional Notes
**Any additional notes or context that would be helpful?**
- If yes: Capture them
- If no: Proceed

## After Interview

### Present Recap

Provide a detailed summary:

```
## WORK RECAP

**Type:** [Type from Q1]
**Title:** [Title from Q2]
**Priority:** [Priority from Q5]

**Description:**
[Description from Q3]

**Acceptance Criteria:**
- [Criterion 1]
- [Criterion 2]
- [Criterion 3]
...

**Dependencies:**
[Dependencies from Q6 or "None"]

**Technologies:**
[Tech from Q7]

**Constraints & Notes:**
[Info from Q8-9 or "None"]
```

### Request Approval

```
**DO YOU APPROVE CREATING THIS PRD?**
Type "yes" to proceed, or "no" to cancel.
```

Wait for user response.

- If user says "no": Stop and inform them they can restart anytime
- If user says "yes": Suggest using `@prd-planning` if it's a large ask, otherwise use `@prd-creation`

## Big Ask Detection

Before suggesting next step, check if this is a "big ask":

**Indicators (if ANY are true):**
- Type is "New Project"
- 10+ acceptance criteria
- Description is >500 words
- Multiple independent features mentioned
- High complexity noted in constraints/notes

If it's a big ask, suggest:
```
Based on your requirements, this appears to be a large piece of work. Would you like me to use @prd-planning to break this down into multiple well-sized PRDs? (yes/no)
```

## Important Notes

- **Ask questions one at a time** - don't overwhelm the user
- **Wait for approval** - never proceed without user confirmation
- **Be thorough** - ensure you capture all necessary information
- **Stay flexible** - adapt to the user's communication style
- **Document everything** - keep clear records of all responses

## Next Steps

After approval and interview completion:
- If big ask: Suggest `@prd-planning`
- If small ask: Suggest `@prd-creation`

---