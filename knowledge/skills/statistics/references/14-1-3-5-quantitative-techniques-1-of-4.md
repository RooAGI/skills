<!-- membrick-skill-reference -->
# 1.3.5 Quantitative Techniques (1 of 4)

## Statistics > 1.3.5 Quantitative Techniques > Quantitative Techniques (part 1 of 3)

Quantitative Techniques

### Confirmatory Statistics

The techniques discussed in this section are classical statistical methods as opposed to EDA techniques. EDA and classical techniques are not mutually exclusive and can be used in a complementary fashion. For example, the analysis can start with some simple graphical techniques such as the 4-plot followed by the classical confirmatory methods discussed herein to provide more rigorous statements about the conclusions. If the classical methods yield different conclusions than the graphical analysis, then some effort should be invested to explain why. Often this is an indication that some of the assumptions of the classical techniques are violated.

Many of the quantitative techniques fall into two broad categories:

- Interval estimation

- Hypothesis tests

### Interval Estimates

It is common in statistics to estimate a parameter from a sample of data. The value of the parameter using all of the possible data, not just the sample data, is called the population parameter or true value of the parameter. An estimate of the true parameter value is made using the sample data. This is called a point estimate or a sample estimate.

For example, the most commonly used measure of location is the mean. The population, or true, mean is the sum of all the members of the given population divided by the number of members in the population. As it is typically impractical to measure every member of the population, a random sample is drawn from the population. The sample mean is calculated by summing the values in the sample and dividing by the number of values in the sample. This sample mean is then used as the point estimate of the population mean.

Interval estimates expand on point estimates by incorporating the uncertainty of the point estimate. In the example for the mean above, different samples from the same population will generate different values for the sample mean. An interval estimate quantifies this uncertainty in the sample estimate by computing lower and upper values of an interval which will, with a given level of confidence (i.e., probability), contain the population parameter.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35.htm

## Statistics > 1.3.5 Quantitative Techniques > Quantitative Techniques (part 2 of 3)

### Hypothesis Tests

Hypothesis tests also address the uncertainty of the sample estimate. However, instead of providing an interval, a hypothesis test attempts to refute a specific claim about a population parameter based on the sample data. For example, the hypothesis might be one of the following:

- the population mean is equal to 10

- the population standard deviation is equal to 5

- the means from two populations are equal

- the standard deviations from 5 populations are equal

To reject a hypothesis is to conclude that it is false. However, to accept a hypothesis does not mean that it is true, only that we do not have evidence to believe otherwise. Thus hypothesis tests are usually stated in terms of both a condition that is doubted (null hypothesis) and a condition that is believed (alternative hypothesis).

A common format for a hypothesis test is:

H_0:

A statement of the null hypothesis, e.g., two population means are equal.

H_a:

A statement of the alternative hypothesis, e.g., two population means are not equal.

Test Statistic:

The test statistic is based on the specific hypothesis test.

Significance Level:

The significance level, α, defines the sensitivity of the test. A value of α = 0.05 means that we inadvertently reject the null hypothesis 5% of the time when it is in fact true. This is also called the type I error. The choice of α is somewhat arbitrary, although in practice values of 0.1, 0.05, and 0.01 are commonly used.

The probability of rejecting the null hypothesis when it is in fact false is called the power of the test and is denoted by 1 - β. Its complement, the probability of accepting the null hypothesis when the alternative hypothesis is, in fact, true (type II error), is called β and can only be computed for a specific alternative hypothesis.

Critical Region:

The critical region encompasses those values of the test statistic that lead to a rejection of the null hypothesis. Based on the distribution of the test statistic and the significance level, a cut-off value for the test statistic is computed. Values either above or below or both (depending on the direction of the test) this cut-off define the critical region.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35.htm

## Statistics > 1.3.5 Quantitative Techniques > Quantitative Techniques (part 3 of 3)

### Practical Versus Statistical Significance

