<!-- membrick-skill-reference -->
# 1.3.5 Quantitative Techniques (2 of 4)

## Statistics > 1.3.5 Quantitative Techniques > Multi-factor Analysis of Variance (part 2 of 3)

This model decomposes the response into an overall (grand) mean, factor effects (α̂_i and β̂_j represent the effects of the i-th level of the first factor and the j-th level of the second factor, respectively), and an error term. The analysis of variance provides estimates of the grand mean and the factor effects. The predicted values and the residuals of the model are

Ŷ_ijk = μ̂ + α̂_i + β̂_j

R_ijk = Y_ijk - μ̂ - α̂_i - β̂_j

The distinction between these models is that the second model divides the cell mean into an overall mean and factor effects. This second model makes the factor effect more explicit, so we will emphasize this approach.

### Model Validation

Note that the ANOVA model assumes that the error term, E_ijk, should follow the assumptions for a univariate measurement process. That is, after performing an analysis of variance, the model should be validated by analyzing the residuals.

### Multi-Factor ANOVA Example

An analysis of variance was performed for the JAHANMI2.DAT data set. The data contains four, two-level factors: table speed, down feed rate, wheel grit size, and batch. There are 30 measurements of ceramic strength for each factor combination for a total of 480 measurements.

```
 SOURCE              DF SUM OF SQUARES    MEAN SQUARE   F STATISTIC 
 ------------------------------------------------------------------
 TABLE SPEED          1   26672.726562   26672.726562        6.7080
 DOWN FEED RATE       1   11524.053711   11524.053711        2.8982
 WHEEL GRIT SIZE      1   14380.633789   14380.633789        3.6166
 BATCH                1  727143.125000  727143.125000      182.8703
 RESIDUAL           475 1888731.500000    3976.276855
 TOTAL (CORRECTED)  479 2668446.000000    5570.868652
  
 RESIDUAL STANDARD DEVIATION = 63.05772781
  
 FACTOR          LEVEL   N      MEAN     SD(MEAN)
 ------------------------------------------------
 TABLE SPEED      -1    240  657.53168    2.87818
                   1    240  642.62286    2.87818
 DOWN FEED RATE   -1    240  645.17755    2.87818
                   1    240  654.97723    2.87818
 WHEEL GRIT SIZE  -1    240  655.55084    2.87818
                   1    240  644.60376    2.87818
 BATCH             1    240  688.99890    2.87818
                   2    240  611.15594    2.87818
```

The ANOVA decomposes the variance into the following component sum of squares:

- Total sum of squares. The degrees of freedom for this entry is the number of observations minus one.

- Sum of squares for each of the factors. The degrees of freedom for these entries are the number of levels for the factor minus one. The mean square is the sum of squares divided by the number of degrees of freedom.

- Residual sum of squares. The degrees of freedom is the total degrees of freedom minus the sum of the factor degrees of freedom. The mean square is the sum of squares divided by the number of degrees of freedom.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda355.htm

## Statistics > 1.3.5 Quantitative Techniques > Multi-factor Analysis of Variance (part 3 of 3)

The analysis of variance summarizes how much of the variance in the data (total sum of squares) is accounted for by the factor effects (factor sum of squares) and how much is due to random error (residual sum of squares). Ideally, we would like most of the variance to be explained by the factor effects. The ANOVA table provides a formal F test for the factor effects. To test the overall batch effect in our example we use the following hypotheses.

H_0: All individual batch means are equal. H_a: At least one batch mean is not equal to the others.

The F statistic is the mean square for the factor divided by the residual mean square. This statistic follows an F distribution with (k-1) and (N-k) degrees of freedom where k is the number of levels for the given factor. Here, we see that the size of the "direction" effect dominates the size of the other effects. For our example, the critical F value (upper tail) for α = 0.05, (k-1) = 1, and (N-k) = 475 is 3.86111. Thus, "table speed" and "batch" are significant at the 5 % level while "down feed rate" and "wheel grit size" are not significant at the 5 % level.

In addition to the quantitative ANOVA output, it is recommended that any analysis of variance be complemented with model validation. At a minimum, this should include

- A run sequence plot of the residuals.

