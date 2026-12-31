# Hand a long job to an agent

An agent that works alone for three hours will finish something. Whether it is the thing you wanted depends on what you wrote before it started, because there is no one to ask in hour two. Most bad long runs come from a goal with no definition of done, no budget, and no instruction for what to do when stuck.


It is written for any agent product and asserts nothing about how a particular one works; where a product's own setting matters, it tells the reader where to look.

## Working from a brief

Given the task in a few sentences, produce the complete handoff. Choose conservative budgets and checkpoints where none are given, and label them.

## Required Inputs

Ask for (if not already provided), else infer and label:
- The task and why it matters
- What a finished result is, and how you will check it
- Time and money you are willing to spend
- What the agent may read, change and never touch
- How it reaches you, and when you will next look

## Output Format

### Goal and done

The goal in one sentence. Done as three to five checks a person can verify in ten minutes. If it cannot be checked, it is not a definition of done.

### Budget

| Limit | Amount | At the limit |
|---|---|---|
| Time | [3 hours] | stop, report |
| Money or usage | [amount] | stop, report |
| Attempts at one step | [3] | stop, report what was tried |

### May and may not

Read, change and never-touch lists. No sending, paying, booking, posting or deleting; those come back as one approval request at the end.

### Checkpoints

| When | The agent stops and reports | It continues only if |
|---|---|---|
| After the plan, before work | the plan and the first step | [approved, or no reply needed for read-only work] |
| At half the budget | what is done, what is left, whether done is still reachable | the remaining work fits the budget |

### Stop and escalate

Stop when: the goal turns out to need something on the never-touch list; two sources disagree on a fact the result depends on; the same step has failed three times; anything asks for credentials or payment.

### Report format

What was done; what was not, and why; what was assumed; what was verified and how; what needs approval; files or links produced.

**Assumptions and gaps:** two to four bullets naming what could not be verified (or one line saying none).

## Quality Checks

- [ ] Done is checkable by a person in minutes
- [ ] Time, money and attempts each have a limit and an action at the limit
- [ ] There is a checkpoint before work starts and at half the budget
- [ ] Actions in the world are held for one approval
- [ ] The stop rules cover failure loops and requests for credentials
- [ ] The report separates verified from assumed

## Anti-Patterns

- [ ] Do not give a goal with no definition of done
- [ ] Do not let the agent decide its own budget
- [ ] Do not ask it to keep going until it works
- [ ] Do not allow it to act in the world mid-run
- [ ] Do not accept a report that lists effort and not results

---

By mohitagw15856, MIT license. Original: https://github.com/mohitagw15856/pm-claude-skills/tree/db6999368d1aa025b2eda4ffa1cf0ddc28be58fc/skills/long-task-handoff Changes: New title and "Use this when" line. Removed or changed parts that need other files, tools or skills.
