<!-- membrick-skill-reference -->
# 7.3.2 Do two processes have the same standard deviation?

## Statistics > 7.3.2 Do two processes have the same standard deviation? > Do two processes have the same standard deviation? (part 1 of 3)

Do two processes have the same standard deviation?

### Testing hypotheses related to standard deviations from two processes

Given two random samples of measurements,

Y_1,..., Y_N and Z_1,..., Z_N

from two independent processes, there are three types of questions regarding the true standard deviations of the processes that can be addressed with the sample data. They are:

- Are the standard deviations from the two processes the same?

- Is the standard deviation of one process less than the standard deviation of the other process?

- Is the standard deviation of one process greater than the standard deviation of the other process?

### Typical null hypotheses

The corresponding null hypotheses that test the true standard deviation of the first process, σ_1, against the true standard deviation of the second process, σ_2 are:

- H_0: σ_1 = σ_2

- H_0: σ_1 ≤ σ_2

- H_0: σ_1 ≥ σ_2

### Basic statistics from the two processes

The basic statistics for the test are the sample variances

s_1^2 = 1/(N_1 - 1) Σ_(i = 1)^N_1 (Y_i - Ȳ)^2

s_2^2 = 1/(N_2 - 1) Σ_(i = 1)^N_2 (Z_i - Z̄)^2

and degrees of freedom ν_1 = N_1 - 1 and ν_2 = N_2 - 1, respectively.

### Form of the test statistic

The test statistic is

F = (s_1^2)/(s_2^2).

### Test strategies

The strategy for testing the hypotheses under (1), (2) or (3) above is to calculate the F statistic from the formula above, and then perform a test at significance level α, where α is chosen to be small, typically 0.01, 0.05 or 0.10. The hypothesis associated with each case enumerated above is rejected if:

1. F ≤ 1/(F_(α/2, ν_2, ν_1)) or F ≥ F_(α/2, ν_1, ν_2); 2. F ≥ F_(α, ν_1, ν_2); 3. F ≤ 1/(F_(α, ν_2, ν_1))

### Explanation of critical values

The critical values from the F table depend on the significance level and the degrees of freedom in the standard deviations from the two processes. For hypothesis (1):

- F_(α/2, ν_2, ν_1) is the upper critical value from the F table with

- ν_2 = N_2 - 1 degrees of freedom for the numerator and

- ν_1 = N_1 - 1 degrees of freedom for the denominator,

and

- F_(α/2, ν_1, ν_2) is the upper critical value from the F table with

- ν_1 = N_1 - 1 degrees of freedom for the numerator and

- ν_2 = N_2 - 1 degrees of freedom for the denominator.

### Caution on looking up critical values

The F distribution has the property that

F_(1 - α/2, ν_1, ν_2) = 1/(F_(α/2, ν_2, ν_1)),

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section3/prc32.htm

## Statistics > 7.3.2 Do two processes have the same standard deviation? > Do two processes have the same standard deviation? (part 2 of 3)

which means that only upper critical values are required for two-sided tests. However, note that the degrees of freedom are interchanged in the ratio. For example, for a two-sided test at significance level 0.05, go to the F table labeled "2.5 % significance level".

- For F_(α/2, ν_2, ν_1), reverse the order of the degrees of freedom; i.e., look across the top of the table for ν_2 = N_2 - 1 and down the table for ν_1 = N_1 - 1

- For F_(α/2, ν_1, ν_2), look across the top of the table for ν_1 = N_1 - 1 and down the table for ν_2 = N_2 - 1

Critical values for cases (2) and (3) are defined similarly, except that the critical values for the one-sided tests are based on α rather than on α/2.

### Two-sided confidence interval

The two-sided confidence interval for the ratio of the two unknown variances (squares of the standard deviations) is shown below.

Two-sided confidence interval with 100(1 - α) % coverage for:

(σ_1^2)/(σ_2^2)

1/(F_(α/2, N_1 - 1, N_2 - 1)) ((s_1^2)/(s_2^2)), F_(α/2, N_2 - 1, N_1 - 1) ((s_1^2)/(s_2^2))

One interpretation of the confidence interval is that if the quantity "one" is contained within the interval, the standard deviations are equivalent.

### Example of unequal number of data points

A new procedure to assemble a device is introduced and tested for possible improvement in time of assembly. The question being addressed is whether the standard deviation, σ_2, of the new assembly process is better (i.e., smaller) than the standard deviation, σ_1, for the old assembly process. Therefore, we test the null hypothesis that σ_1 ≤ σ_2. We form the hypothesis in this way because we hope to reject it, and therefore accept the alternative that σ_2 is less than σ_1. This is hypothesis (2). Data (in minutes required to assemble a device) for both the old and new processes are listed on an earlier page. Relevant statistics are shown below:

```
                  Process 1             Process 2

Mean                36.0909               32.2222
Standard deviation   4.9082                2.5386
No. measurements         11                     9
Degrees freedom          10                     8
```

### Computation of the test statistic

From this table we generate the test statistic

F = (s_1^2)/(s_2^2) = (4.9082/2.5386)^2 = 3.74.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section3/prc32.htm

## Statistics > 7.3.2 Do two processes have the same standard deviation? > Do two processes have the same standard deviation? (part 3 of 3)

### Decision process

For a test at the 5 % significance level, go to the F table for 5 % signficance level, and look up the critical value for numerator degrees of freedom ν_1 = N_1 - 1 = 10 and denominator degrees of freedom ν_2 = N_2 - 1 = 8. The critical value is 3.35. Thus, hypothesis (2) can be rejected because the test statistic (F = 3.74) is greater than 3.35. Therefore, we accept the alternative hypothesis that process 2 has better precision (smaller standard deviation) than process 1.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section3/prc32.htm
