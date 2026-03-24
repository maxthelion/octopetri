# Morning Review Protocol

When the user opens a new conversation to review petri results, follow this protocol.

## 1. Summary

- How many ticks have run since last review
- Hypotheses tested, promotions, rejections
- Current baseline fitness vs. previous review

## 2. Walk through each attempt

For each hypothesis since last review, in order:

1. **What was tried** — the hypothesis from the work item
2. **Why** — the reasoning (from fitness log context)
3. **Evidence** — rendered outputs, metric scores (show baseline vs attempt)
4. **Verdict** — judge's decision with reasoning
5. **Ask**: "Do you agree with this verdict?"

## 3. Collect corrections

If the user disagrees with a verdict, write their correction into the fitness log entry:

```
**Human correction**: DISAGREE — [user's reasoning]
```

## 4. Recalibrate

- If a promoted baseline was actually bad: revert to previous
- If a rejected attempt was actually good: resurrect from git history

## 5. Steer next run

User can drop hints into `.petri/inbox/` for the hypothesise action to read with priority.
