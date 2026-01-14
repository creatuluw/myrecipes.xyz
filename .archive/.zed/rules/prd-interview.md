# PRD Interview Rule

This rule implements PRD Interview process documented at:
**[.opencode/skill/prd-interview/SKILL.md](../../.opencode/skill/prd-interview/SKILL.md)**

## What I Do

I conduct a structured 9-question interview to gather comprehensive requirements for new work.

## Usage

Starting any new development work:
- New Project
- New Feature
- Refactor
- Bugfix

Use: **@prd-interview I need to [description of work]**

## Interview Process

Follow the exact same steps documented in the canonical OpenCode skill:
1. Ask 9 questions one-by-one
2. Present detailed recap
3. Request user approval
4. Return structured JSON data

## Questions Summary

1. **Work Type** - What type of work? (New Project, New Feature, Refactor, Bugfix, Other)
2. **Title** - Short, descriptive title (<10 words)
3. **Description** - Detailed explanation of what needs to be done
4. **Acceptance Criteria** - List specific, testable conditions
5. **Priority** - 1 (Highest) to 5 (Lowest)
6. **Dependencies** - Other work or systems this depends on
7. **Technologies** - Programming languages, frameworks, APIs, tools
8. **Constraints** - Risks, limitations, special considerations
9. **Notes** - Additional context or helpful information

## Reference

For complete implementation details, see:
- [.opencode/skill/prd-interview/SKILL.md](../../.opencode/skill/prd-interview/SKILL.md)
- [.opencode/prompts/build.md](../../.opencode/prompts/build.md) - Workflow 2

## Next Steps

After interview completes and is approved:
- If single PRD: Use **@prd-create**
- If large ask: Use **@prd-planning** then **@prd-create**