- A normal probability plot of the residuals.

- A scatter plot of the predicted values against the residuals.

### Questions

The analysis of variance can be used to answer the following questions:

- Do any of the factors have a significant effect?

- Which is the most important factor?

- Can we account for most of the variability in the data?

### Related Techniques

One-factor analysis of variance Two-sample t-test Box plot Block plot DOE mean plot

The quantitative ANOVA approach can be contrasted with the more graphical EDA approach in the ceramic strength case study.

Most general purpose statistical software programs can perform multi-factor analysis of variance. Both Dataplot code and R code can be used to generate the analyses in this section. These scripts use the JAHANMI2.DAT data file.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda355.htm

## Statistics > 1.3.5 Quantitative Techniques > Measures of Scale (part 1 of 4)

Measures of Scale

### Scale, Variability, or Spread

A fundamental task in many statistical analyses is to characterize the spread, or variability, of a data set. Measures of scale are simply attempts to estimate this variability.

When assessing the variability of a data set, there are two key components:

- How spread out are the data values near the center?

- How spread out are the tails?

Different numerical summaries will give different weight to these two elements. The choice of scale estimator is often driven by which of these components you want to emphasize.

The histogram is an effective graphical technique for showing both of these components of the spread.

### Definitions of Variability

For univariate data, there are several common numerical measures of the spread:

- variance - the variance is defined as

s^2 = Σ_(i = 1)^N(Y_i - Ȳ)^2/(N - 1)

where Ȳ is the mean of the data.

The variance is roughly the arithmetic average of the squared distance from the mean. Squaring the distance from the mean has the effect of giving greater weight to values that are further from the mean. For example, a point 2 units from the mean adds 4 to the above sum while a point 10 units from the mean adds 100 to the sum. Although the variance is intended to be an overall measure of spread, it can be greatly affected by the tail behavior.

- standard deviation - the standard deviation is the square root of the variance. That is,

s = √(Σ_(i = 1)^N(Y_i - Ȳ)^2/(N - 1))

The standard deviation restores the units of the spread to the original data units (the variance squares the units).

- range - the range is the largest value minus the smallest value in a data set. Note that this measure is based only on the lowest and highest extreme values in the sample. The spread near the center of the data is not captured at all.

- average absolute deviation - the average absolute deviation (AAD) is defined as

AAD = Σ_(i = 1)^N(|Y_i - Ȳ|)/N

where Ȳ is the mean of the data and |Y| is the absolute value of Y. This measure does not square the distance from the mean, so it is less affected by extreme observations than are the variance and standard deviation.

- median absolute deviation - the median absolute deviation (MAD) is defined as

MAD = median (|Y_i - Ỹ|)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm

## Statistics > 1.3.5 Quantitative Techniques > Measures of Scale (part 2 of 4)

where Ỹ is the median of the data and |Y| is the absolute value of Y. This is a variation of the average absolute deviation that is even less affected by extremes in the tail because the data in the tails have less influence on the calculation of the median than they do on the mean.

- interquartile range - this is the value of the 75th percentile minus the value of the 25th percentile. This measure of scale attempts to measure the variability of points near the center.

In summary, the variance, standard deviation, average absolute deviation, and median absolute deviation measure both aspects of the variability; that is, the variability near the center and the variability in the tails. They differ in that the average absolute deviation and median absolute deviation do not give undue weight to the tail behavior. On the other hand, the range only uses the two most extreme points and the interquartile range only uses the middle portion of the data.

### Why Different Measures?

The following example helps to clarify why these alternative defintions of spread are useful and necessary.

This plot shows histograms for 10,000 random numbers generated from a normal, a double exponential, a Cauchy, and a Tukey-Lambda distribution.

### Normal Distribution

The first histogram is a sample from a normal distribution. The standard deviation is 0.997, the median absolute deviation is 0.681, and the range is 7.87.

The normal distribution is a symmetric distribution with well-behaved tails and a single peak at the center of the distribution. By symmetric, we mean that the distribution can be folded about an axis so that the two sides coincide. That is, it behaves the same to the left and right of some center point. In this case, the median absolute deviation is a bit less than the standard deviation due to the downweighting of the tails. The range of a little less than 8 indicates the extreme values fall within about 4 standard deviations of the mean. If a histogram or normal probability plot indicates that your data are approximated well by a normal distribution, then it is reasonable to use the standard deviation as the spread estimator.