It is important to distinguish between statistical significance and practical significance. Statistical significance simply means that we reject the null hypothesis. The ability of the test to detect differences that lead to rejection of the null hypothesis depends on the sample size. For example, for a particularly large sample, the test may reject the null hypothesis that two process means are equivalent. However, in practice the difference between the two means may be relatively small to the point of having no real engineering significance. Similarly, if the sample size is small, a difference that is large in engineering terms may not lead to rejection of the null hypothesis. The analyst should not just blindly apply the tests, but should combine engineering judgement with statistical analysis.

### Bootstrap Uncertainty Estimates

In some cases, it is possible to mathematically derive appropriate uncertainty intervals. This is particularly true for intervals based on the assumption of a normal distribution. However, there are many cases in which it is not possible to mathematically derive the uncertainty. In these cases, the bootstrap provides a method for empirically determining an appropriate interval.

### Table of Contents

Some of the more common classical quantitative techniques are listed below. This list of quantitative techniques is by no means meant to be exhaustive. Additional discussions of classical statistical techniques are contained in the product comparisons chapter.

- Location

- Measures of Location

- Confidence Limits for the Mean and One Sample t-Test

- Two Sample t-Test for Equal Means

- One Factor Analysis of Variance

- Multi-Factor Analysis of Variance

- Scale (or variability or spread)

- Measures of Scale

- Bartlett's Test

- Chi-Square Test

- F-Test

- Levene Test

- Skewness and Kurtosis

- Measures of Skewness and Kurtosis

- Randomness

- Autocorrelation

- Runs Test

- Distributional Measures

- Anderson-Darling Test

- Chi-Square Goodness-of-Fit Test

- Kolmogorov-Smirnov Test

- Outliers

- Detection of Outliers

- Grubbs Test

- Tietjen-Moore Test

- Generalized Extreme Deviate Test

- 2-Level Factorial Designs

- Yates Algorithm

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35.htm

## Statistics > 1.3.5 Quantitative Techniques > Measures of Location (part 1 of 4)

Measures of Location

### Location

A fundamental task in many statistical analyses is to estimate a location parameter for the distribution; i.e., to find a typical or central value that best describes the data.

### Definition of Location

The first step is to define what we mean by a typical value. For univariate data, there are three common definitions:

- mean - the mean is the sum of the data points divided by the number of data points. That is,

Ȳ = Σ_(i = 1)^N Y_i/N

The mean is that value that is most commonly referred to as the average. We will use the term average as a synonym for the mean and the term typical value to refer generically to measures of location.

- median - the median is the value of the point which has half the data smaller than that point and half the data larger than that point. That is, if X_1, X_2, ... ,X_N is a random sample sorted from smallest value to largest value, then the median is defined as:

Ỹ = Y_((N + 1)/2) if $N$ is odd

Ỹ = (Y_(N/2) + Y_((N/2) + 1))/2 if $N$ is even

- mode - the mode is the value of the random sample that occurs with the greatest frequency. It is not necessarily unique. The mode is typically used in a qualitative fashion. For example, there may be a single dominant hump in the data perhaps two or more smaller humps in the data. This is usually evident from a histogram of the data.

- When taking samples from continuous populations, we need to be somewhat careful in how we define the mode. That is, any specific value may not occur more than once if the data are continuous. What may be a more meaningful, if less exact measure, is the midpoint of the class interval of the histogram with the highest peak.

### Why Different Measures

A natural question is why we have more than one measure of the typical value. The following example helps to explain why these alternative definitions are useful and necessary.

This plot shows histograms for 10,000 random numbers generated from a normal, an exponential, a Cauchy, and a lognormal distribution.

### Normal Distribution

The first histogram is a sample from a normal distribution. The mean is 0.005, the median is -0.010, and the mode is -0.144 (the mode is computed as the midpoint of the histogram interval with the highest peak).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm

## Statistics > 1.3.5 Quantitative Techniques > Measures of Location (part 2 of 4)

