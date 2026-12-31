<!-- membrick-skill-reference -->
# 7.4.1 How can we compare several populations with unknown distributions (the Kruskal-Wallis test)?

## Statistics > 7.4.1 How can we compare several populations with unknown distributions (the Kruskal-Wallis test)? > How can we compare several populations with unknown distributions (the Kruskal-Wallis test)? (part 1 of 2)

How can we compare several populations with unknown distributions (the Kruskal-Wallis test)?

The Kruskal-Wallis (KW) Test for Comparing Populations with Unknown Distributions

### A nonparametric test for comparing population medians by Kruskal and Wallis

The KW procedure tests the null hypothesis that k samples from possibly different populations actually originate from similar populations, at least as far as their central tendencies, or medians, are concerned. The test assumes that the variables under consideration have underlying continuous distributions.

In what follows assume we have k samples, and the sample size of the i-th sample is n_i, i = 1, 2,..., k.

### Test based on ranks of combined data

In the computation of the KW statistic, each observation is replaced by its rank in an ordered combination of all the k samples. By this we mean that the data from the k samples combined are ranked in a single series. The minimum observation is replaced by a rank of 1, the next-to-the-smallest by a rank of 2, and the largest or maximum observation is replaced by the rank of N, where N is the total number of observations in all the samples (N is the sum of the n_i).

### Compute the sum of the ranks for each sample

The next step is to compute the sum of the ranks for each of the original samples. The KW test determines whether these sums of ranks are so different by sample that they are not likely to have all come from the same population.

### Test statistic follows a χ^2 distribution

It can be shown that if the k samples come from the same population, that is, if the null hypothesis is true, then the test statistic, H, used in the KW procedure is distributed approximately as a chi-square statistic with df = k - 1, provided that the sample sizes of the k samples are not too small (say, n_i > 4, for all i). H is defined as follows:

H = 12/(N(N + 1)) Σ_(i = 1)^k (R_i^2)/n_i - 3(N + 1),

where

- k = number of samples (groups)

- n_i = number of observations for the i-th sample or group

- N = total number of observations (sum of all the n_i)

- R_i = sum of ranks for group i

Example

### An illustrative example

The following data are from a comparison of four investment firms. The observations represent percentage of growth during a three month period.for recommended funds.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc41.htm

## Statistics > 7.4.1 How can we compare several populations with unknown distributions (the Kruskal-Wallis test)? > How can we compare several populations with unknown distributions (the Kruskal-Wallis test)? (part 2 of 2)

A | B | C | D | 4.2 | 3.3 | 1.9 | 3.5 | 4.6 | 2.4 | 2.4 | 3.1 | 3.9 | 2.6 | 2.1 | 3.7 | 4.0 | 3.8 | 2.7 | 4.1 | 2.8 | 1.8 | 4.4

Step 1: Express the data in terms of their ranks

A | B | C | D | 17 | 10 | 2 | 11 | 19 | 4.5 | 4.5 | 9 | 14 | 6 | 3 | 12 | 15 | 13 | 7 | 16 | 8 | 1 | 18 | SUM | 65 | 41.5 | 17.5 | 66

### Compute the test statistic

The corresponding H test statistic is

H = 12/(19(20)) [ (65^2)/4 + (41.5^2)/5 + (17.5^2)/5 + (66^2)/5 ] - 3(20) = 13.678.

From the chi-square table in Chapter 1, the critical value for 1 - α = 0.95 with df = k - 1 = 3 is 7.812. Since 13.678 > 7.812, we reject the null hypothesis.

Note that the rejection region for the KW procedure is one-sided, since we only reject the null hypothesis when the H statistic is too large.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc41.htm
