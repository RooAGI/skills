<!-- membrick-skill-reference -->
# 7.2.6 What intervals contain a fixed percentage of the population values?

## Statistics > 7.2.6 What intervals contain a fixed percentage of the population values? > What intervals contain a fixed percentage of the population values?

What intervals contain a fixed percentage of the population values?

### Observations tend to cluster around the median or mean

Empirical studies have demonstrated that it is typical for a large number of the observations in any study to cluster near the median. In right-skewed data this clustering takes place to the left of (i.e., below) the median and in left-skewed data the observations tend to cluster to the right (i.e., above) the median. In symmetrical data, where the median and the mean are the same, the observations tend to distribute equally around these measures of central tendency.

### Various methods

Several types of intervals about the mean that contain a large percentage of the population values are discussed in this section.

- Approximate intervals that contain most of the population values

- Percentiles

- Tolerance intervals for a normal distribution

- Tolerance intervals based on the smallest and largest observations

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc26.htm

## Statistics > 7.2.6 What intervals contain a fixed percentage of the population values? > Approximate intervals that contain most of the population values

Approximate intervals that contain most of the population values

### Empirical intervals

A rule of thumb is that where there is no evidence of significant skewness or clustering, two out of every three observations (67 %) should be contained within a distance of one standard deviation of the mean; 90 % to 95 % of the observations should be contained within a distance of two standard deviations of the mean; 99-100 % should be contained within a distance of three standard deviations. This rule can help identify outliers in the data.

### Intervals that apply to any distribution

The Bienayme-Chebyshev rule states that regardless of how the data are distributed, the percentage of observations that are contained within a distance of k standard deviations of the mean is at least 100(1 - 1/k^2) %.

### Exact intervals for the normal distribution

The Bienayme-Chebyshev rule is conservative because it applies to any distribution. For a normal distribution, a higher percentage of the observations are contained within k standard deviations of the mean as shown in the following table.

Percentage of observations contained between the mean and k standard deviations

k, No. of Standard Deviations

Empircal Rule

Bienayme-Chebychev

Normal Distribution

1 | 67 % | N/A | 68.26 % | 2 | 90-95 % | at least 75 % | 95.44 % | 3 | 99-100 %

at least 88.89 %

99.73 %

4

N/A

at least 93.75 %

99.99 %

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc261.htm

## Statistics > 7.2.6 What intervals contain a fixed percentage of the population values? > Percentiles (part 1 of 3)

Percentiles

### Definitions of order statistics and ranks

For a series of measurements Y_1,..., Y_N, denote the data ordered in increasing order of magnitude by Y_([1]),..., Y_([N]). These ordered data are called order statistics. If Y_([j]) is the order statistic that corresponds to the measurement Y_i, then the rank for Y_i is j; i.e.,

Y_([j]) ~ Y_i ⇒ r_i = j.

### Definition of percentiles

Order statistics provide a way of estimating proportions of the data that should fall above and below a given value, called a percentile. The pth percentile is a value, Y_((p)), such that at most (100 p) % of the measurements are less than this value and at most 100(1 - p) % are greater. The 50th percentile is called the median.

Percentiles split a set of ordered data into hundredths. (Deciles split ordered data into tenths). For example, 70 % of the data should fall below the 70th percentile.

Given n points, the percentile corresponding to the i-th point is

i/(n + 1)

More typically we start with a desired percentile value and this percentile of interest may not correspond to a specific data point. In this case, interpolation between points is required. There is not a standard univerally accepted way to perform this interpolation. After describing our default method, several alternative methods are given. All of the methods discussed here are used in practice.

### Estimation of percentiles

Percentiles can be estimated from N measurements as follows: for the pth percentile, set p(N + 1) equal to k + d for k an integer, and d, a fraction greater than or equal to 0 and less than 1.

- For 0 < k < N, Y_((p)) = Y_([k]) + d (Y_([k + 1]) - Y[k])

- For k = 0, Y_((p)) = Y_([1])

- Note that any p ≤ 1/(N+1) will simply be set to the minimum value.

- For k ≥ N, Y_((p)) = Y[N]

- Note that any p ≥ N/(N+1) will simply be set to the maximum value.

### Example and interpretation

For the purpose of illustration, twelve measurements from a gage study are shown below. The measurements are resistivities of silicon wafers measured in ohm^.cm.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc262.htm

## Statistics > 7.2.6 What intervals contain a fixed percentage of the population values? > Percentiles (part 2 of 3)