The normal distribution is a symmetric distribution with well-behaved tails and a single peak at the center of the distribution. By symmetric, we mean that the distribution can be folded about an axis so that the 2 sides coincide. That is, it behaves the same to the left and right of some center point. For a normal distribution, the mean, median, and mode are actually equivalent. The histogram above generates similar estimates for the mean, median, and mode. Therefore, if a histogram or normal probability plot indicates that your data are approximated well by a normal distribution, then it is reasonable to use the mean as the location estimator.

### Exponential Distribution

The second histogram is a sample from an exponential distribution. The mean is 1.001, the median is 0.684, and the mode is 0.254 (the mode is computed as the midpoint of the histogram interval with the highest peak).

The exponential distribution is a skewed, i. e., not symmetric, distribution. For skewed distributions, the mean and median are not the same. The mean will be pulled in the direction of the skewness. That is, if the right tail is heavier than the left tail, the mean will be greater than the median. Likewise, if the left tail is heavier than the right tail, the mean will be less than the median.

For skewed distributions, it is not at all obvious whether the mean, the median, or the mode is the more meaningful measure of the typical value. In this case, all three measures are useful.

### Cauchy Distribution

The third histogram is a sample from a Cauchy distribution. The mean is 3.70, the median is -0.016, and the mode is -0.362 (the mode is computed as the midpoint of the histogram interval with the highest peak).

For better visual comparison with the other data sets, we restricted the histogram of the Cauchy distribution to values between -10 and 10. The full Cauchy data set in fact has a minimum of approximately -29,000 and a maximum of approximately 89,000.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm

## Statistics > 1.3.5 Quantitative Techniques > Measures of Location (part 3 of 4)

The Cauchy distribution is a symmetric distribution with heavy tails and a single peak at the center of the distribution. The Cauchy distribution has the interesting property that collecting more data does not provide a more accurate estimate of the mean. That is, the sampling distribution of the mean is equivalent to the sampling distribution of the original data. This means that for the Cauchy distribution the mean is useless as a measure of the typical value. For this histogram, the mean of 3.7 is well above the vast majority of the data. This is caused by a few very extreme values in the tail. However, the median does provide a useful measure for the typical value.

Although the Cauchy distribution is an extreme case, it does illustrate the importance of heavy tails in measuring the mean. Extreme values in the tails distort the mean. However, these extreme values do not distort the median since the median is based on ranks. In general, for data with extreme values in the tails, the median provides a better estimate of location than does the mean.

### Lognormal Distribution

The fourth histogram is a sample from a lognormal distribution. The mean is 1.677, the median is 0.989, and the mode is 0.680 (the mode is computed as the midpoint of the histogram interval with the highest peak).

The lognormal is also a skewed distribution. Therefore the mean and median do not provide similar estimates for the location. As with the exponential distribution, there is no obvious answer to the question of which is the more meaningful measure of location.

### Robustness

There are various alternatives to the mean and median for measuring location. These alternatives were developed to address non-normal data since the mean is an optimal estimator if in fact your data are normal.

Tukey and Mosteller defined two types of robustness where robustness is a lack of susceptibility to the effects of nonnormality.

- Robustness of validity means that the confidence intervals for the population location have a 95% chance of covering the population location regardless of what the underlying distribution is.

- Robustness of efficiency refers to high effectiveness in the face of non-normal tails. That is, confidence intervals for the population location tend to be almost as narrow as the best that could be done if we knew the true shape of the distributuion.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm

## Statistics > 1.3.5 Quantitative Techniques > Measures of Location (part 4 of 4)

The mean is an example of an estimator that is the best we can do if the underlying distribution is normal. However, it lacks robustness of validity. That is, confidence intervals based on the mean tend not to be precise if the underlying distribution is in fact not normal.

The median is an example of a an estimator that tends to have robustness of validity but not robustness of efficiency.

The alternative measures of location try to balance these two concepts of robustness. That is, the confidence intervals for the case when the data are normal should be almost as narrow as the confidence intervals based on the mean. However, they should maintain their validity even if the underlying data are not normal. In particular, these alternatives address the problem of heavy-tailed distributions.

