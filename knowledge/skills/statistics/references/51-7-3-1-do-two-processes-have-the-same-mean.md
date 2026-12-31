<!-- membrick-skill-reference -->
# 7.3.1 Do two processes have the same mean?

## Statistics > 7.3.1 Do two processes have the same mean? > Do two processes have the same mean? (part 1 of 3)

### Testing hypotheses related to the means of two processes

Given two random samples of measurements,

Y_1,..., Y_N and Z_1,..., Z_N

from two independent processes (the Y values are sampled from process 1 and the Z values are sampled from process 2), there are three types of questions regarding the true means of the processes that are often asked. They are:

- Are the means from the two processes the same?

- Is the mean of process 1 less than or equal to the mean of process 2?

- Is the mean of process 1 greater than or equal to the mean of process 2?

### Typical null hypotheses

The corresponding null hypotheses that test the true mean of the first process, μ_1, against the true mean of the second process, μ_2, are:

- H_0: μ_1 = μ_2

- H_0: μ_1 ≤ μ_2

- H_0: μ_1 ≥ μ_2

Note that as previously discussed, our choice of which null hypothesis to use is typically made based on one of the following considerations:

- When we are hoping to prove something new with the sample data, we make that the alternative hypothesis, whenever possible.

- When we want to continue to assume a reasonable or traditional hypothesis still applies, unless very strong contradictory evidence is present, we make that the null hypothesis, whenever possible.

### Basic statistics from the two processes

The basic statistics for the test are the sample means

Ȳ = 1/N_1 Σ_(i = 1)^N_1 Y_i, Z̄ = 1/N_2 Σ_(i = 1)^N_2 Z_i

and the sample standard deviations

s_1 = √((Σ_(i = 1)^N_1 (Y_i - Ȳ)^2)/(N_1 - 1))

s_2 = √((Σ_(i = 1)^N_2 (Z_i - Z̄)^2)/(N_2 - 1))

with degrees of freedom ν_1 = N_1 - 1 and ν_2 = N_2 - 1 respectively.

### Form of the test statistic where the two processes have equivalent standard deviations

If the standard deviations from the two processes are equivalent, and this should be tested before this assumption is made, the test statistic is

t = (Ȳ - Z̄)/(s √(1/N_1 + 1/N_2)),

where the pooled standard deviation is estimated as

s = √(((N_1 - 1) s_1^2 + (N_2 - 1) s_2^2)/() (N_1 - 1) + (N_2 - 1)),

with degrees of freedom ν = N_1 + N_2 - 2.

If it cannot be assumed that the standard deviations from the two processes are equivalent, the test statistic is

t = (Ȳ - Z̄)/() √((s_1^2)/N_1 + (s_2^2)/N_2).

The degrees of freedom are not known exactly but can be estimated using the Welch-Satterthwaite approximation

ν = (((s_1^2)/N_1 + (s_2^2)/N_2)^2)/() (s_1^4)/(N_1^2(N_1 - 1)) + (s_2^4)/(N_2^2(N_2 - 1)).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section3/prc31.htm

## Statistics > 7.3.1 Do two processes have the same mean? > Do two processes have the same mean? (part 2 of 3)

### Test strategies

The strategy for testing the hypotheses under (1), (2) or (3) above is to calculate the appropriate t statistic from one of the formulas above, and then perform a test at significance level α, where α is chosen to be small, typically .01, .05 or .10. The hypothesis associated with each case enumerated above is rejected if:

- t| ≥ t_(1 - α/2, ν)

- t ≥ t_(1 - α, ν)

- t ≤ t_(α, ν)

### Explanation of critical values

The critical values from the t table depend on the significance level and the degrees of freedom in the standard deviation. For hypothesis (1), t_(1 - α/2, ν) is the 1 - α/2 critical value from the t table with ν degrees of freedom and similarly for hypotheses (2) and (3).

### Example of unequal number of data points

A new procedure (process 2) to assemble a device is introduced and tested for possible improvement in time of assembly. The question being addressed is whether the mean, μ_2, of the new assembly process is smaller than the mean, μ_1, for the old assembly process (process 1). We choose to test hypothesis (2) in the hope that we will reject this null hypothesis and thereby feel we have a strong degree of confidence that the new process is an improvement worth implementing. Data (in minutes required to assemble a device) for both the new and old processes are listed below along with their relevant statistics.

