<!-- membrick-skill-reference -->
# 7.2.4 Does the proportion of defectives meet requirements?

## Statistics > 7.2.4 Does the proportion of defectives meet requirements? > Does the proportion of defectives meet requirements? (part 1 of 2)

Does the proportion of defectives meet requirements?

### Testing proportion defective is based on the binomial distribution

The proportion of defective items in a manufacturing process can be monitored using statistics based on the observed number of defectives in a random sample of size N from a continuous manufacturing process, or from a large population or lot. The proportion defective in a sample follows the binomial distribution where p is the probability of an individual item being found defective. Questions of interest for quality control are:

- Is the proportion of defective items within prescribed limits?

- Is the proportion of defective items less than a prescribed limit?

- Is the proportion of defective items greater than a prescribed limit?

### Hypotheses regarding proportion defective

The corresponding hypotheses that can be tested are:

- p ≠ p_0

- p ≤ p_0

- p ≥ p_0

where p_0 is the prescribed proportion defective.

### Test statistic based on a normal approximation

Given a random sample of measurements Y_1,..., Y_N from a population, the proportion of items that are judged defective from these N measurements is denoted p̂. The test statistic,

z = (p̂ - p_0)/(√((p_0(1 - p_0))/N)),

depends on a normal approximation to the binomial distribution that is valid for large N, (N > 30). This approximation simplifies the calculations using critical values from the table of the normal distribution as shown below.

### Restriction on sample size

Because the test is approximate, N needs to be large for the test to be valid. One criterion is that N should be chosen so that

min { N_p_0, N(1 - p_0)} ≥ 5.

For example, if p_0 = 0.1, then N should be at least 50 and if p_0 = 0.01, then N should be at least 500. Criteria for choosing a sample size in order to guarantee detecting a change of size δ are discussed on another page.

### One and two-sided tests for proportion defective

Tests at the 1 - α confidence level corresponding to hypotheses (1), (2), and (3) are shown below. For hypothesis (1), the test statistic, z, is compared with z_(1 - α/2), the critical value from the normal distribution that is exceeded with probability α/2 and similarly for (2) and (3). If

- z| ≥ z_(1 - α/2)

- z ≤ z_α

- z ≥ z_(1 - α)

the null hypothesis is rejected.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc24.htm

## Statistics > 7.2.4 Does the proportion of defectives meet requirements? > Does the proportion of defectives meet requirements? (part 2 of 2)

### Example of a one-sided test for proportion defective

After a new method of processing wafers was introduced into a fabrication process, two hundred wafers were tested, and twenty-six showed some type of defect. Thus, for N = 200, the proportion defective is estimated to be p̂ = 26/200 = 0.13. In the past, the fabrication process was capable of producing wafers with a proportion defective of at most 0.10. The issue is whether the new process has degraded the quality of the wafers. The relevant test is the one-sided test (3) which guards against an increase in proportion defective from its historical level.

### Calculations for a one-sided test of proportion defective

For a test at significance level α = 0.05, the hypothesis of no degradation is validated if the test statistic z is less than the critical value, z_0.95 = 1.645. The test statistic is computed to be

z = (p̂ - p_0)/(√((p_0(1 - p_0))/N)) = (0.13̂ - 0.10)/(√((0.10(0.90))/200)) = 1.414.

### Interpretation

Because the test statistic is less than the critical value (1.645), we cannot reject hypothesis (3) and, therefore, we cannot conclude that the new fabrication method is degrading the quality of the wafers. The new process may, indeed, be worse, but more evidence would be needed to reach that conclusion at the 95 % confidence level.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc24.htm

## Statistics > 7.2.4 Does the proportion of defectives meet requirements? > Confidence intervals (part 1 of 3)

### Confidence intervals using the method of Agresti and Coull

The Wilson method for calculating confidence intervals for proportions (introduced by Wilson (1927), recommended by Brown, Cai and DasGupta (2001) and Agresti and Coull (1998)) is based on inverting the hypothesis test given in Section 7.2.4. That is, solve for the two values of p_0 (say, p_upper and p_lower) that result from setting z = z_(1 - α/2) and solving for p_0 = p_upper, and then setting z = z_(α/2) and solving for p_0 = p_lower. (Here, as in Section 7.2.4, z_(α/2) denotes the variate value from the standard normal distribution such that the area to the left of the value is α/2.) Although solving for the two values of p_0 might sound complicated, the appropriate expressions can be obtained by straightforward but slightly tedious algebra. Such algebraic manipulation isn't necessary, however, as the appropriate expressions are given in various sources. Specifically, we have