### Double Exponential Distribution

The second histogram is a sample from a double exponential distribution. The standard deviation is 1.417, the median absolute deviation is 0.706, and the range is 17.556.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm

## Statistics > 1.3.5 Quantitative Techniques > Measures of Scale (part 3 of 4)

Comparing the double exponential and the normal histograms shows that the double exponential has a stronger peak at the center, decays more rapidly near the center, and has much longer tails. Due to the longer tails, the standard deviation tends to be inflated compared to the normal. On the other hand, the median absolute deviation is only slightly larger than it is for the normal data. The longer tails are clearly reflected in the value of the range, which shows that the extremes fall about 6 standard deviations from the mean compared to about 4 for the normal data.

### Cauchy Distribution

The third histogram is a sample from a Cauchy distribution. The standard deviation is 998.389, the median absolute deviation is 1.16, and the range is 118,953.6.

The Cauchy distribution is a symmetric distribution with heavy tails and a single peak at the center of the distribution. The Cauchy distribution has the interesting property that collecting more data does not provide a more accurate estimate for the mean or standard deviation. That is, the sampling distribution of the means and standard deviation are equivalent to the sampling distribution of the original data. That means that for the Cauchy distribution the standard deviation is useless as a measure of the spread. From the histogram, it is clear that just about all the data are between about -5 and 5. However, a few very extreme values cause both the standard deviation and range to be extremely large. However, the median absolute deviation is only slightly larger than it is for the normal distribution. In this case, the median absolute deviation is clearly the better measure of spread.

Although the Cauchy distribution is an extreme case, it does illustrate the importance of heavy tails in measuring the spread. Extreme values in the tails can distort the standard deviation. However, these extreme values do not distort the median absolute deviation since the median absolute deviation is based on ranks. In general, for data with extreme values in the tails, the median absolute deviation or interquartile range can provide a more stable estimate of spread than the standard deviation.

### Tukey-Lambda Distribution

The fourth histogram is a sample from a Tukey lambda distribution with shape parameter λ = 1.2. The standard deviation is 0.49, the median absolute deviation is 0.427, and the range is 1.666.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm

## Statistics > 1.3.5 Quantitative Techniques > Measures of Scale (part 4 of 4)

The Tukey lambda distribution has a range limited to (-1/λ,1/λ). That is, it has truncated tails. In this case the standard deviation and median absolute deviation have closer values than for the other three examples which have significant tails.

### Robustness

Tukey and Mosteller defined two types of robustness where robustness is a lack of susceptibility to the effects of nonnormality.

- Robustness of validity means that the confidence intervals for a measure of the population spread (e.g., the standard deviation) have a 95 % chance of covering the true value (i.e., the population value) of that measure of spread regardless of the underlying distribution.

- Robustness of efficiency refers to high effectiveness in the face of non-normal tails. That is, confidence intervals for the measure of spread tend to be almost as narrow as the best that could be done if we knew the true shape of the distribution.

The standard deviation is an example of an estimator that is the best we can do if the underlying distribution is normal. However, it lacks robustness of validity. That is, confidence intervals based on the standard deviation tend to lack precision if the underlying distribution is in fact not normal.

The median absolute deviation and the interquartile range are estimates of scale that have robustness of validity. However, they are not particularly strong for robustness of efficiency.

If histograms and probability plots indicate that your data are in fact reasonably approximated by a normal distribution, then it makes sense to use the standard deviation as the estimate of scale. However, if your data are not normal, and in particular if there are long tails, then using an alternative measure such as the median absolute deviation, average absolute deviation, or interquartile range makes sense. The range is used in some applications, such as quality control, for its simplicity. In addition, comparing the range to the standard deviation gives an indication of the spread of the data in the tails.

Since the range is determined by the two most extreme points in the data set, we should be cautious about its use for large values of N.

Tukey and Mosteller give a scale estimator that has both robustness of validity and robustness of efficiency. However, it is more complicated and we do not give the formula here.

