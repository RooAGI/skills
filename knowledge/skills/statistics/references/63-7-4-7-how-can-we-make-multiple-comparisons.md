<!-- membrick-skill-reference -->
# 7.4.7 How can we make multiple comparisons?

## Statistics > 7.4.7 How can we make multiple comparisons? > How can we make multiple comparisons? (part 1 of 2)

How can we make multiple comparisons?

### What to do after equality of means is rejected

When processes are compared and the null hypothesis of equality (or homogeneity) is rejected, all we know at that point is that there is no equality amongst them. But we do not know the form of the inequality.

### Typical questions

Questions concerning the reason for the rejection of the null hypothesis arise in the form of:

- "Which mean(s) or proportion (s) differ from a standard or from each other?"

- "Does the mean of treatment 1 differ from that of treatment 2?"

- "Does the average of treatments 1 and 2 differ from the average of treatments 3 and 4?"

### Multiple Comparison test procedures are needed

One popular way to investigate the cause of rejection of the null hypothesis is a Multiple Comparison Procedure. These are methods which examine or compare more than one pair of means or proportions at the same time.

Note: Doing pairwise comparison procedures over and over again for all possible pairs will not, in general, work. This is because the overall significance level is not as specified for a single pair comparison.

### ANOVA F test is a preliminary test

The ANOVA uses the F test to determine whether there exists a significant difference among treatment means or interactions. In this sense it is a preliminary test that informs us if we should continue the investigation of the data at hand.

If the null hypothesis (no difference among treatments or interactions) is accepted, there is an implication that no relation exists between the factor levels and the response. There is not much we can learn, and we are finished with the analysis.

When the F test rejects the null hypothesis, we usually want to undertake a thorough analysis of the nature of the factor-level effects.

### Procedures for examining factor-level effects

Previously, we discussed several procedures for examining particular factor-level effects. These were

- Estimation of the Difference Between Two Factor Means

- Estimation of Factor Level Effects

- Confidence Intervals For A Contrast

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc47.htm

## Statistics > 7.4.7 How can we make multiple comparisons? > How can we make multiple comparisons? (part 2 of 2)

### Determine contrasts in advance of observing the experimental results

These types of investigations should be done on combinations of factors that were determined in advance of observing the experimental results, or else the confidence levels are not as specified by the procedure. Also, doing several comparisons might change the overall confidence level (see note above). This can be avoided by carefully selecting contrasts to investigate in advance and making sure that:

- the number of such contrasts does not exceed the number of degrees of freedom between the treatments

- only orthogonal contrasts are chosen.

However, there are also several powerful multiple comparison procedures we can use after observing the experimental results.

Tests on Means after Experimentation

### Procedures for performing multiple comparisons

If the decision on what comparisons to make is withheld until after the data are examined, the following procedures can be used:

- Tukey's Method to test all possible pairwise differences of means to determine if at least one difference is significantly different from 0.

- Scheffé's Method to test all possible contrasts at the same time, to see if at least one is significantly different from 0.

- Bonferroni Method to test, or put simultaneous confidence intervals around, a pre-selected group of contrasts

Multiple Comparisons Between Proportions

### Procedure for proportion defective data

When we are dealing with population proportion defective data, the Marascuilo procedure can be used to simultaneously examine comparisons between all groups after the data have been collected.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc47.htm

## Statistics > 7.4.7 How can we make multiple comparisons? > Tukey's method (part 1 of 2)

Tukey's method

### Tukey's method considers all possible pairwise differences of means at the same time

The Tukey method applies simultaneously to the set of all pairwise comparisons

{ μ_i - μ_j }.

The confidence coefficient for the set, when all sample sizes are equal, is exactly 1 - α. For unequal sample sizes, the confidence coefficient is greater than 1 - α. In other words, the Tukey method is conservative when there are unequal sample sizes.

Studentized Range Distribution

### The studentized range q