### Alternative Measures of Location

A few of the more common alternative location measures are:

- Mid-Mean - computes a mean using the data between the 25th and 75th percentiles.

- Trimmed Mean - similar to the mid-mean except different percentile values are used. A common choice is to trim 5% of the points in both the lower and upper tails, i.e., calculate the mean for data between the 5th and 95th percentiles.

- Winsorized Mean - similar to the trimmed mean. However, instead of trimming the points, they are set to the lowest (or highest) value. For example, all data below the 5th percentile are set equal to the value of the 5th percentile and all data greater than the 95th percentile are set equal to the 95th percentile.

- Mid-range = (smallest + largest)/2.

The first three alternative location estimators defined above have the advantage of the median in the sense that they are not unduly affected by extremes in the tails. However, they generate estimates that are closer to the mean for data that are normal (or nearly so).

The mid-range, since it is based on the two most extreme points, is not robust. Its use is typically restricted to situations in which the behavior at the extreme points is relevant.

The uniform random numbers case study compares the performance of several different location estimators for a particular non-normal distribution.

Most general purpose statistical software programs can compute at least some of the measures of location discussed above.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm

## Statistics > 1.3.5 Quantitative Techniques > Confidence Limits for the Mean (part 1 of 3)

Confidence Limits for the Mean

### Purpose: Interval Estimate for Mean

Confidence limits for the mean (Snedecor and Cochran, 1989) are an interval estimate for the mean. Interval estimates are often desirable because the estimate of the mean varies from sample to sample. Instead of a single estimate for the mean, a confidence interval generates a lower and upper limit for the mean. The interval estimate gives an indication of how much uncertainty there is in our estimate of the true mean. The narrower the interval, the more precise is our estimate.

Confidence limits are expressed in terms of a confidence coefficient. Although the choice of confidence coefficient is somewhat arbitrary, in practice 90 %, 95 %, and 99 % intervals are often used, with 95 % being the most commonly used.

As a technical note, a 95 % confidence interval does not mean that there is a 95 % probability that the interval contains the true mean. The interval computed from a given sample either contains the true mean or it does not. Instead, the level of confidence is associated with the method of calculating the interval. The confidence coefficient is simply the proportion of samples of a given size that may be expected to contain the true mean. That is, for a 95 % confidence interval, if many samples are collected and the confidence interval computed, in the long run about 95 % of these intervals would contain the true mean.

### Definition: Confidence Interval

Confidence limits are defined as:

Ȳ ± t_(1 - α/2, N - 1) s/√(N)

where Ȳ is the sample mean, s is the sample standard deviation, N is the sample size, α is the desired significance level, and t_1-α/2, N-1 is the 100(1-α/2) percentile of the t distribution with N - 1 degrees of freedom. Note that the confidence coefficient is 1 - α.

From the formula, it is clear that the width of the interval is controlled by two factors:

- As N increases, the interval gets narrower from the √(N) term.

- That is, one way to obtain more precise estimates for the mean is to increase the sample size.

- The larger the sample standard deviation, the larger the confidence interval. This simply means that noisy data, i.e., data with a large standard deviation, are going to generate wider intervals than data with a smaller standard deviation.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm

## Statistics > 1.3.5 Quantitative Techniques > Confidence Limits for the Mean (part 2 of 3)

### Definition: Hypothesis Test

To test whether the population mean has a specific value, μ_0, against the two-sided alternative that it does not have a value μ_0, the confidence interval is converted to hypothesis-test form. The test is a one-sample t-test, and it is defined as:

H_0: | μ = μ_0 | H_a: | μ ≠ μ_0

Test Statistic:

T = (Ȳ - μ_0)/(s/√(N)) where Ȳ, N, and s are defined as above.

Significance Level:

α. The most commonly used value for α is 0.05.

Critical Region:

Reject the null hypothesis that the mean is a specified value, μ_0, if

T < t_(α/2, N - 1)

or

T > t_(1 - α/2, N - 1)

### Confidence Interval Example

