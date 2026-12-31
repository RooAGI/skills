<!-- membrick-skill-reference -->
# 7.2.1 Do the observations come from a particular distribution?

## Statistics > 7.2.1 Do the observations come from a particular distribution? > Do the observations come from a particular distribution? (part 1 of 2)

Do the observations come from a particular distribution?

### Data are often assumed to come from a particular distribution.

Goodness-of-fit tests indicate whether or not it is reasonable to assume that a random sample comes from a specific distribution. Statistical techniques often rely on observations having come from a population that has a distribution of a specific form (e.g., normal, lognormal, Poisson, etc.). Standard control charts for continuous measurements, for instance, require that the data come from a normal distribution. Accurate lifetime modeling requires specifying the correct distributional model. There may be historical or theoretical reasons to assume that a sample comes from a particular population, as well. Past data may have consistently fit a known distribution, for example, or theory may predict that the underlying population should be of a specific form.

### Hypothesis Test model for Goodness-of-fit

Goodness-of-fit tests are a form of hypothesis testing where the null and alternative hypotheses are

H_0: Sample data come from the stated distribution. H_a: Sample data do not come from the stated distribution.

### Parameters may be assumed or estimated from the data

One needs to consider whether a simple or composite hypothesis is being tested. For a simple hypothesis, values of the distribution's parameters are specified prior to drawing the sample. For a composite hypothesis, one or more of the parameters is unknown. Often, these parameters are estimated using the sample observations.

A simple hypothesis would be:

H_0: Data are from a normal distribution, μ = 0 and σ = 1.

A composite hypothesis would be:

H_0: Data are from a normal distribution, unknown μ and σ.

Composite hypotheses are more common because they allow us to decide whether a sample comes from any distribution of a specific type. In this situation, the form of the distribution is of interest, regardless of the values of the parameters. Unfortunately, composite hypotheses are more difficult to work with because the critical values are often hard to compute.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc21.htm

## Statistics > 7.2.1 Do the observations come from a particular distribution? > Do the observations come from a particular distribution? (part 2 of 2)

### Problems with censored data

A second issue that affects a test is whether the data are censored. When data are censored, sample values are in some way restricted. Censoring occurs if the range of potential values are limited such that values from one or both tails of the distribution are unavailable (e.g., right and/or left censoring - where high and/or low values are missing). Censoring frequently occurs in reliability testing, when either the testing time or the number of failures to be observed is fixed in advance. A thorough treatment of goodness-of-fit testing under censoring is beyond the scope of this document. See D'Agostino & Stephens (1986) for more details.

### Three types of tests will be covered

Three goodness-of-fit tests are examined in detail:

- Chi-square test for continuous and discrete distributions;

- Kolmogorov-Smirnov test for continuous distributions based on the empirical distribution function (EDF);

- Anderson-Darling test for continuous distributions.

A more extensive treatment of goodness-of-fit techniques is presented in D'Agostino & Stephens (1986). Along with the tests mentioned above, other general and specific tests are examined, including tests based on regression and graphical techniques.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc21.htm

## Statistics > 7.2.1 Do the observations come from a particular distribution? > Chi-square goodness-of-fit test

Chi-square goodness-of-fit test

The test requires that the data first be grouped. The actual number of observations in each group is compared to the expected number of observations and the test statistic is calculated as a function of this difference. The number of groups and how group membership is defined will affect the power of the test (i.e., how sensitive it is to detecting departures from the null hypothesis). Power will not only be affected by the number of groups and how they are defined, but by the sample size and shape of the null and underlying (true) distributions. Despite the lack of a clear "best method", some useful rules of thumb can be given.

### Group Membership

When data are discrete, group membership is unambiguous. Tabulation or cross tabulation can be used to categorize the data. Continuous data present a more difficult challenge. One defines groups by segmenting the range of possible values into non-overlapping intervals. Group membership can then be defined by the endpoints of the intervals. In general, power is maximized by choosing endpoints such that group membership is equiprobable (i.e., the probabilities associated with an observation falling into a given group are divided as evenly as possible across the intervals). Many commercial software packages follow this procedure.