Most general purpose statistical software programs can generate at least some of the measures of scale discusssed above.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm

## Statistics > 1.3.5 Quantitative Techniques > Bartlett's Test (part 1 of 2)

Bartlett's Test

### Purpose: Test for Homogeneity of Variances

Bartlett's test (Snedecor and Cochran, 1983) is used to test if k samples have equal variances. Equal variances across samples is called homogeneity of variances. Some statistical tests, for example the analysis of variance, assume that variances are equal across groups or samples. The Bartlett test can be used to verify that assumption.

Bartlett's test is sensitive to departures from normality. That is, if your samples come from non-normal distributions, then Bartlett's test may simply be testing for non-normality. The Levene test is an alternative to the Bartlett test that is less sensitive to departures from normality.

### Definition

The Bartlett test is defined as:

H_0:

σ_1^2 = σ_2^2 = ... = σ_k^2

H_a:

σ_i^2 ≠ σ_j^2 for at least one pair (i,j).

Test Statistic:

The Bartlett test statistic is designed to test for equality of variances across groups against the alternative that variances are unequal for at least two groups.

T = ((N - k) ln s^2_p - Σ_(i = 1)^k(N_i - 1) ln s^2_i)/(1 + (1/(3(k - 1)))((Σ_(i = 1)^k1/(N_i - 1)) - 1/(N - k)))

In the above, s_i^2 is the variance of the ith group, N is the total sample size, N_i is the sample size of the ith group, k is the number of groups, and s_p^2 is the pooled variance. The pooled variance is a weighted average of the group variances and is defined as:

s^2_p = Σ_(i = 1)^k(N_i - 1)s^2_i/(N - k)

Significance Level:

α

Critical Region:

The variances are judged to be unequal if,

T > χ^2_(1 - α, k - 1)

where χ^2_(1 - α, k - 1) is the critical value of the chi-square distribution with k - 1 degrees of freedom and a significance level of α.

An alternate definition (Dixon and Massey, 1969) is based on an approximation to the F distribution. This definition is given in the Product and Process Comparisons chapter (chapter 7).

### Example

Bartlett's test was performed for the GEAR.DAT data set. The data set contains 10 measurements of gear diameter for ten different batches for a total of 100 measurements.

```
H_0:  σ_1^2 = σ_2^2 = ... = σ_10^2 
H_a:  At least one σ_i^2 is not equal to the others.
```

```
Test statistic:  T = 20.78580
Degrees of freedom:  k - 1 = 9
Significance level:  α = 0.05
Critical value:  Χ^ 2_1-α,k-1 = 16.919
Critical region: Reject H_0 if T > 16.919
```

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda357.htm

## Statistics > 1.3.5 Quantitative Techniques > Bartlett's Test (part 2 of 2)

We are testing the null hypothesis that the batch variances are all equal. Because the test statistic is larger than the critical value, we reject the null hypotheses at the 0.05 significance level and conclude that at least one batch variance is different from the others.

### Question

Bartlett's test can be used to answer the following question:

- Is the assumption of equal variances valid?

### Importance

Bartlett's test is useful whenever the assumption of equal variances is made. In particular, this assumption is made for the frequently used one-way analysis of variance. In this case, Bartlett's or Levene's test should be applied to verify the assumption.

### Related Techniques

Standard Deviation Plot Box Plot Levene Test Chi-Square Test Analysis of Variance

Heat flow meter data

The Bartlett test is available in many general purpose statistical software programs. Both Dataplot code and R code can be used to generate the analyses in this section. These scripts use the GEAR.DAT data file.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda357.htm

## Statistics > 1.3.5 Quantitative Techniques > Chi-Square Test for the Standard Deviation (part 1 of 2)

Chi-Square Test for the Variance

### Purpose: Test if the variance is equal to a specified value

A chi-square test ( Snedecor and Cochran, 1983) can be used to test if the variance of a population is equal to a specified value. This test can be either a two-sided test or a one-sided test. The two-sided version tests against the alternative that the true variance is either less than or greater than the specified value. The one-sided version only tests in one direction. The choice of a two-sided or one-sided test is determined by the problem. For example, if we are testing a new process, we may only be concerned if its variability is greater than the variability of the current process.