### Formulas for the confidence intervals

U.L. = (p̂ + (z^2_(1 - α/2))/2n + z_(1 - α/2) √((p̂(1 - p̂))/n + (z^2_(1 - α/2))/(4n^2)))/() 1 + (z^2_(1 - α/2))/n; L.L. = (p̂ + (z^2_(α/2))/2n + z_(α/2) √((p̂(1 - p̂))/n + (z^2_(α/2))/(4n^2)))/() 1 + (z^2_(α/2))/n.

### Procedure does not strongly depend on values of p and n

This approach can be substantiated on the grounds that it is the exact algebraic counterpart to the (large-sample) hypothesis test given in section 7.2.4 and is also supported by the research of Agresti and Coull. One advantage of this procedure is that its worth does not strongly depend upon the value of n and/or p, and indeed was recommended by Agresti and Coull for virtually all combinations of n and p.

### Another advantage is that the lower limit cannot be negative

Another advantage is that the lower limit cannot be negative. That is not true for the confidence expression most frequently used:

p̂ ± z_(1 - α/2)√((p̂(1 - p̂))/n).

A confidence limit approach that produces a lower limit which is an impossible value for the parameter for which the interval is constructed is an inferior approach. This also applies to limits for the control charts that are discussed in Chapter 6.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm

## Statistics > 7.2.4 Does the proportion of defectives meet requirements? > Confidence intervals (part 2 of 3)

### One-sided confidence intervals

A one-sided confidence interval can also be constructed simply by replacing each z_(α/2) by z_α in the expression for the lower or upper limit, whichever is desired. The 95 % one-sided interval for p for the example in the preceding section is:

### Example

p ≥ lower limit; p ≥ (p̂ + (z^2_α)/2n + z_α √((p̂(1 - p̂))/n + (z^2_α)/(4n^2)))/() 1 + (z^2_α)/n; p ≥ (0.13 + ((-1.645)^2)/(2(200)) - 1.645 √((0.13(1 - 0.13))/200 + ((-1.645)^2)/(4(200)^2)))/() 1 + ((-1.645)^2)/200; p ≥ 0.09577.

### Conclusion from the example

Since the lower bound does not exceed 0.10, in which case it would exceed the hypothesized value, the null hypothesis that the proportion defective is at most 0.10, which was given in the preceding section, would not be rejected if we used the confidence interval to test the hypothesis. Of course a confidence interval has value in its own right and does not have to be used for hypothesis testing.

Exact Intervals for Small Numbers of Failures and/or Small Sample Sizes

### Constrution of exact two-sided confidence intervals based on the binomial distribution

If the number of failures is very small or if the sample size N is very small, symmetical confidence limits that are approximated using the normal distribution may not be accurate enough for some applications. An exact method based on the binomial distribution is shown next. To construct a two-sided confidence interval at the 100(1 - α) % confidence level for the true proportion defective p where N_d defects are found in a sample of size N follow the steps below.

- Solve the equation,

- Σ_(k = 0)^N_d (N; k) p_U^k (1 - p_U)^(N - k) = α/2,

for p_U to obtain the upper 100(1 - α) % limit for p.

- Next solve the equation,

- Σ_(k = 0)^(N_d - 1) (N; k) p_L^k (1 - p_L)^(N - k) = 1 - α/2,

for p_L to obtain the lower 100(1 - α) % limit for p.

### Note

The interval (p_L, p_U) is an exact 100(1 - α) % confidence interval for p. However, it is not symmetric about the observed proportion defective, p̂ = N_d/N.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm

## Statistics > 7.2.4 Does the proportion of defectives meet requirements? > Confidence intervals (part 3 of 3)

### Binomial confidence interval example

The equations above that determine p_L and p_U can be solved using readily available functions. Take as an example the situation where twenty units are sampled from a continuous production line and four items are found to be defective. The proportion defective is estimated to be p̂ = 4/20 = 0.20. The steps for calculating a 90 % confidence interval for the true proportion defective, p follow.