The Tukey method uses the studentized range distribution. Suppose we have r independent observations y_1,..., y_r from a normal distribution with mean μ and variance σ^2. Let w be the range for this set , i.e., the maximum minus the minimum. Now suppose that we have an estimate s^2 of the variance σ^2 which is based on ν degrees of freedom and is independent of the y_i. The studentized range is defined as

q_(r, ν) = w/s.

### The distribution of q is tabulated in many textbooks

The distribution of q has been tabulated and appears in many textbooks on statistics.

As an example, let r = 5 and ν = 10. The 95th percentile is q_(0.05; 5, 10) = 4.65. This means:

P { w/s ≤ 4.65 } = 0.95.

So, if we have five observations from a normal distribution, the probability is 0.95 that their range is not more than 4.65 times as great as an independent sample standard deviation estimate for which the estimator has 10 degrees of freedom.

Tukey's Method

### Confidence limits for Tukey's method

The Tukey confidence limits for all pairwise comparisons with confidence coefficient of at least 1 - α are:

ȳ_(i •) - ȳ_(j •) ± 1/√(2) q_(α; r, N - r) σ̂_ε √(2/n) i, j = 1,..., r; i ≠ j.

Notice that the point estimator and the estimated variance are the same as those for a single pairwise comparison that was illustrated previously. The only difference between the confidence limits for simultaneous comparisons and those for a single comparison is the multiple of the estimated standard deviation.

Also note that the sample sizes must be equal when using the studentized range approach.

Example

### Data

We use the data from a previous example.

### Set of all pairwise comparisons

The set of all pairwise comparisons consists of:

μ_2 - μ_1, μ_3 - μ_1, μ_1 - μ_4,

μ_2 - μ_3, μ_2 - μ_4, μ_3 - μ_4.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc471.htm

## Statistics > 7.4.7 How can we make multiple comparisons? > Tukey's method (part 2 of 2)

### Confidence intervals for each pair

Assume we want a confidence coefficient of 95 percent, or 0.95. Since r = 4 and n_t = 20, the required percentile of the studentized range distribution is q_(0.05; 4, 16). Using the Tukey method for each of the six comparisons yields:

0.29 ≤ μ_2 - μ_1 ≤ 4.47; 1.13 ≤ μ_3 - μ_1 ≤ 5.31; -2.25 ≤ μ_1 - μ_4 ≤ 1.93; -2.93 ≤ μ_2 - μ_3 ≤ 1.25; 0.13 ≤ μ_2 - μ_4 ≤ 4.31; 0.97 ≤ μ_3 - μ_4 ≤ 5.15

### Conclusions

The simultaneous pairwise comparisons indicate that the differences μ_1 - μ_4 and μ_2 - μ_3 are not significantly different from 0 (their confidence intervals include 0), and all the other pairs are significantly different.

### Unequal sample sizes

It is possible to work with unequal sample sizes. In this case, one has to calculate the estimated standard deviation for each pairwise comparison. The Tukey procedure for unequal sample sizes is sometimes referred to as the Tukey-Kramer Method.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc471.htm

## Statistics > 7.4.7 How can we make multiple comparisons? > Scheffe's method (part 1 of 2)

Scheffe's method

### Scheffe's method tests all possible contrasts at the same time

Scheffé's method applies to the set of estimates of all possible contrasts among the factor level means, not just the pairwise differences considered by Tukey's method.

### Definition of contrast

An arbitrary contrast is defined by

C = Σ_(i = 1)^r c_i μ_i,

where

Σ_(i = 1)^r c_i = 0.

### Infinite number of contrasts

Technically there is an infinite number of contrasts. The simultaneous confidence coefficient is exactly 1 - α, whether the factor level sample sizes are equal or unequal.

### Estimate and variance for C

As was described earlier, we estimate C by:

Ĉ = Σ_(i = 1)^r c_i Ȳ_(i •)

for which the estimated variance is:

s_(Ĉ)^2 = σ̂_e^2 Σ_(i = 1)^r (c_i^2)/n_i.

### Simultaneous confidence interval

It can be shown that the probability is 1 - α that all confidence limits of the type

Ĉ ± √((r - 1) F_(α; r - 1, N - r)) · s_(Ĉ)

are correct simultaneously.

Scheffe method example

### Contrasts to estimate

We wish to estimate, in our previous experiment, the following contrasts

C_1 = (μ_1 + μ_2)/2 - (μ_3 + μ_4)/2; C_2 = (μ_1 + μ_3)/2 - (μ_2 + μ_4)/2,

and construct 95 percent confidence intervals for them.

### Compute the point estimates of the individual contrasts

The point estimates are:

Ĉ_1 = (Ȳ_1 + Ȳ_2)/2 - (Ȳ_3 + Ȳ_4)/2 = -0.5; Ĉ_2 = (Ȳ_1 + Ȳ_3)/2 - (Ȳ_2 + Ȳ_4)/2 = 0.34.

### Compute the point estimate and variance of C

Applying the formulas above we obtain in both cases:

Σ_(i = 1)^4 (c_i^2)/n_i = (4(1/2)^2)/5 = 0.2

and

s_(Ĉ)^2 = σ̂_ε^2 Σ_(i = 1)^4 (c_i^2)/4 = 1.331(0.2) = 0.2661,

where σ_ε^2 = 1.331 was computed in our previous example. The standard error is 0.5158 (square root of 0.2661).

### Scheffe confidence interval

For a confidence coefficient of 95 percent and degrees of freedom in the numerator of r - 1 = 4 - 1 = 3, and in the denominator of 20 - 4 = 16, we have:

√((r - 1) F_(α; r - 1, N - r)) = √(3 F_(0.05; 3, 16)) = 3.12.

The confidence limits for C_1 are -0.5 ± 3.12(0.5158) = -0.5 ± 1.608, and for C_2 they are 0.34 ± 1.608.

The desired simultaneous 95 percent confidence intervals are

-2.108 ≤ C_1 ≤ 1.108

-1.268 ≤ C_2 ≤ 1.948.

### Comparison to confidence interval for a single contrast

Recall that when we constructed a confidence interval for a single contrast, we found the 95 percent confidence interval:

-1.594 ≤ C ≤ 0.594.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc472.htm

## Statistics > 7.4.7 How can we make multiple comparisons? > Scheffe's method (part 2 of 2)

As expected, the Scheffé confidence interval procedure that generates simultaneous intervals for all contrasts is considerabley wider.

Comparison of Scheffé's Method with Tukey's Method

### Tukey preferred when only pairwise comparisons are of interest

If only pairwise comparisons are to be made, the Tukey method will result in a narrower confidence limit, which is preferable.

Consider for example the comparison between μ_3 and μ_1.

Tukey: 1.13 < μ_3 - μ_1 < 5.31 Scheffé: 0.95 < μ_3 - μ_1 < 5.49

which gives Tukey's method the edge.

The normalized contrast, using sums, for the Scheffé method is 4.413, which is close to the maximum contrast.

### Scheffe preferred when many contrasts are of interest

In the general case when many or all contrasts might be of interest, the Scheffé method tends to give narrower confidence limits and is therefore the preferred method.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc472.htm

## Statistics > 7.4.7 How can we make multiple comparisons? > Bonferroni's method (part 1 of 2)

### Simple method

The Bonferroni method is a simple method that allows many comparison statements to be made (or confidence intervals to be constructed) while still assuring an overall confidence coefficient is maintained.

### Applies for a finite number of contrasts

This method applies to an ANOVA situation when the analyst has picked out a particular set of pairwise comparisons or contrasts or linear combinations in advance. This set is not infinite, as in the Scheff� case, but may exceed the set of pairwise comparisons specified in the Tukey procedure.

### Valid for both equal and unequal sample sizes