### Definition

The chi-square hypothesis test is defined as:

H_0: | σ^2 = σ_0^2 | H_a: | σ^2 < σ_0^2

for a lower one-tailed test

σ^2 > σ_0^2

for an upper one-tailed test

σ^2 ≠ σ_0^2

for a two-tailed test

Test Statistic:

T = (N - 1)(s/σ_0)^2

where N is the sample size and s is the sample standard deviation. The key element of this formula is the ratio s/σ_0 which compares the ratio of the sample standard deviation to the target standard deviation. The more this ratio deviates from 1, the more likely we are to reject the null hypothesis.

Significance Level:

α.

Critical Region:

Reject the null hypothesis that the variance is a specified value, σ_0^2, if

T > χ^2_(1 - α, N - 1)

for an upper one-tailed alternative

T < χ^2_(α, N - 1)

for a lower one-tailed alternative

T < χ^2_(α/2, N - 1) or T > χ^2_(1 - α/2, N - 1)

for a two-tailed alternative

where χ^2_(., N - 1) is the critical value of the chi-square distribution with N - 1 degrees of freedom.

The formula for the hypothesis test can easily be converted to form an interval estimate for the variance:

√(((N - 1)s^2)/(χ^2_(1 - α/2, N - 1))) ≤ σ ≤ √(((N - 1)s^2)/(χ^2_(α/2, N - 1)))

A confidence interval for the standard deviation is computed by taking the square root of the upper and lower limits of the confidence interval for the variance.

### Chi-Square Test Example

A chi-square test was performed for the GEAR.DAT data set. The observed variance for the 100 measurements of gear diameter is 0.00003969 (the standard deviation is 0.0063). We will test the null hypothesis that the true variance is equal to 0.01.

```
H_0:  σ^2 = 0.01
H_a:  σ^2 ≠ 0.01
```

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda358.htm

## Statistics > 1.3.5 Quantitative Techniques > Chi-Square Test for the Standard Deviation (part 2 of 2)

```
Test statistic:  T = 0.3903
Degrees of freedom:  N - 1 = 99
Significance level:  α = 0.05
Critical values:  Χ^ 2_α/2,N-1 = 73.361 
                  Χ^ 2_1-α/2,N-1 = 128.422
Critical region: Reject H_0 if T < 73.361 or T > 128.422
```

The test statistic value of 0.3903 is much smaller than the lower critical value, so we reject the null hypothesis and conclude that the variance is not equal to 0.01.

### Questions

The chi-square test can be used to answer the following questions:

- Is the variance equal to some pre-determined threshold value?

- Is the variance greater than some pre-determined threshold value?

- Is the variance less than some pre-determined threshold value?

### Related Techniques

F Test Bartlett Test Levene Test

The chi-square test for the variance is available in many general purpose statistical software programs. Both Dataplot code and R code can be used to generate the analyses in this section. These scripts use the GEAR.DAT data file.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda358.htm

## Statistics > 1.3.5 Quantitative Techniques > Data Used for Chi-Square Test for the Standard Deviation (part 1 of 2)

Data Used for Chi-Square Test for the Variance

### Data Used for Chi-Square Test for the Variance Example

The following are the data used for the chi-square test for the variance example. The first column is gear diameter and the second column is batch number. Only the first column is used for this example.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3581.htm

## Statistics > 1.3.5 Quantitative Techniques > Data Used for Chi-Square Test for the Standard Deviation (part 2 of 2)