```
       i  Measurements  Order stats   Ranks

       1     95.1772     95.0610        9
       2     95.1567     95.0925        6
       3     95.1937     95.1065       10
       4     95.1959     95.1195       11
       5     95.1442     95.1442        5
       6     95.0610     95.1567        1
       7     95.1591     95.1591        7
       8     95.1195     95.1682        4
       9     95.1065     95.1772        3
      10     95.0925     95.1937        2
      11     95.1990     95.1959       12
      12     95.1682     95.1990        8
```

To find the 90th percentile, p(N + 1) = 0.9(13) = 11.7; k = 11, and d = 0.7. From condition (1) above, Y_((90)) is estimated to be 95.1981 ohm^.cm. This percentile, although it is an estimate from a small sample of resistivities measurements, gives an indication of the percentile for a population of resistivity measurements.

### Note that there are other ways of calculating percentiles in common use

Hyndman and Fan (1996) in an American Statistician article evaluated nine different methods (we will refer to these as R1 through R9) for computing percentiles relative to six desirable properties. Their goal was to advocate a "standard" definition for percentiles that would be implemented in statistical software. Although this has not in fact happened, the article does provide a useful summary and evaluation of various methods for computing percentiles. Most statistical and spreadsheet software use one of the methods described in Hyndman and Fan.

The method described above corresponds to method R6 of Hyndman and Fan. This is the default method used by Dataplot.

The method advocated by Hyndman and Fan is R8. For the R8 method, set p(N + (1/3)) + (1/3) and proceed as above. Note that any p ≤ (2/3)/(N+(1/3)) will be set to the minimum value and any p ≥ (N-(1/3))/(N+(1/3)) will be set to the maximum value. Both R and Dataplot can optionally use this method. For the example given above, R8 gives 95.1972 (compared to 95.1981) for the 90-th percentile.

Some software packages set 1 + p(N - 1) equal to k + d and then proceed as above. This is method R7 of Hyndman and Fan. This is the method used by Excel and is the default method for R (the R quantile function can optionally use any of the nine methods discussed in Hyndman and Fan). For the example given above, R7 gives 95.1957.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc262.htm

## Statistics > 7.2.6 What intervals contain a fixed percentage of the population values? > Percentiles (part 3 of 3)

The R6, R7, and R8 methods give fairly similar, but not exactly the same (particularly for small samples), results. For most purposes, any of these three methods should be acceptable.

Another method of calculating percentiles (given in some elementary textbooks) starts by calculating p N. If that is not an integer, round up to the next highest integer k and use Y_([k]) as the percentile estimate. If p N is an integer k, use 0.5 (Y_([k]) + Y_([k + 1])). One of R6, R7, or R8 would typically be preferred to this method.

### Definition of Tolerance Interval

An interval covering population percentiles can be interpreted as "covering a proportion p of the population with a level of confidence, say, 90 %." This is known as a tolerance interval.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc262.htm

## Statistics > 7.2.6 What intervals contain a fixed percentage of the population values? > Tolerance intervals for a normal distribution (part 1 of 4)

Tolerance intervals for a normal distribution

### Definition of a tolerance interval

A confidence interval covers a population parameter with a stated confidence, that is, a certain proportion of the time. There is also a way to cover a fixed proportion of the population with a stated confidence. Such an interval is called a tolerance interval. The endpoints of a tolerance interval are called tolerance limits. An application of tolerance intervals to manufacturing involves comparing specification limits prescribed by the client with tolerance limits that cover a specified proportion of the population.

### Difference between confidence and tolerance intervals

Confidence limits are limits within which we expect a given population parameter, such as the mean, to lie. Statistical tolerance limits are limits within which we expect a stated proportion of the population to lie.

### Not related to engineering tolerances

Statistical tolerance intervals have a probabilistic interpretation. Engineering tolerances are specified outer limits of acceptability which are usually prescribed by a design engineer and do not necessarily reflect a characteristic of the actual measurements.

### Three types of tolerance intervals

Three types of questions can be addressed by tolerance intervals. Question (1) leads to a two-sided interval; questions (2) and (3) lead to one-sided intervals.

- What interval will contain p percent of the population measurements?

- What interval guarantees that p percent of population measurements will not fall below a lower limit?

- What interval guarantees that p percent of population measurements will not exceed an upper limit?

### Tolerance intervals for measurements from a normal distribution

For the questions above, the corresponding tolerance intervals are defined by lower (L) and upper (U) tolerance limits which are computed from a series of measurements Y_1,..., Y_N:

- Y_L = Ȳ - k_2 s; Y_U = Ȳ + k_2 s

- Y_L = Ȳ - k_1 s

- Y_U = Ȳ + k_1 s

where the k factors are determined so that the intervals cover at least a proportion p of the population with confidence, α. The value of p is often referred to as the coverage factor.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc263.htm

