<!-- membrick-skill-reference -->
# 7.2.2 Are the data consistent with the assumed process mean?

## Statistics > 7.2.2 Are the data consistent with the assumed process mean? > Are the data consistent with the assumed process mean? (part 1 of 2)

Are the data consistent with the assumed process mean?

### The testing of H_0 for a single population mean

Given a random sample of measurements, Y_1,..., Y_N, there are three types of questions regarding the true mean of the population that can be addressed with the sample data. They are:

- Does the true mean agree with a known standard or assumed mean?

- Is the true mean of the population less than a given standard?

- Is the true mean of the population at least as large as a given standard?

### Typical null hypotheses

The corresponding null hypotheses that test the true mean, μ, against the standard or assumed mean, μ_0, are:

- H_0: μ = μ_0

- H_0: μ ≤ μ_0

- H_0: μ ≥ μ_0

### Test statistic where the standard deviation is not known

The basic statistics for the test are the sample mean and the standard deviation. The form of the test statistic depends on whether the poulation standard deviation, σ, is known or is estimated from the data at hand. The more typical case is where the standard deviation must be estimated from the data, and the test statistic is

t = (Ȳ - μ_0)/(s/√(N)),

where the sample mean is

Ȳ = 1/N Σ_(i = 1)^N Y_i,

and the sample standard deviation is

s = √(1/(N - 1) Σ_(i = 1)^N (Y_i - Ȳ)^2),

with N - 1 degrees of freedom.

### Comparison with critical values

For a test at significance level α, where α is chosen to be small, typically 0.01, 0.05 or 0.10, the hypothesis associated with each case enumerated above is rejected if:

- t| ≥ t_(1 - α/2, N - 1)

- t ≥ t_(1 - α, N - 1)

- t ≤ t_(α, N - 1)

where t_(1 - α/2, N - 1) is the 1 - α/2 critical value from the t distribution with N - 1 degrees of freedom and similarly for cases (2) and (3). Critical values can be found in the t-table in Chapter 1.

### Test statistic where the standard deviation is known

If the standard deviation is known, the form of the test statistic is

z = (Ȳ - μ_0)/(σ/√(N)).

For case (1), the test statistic is compared with z_(1 - α/2), which is the 1 - α/2 critical value from the standard normal distribution, and similarly for cases (2) and (3).

### Caution

If the standard deviation is assumed known for the purpose of this test, this assumption should be checked by a test of hypothesis for the standard deviation.

### An illustrative example of the t-test

The following numbers are particle (contamination) counts for a sample of 10 semiconductor silicon wafers:

```
50  48  44  56  61  52  53  55  67  51
```

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc22.htm

## Statistics > 7.2.2 Are the data consistent with the assumed process mean? > Are the data consistent with the assumed process mean? (part 2 of 2)

The mean = 53.7 counts and the standard deviation = 6.567 counts.

### The test is two-sided

Over a long run the process average for wafer particle counts has been 50 counts per wafer, and on the basis of the sample, we want to test whether a change has occurred. The null hypothesis that the process mean is 50 counts is tested against the alternative hypothesis that the process mean is not equal to 50 counts. The purpose of the two-sided alternative is to rule out a possible process change in either direction.

### Critical values

For a significance level of α = 0.05, the chances of erroneously rejecting the null hypothesis when it is true are 5 % or less. (For a review of hypothesis testing basics, see Chapter 1).

Even though there is a history on this process, it has not been stable enough to justify the assumption that the standard deviation is known. Therefore, the appropriate test statistic is the t-statistic. Substituting the sample mean, sample standard deviation, and sample size into the formula for the test statistic gives a value of

t = 1.782,

with degrees of freedom N - 1 = 9. This value is tested against the critical value

t_(1 - 0.025, 9) = 2.262,

from the t-table where the critical value is found under the column labeled 0.975 for the probability of exceeding the critical value and in the row for 9 degrees of freedom. The critical value is based on α/2 instead of α because of the two-sided alternative (two-tailed test) which requires equal probabilities in each tail of the distribution that add to α.

### Conclusion

Because the value of the test statistic falls in the interval (-2.262, 2.262), we cannot reject the null hypothesis and, therefore, we may continue to assume the process mean is 50 counts.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc22.htm

## Statistics > 7.2.2 Are the data consistent with the assumed process mean? > Confidence interval approach

Confidence interval approach

### Testing using a confidence interval

The hypothesis test results in a "yes" or "no" answer. The null hypothesis is either rejected or not rejected. There is another way of testing a mean and that is by constructing a confidence interval about the true but unknown mean.

### General form of confidence intervals where the standard deviation is unknown

Tests of hypotheses that can be made from a single sample of data were discussed on the foregoing page. As with null hypotheses, confidence intervals can be two-sided or one-sided, depending on the question at hand. The general form of confidence intervals, for the three cases discussed earlier, where the standard deviation is unknown are:

- Two-sided confidence interval for μ:

- Ȳ + s/√(N) t_(α/2, N - 1) ≤ μ ≤ Ȳ + s/√(N) t_(1 - α/2, N - 1),

- Lower one-sided confidence interval for μ:

- μ ≥ Ȳ + s/√(N) t_(α, N - 1),

- Upper one-sided confidence interval for μ:

- μ ≤ Ȳ + s/√(N) t_(1 - α, N - 1),