The Bonferroni method is valid for equal and unequal sample sizes. We restrict ourselves to only linear combinations or comparisons of treatment level means (pairwise comparisons and contrasts are special cases of linear combinations). We denote the number of statements or comparisons in the finite set by g.

### Bonferroni general inequality

Formally, the Bonferroni general inequality is presented by:

P(∩_(i = 1)^g A_i) ≥ 1 - Σ_(i = 1)^g P[A_ī],

where A_i and its complement A_ī are any events.

### Interpretation of Bonferroni inequality

In particular, if each A_i is the event that a calculated confidence interval for a particular linear combination of treatments includes the true value of that combination, then the left-hand side of the inequality is the probability that all the confidence intervals simultaneously cover their respective true values. The right-hand side is one minus the sum of the probabilities of each of the intervals missing their true values. Therefore, if simultaneous multiple interval estimates are desired with an overall confidence coefficient 1 - α, one can construct each interval with confidence coefficient (1 - α/g), and the Bonferroni inequality insures that the overall confidence coefficient is at least 1 - α.

### Formula for Bonferroni confidence interval

In summary, the Bonferroni method states that the confidence coefficient is at least 1 - α that simultaneously all the following confidence limits for the g linear combinations C_i are "correct" (or capture their respective true values):

Ĉ_i ± t_(1 - α/(2g), N - r) s_(Ĉ_i)

where

s_(Ĉ_i) = σ̂_ε √(Σ^r_(i = 1) (c^2_i)/n_i).

Example using Bonferroni method

### Contrasts to estimate

We wish to estimate, as we did using the Scheffe method, the following linear combinations (contrasts):

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc473.htm

## Statistics > 7.4.7 How can we make multiple comparisons? > Bonferroni's method (part 2 of 2)

C_1 = (μ_1 + μ_2)/2 - (μ_3 + μ_4)/2; C_2 = (μ_1 + μ_3)/2 - (μ_2 + μ_4)/2,

and construct 95 % confidence intervals around the estimates.

### Compute the point estimates of the individual contrasts

The point estimates are:

Ĉ_1 = (Ȳ_1 + Ȳ_2)/2 - (Ȳ_3 + Ȳ_4)/2 = -0.5; Ĉ_2 = (Ȳ_1 + Ȳ_3)/2 - (Ȳ_2 + Ȳ_4)/2 = 0.34.

### Compute the point estimate and variance of C

As before, for both contrasts, we have

Σ_(i = 1)^4 (c_i^2)/n_i = (4(1/2)^2)/5 = 0.2

and

s_(Ĉ)^2 = σ̂_ε^2 Σ_(i = 1)^4 (c_i^2)/4 = 1.331(0.2) = 0.2661,

where σ_ε^2 = 1.331 was computed in our previous example. The standard error is 0.5158 (the square root of 0.2661).

### Compute the Bonferroni simultaneous confidence interval

For a 95 % overall confidence coefficient using the Bonferroni method, the t value is t_(1 - 0.05/(2·2), 16) = t_(0.9875, 16) = 2.473 (from the t table in Chapter 1). Now we can calculate the confidence intervals for the two contrasts. For C_1 we have confidence limits -0.5 � 2.473 (0.5158) and for C_2 we have confidence limits 0.34 � 2.473 (0.5158).

Thus, the confidence intervals are:

-1.776 ≤ C_1 ≤ 0.776

and

-0.936 ≤ C_2 ≤ 1.616.

### Comparison to Scheffe interval

Notice that the Scheff� interval for C_1 is:

-2.108 ≤ C_1 ≤ 1.108,

which is wider and therefore less attractive.

Comparison of Bonferroni Method with Scheff� and Tukey Methods

### No one comparison method is uniformly best - each has its uses

- If all pairwise comparisons are of interest, Tukey has the edge. If only a subset of pairwise comparisons are required, Bonferroni may sometimes be better.