```
  1. Initalize constants.
     alpha = 0.10
     Nd = 4
     N = 20

  2. Define a function for upper limit (fu) and a function 
     for the lower limit (fl).
     fu = F(Nd,pu,20) - alpha/2
     fl = F(Nd-1,pl,20) - (1-alpha/2)

     F is the cumulative density function for the 
     binominal distribution.
  
  3. Find the value of pu that corresponds to fu = 0 and
     the value of pl that corresponds to fl = 0 using software
     to find the roots of a function.
```

The values of p_U and p_L for our example are:

```
     pu = 0.401029
     pl = 0.071354
```

Thus, a 90 % confidence interval for the proportion defective, p, is (0.071, 0.400). Whether or not the interval is truly "exact" depends on the software.

The calculations used in this example can be performed using both Dataplot code and R code.

### Terminology Note

Previous versions of the Handbook referred to the method described here as the Agresti-Coull method. However, common practice in the statistics literature is to refer to the method given here as the Wilson method and a similar, but different, method described in Brown, Cai, and DasGupta as the Agresti-Coull method (the Agresti-Coull paper refers to this as the "adjusted Wald" method). We have modified our terminology to be consistent with common practice in the statistical literature.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm

## Statistics > 7.2.4 Does the proportion of defectives meet requirements? > Sample sizes required (part 1 of 2)

Sample sizes required

### Derivation of formula for required sample size when testing proportions

The method of determining sample sizes for testing proportions is similar to the method for determining sample sizes for testing the mean. Although the sampling distribution for proportions actually follows a binomial distribution, the normal approximation is used for this derivation.

### Problem formulation

We want to test the hypothesis

H_0: p = p_0 H_a: p ≠ p_0

with p denoting the proportion of defectives.

Define δ as the change in the proportion defective that we are interested in detecting

δ = | p_1 - p_0|.

Specify the level of statisitical significance and statistical power, respectively, by

P(reject H_0 | H_0 is true with any p ≠ p_0) ≤ α

P(reject H_0 | H_0 is false with any p ≤ δ) ≤ 1 - β.

### Definition of allowable deviation

If we are interested in detecting a change in the proportion defective of size δ in either direction, the corresponding confidence interval for p can be written as

p̂ - δ ≤ p ≤ p̂ + δ.

### Relationship to confidence interval

For a 100(1 - α) % confidence interval based on the normal distribution, where z_(1 - α/2) is the critical value of the normal distribution which is exceeded with probability α/2, is

δ = z_(1 - α/2) √((p_0 (1 - p_0))/N) + z_(1 - β) √((p_1 (1 - p_1))/N).

### Minimum sample size

Thus, the minimum sample size is

- For a two-sided interval

- N ≥ ((z_(1 - α/2) √(p_0 (1 - p_0)) + z_(1 - β) √(p_1 (1 - p_1)))/δ)^2.

- For a one-sided interval

- N ≥ ((z_(1 - α) √(p_0 (1 - p_0)) + z_(1 - β) √(p_1 (1 - p_1)))/δ)^2.

The mathematical details of this derivation are given on pages 30-34 of Fleiss, Levin, and Paik.

### Continuity correction

Fleiss, Levin, and Paik also recommend the following continuity correction,

N = N' + 1/δ,

with N' denoting the sample size computed using the above formula.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc242.htm

## Statistics > 7.2.4 Does the proportion of defectives meet requirements? > Sample sizes required (part 2 of 2)

### Example of calculating sample size for testing proportion defective

Suppose that a department manager needs to be able to detect any change above 0.10 in the current proportion defective of his product line, which is running at approximately 10 % defective. He is interested in a one-sided test and does not want to stop the line except when the process has clearly degraded and, therefore, he chooses a significance level for the test of 5 %. Suppose, also, that he is willing to take a risk of 10 % of failing to detect a change of this magnitude. With these criteria:

- z_0.95 = 1.645, z_0.90 = 1.282

- δ = 0.10 (p_1 = 0.20)

- p_0 = 0.10

and the minimum sample size for a one-sided test procedure is

N ≥ ((z_(1 - α) √(p_0 (1 - p_0)) + z_(1 - β) √(p_1 (1 - p_1)))/δ)^2; = ((1.645 √(0.1 × 0.9) + 1.282 √(0.2 × 0.8))/0.1)^2; ≈ 102.

With the continuity correction, the minimum sample size becomes 112.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc242.htm