## Statistics > 7.2.6 What intervals contain a fixed percentage of the population values? > Tolerance intervals for a normal distribution (part 2 of 4)

### Calculation of k factor for a two-sided tolerance limit for a normal distribution

If the data are from a normally distributed population, an approximate value for the k_2 factor as a function of p and α for a two-sided tolerance interval (Howe, 1969) is

k_2 = z_((1 + p)/2) √((ν (1 + 1/N))/(χ^2_(1 - α, ν))),

where χ_(1 - α, ν)^2 is the critical value of the chi-square distribution with degrees of freedom ν that is exceeded with probability α, and z_((1 + p)/2) is the critical value of the normal distribution associated with cummulative probability (1 + p)/2.

The quantity ν represents the degrees of freedom used to estimate the standard deviation. Most of the time the same sample will be used to estimate both the mean and standard deviation so that ν = N - 1, but the formula allows for other possible values of ν.

### Guenther's correction to k_2

Guenther (1977) recommends the following correction to Howe's approximation

k_2^(*) = wk_2

where

w = √(1 + (N - 3 - χ^2_(N - 1,1 - α))/() 2(N + 1)^2)

For reasonably large values of N, this correction factor should be close to 1. For example, for N = 40 and α = 0.95, the correction factor is 0.9972.

### Example of calculation

For example, suppose that we take a sample of N = 43 silicon wafers from a lot and measure their thicknesses in order to find tolerance limits within which a proportion p = 0.90 of the wafers in the lot fall with confidence α = 0.99. Since the standard deviation, s, is computed from the sample of 43 wafers, the degrees of freedom are ν = N - 1.

The reader can download the data as a text file.

### Use of tables in calculating two-sided tolerance intervals

Values of the k_2 factor as a function of p and α are tabulated in some textbooks, such as Dixon and Massey (1969). To use the normal and chi-square tables in this handbook to approximate the k_2 factor, follow the steps outlined below.

- Calculate: (1 + p)/2 = (1 + 0.9)/2 = 0.95 and ν = N - 1 = 43 - 1 = 42.

- Go to the page describing critical values of the normal distribution. In the summary table under the column labeled 0.95, find

- z_((1 + p)/2) = z_0.95 = 1.645.

- Go to the table of lower critical values of the chi-square distribution. Under the column labeled 0.01 in the row labeled degrees of freedom = 42, find

- χ_(1 - α, ν)^2 = χ_(0.01, 42)^2 = 23.650.

- Calculate

- k_2 = z_((1 + p)/2) √((ν (1 + 1/N))/(χ^2_(1 - α, ν))) = 1.645 √((42(44/43))/23.650) = 2.217.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc263.htm

## Statistics > 7.2.6 What intervals contain a fixed percentage of the population values? > Tolerance intervals for a normal distribution (part 3 of 4)

The tolerance limits are then computed from the sample mean, Ȳ, and standard deviation, s, according to case(1).

### Important notes

The notation for the critical value of the chi-square distribution can be confusing. Values as tabulated are, in a sense, already squared; whereas the critical value for the normal distribution must be squared in the formula above.

Some software is capable of computing a tolerance intervals for a given set of data so that the user does not need to perform all the calculations. All the tolerance intervals shown in this section can be computed using both Dataplot code and R code. In addition, R software is capable of computing an exact value of the k_2 factor thus replacing the approximation given above. R and Dataplot examples include the case where a tolerance interval is computed automatically from a data set.

### Calculation of a one-sided tolerance interval for a normal distribution

The calculation of an approximate k factor for one-sided tolerance intervals comes directly from the following set of formulas (Natrella, 1963):

k_1 = (z_p + √(z_p^2 - ab))/a; a = 1 - (z_α^2)/(2(N - 1)); b = z_p^2 - (z_α^2)/N.

### A one-sided tolerance interval example

For the example above, it may also be of interest to guarantee with 0.99 probability (or 99 % confidence) that 90 % of the wafers have thicknesses less than an upper tolerance limit. This problem falls under case (3). The calculations for the k_1 factor for a one-sided tolerance interval are:

a = 1 - 1/(2(43 - 1)) (2.3263)^2 = 0.9356; b = (1.2816)^2 - 1/43 (2.3263)^2 = 1.5165; k_1 = (1.2816 + √((1.2816)^2 - (0.9356)(1.5165)))/0.9356 = 1.8752.

### Tolerance factor based on the non-central t distribution

The value of k_1 can also be computed using the inverse cumulative distribution function for the non-central t distribution. This method may give more accurate results for small values of N. The value of k_1 using the non-central t distribution (using the same example as above) is:

δ = z_p √(N) = 1.2816 √(43) = 8.4037; k_1 = (t_(α, N - 1, δ))/√(N) = 12.28834/√(43) = 1.8740,

where δ is the non-centrality parameter.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc263.htm

## Statistics > 7.2.6 What intervals contain a fixed percentage of the population values? > Tolerance intervals for a normal distribution (part 4 of 4)

In this case, the difference between the two computations is negligible (1.8752 versus 1.8740). However, the difference becomes more pronounced as the value of N gets smaller (in particular, for N ≤ 10). For example, if N = 43 is replaced with N = 6, the non-central t method returns a value of 4.4111 for k_1 while the method based on the Natrella formulas returns a value of 5.2808.

The disadvantage of the non-central t method is that it depends on the inverse cumulative distribution function for the non-central t distribution. This function is not available in many statistical and spreadsheet software programs, but it is available in Dataplot and R (see Dataplot code and R code). In addition, the inverse of the non-central t function may lose accuracy for large sample sizes. The Natrella formulas only depend on the inverse cumulative distribution function for the normal distribution (which is available in just about all statistical and spreadsheet software programs). Unless you have small samples (say N ≤ 10), the difference in the methods should not have much practical effect.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc263.htm

## Statistics > 7.2.6 What intervals contain a fixed percentage of the population values? > Tolerance intervals based on the largest and smallest observations (part 1 of 2)

Tolerance intervals based on the largest and smallest observations

### Tolerance intervals can be constructed for a distribution of any form

The methods on the previous pages for computing tolerance limits are based on the assumption that the measurements come from a normal distribution. If the distribution is not normal, tolerance intervals based on this assumption will not provide coverage for the intended proportion p of the population. However, there are methods for achieving the intended coverage if the form of the distribution is not known, but these methods may produce substantially wider tolerance intervals.

### Risks associated with making assumptions about the distribution

There are situations where it would be particularly dangerous to make unwarranted assumptions about the exact shape of the distribution, for example, when testing the strength of glass for airplane windshields where it is imperative that a very large proportion of the population fall within acceptable limits.

### Tolerance intervals based on largest and smallest observations

One obvious choice for a two-sided tolerance interval for an unknown distribution is the interval between the smallest and largest observations from a sample of Y_1,..., Y_N measurements. Given the sample size N and coverage p, an equation from Hahn and Meeker (p. 91),

α = 1 - Np^(N - 1) + (N - 1)p^N,

allows us to calculate the confidence α of the tolerance interval. For example, the confidence levels for selected coverages between 0.5 and 0.9999 are shown below for N = 25.

```
  Confidence Coverage
       1.000   0.5000
       0.993   0.7500
       0.729   0.9000
       0.358   0.9500
       0.129   0.9750
       0.026   0.9900
       0.007   0.9950
         0.0   0.9990
         0.0   0.9995
         0.0   0.9999
```

Note that if 99 % confidence is required, the interval that covers the entire sample data set is guaranteed to achieve a coverage of only 75 % of the population values.

### What is the optimal sample size?

Another question of interest is, "How large should a sample be so that one can be assured with probability α that the tolerance interval will contain at least a proportion p of the population?"

### Approximation for N

A rather good approximation for the required sample size is given by

N ≅ 1/4 ((1 + p))/((1 - p)) χ^2_(α, 4) + 1/2,

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc264.htm

## Statistics > 7.2.6 What intervals contain a fixed percentage of the population values? > Tolerance intervals based on the largest and smallest observations (part 2 of 2)

where χ_(α, 4)^2 is the critical value of the chi-square distribution with 4 degrees of freedom that is exceeded with probability α.

### Example of the effect of p on the sample size

Suppose we want to know how many measurements to make in order to guarantee that the interval between the smallest and largest observations covers a proportion p of the population with probability α = 0.95. From the table for the upper critical value of the chi-square distribution, look under the column labeled 0.95 in the row for 4 degrees of freedom. The value is found to be χ_(0.95, 4)^2 = 9.488 and calculations are shown below for p equal to 0.90 and 0.99.

For p = 0.90, α = 0.95;

N ≅ 1/4 ((1 + 0.90))/((1 - 0.90)) χ^2_(0.95, 4) + 1/2 = 0.25(19)(9.488) + 0.5 = 45.57 = 46.

For p = 0.99, α = 0.95;

N ≅ 1/4 ((1 + 0.99))/((1 - 0.99)) χ^2_(0.95, 4) + 1/2 = 0.25(199)(9.488) + 0.5 = 472.5 = 473.

These calculations demonstrate that requiring the tolerance interval to cover a very large proportion of the population may lead to an unacceptably large sample size.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc264.htm