- When the number of contrasts to be estimated is small, (about as many as there are factors) Bonferroni is better than Scheff�. Actually, unless the number of desired contrasts is at least twice the number of factors, Scheff� will always show wider confidence bands than Bonferroni.

- Many computer packages include all three methods. So, study the output and select the method with the smallest confidence band.

- No single method of multiple comparisons is uniformly best among all the methods.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc473.htm

## Statistics > 7.4.7 How can we make multiple comparisons? > Comparing multiple proportions: The Marascuillo procedure (part 1 of 2)

Comparing multiple proportions: The Marascuillo procedure

### Testing for equal proportions of defects

Earlier, we discussed how to test whether several populations have the same proportion of defects. The example given there led to rejection of the null hypothesis of equality.

### Marascuilo procedure allows comparison of all possible pairs of proportions

Rejecting the null hypothesis only allows us to conclude that not (in this case) all lots are equal with respect to the proportion of defectives. However, it does not tell us which lot or lots caused the rejection.

The Marascuilo procedure enables us to simultaneously test the differences of all pairs of proportions when there are several populations under investigation.

The Marascuillo Procedure

### Step 1: compute differences p_i - p_j

Assume we have samples of size n_i (i = 1, 2,..., k) from k populations. The first step of this procedure is to compute the differences p_i - p_j, (where i is not equal to j) among all k(k - 1)/2 pairs of proportions.

The absolute values of these differences are the test-statistics.

### Step 2: compute test statistics

Step 2 is to pick a significance level and compute the corresponding critical values for the Marascuilo procedure from

r_ij = √(χ^2_(1 - α, k - 1)) √((p_i(1 - p_i))/n_i + (p_j(1 - p_j))/n_j).

### Step 3: compare test statistics against corresponding critical values

The third and last step is to compare each of the k(k - 1)/2 test statistics against its corresponding critical r_ij value. Those pairs that have a test statistic that exceeds the critical value are significant at the α level.

Example

### Sample proportions

To illustrate the Marascuillo procedure, we use the data from the previous example. Since there were five lots, there are (5 x 4)/2 = 10 possible pairwise comparisons to be made and ten critical ranges to compute. The five sample proportions are:

p_1 = 36/300 = 0.120 p_2 = 46/300 = 0.153 p_3 = 42/300 = 0.140 p_4 = 63/300 = 0.210 p_5 = 38/300 = 0.127

### Table of critical values

For an overall level of significance of 0.05, the critical value of the chi-square distribution having four degrees of freedom is χ_(0.95, 4)^2 = 9.488 and the square root of 9.488 is 3.080. Calculating the 10 absolute differences and the 10 critical values leads to the following summary table.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc474.htm

## Statistics > 7.4.7 How can we make multiple comparisons? > Comparing multiple proportions: The Marascuillo procedure (part 2 of 2)

contrast | value | critical range | significant | p_1 - p_2 | 0.033 | 0.086 | no | p_1 - p_3 | 0.020 | 0.085 | no | p_1 - p_4 | 0.090 | 0.093 | no | p_1 - p_5 | 0.007 | 0.083 | no | p_2 - p_3 | 0.013 | 0.089 | no | p_2 - p_4 | 0.057 | 0.097 | no | p_2 - p_5 | 0.026 | 0.087 | no | p_3 - p_4 | 0.070 | 0.095 | no | p_3 - p_5 | 0.013 | 0.086 | no | p_4 - p_5 | 0.083 | 0.094 | no

The table of critical values can be generated using both Dataplot code and R code.

### No individual contrast is statistically significant

A difference is statistically significant if its value exceeds the critical range value. In this example, even though the null hypothesis of equality was rejected earlier, there is not enough data to conclude any particular difference is significant. Note, however, that all the comparisons involving population 4 come the closest to significance - leading us to suspect that more data might actually show that population 4 does have a significantly higher proportion of defects.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc474.htm