```
  1.006          1.000
  0.996          1.000
  0.998          1.000
  1.000          1.000
  0.992          1.000
  0.993          1.000
  1.002          1.000
  0.999          1.000
  0.994          1.000
  1.000          1.000
  0.998          2.000
  1.006          2.000
  1.000          2.000
  1.002          2.000
  0.997          2.000
  0.998          2.000
  0.996          2.000
  1.000          2.000
  1.006          2.000
  0.988          2.000
  0.991          3.000
  0.987          3.000
  0.997          3.000
  0.999          3.000
  0.995          3.000
  0.994          3.000
  1.000          3.000
  0.999          3.000
  0.996          3.000
  0.996          3.000
  1.005          4.000
  1.002          4.000
  0.994          4.000
  1.000          4.000
  0.995          4.000
  0.994          4.000
  0.998          4.000
  0.996          4.000
  1.002          4.000
  0.996          4.000
  0.998          5.000
  0.998          5.000
  0.982          5.000
  0.990          5.000
  1.002          5.000
  0.984          5.000
  0.996          5.000
  0.993          5.000
  0.980          5.000
  0.996          5.000
  1.009          6.000
  1.013          6.000
  1.009          6.000
  0.997          6.000
  0.988          6.000
  1.002          6.000
  0.995          6.000
  0.998          6.000
  0.981          6.000
  0.996          6.000
  0.990          7.000
  1.004          7.000
  0.996          7.000
  1.001          7.000
  0.998          7.000
  1.000          7.000
  1.018          7.000
  1.010          7.000
  0.996          7.000
  1.002          7.000
  0.998          8.000
  1.000          8.000
  1.006          8.000
  1.000          8.000
  1.002          8.000
  0.996          8.000
  0.998          8.000
  0.996          8.000
  1.002          8.000
  1.006          8.000
  1.002          9.000
  0.998          9.000
  0.996          9.000
  0.995          9.000
  0.996          9.000
  1.004          9.000
  1.004          9.000
  0.998          9.000
  0.999          9.000
  0.991          9.000
  0.991         10.000
  0.995         10.000
  0.984         10.000
  0.994         10.000
  0.997         10.000
  0.997         10.000
  0.991         10.000
  0.998         10.000
  1.004         10.000
  0.997         10.000
```

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3581.htm

## Statistics > 1.3.5 Quantitative Techniques > F-Test for Equality of Two Standard Deviations (part 1 of 2)

F-Test for Equality of Two Variances

### Purpose: Test if variances from two populations are equal

An F-test (Snedecor and Cochran, 1983) is used to test if the variances of two populations are equal. This test can be a two-tailed test or a one-tailed test. The two-tailed version tests against the alternative that the variances are not equal. The one-tailed version only tests in one direction, that is the variance from the first population is either greater than or less than (but not both) the second population variance. The choice is determined by the problem. For example, if we are testing a new process, we may only be interested in knowing if the new process is less variable than the old process.

### Definition

The F hypothesis test is defined as:

H_0: | σ_1^2 = σ_2^2 | H_a: | σ_1^2 < σ_2^2

for a lower one-tailed test

σ_1^2 > σ_2^2

for an upper one-tailed test

σ_1^2 ≠ σ_2^2

for a two-tailed test

Test Statistic:

F = s^2_1/s^2_2

where s^2_1 and s^2_2 and are the sample variances. The more this ratio deviates from 1, the stronger the evidence for unequal population variances.

Significance Level:

α

Critical Region:

The hypothesis that the two variances are equal is rejected if

F > F_(α,N_1 - 1,N_2 - 1)

for an upper one-tailed test

F < F_(1 - α,N_1 - 1,N_2 - 1)

for a lower one-tailed test

F < F_(1 - α/2,N_1 - 1,N_2 - 1)

or

F > F_(α/2,N_1 - 1,N_2 - 1)

for a two-tailed test

where F_α, N_1-1, N_2-1 is the critical value of the F distribution with N_1-1 and N_2-1 degrees of freedom and a significance level of α.

In the above formulas for the critical regions, the Handbook follows the convention that F_α is the upper critical value from the F distribution and F_1-α is the lower critical value from the F distribution. Note that this is the opposite of the designation used by some texts and software programs.

### F Test Example

The following F-test was generated for the JAHANMI2.DAT data set. The data set contains 480 ceramic strength measurements for two batches of material. The summary statistics for each batch are shown below.

```
BATCH 1:
   NUMBER OF OBSERVATIONS      =      240
   MEAN                        =    688.9987
   STANDARD DEVIATION          =    65.54909
  
BATCH 2:
   NUMBER OF OBSERVATIONS      =      240
   MEAN                        =    611.1559
   STANDARD DEVIATION          =    61.85425
```

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda359.htm