We generated a 95 %, two-sided confidence interval for the ZARR13.DAT data set based on the following information.

```
N                          = 195
MEAN                       =   9.261460
STANDARD DEVIATION         =   0.022789
t_1-0.025,N-1                 =   1.9723


LOWER LIMIT = 9.261460 - 1.9723*0.022789/√195 

UPPER LIMIT = 9.261460 + 1.9723*0.022789/√195
```

Thus, a 95 % confidence interval for the mean is (9.258242, 9.264679).

### t-Test Example

We performed a two-sided, one-sample t-test using the ZARR13.DAT data set to test the null hypothesis that the population mean is equal to 5.

```
H_0:  μ = 5 
H_a:  μ ≠ 5

Test statistic:  T = 2611.284
Degrees of freedom:  ν = 194
Significance level:  α = 0.05
Critical value:  t_1-α/2,ν = 1.9723
Critical region:  Reject H_0 if |T| > 1.9723
```

We reject the null hypotheses for our two-tailed t-test because the absolute value of the test statistic is greater than the critical value. If we were to perform an upper, one-tailed test, the critical value would be t_1-α,ν = 1.6527, and we would still reject the null hypothesis.

The confidence interval provides an alternative to the hypothesis test. If the confidence interval contains 5, then H_0 cannot be rejected. In our example, the confidence interval (9.258242, 9.264679) does not contain 5, indicating that the population mean does not equal 5 at the 0.05 level of significance.

In general, there are three possible alternative hypotheses and rejection regions for the one-sample t-test:

Alternative Hypothesis | Rejection Region

H a : μ ≠ μ 0 | | T | > t 1- α /2, ν

H a : μ > μ 0 | T > t 1- α,ν

H a : μ 0 | T t α,ν

The rejection regions for three posssible alternative hypotheses using our example data are shown in the following graphs.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm

## Statistics > 1.3.5 Quantitative Techniques > Confidence Limits for the Mean (part 3 of 3)

### Questions

Confidence limits for the mean can be used to answer the following questions:

- What is a reasonable estimate for the mean?

- How much variability is there in the estimate of the mean?

- Does a given target value fall within the confidence limits?

### Related Techniques

Two-Sample t-Test

Confidence intervals for other location estimators such as the median or mid-mean tend to be mathematically difficult or intractable. For these cases, confidence intervals can be obtained using the bootstrap.

Heat flow meter data.

Confidence limits for the mean and one-sample t-tests are available in just about all general purpose statistical software programs. Both Dataplot code and R code can be used to generate the analyses in this section. These scripts use the ZARR13.DAT data file.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm

## Statistics > 1.3.5 Quantitative Techniques > Two-Sample t -Test for Equal Means (part 1 of 2)

Two-Sample t-Test for Equal Means

### Purpose: Test if two population means are equal

The two-sample t-test (Snedecor and Cochran, 1989) is used to determine if two population means are equal. A common application is to test if a new process or treatment is superior to a current process or treatment.

There are several variations on this test.

- The data may either be paired or not paired. By paired, we mean that there is a one-to-one correspondence between the values in the two samples. That is, if X_1, X_2, ..., X_n and Y_1, Y_2, ... , Y_n are the two samples, then X_i corresponds to Y_i. For paired samples, the difference X_i - Y_i is usually calculated. For unpaired samples, the sample sizes for the two samples may or may not be equal. The formulas for paired data are somewhat simpler than the formulas for unpaired data.

- The variances of the two samples may be assumed to be equal or unequal. Equal variances yields somewhat simpler formulas, although with computers this is no longer a significant issue.

- In some applications, you may want to adopt a new process or treatment only if it exceeds the current treatment by some threshold. In this case, we can state the null hypothesis in the form that the difference between the two populations means is equal to some constant μ_1 - μ_2 = d_0 where the constant is the desired threshold.

### Definition

The two-sample t-test for unpaired data is defined as:

H_0: | μ_1 = μ_2 | H_a: | μ_1 ≠ μ_2

Test Statistic:

