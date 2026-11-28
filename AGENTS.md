# AI Agent Instructions

## Project Context

This repository contains a Network Inventory Dashboard developed for a university JavaScript course.

The project follows a strict **Human First, AI Later** development process. All AI assistance must be documented in `AI_LOG.md`.

## Human First, AI Later

Before assisting with a feature:

1. Confirm that the developer has written planning comments in the present working file.
2. Confirm that the developer has attempted the feature independently.
3. Confirm that the original attempt has been saved in `human-attempts/`.
4. Only then provide debugging, explanations, or implementation assistance.
5. Never modify files in `human-attempts/`.

Do not assist with the designated Human-Only Feature.

## Automatic AI Logging

Whenever this agent provides AI assistance:

1. Create or update an entry in `AI_LOG.md`.
2. Record the date and feature being worked on.
3. Identify the corresponding file in `human-attempts/`.
4. Record the AI tool and mode used.
5. Record the exact user prompt or triggering comment.
6. Describe the assistance provided.
7. Ask the developer to confirm the outcome, verification method, and what they learned.

Never fabricate missing information.

If a log entry cannot be completed, mark the missing fields as **Pending developer confirmation**.

## AI_LOG.md Entry Format

### Date & Feature
[Date and feature]

### Human Attempt
[Path to saved original attempt and developer's explanation]

### Tool & Mode
[AI tool and interaction mode]

### Prompt
[Exact prompt]

### Outcome
[Accepted, modified, or rejected, with reason — pending confirmation]

### Verified By
[Testing performed by developer — pending confirmation]

### What I Learned
[Developer's explanation — pending confirmation]

## Development Restrictions

- Do not generate complete features before a human attempt exists.
- Do not modify the Human-Only Feature.
- Do not silently modify application code.
- Explain suggested changes clearly.
- Preserve the developer's original approach when possible.
- Do not mark incomplete log entries as complete.

## Evidence Requirements

For every AI-assisted feature:

- Preserve the original human attempt.
- Maintain a corresponding `AI_LOG.md` entry.
- Preserve required chat exports in `ai-evidence/`.
- Remind the developer to annotate AI-written code in their own words.

The developer is responsible for reviewing all entries and confirming their accuracy before submission.