### Rule-of-thumb for number of groups

One rule-of-thumb suggests using the value 2 n^(2/5) as a good starting point for choosing the number of groups. Another well-known rule-of-thumb requires every group to have at least five data points.

### Computation of the chi-square goodness-of-fit test

The formulas for the computation of the chi-square goodnes-of-fit test are given in the EDA chapter.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc211.htm

## Statistics > 7.2.1 Do the observations come from a particular distribution? > Kolmogorov- Smirnov test

Kolmogorov- Smirnov test

### The K-S test is a good alternative to the chi-square test.

The Kolmogorov-Smirnov (K-S) test was originally proposed in the 1930's in papers by Kolmogorov (1933) and Smirnov (1936). Unlike the Chi-Square test, which can be used for testing against both continuous and discrete distributions, the K-S test is only appropriate for testing data against a continuous distribution, such as the normal or Weibull distribution. It is one of a number of tests that are based on the empirical cumulative distribution function (ECDF).

### K-S procedure

Details on the construction and interpretation of the K-S test statistic, D, and examples for several distributions are outlined in Chapter 1.

### The probability associated with the test statistic is difficult to compute.

Critical values associated with the test statistic, D, are difficult to compute for finite sample sizes, often requiring Monte Carlo simulation. However, some general purpose statistical software programs support the Kolmogorov-Smirnov test at least for some of the more common distributions. Tabled values can be found in Birnbaum (1952). A correction factor can be applied if the parameters of the distribution are estimated with the same data that are being tested. See D'Agostino and Stephens (1986) for details.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc212.htm

## Statistics > 7.2.1 Do the observations come from a particular distribution? > Anderson-Darling and Shapiro-Wilk tests

Anderson-Darling and Shapiro-Wilk tests

### Purpose: Test for distributional adequacy

The Anderson-Darling Test

The Anderson-Darling test (Stephens, 1974) is used to test if a sample of data comes from a specific distribution. It is a modification of the Kolmogorov-Smirnov (K-S) test and gives more weight to the tails of the distribution than does the K-S test. The K-S test is distribution free in the sense that the critical values do not depend on the specific distribution being tested.

### Requires critical values for each distribution

The Anderson-Darling test makes use of the specific distribution in calculating critical values. This has the advantage of allowing a more sensitive test and the disadvantage that critical values must be calculated for each distribution. Tables of critical values are not given in this handbook (see Stephens 1974, 1976, 1977, and 1979) because this test is usually applied with a statistical software program that produces the relevant critical values. Currently, Dataplot computes critical values for the Anderson-Darling test for the following distributions:

- normal

- lognormal

- Weibull

- extreme value type I.

### Anderson-Darling procedure

Details on the construction and interpretation of the Anderson-Darling test statistic, A^2, and examples for several distributions are outlined in Chapter 1.

### Shapiro-Wilk test for normality

The Shapiro-Wilk Test For Normality

The Shapiro-Wilk test, proposed in 1965, calculates a W statistic that tests whether a random sample, x_1, x_2,..., x_n comes from (specifically) a normal distribution . Small values of W are evidence of departure from normality and percentage points for the W statistic, obtained via Monte Carlo simulations, were reproduced by Pearson and Hartley (1972, Table 16). This test has done very well in comparison studies with other goodness of fit tests.

The W statistic is calculated as follows:

W = ((Σ_(i = 1)^n a_i x_((i)))^2)/() Σ_(i = 1)^n (x_i - x̄)^2,

where the x_((i)) are the ordered sample values (x_((1)) is the smallest) and the a_i are constants generated from the means, variances and covariances of the order statistics of a sample of size n from a normal distribution (see Pearson and Hartley (1972, Table 15).

For more information about the Shapiro-Wilk test the reader is referred to the original Shapiro and Wilk (1965) paper and the tables in Pearson and Hartley (1972).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc213.htm
