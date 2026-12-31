<!-- membrick-skill-reference -->
# Statistics: the short guide

## Statistics > Statistics: the short guide > Which test should I use?

Start with what you want to compare, then with the kind of data.

- One average against a target value: one-sample t-test (section 7.2.2).

- The averages of two separate groups: two-sample t-test, 7.3.1. Use the version for unequal spread (Welch) unless you know the spread is the same.

- Two measurements on the same people or parts, such as before and after: paired t-test, which looks at the differences.

- The averages of three or more groups: analysis of variance (ANOVA), 7.4.3. If it finds a difference, a multiple comparison (7.4.7) shows which groups differ.

- Two percentages or defect rates: test of two proportions, 7.3.3.

- Counts in categories: chi-square test.

- The spread of two groups: F-test, 7.3.2. Levene’s test copes better with data that is not bell-shaped.

- Small samples that are clearly not bell-shaped: rank tests, such as Mann-Whitney for two groups and Kruskal-Wallis for more.

- How two measured things move together: correlation and a scatter plot first, then a fitted line.

Related words: which statistical test to use, compare two groups, choose a test, t-test, ANOVA, chi-square, before and after, A/B test, mean, average

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://knowledge.rooagi.com/statistics/guide/

## Statistics > Statistics: the short guide > What a p-value and a confidence interval tell you

A p-value answers one narrow question: if there were no real difference, how often would chance alone give a result at least this large? A small p-value (often below 0.05) means chance is a poor explanation.

- It is not the chance that your idea is true, and it does not say how large or useful the difference is.

- A confidence interval is often more useful. It gives a range of plausible values, so you see the size and the doubt together.

- Not significant does not mean no difference. The sample may be too small.

- If you try twenty tests, about one will fall below 0.05 by luck. Decide on the test before you look.

Related words: what does p-value mean, statistically significant, significance level, 0.05, confidence interval, null hypothesis, hypothesis test, chance

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://knowledge.rooagi.com/statistics/guide/

## Statistics > Statistics: the short guide > How many measurements do I need?

The sample size depends on four things: how small a difference you want to notice, how much the data varies, how often you accept a false alarm (alpha), and how often you accept missing a real difference (beta).

- Half the difference needs about four times the sample.

- More variation needs a larger sample. A small trial run gives you a first estimate of it.

- For averages see 7.2.2.2, and for percentages 7.2.4.2.

- Decide the number before you collect data, and do not stop early because the result looks good.

Related words: sample size, how many samples, how many people to survey, power, enough data

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://knowledge.rooagi.com/statistics/guide/

## Statistics > Statistics: the short guide > Look at the data first

Draw the data before you calculate anything. Section 1.3 explains each kind of plot.

- Histogram: the shape, the center and the spread.

- Box plot: compare groups side by side and spot outliers.

- Scatter plot: how two things move together.

- Run sequence plot: whether something drifts over time.

- Normal probability plot: whether the data is roughly bell-shaped, which many tests assume.

- An outlier deserves an explanation. Remove it only if you know it is a mistake, and say that you did.

Related words: explore data, which chart, histogram, outlier, normal distribution, bell curve, check assumptions, plot

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://knowledge.rooagi.com/statistics/guide/

## Statistics > Statistics: the short guide > Planning an experiment

A good plan for an experiment with many factors answers the question with few runs. Chapter 5 covers this.

- Change several things in a planned pattern instead of one at a time. Otherwise you miss how they work together (interactions).

- Randomize the order, so that a slow drift does not look like an effect.

- Repeat some runs to learn how large the random noise is.

- Put runs that share a batch, a day or a machine in the same block.

- With many factors, start with a small screening design to find the few that matter, then study those closely.

Related words: how to plan an experiment, many factors, design of experiments, DOE, factorial, randomize, control group, screening, interaction, blocking

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://knowledge.rooagi.com/statistics/guide/