T = (Y_1̄ - Y_2̄)/() √(s^2_1/N_1 + s^2_2/N_2)

where N_1 and N_2 are the sample sizes, Y_1̄ and Y_2̄ are the sample means, and s^2_1 and s^2_2 are the sample variances.

If equal variances are assumed, then the formula reduces to:

T = (Y_1̄ - Y_2̄)/(s_p√(1/N_1 + 1/N_2))

where

s_p^2 = ((N_1 - 1)s^2_1 + (N_2 - 1)s^2_2)/(N_1 + N_2 - 2)

Significance Level:

α.

Critical Region:

Reject the null hypothesis that the two means are equal if

T| > t_1-α/2,ν

where t_1-α/2,ν is the critical value of the t distribution with ν degrees of freedom where

υ = ((s^2_1/N_1 + s^2_2/N_2)^2)/((s^2_1/N_1)^2/(N_1 - 1) + (s^2_2/N_2)^2/(N_2 - 1))

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda353.htm

## Statistics > 1.3.5 Quantitative Techniques > Two-Sample t -Test for Equal Means (part 2 of 2)

The above degrees of freedom are the Welch-Satterthwaite formulation. The Welch-Satterthwaite degrees of freedom are robust for unequal sample sizes and/or unequal variances. If equal variances are assumed and the sample sizes are similar, then the following simpler formula for degrees of freedom can be used: ν = N_1 + N_2 - 2.

### Two-Sample t -Test Example

The following two-sample t-test was generated for the AUTO83B.DAT data set. The data set contains miles per gallon for U.S. cars (sample 1) and for Japanese cars (sample 2); the summary statistics for each sample are shown below.

```
SAMPLE 1:
    NUMBER OF OBSERVATIONS      = 249
    MEAN                        =  20.14458
    STANDARD DEVIATION          =   6.41470
    STANDARD ERROR OF THE MEAN  =   0.40652
  
SAMPLE 2:
    NUMBER OF OBSERVATIONS      = 79
    MEAN                        = 30.48101
    STANDARD DEVIATION          =  6.10771
    STANDARD ERROR OF THE MEAN  =  0.68717
```

We are testing the hypothesis that the population means are equal for the two samples. We assume that the variances for the two samples are equal.

```
H_0:  μ_1 = μ_2
H_a:  μ_1 ≠ μ_2
```

```
Test statistic:  T = -12.62059
Pooled standard deviation:  s_p = 6.34260
Degrees of freedom:  ν = 326
Significance level:  α = 0.05
Critical value (upper tail):  t_1-α/2,ν = 1.9673
Critical region: Reject H_0 if |T| > 1.9673
```

The absolute value of the test statistic for our example, 12.62059, is greater than the critical value of 1.9673, so we reject the null hypothesis and conclude that the two population means are different at the 0.05 significance level.

In general, there are three possible alternative hypotheses and rejection regions for the one-sample t-test:

Alternative Hypothesis | Rejection Region

H a : μ 1 ≠ μ 2 | | T | > t 1-α/2,ν

H a : μ 1 > μ 2 | T > t 1-α,ν

H a : μ 1 2 | T t α,ν

For our two-tailed t-test, the critical value is t_1-α/2,ν = 1.9673, where α = 0.05 and ν = 326. If we were to perform an upper, one-tailed test, the critical value would be t_1-α,ν = 1.6495. The rejection regions for three posssible alternative hypotheses using our example data are shown below.

### Questions

Two-sample t-tests can be used to answer the following questions:

- Is process 1 equivalent to process 2?

- Is the new process better than the current process?

- Is the new process better than the current process by at least some pre-determined threshold amount?

### Related Techniques

Confidence Limits for the Mean Analysis of Variance

Ceramic strength data.

Two-sample t-tests are available in just about all general purpose statistical software programs. Both Dataplot code and R code can be used to generate the analyses in this section. These scripts use the AUTO83B.DAT data file.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda353.htm

## Statistics > 1.3.5 Quantitative Techniques > Data Used for Two-Sample t -Test

