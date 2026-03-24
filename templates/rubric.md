# Evaluation Rubric

This rubric is used by the judge agent when evaluating mutations at tier 3 (visual/qualitative).

Customise these criteria for your project.

## Criteria

### 1. Correctness (weight: 3)
Does the output meet the basic requirements? Are there obvious errors, crashes, or broken invariants?

### 2. Quality improvement (weight: 3)
Is the output measurably better than the baseline on the dimensions that matter?

### 3. No regressions (weight: 2)
Has anything that was working before been broken or degraded?

### 4. Consistency (weight: 1)
Is the output consistent across different standard inputs, or is the improvement localised to one case?

### 5. Simplicity (weight: 1)
Is the code change simple and understandable, or does it add unnecessary complexity?

## Scoring

Score each criterion 1-10. Compute weighted average. KEEP if >= 6.0, REJECT otherwise.