```
        Device    Process 1 (Old)  Process 2 (New)

           1            32            36
           2            37            31
           3            35            30
           4            28            31
           5            41            34
           6            44            36
           7            35            29
           8            31            32
           9            34            31
          10            38
          11            42


Mean                36.0909        32.2222
Standard deviation   4.9082         2.5386
No. measurements         11              9
Degrees freedom          10              8
```

### Computation of the test statistic

From this table we generate the test statistic

t = (Ȳ - Z̄)/√(s_1^2/N_1 + s_2^2/N_2) = (36.0909 - 32.2222)/√(4.9082^2 / 11 + 2.5386^2 / 9) = 2.2694,

with the degrees of freedom approximated by

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section3/prc31.htm

## Statistics > 7.3.1 Do two processes have the same mean? > Do two processes have the same mean? (part 3 of 3)

ν = ((s_1^2 / N_1 + s_2^2 / N_2)^2)/() s_1^4 / (N_1^2(N_1 - 1)) + s_2^4 / (N_2^2(N_2 - 1)) = ((4.9082^2 / 11 + 2.5386^2 / 9)^2)/() 4.9082^4 / 1210 + 2.5386^4 /648 = 15.5.

### Decision process

For a one-sided test at the 5 % significance level, go to the t table for 0.95 signficance level, and look up the critical value for degrees of freedom ν = 16. The critical value is 1.746. Thus, hypothesis (2) is rejected because the test statistic (t = 2.269) is greater than 1.746 and, therefore, we conclude that process 2 has improved assembly time (smaller mean) over process 1.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section3/prc31.htm

## Statistics > 7.3.1 Do two processes have the same mean? > Analysis of paired observations

Analysis of paired observations

### Definition of paired comparisons

Given two random samples,

Y_1,..., Y_N and Z_1,..., Z_N

from two populations, the data are said to be paired if the i-th measurement on the first sample is naturally paired with the i-th measurement on the second sample. For example, if N supposedly identical products are chosen from a production line, and each one, in turn, is tested with first one measuring device and then with a second measuring device, it is possible to decide whether the measuring devices are compatible; i.e., whether there is a difference between the two measurement systems. Similarly, if "before" and "after" measurements are made with the same device on N objects, it is possible to decide if there is a difference between "before" and "after"; for example, whether a cleaning process changes an important characteristic of an object. Each "before" measurement is paired with the corresponding "after" measurement, and the differences,

d_i = Y_i - Z_i (i = 1,..., N),

are calculated.

### Basic statistics for the test

The mean and standard deviation for the differences are calculated as

d̄ = 1/N Σ_(i = 1)^N d_i

and

s_d = √(1/(N - 1) Σ_(i = 1)^N (d_i - d̄)^2)

with ν = N - 1 degrees of freedom.

### Test statistic based on the t distribution

The paired-sample t test is used to test for the difference of two means before and after a treatment. The test statistic is:

t = (d̄)/(s_d / √(N)).

The hypotheses described on the foregoing page are rejected if:

- t| ≥ t_(1 - α/2, ν)

- t ≥ t_(1 - α, ν)

- t ≤ t_(α, ν)

where for hypothesis (1), t_(1 - α/2, ν) is the 1 - α/2 critical value from the t distribution with ν degrees of freedom and similarly for cases (2) and (3). Critical values can be found in the t table in Chapter 1.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section3/prc311.htm

## Statistics > 7.3.1 Do two processes have the same mean? > Confidence intervals for differences between means

Confidence intervals for differences between means

### Definition of confidence interval for difference between population means

Given two random samples,

Y_1,..., Y_N and Z_1,..., Z_N

from two populations, two-sided confidence intervals with 100(1 - α) % coverage for the difference between the unknown population means, μ_1 and μ_2, are shown in the table below. Relevant statistics for paired observations and for unpaired observations are shown elsewhere.

Two-sided confidence intervals with 100(1 - α) % coverage for μ_1 - μ_2:

Paired observations

μ_1 - μ_2 (where σ_1 = σ_2)

d̄ ± t_(1 - α/2, N - 1) s_d/√(N)

Unpaired observations

μ_1 - μ_2 (where σ_1 = σ_2)

Ȳ - Z̄ ± t_(1 - α/2, N_1 + N_2 - 2) s √(1/N_1 + 1/N_2)

μ_1 - μ_2 (where σ_1 ≠ σ_2)

Ȳ - Z̄ ± t_(1 - α/2, N_1 + N_2 - 2) √((s_1^2)/N_1 + (s_2^2)/N_2)

### Interpretation of confidence interval

One interpretation of the confidence interval for means is that if zero is contained within the confidence interval, the two population means are equivalent.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section3/prc312.htm