Data Used for Two-Sample t-Test

### Data Used for Two-Sample t-Test Example

The following is the data used for the two-sample t-test example. The first column is miles per gallon for U.S. cars and the second column is miles per gallon for Japanese cars. For the t-test example, rows with the second column equal to -999 were deleted.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3531.htm

## Statistics > 1.3.5 Quantitative Techniques > One-Factor ANOVA (part 1 of 3)

One-Factor ANOVA

### Purpose: Test for Equal Means Across Groups

One factor analysis of variance (Snedecor and Cochran, 1989) is a special case of analysis of variance (ANOVA), for one factor of interest, and a generalization of the two-sample t-test. The two-sample t-test is used to decide whether two groups (levels) of a factor have the same mean. One-way analysis of variance generalizes this to levels where k, the number of levels, is greater than or equal to 2.

For example, data collected on, say, five instruments have one factor (instruments) at five levels. The ANOVA tests whether instruments have a significant effect on the results.

### Definition

The Product and Process Comparisons chapter (chapter 7) contains a more extensive discussion of one-factor ANOVA, including the details for the mathematical computations of one-way analysis of variance.

The model for the analysis of variance can be stated in two mathematically equivalent ways. In the following discussion, each level of each factor is called a cell. For the one-way case, a cell and a level are equivalent since there is only one factor. In the following, the subscript i refers to the level and the subscript j refers to the observation within a level. For example, Y_23 refers to the third observation in the second level.

The first model is

Y_ij = μ_i + E_ij

This model decomposes the response into a mean for each cell and an error term. The analysis of variance provides estimates for each cell mean. These estimated cell means are the predicted values of the model and the differences between the response variable and the estimated cell means are the residuals. That is

Y_iĵ = μ̂_i

R_ij = Y_ij - μ̂_i

The second model is

Y_ij = μ + α_i + E_ij

This model decomposes the response into an overall (grand) mean, the effect of the ith factor level, and an error term. The analysis of variance provides estimates of the grand mean and the effect of the ith factor level. The predicted values and the residuals of the model are

Ŷ_ij = μ̂ + α̂_i

R_ij = Y_ij - μ̂ - α̂_i

The distinction between these models is that the second model divides the cell mean into an overall mean and the effect of the i-th factor level. This second model makes the factor effect more explicit, so we will emphasize this approach.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda354.htm

## Statistics > 1.3.5 Quantitative Techniques > One-Factor ANOVA (part 2 of 3)

### Model Validation

Note that the ANOVA model assumes that the error term, E_ij, should follow the assumptions for a univariate measurement process. That is, after performing an analysis of variance, the model should be validated by analyzing the residuals.

### One-Way ANOVA Example

A one-way analysis of variance was generated for the GEAR.DAT data set. The data set contains 10 measurements of gear diameter for ten different batches for a total of 100 measurements.

```
                   DEGREES OF     SUM OF      MEAN
SOURCE              FREEDOM      SQUARES     SQUARE    F STATISTIC 
----------------   ----------   --------    --------   -----------
BATCH                   9       0.000729    0.000081      2.2969   
RESIDUAL               90       0.003174    0.000035
TOTAL (CORRECTED)      99       0.003903    0.000039
  
RESIDUAL STANDARD DEVIATION = 0.00594

  
BATCH     N      MEAN    SD(MEAN)
---------------------------------
  1      10    0.99800    0.00188
  2      10    0.99910    0.00188
  3      10    0.99540    0.00188
  4      10    0.99820    0.00188
  5      10    0.99190    0.00188
  6      10    0.99880    0.00188
  7      10    1.00150    0.00188
  8      10    1.00040    0.00188
  9      10    0.99830    0.00188
 10      10    0.99480    0.00188
```

The ANOVA table decomposes the variance into the following component sum of squares:

- Total sum of squares. The degrees of freedom for this entry is the number of observations minus one.

- Sum of squares for the factor. The degrees of freedom for this entry is the number of levels minus one. The mean square is the sum of squares divided by the number of degrees of freedom.