## Statistics > 1.3.5 Quantitative Techniques > F-Test for Equality of Two Standard Deviations (part 2 of 2)

We are testing the null hypothesis that the variances for the two batches are equal.

```
H_0:  σ_1^2 = σ_2^2 
H_a:  σ_1^2 ≠ σ_2^2 
```

```
Test statistic:  F = 1.123037
Numerator degrees of freedom:  N_1 - 1 = 239
Denominator degrees of freedom:  N_2 - 1 = 239
Significance level:  α = 0.05
Critical values:  F(1-α/2,N_1-1,N_2-1) = 0.7756
                  F(α/2,N_1-1,N_2-1) = 1.2894
Rejection region:  Reject H_0 if F < 0.7756 or F > 1.2894
```

The F test indicates that there is not enough evidence to reject the null hypothesis that the two batch variancess are equal at the 0.05 significance level.

### Questions

The F-test can be used to answer the following questions:

- Do two samples come from populations with equal variancess?

- Does a new process, treatment, or test reduce the variability of the current process?

### Related Techniques

Quantile-Quantile Plot Bihistogram Chi-Square Test Bartlett's Test Levene Test

Ceramic strength data.

The F-test for equality of two variances is available in many general purpose statistical software programs. Both Dataplot code and R code can be used to generate the analyses in this section. These scripts use the AUTO83B.DAT data file.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda359.htm

## Statistics > 1.3.5 Quantitative Techniques > Levene Test for Equality of Variances (part 1 of 2)

Levene Test for Equality of Variances

### Purpose: Test for Homogeneity of Variances

Levene's test ( Levene 1960) is used to test if k samples have equal variances. Equal variances across samples is called homogeneity of variance. Some statistical tests, for example the analysis of variance, assume that variances are equal across groups or samples. The Levene test can be used to verify that assumption.

Levene's test is an alternative to the Bartlett test. The Levene test is less sensitive than the Bartlett test to departures from normality. If you have strong evidence that your data do in fact come from a normal, or nearly normal, distribution, then Bartlett's test has better performance.

### Definition

The Levene test is defined as:

H_0:

σ_1^2 = σ_2^2 =... = σ_k^2

H_a:

σ_i^2 ≠ σ_j^2 for at least one pair (i,j).

Test Statistic:

Given a variable Y with sample of size N divided into k subgroups, where N_i is the sample size of the ith subgroup, the Levene test statistic is defined as:

W = ((N - k))/((k - 1)) (Σ_(i = 1)^k N_i(Z̄_i.-Z̄_..)^2)/() Σ_(i = 1)^kΣ_(j = 1)^N_i(Z_ij - Z̄_i.)^2

where Z_ij can have one of the following three definitions:

- Z_ij = |Y_ij - Ȳ_i.

- where Ȳ_i. is the mean of the i-th subgroup.

- Z_ij = |Y_ij - Ỹ_i.

- where Ỹ_i. is the median of the i-th subgroup.

- Z_ij = |Y_ij - Ȳ_i.'

- where Ȳ_i.' is the 10% trimmed mean of the i-th subgroup.

Z̄_i. are the group means of the Z_ij and Z̄_.. is the overall mean of the Z_ij.

The three choices for defining Z_ij determine the robustness and power of Levene's test. By robustness, we mean the ability of the test to not falsely detect unequal variances when the underlying data are not normally distributed and the variables are in fact equal. By power, we mean the ability of the test to detect unequal variances when the variances are in fact unequal.

Levene's original paper only proposed using the mean. Brown and Forsythe (1974)) extended Levene's test to use either the median or the trimmed mean in addition to the mean. They performed Monte Carlo studies that indicated that using the trimmed mean performed best when the underlying data followed a Cauchy distribution (i.e., heavy-tailed) and the median performed best when the underlying data followed a χ^2_4 (i.e., skewed) distribution. Using the mean provided the best power for symmetric, moderate-tailed, distributions.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35a.htm

## Statistics > 1.3.5 Quantitative Techniques > Levene Test for Equality of Variances (part 2 of 2)

Although the optimal choice depends on the underlying distribution, the definition based on the median is recommended as the choice that provides good robustness against many types of non-normal data while retaining good power. If you have knowledge of the underlying distribution of the data, this may indicate using one of the other choices.

