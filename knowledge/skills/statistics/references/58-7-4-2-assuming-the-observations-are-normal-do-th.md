<!-- membrick-skill-reference -->
# 7.4.2 Assuming the observations are normal, do the processes have the same variance?

## Statistics > 7.4.2 Assuming the observations are normal, do the processes have the same variance? > Assuming the observations are normal, do the processes have the same variance? (part 1 of 2)

Assuming the observations are normal, do the processes have the same variance?

### Before comparing means, test whether the variances are equal

Techniques for comparing means of normal populations generally assume the populations have the same variance. Before using these ANOVA techniques, it is advisable to test whether this assumption of homogeneity of variance is reasonable. The following procedure is widely used for this purpose.

Bartlett's Test for Homogeneity of Variances

### Null hypothesis

Bartlett's test is a commonly used test for equal variances. Let's examine the null and alternative hypotheses,

H_0: σ_1^2 = σ_2^2 =... = σ_k^2

and

H_a: σ_i^2 are not all equal.

### Test statistic

Assume we have samples of size n_i from the i-th population, i = 1, 2,..., k, and the usual variance estimates from each sample:

s_1^2, s_2^2,..., s_k^2,

where

s_i^2 = (Σ_(j = 1)^n_i (x_ij - x̄_(i ·))^2)/(n_i - 1).

Now introduce the following notation: ν_i = n_i - 1 (the ν_i are the degrees of freedom) and

ν = Σ_(i = 1)^k ν_i

s^2 = (Σ_(i = 1)^k ν_i s_i^2)/ν.

The Bartlett's test statistic M is defined by

M = ν ln s^2 - Σ_(i = 1)^k ν_i ln s_i^2.

### Distribution of the test statistic

When none of the degrees of freedom is small, Bartlett showed that M is distributed approximately as χ_(k - 1)^2. The chi-square approximation is generally acceptable if all the n_i are at least 5.

### Bias correction

This is a slightly biased test, according to Bartlett. It can be improved by dividing M by the factor

C = 1 + 1/(3(k - 1)) [ (Σ_(i = 1)^k 1/ν_i) - 1/ν ].

Instead of M, it is suggested to use M/C for the test statistic.

### Bartlett's test is not robust

This test is not robust, it is very sensitive to departures from normality.

An alternative description of Bartlett's test appears in Chapter 1.

Gear Data Example (from Chapter 1):

### An illustrative example of Bartlett's test

Gear diameter measurements were made on 10 batches of product. The complete set of measurements appears in Chapter 1. Bartlett's test was applied to this dataset leading to a rejection of the assumption of equal batch variances at the 0.05 critical value level. applied to this dataset

The Levene Test for Homogeneity of Variances

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc42.htm

## Statistics > 7.4.2 Assuming the observations are normal, do the processes have the same variance? > Assuming the observations are normal, do the processes have the same variance? (part 2 of 2)

### The Levene test for equality of variances

Levene's test offers a more robust alternative to Bartlett's procedure. That means it will be less likely to reject a true hypothesis of equality of variances just because the distributions of the sampled populations are not normal. When non-normality is suspected, Levene's procedure is a better choice than Bartlett's.

Levene's test is described in Chapter 1. This description also includes an example where the test is applied to the gear data. Levene's test does not reject the assumption of equality of batch variances for these data. This differs from the conclusion drawn from Bartlett's test and is a better answer if, indeed, the batch population distributions are non-normal.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc42.htm