- Residual sum of squares. The degrees of freedom is the total degrees of freedom minus the factor degrees of freedom. The mean square is the sum of squares divided by the number of degrees of freedom.

The sums of squares summarize how much of the variance in the data (total sum of squares) is accounted for by the factor effect (batch sum of squares) and how much is random error (residual sum of squares). Ideally, we would like most of the variance to be explained by the factor effect.

The ANOVA table provides a formal F test for the factor effect. For our example, we are testing the following hypothesis.

H_0: All individual batch means are equal. H_a: At least one batch mean is not equal to the others.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda354.htm

## Statistics > 1.3.5 Quantitative Techniques > One-Factor ANOVA (part 3 of 3)

The F statistic is the batch mean square divided by the residual mean square. This statistic follows an F distribution with (k-1) and (N-k) degrees of freedom. For our example, the critical F value (upper tail) for α = 0.05, (k-1) = 9, and (N-k) = 90 is 1.9856. Since the F statistic, 2.2969, is greater than the critical value, we conclude that there is a significant batch effect at the 0.05 level of significance.

Once we have determined that there is a significant batch effect, we might be interested in comparing individual batch means. The batch means and the standard errors of the batch means provide some information about the individual batches. However, we may want to employ multiple comparison methods for a more formal analysis. (See Box, Hunter, and Hunter for more information.)

In addition to the quantitative ANOVA output, it is recommended that any analysis of variance be complemented with model validation. At a minimum, this should include:

- a run sequence plot of the residuals,

- a normal probability plot of the residuals, and

- a scatter plot of the predicted values against the residuals.

### Question

The analysis of variance can be used to answer the following question

- Are means the same across groups in the data?

### Importance

The analysis of uncertainty depends on whether the factor significantly affects the outcome.

### Related Techniques

Two-sample t-test Multi-factor analysis of variance Regression Box plot

Most general purpose statistical software programs can generate an analysis of variance. Both Dataplot code and R code can be used to generate the analyses in this section. These scripts use the GEAR.DAT data file.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda354.htm

## Statistics > 1.3.5 Quantitative Techniques > Multi-factor Analysis of Variance (part 1 of 3)

Multi-factor Analysis of Variance

### Purpose: Detect significant factors

The analysis of variance (ANOVA) (Neter, Wasserman, and Kutner, 1990) is used to detect significant factors in a multi-factor model. In the multi-factor model, there is a response (dependent) variable and one or more factor (independent) variables. This is a common model in designed experiments where the experimenter sets the values for each of the factor variables and then measures the response variable.

Each factor can take on a certain number of values. These are referred to as the levels of a factor. The number of levels can vary betweeen factors. For designed experiments, the number of levels for a given factor tends to be small. Each factor and level combination is a cell. Balanced designs are those in which the cells have an equal number of observations and unbalanced designs are those in which the number of observations varies among cells. It is customary to use balanced designs in designed experiments.

### Definition

The Product and Process Comparisons chapter (chapter 7) contains a more extensive discussion of two-factor ANOVA, including the details for the mathematical computations.

The model for the analysis of variance can be stated in two mathematically equivalent ways. We explain the model for a two-way ANOVA (the concepts are the same for additional factors). In the following discussion, each combination of factors and levels is called a cell. In the following, the subscript i refers to the level of factor 1, j refers to the level of factor 2, and the subscript k refers to the kth observation within the (i,j)th cell. For example, Y_235 refers to the fifth observation in the second level of factor 1 and the third level of factor 2.

The first model is

Y_ijk = μ_ij + E_ijk

This model decomposes the response into a mean for each cell and an error term. The analysis of variance provides estimates for each cell mean. These cell means are the predicted values of the model and the differences between the response variable and the estimated cell means are the residuals. That is

Ŷ_ijk = μ̂_ij

R_ijk = Y_ijk - μ̂_ij

The second model is

Y_ijk = μ + α_i + β_j + E_ijk

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda355.htm