where t_(α/2, N - 1) is the α/2 critical value from the t distribution with N - 1 degrees of freedom and similarly for cases (2) and (3). Critical values can be found in the t table in Chapter 1.

### Confidence level

The confidence intervals are constructed so that the probability of the interval containing the mean is 1 - α. Such intervals are referred to as 100(1 - α) % confidence intervals.

### A 95 % confidence interval for the example

The corresponding confidence interval for the test of hypothesis example on the foregoing page is shown below. A 95 % confidence interval for the population mean of particle counts per wafer is given by

Ȳ + s/√(N) (t_(0.025, 9)) ≤ μ ≤ Ȳ + s/√(N) (t_(0.975, 9)); 53.7 + 6.567/√(10) (-2.262) ≤ μ ≤ 53.7 + 6.567/√(10) (2.262); 49.0 ≤ μ ≤ 58.4.

### Interpretation

The 95 % confidence interval includes the null hypothesis if, and only if, it would be accepted at the 5 % level. This interval includes the null hypothesis of 50 counts so we cannot reject the hypothesis that the process mean for particle counts is 50. The confidence interval includes all null hypothesis values for the population mean that would be accepted by an hypothesis test at the 5 % significance level. This assumes, of course, a two-sided alternative.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc221.htm

## Statistics > 7.2.2 Are the data consistent with the assumed process mean? > Sample sizes required (part 1 of 2)

Sample sizes required

Perhaps one of the most frequent questions asked of a statistician is,

"How many measurements should be included in the sample?"

Unfortunately, there is no correct answer without additional information (or assumptions). The sample size required for an experiment designed to investigate the behavior of an unknown population mean will be influenced by the following:

- value selected for α, the risk of rejecting a true hypothesis,

- value of β, the risk of accepting a false null hypothesis when a particular value of the alternative hypothesis is true,

- value of the population standard deviation.

For example, suppose that we wish to estimate the average daily yield, μ, of a chemical process by the mean of a sample, Y_1,..., Y_N, such that the error of estimation is less than δ with a probability of 95 %. This means that a 95 % confidence interval centered at the sample mean should be

Ȳ - δ ≤ μ ≤ Ȳ + δ,

and if the standard deviation is known,

δ = σ/√(N) z_(1 - 0.025).

The critical value from the normal distribution for 1 - α /2 = 0.975 is 1.96. Therefore,

N ≥ (1.96/δ)^2 σ^2.

### Limitation and interpretation

A restriction is that the standard deviation must be known. Lacking an exact value for the standard deviation requires some accommodation, perhaps the best estimate available from a previous experiment.

### Controlling the risk of accepting a false hypothesis

To control the risk of accepting a false hypothesis, we set not only α, the probability of rejecting the null hypothesis when it is true, but also β, the probability of accepting the null hypothesis when in fact the population mean is μ + δ where δ is the difference or shift we want to detect.

### Standard deviation assumed to be known

The minimum sample size, N, is shown below for two- and one-sided tests of hypotheses with σ assumed to be known.

N = (z_(1 - α/2) + z_(1 - β))^2 (σ/δ)^2 → two - sided test; N = (z_(1 - α) + z_(1 - β))^2 (σ/δ)^2 → one - sided test

The quantities z_(1 - α/2) and z_(1 - β) are critical values from the normal distribution.

Note that it is usual to state the shift, δ, in units of the standard deviation, thereby simplifying the calculation.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc222.htm

## Statistics > 7.2.2 Are the data consistent with the assumed process mean? > Sample sizes required (part 2 of 2)

### Example where the shift is stated in terms of the standard deviation

For a one-sided hypothesis test where we wish to detect an increase in the population mean of one standard deviation, the following information is required: α, the significance level of the test, and β, the probability of failing to detect a shift of one standard deviation. For a test with α = 0.05 and β = 0.10, the minimum sample size required for the test is

N = (1.645 + 1.282)^2 = 8.567 ≈ 9.

The procedures for computing sample sizes when the standard deviation is not known are similar to, but more complex, than when the standard deviation is known. The formulation depends on the t distribution where the minimum sample size is given by

N = (t_(1 - α/2) + t_(1 - β))^2 (s/δ)^2 → two - sided test; N = (t_(1 - α) + t_(1 - β))^2 (s/δ)^2 → one - sided test

The drawback is that critical values of the t distribution depend on known degrees of freedom, which in turn depend upon the sample size which we are trying to estimate.

### Iterate on the initial estimate using critical values from the t table

Therefore, the best procedure is to start with an intial estimate based on a sample standard deviation and iterate. Take the example discussed above where the the minimum sample size is computed to be N = 9. This estimate is low. Now use the formula above with degrees of freedom N - 1 = 8 which gives a second estimate of

N = (1.860 + 1.397)^2 = 10.6 ≈ 11.

It is possible to apply another iteration using degrees of freedom 10, but in practice one iteration is usually sufficient. For the purpose of this example, results have been rounded to the closest integer; however, computer programs for finding critical values from the t distribution allow non-integer degrees of freedom.

### Table showing minimum sample sizes for a two-sided test

The table below gives sample sizes for a two-sided test of hypothesis that the mean is a given value, with the shift to be detected a multiple of the standard deviation. For a one-sided test at significance level α, look under the value of 2α in column 1. Note that this table is based on the normal approximation (i.e., the standard deviation is known).

Sample Size Table for Two-Sided Tests

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc222.htm