Significance Level:

α

Critical Region:

The Levene test rejects the hypothesis that the variances are equal if

W > F_α, k-1, N-k

where F_α, k-1, N-k is the upper critical value of the F distribution with k-1 and N-k degrees of freedom at a significance level of α.

In the above formulas for the critical regions, the Handbook follows the convention that F_α is the upper critical value from the F distribution and F_1-α is the lower critical value. Note that this is the opposite of some texts and software programs.

### Levene's Test Example

Levene's test, based on the median, was performed for the GEAR.DAT data set. The data set includes ten measurements of gear diameter for each of ten batches for a total of 100 measurements.

```
H_0:  σ_1^2 = ... = σ_10^2
H_a:  σ_1^2 ≠ ... ≠ σ_10^2
```

```
Test statistic:  W = 1.705910
Degrees of freedom:  k-1 = 10-1 = 9
                     N-k = 100-10 = 90
Significance level:  α = 0.05
Critical value (upper tail):  F_α,k-1,N-k = 1.9855 
Critical region: Reject H_0 if F > 1.9855 
```

We are testing the hypothesis that the group variances are equal. We fail to reject the null hypothesis at the 0.05 significance level since the value of the Levene test statistic is less than the critical value. We conclude that there is insufficient evidence to claim that the variances are not equal.

### Question

Levene's test can be used to answer the following question:

- Is the assumption of equal variances valid?

### Related Techniques

Standard Deviation Plot Box Plot Bartlett Test Chi-Square Test Analysis of Variance

The Levene test is available in some general purpose statistical software programs. Both Dataplot code and R code can be used to generate the analyses in this section. These scripts use the GEAR.DAT data file.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35a.htm

## Statistics > 1.3.5 Quantitative Techniques > Measures of Skewness and Kurtosis (part 1 of 3)

Measures of Skewness and Kurtosis

### Skewness and Kurtosis

A fundamental task in many statistical analyses is to characterize the location and variability of a data set. A further characterization of the data includes skewness and kurtosis.

Skewness is a measure of symmetry, or more precisely, the lack of symmetry. A distribution, or data set, is symmetric if it looks the same to the left and right of the center point.

Kurtosis is a measure of whether the data are heavy-tailed or light-tailed relative to a normal distribution. That is, data sets with high kurtosis tend to have heavy tails, or outliers. Data sets with low kurtosis tend to have light tails, or lack of outliers. A uniform distribution would be the extreme case.

The histogram is an effective graphical technique for showing both the skewness and kurtosis of data set.

### Definition of Skewness

For univariate data Y_1, Y_2, ..., Y_N, the formula for skewness is:

g_1 = (Σ_(i = 1)^N(Y_i - Ȳ)^3/N)/(s^3)

where Ȳ is the mean, s is the standard deviation, and N is the number of data points. Note that in computing the skewness, the s is computed with N in the denominator rather than N - 1.

The above formula for skewness is referred to as the Fisher-Pearson coefficient of skewness. Many software programs actually compute the adjusted Fisher-Pearson coefficient of skewness

G_1 = (√(N(N - 1)))/(N - 2) (Σ_(i = 1)^N(Y_i - Ȳ)^3/N)/(s^3)

This is an adjustment for sample size. The adjustment approaches 1 as N gets large. For reference, the adjustment factor is 1.49 for N = 5, 1.19 for N = 10, 1.08 for N = 20, 1.05 for N = 30, and 1.02 for N = 100.

The skewness for a normal distribution is zero, and any symmetric data should have a skewness near zero. Negative values for the skewness indicate data that are skewed left and positive values for the skewness indicate data that are skewed right. By skewed left, we mean that the left tail is long relative to the right tail. Similarly, skewed right means that the right tail is long relative to the left tail. If the data are multi-modal, then this may affect the sign of the skewness.

Some measurements have a lower bound and are skewed right. For example, in reliability studies, failure times cannot be negative.

It should be noted that there are alternative definitions of skewness in the literature. For example, the Galton skewness (also known as Bowley's skewness) is defined as

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35b.htm
