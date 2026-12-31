<!-- membrick-skill-reference -->
# 1.3.5 Quantitative Techniques (3 of 4)

## Statistics > 1.3.5 Quantitative Techniques > Measures of Skewness and Kurtosis (part 2 of 3)

Galton skewness = (Q_1 + Q_3 - 2 Q_2)/(Q_3 - Q_1)

where Q_1 is the lower quartile, Q_3 is the upper quartile, and Q_2 is the median.

The Pearson 2 skewness coefficient is defined as

S_k_2 = 3 ((Ȳ - Ỹ))/s

where Ỹ is the sample median.

There are many other definitions for skewness that will not be discussed here.

### Definition of Kurtosis

For univariate data Y_1, Y_2, ..., Y_N, the formula for kurtosis is:

kurtosis = (Σ_(i = 1)^N(Y_i - Ȳ)^4/N)/() s^4

where Ȳ is the mean, s is the standard deviation, and N is the number of data points. Note that in computing the kurtosis, the standard deviation is computed using N in the denominator rather than N - 1.

### Alternative Definition of Kurtosis

The kurtosis for a standard normal distribution is three. For this reason, some sources use the following definition of kurtosis (often referred to as "excess kurtosis"):

kurtosis = (Σ_(i = 1)^N(Y_i - Ȳ)^4/N)/() s^4 - 3

This definition is used so that the standard normal distribution has a kurtosis of zero. In addition, with the second definition positive kurtosis indicates a "heavy-tailed" distribution and negative kurtosis indicates a "light tailed" distribution.

Which definition of kurtosis is used is a matter of convention (this handbook uses the original definition). When using software to compute the sample kurtosis, you need to be aware of which convention is being followed. Many sources use the term kurtosis when they are actually computing "excess kurtosis", so it may not always be clear.

### Examples

The following example shows histograms for 10,000 random numbers generated from a normal, a double exponential, a Cauchy, and a Weibull distribution.

### Normal Distribution

The first histogram is a sample from a normal distribution. The normal distribution is a symmetric distribution with well-behaved tails. This is indicated by the skewness of 0.03. The kurtosis of 2.96 is near the expected value of 3. The histogram verifies the symmetry.

### Double Exponential Distribution

The second histogram is a sample from a double exponential distribution. The double exponential is a symmetric distribution. Compared to the normal, it has a stronger peak, more rapid decay, and heavier tails. That is, we would expect a skewness near zero and a kurtosis higher than 3. The skewness is 0.06 and the kurtosis is 5.9.

### Cauchy Distribution

The third histogram is a sample from a Cauchy distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35b.htm

## Statistics > 1.3.5 Quantitative Techniques > Measures of Skewness and Kurtosis (part 3 of 3)

For better visual comparison with the other data sets, we restricted the histogram of the Cauchy distribution to values between -10 and 10. The full data set for the Cauchy data in fact has a minimum of approximately -29,000 and a maximum of approximately 89,000.

The Cauchy distribution is a symmetric distribution with heavy tails and a single peak at the center of the distribution. Since it is symmetric, we would expect a skewness near zero. Due to the heavier tails, we might expect the kurtosis to be larger than for a normal distribution. In fact the skewness is 69.99 and the kurtosis is 6,693. These extremely high values can be explained by the heavy tails. Just as the mean and standard deviation can be distorted by extreme values in the tails, so too can the skewness and kurtosis measures.

### Weibull Distribution

The fourth histogram is a sample from a Weibull distribution with shape parameter 1.5. The Weibull distribution is a skewed distribution with the amount of skewness depending on the value of the shape parameter. The degree of decay as we move away from the center also depends on the value of the shape parameter. For this data set, the skewness is 1.08 and the kurtosis is 4.46, which indicates moderate skewness and kurtosis.

### Dealing with Skewness and Kurtosis

Many classical statistical tests and intervals depend on normality assumptions. Significant skewness and kurtosis clearly indicate that data are not normal. If a data set exhibits significant skewness or kurtosis (as indicated by a histogram or the numerical measures), what can we do about it?

One approach is to apply some type of transformation to try to make the data normal, or more nearly normal. The Box-Cox transformation is a useful technique for trying to normalize a data set. In particular, taking the log or square root of a data set is often useful for data that exhibit moderate right skewness.

Another approach is to use techniques based on distributions other than the normal. For example, in reliability studies, the exponential, Weibull, and lognormal distributions are typically used as a basis for modeling rather than using the normal distribution. The probability plot correlation coefficient plot and the probability plot are useful tools for determining a good distributional model for the data.

The skewness and kurtosis coefficients are available in most general purpose statistical software programs.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35b.htm

## Statistics > 1.3.5 Quantitative Techniques > Autocorrelation (part 1 of 2)

Autocorrelation

### Purpose: Detect Non-Randomness, Time Series Modeling

The autocorrelation ( Box and Jenkins, 1976) function can be used for the following two purposes:

- To detect non-randomness in data.

- To identify an appropriate time series model if the data are not random.

### Definition

Given measurements, Y_1, Y_2, ..., Y_N at time X_1, X_2, ..., X_N, the lag k autocorrelation function is defined as

r_k = (Σ_(i = 1)^(N - k)(Y_i - Ȳ)(Y_(i + k) - Ȳ))/(Σ_(i = 1)^N(Y_i - Ȳ)^2)

Although the time variable, X, is not used in the formula for autocorrelation, the assumption is that the observations are equi-spaced.

Autocorrelation is a correlation coefficient. However, instead of correlation between two different variables, the correlation is between two values of the same variable at times X_i and X_i+k.

When the autocorrelation is used to detect non-randomness, it is usually only the first (lag 1) autocorrelation that is of interest. When the autocorrelation is used to identify an appropriate time series model, the autocorrelations are usually plotted for many lags.

### Autocorrelation Example

Lag-one autocorrelations were computed for the the LEW.DAT data set.

```
 
 lag     autocorrelation
  0.      1.00
  1.     -0.31
  2.     -0.74
  3.      0.77
  4.      0.21
  5.     -0.90
  6.      0.38
  7.      0.63
  8.     -0.77
  9.     -0.12
 10.      0.82
 11.     -0.40
 12.     -0.55
 13.      0.73
 14.      0.07
 15.     -0.76
 16.      0.40
 17.      0.48
 18.     -0.70
 19.     -0.03
 20.      0.70
 21.     -0.41
 22.     -0.43
 23.      0.67
 24.      0.00
 25.     -0.66
 26.      0.42
 27.      0.39
 28.     -0.65
 29.      0.03
 30.      0.63
 31.     -0.42
 32.     -0.36
 33.      0.64
 34.     -0.05
 35.     -0.60
 36.      0.43
 37.      0.32
 38.     -0.64
 39.      0.08
 40.      0.58
 41.     -0.45
 42.     -0.28
 43.      0.62
 44.     -0.10
 45.     -0.55
 46.      0.45
 47.      0.25
 48.     -0.61
 49.      0.14

   
```

### Questions

The autocorrelation function can be used to answer the following questions.

- Was this sample data set generated from a random process?

- Would a non-linear or time series model be a more appropriate model for these data than a simple constant plus error model?

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35c.htm

## Statistics > 1.3.5 Quantitative Techniques > Autocorrelation (part 2 of 2)

### Importance

Randomness is one of the key assumptions in determining if a univariate statistical process is in control. If the assumptions of constant location and scale, randomness, and fixed distribution are reasonable, then the univariate process can be modeled as:

Y_i = A_0 + E_i

where E_i is an error term.

If the randomness assumption is not valid, then a different model needs to be used. This will typically be either a time series model or a non-linear model (with time as the independent variable).

### Related Techniques

Autocorrelation Plot Run Sequence Plot Lag Plot Runs Test

The heat flow meter data demonstrate the use of autocorrelation in determining if the data are from a random process.

The autocorrelation capability is available in most general purpose statistical software programs. Both Dataplot code and R code can be used to generate the analyses in this section. These scripts use the LEW.DAT data file.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35c.htm

## Statistics > 1.3.5 Quantitative Techniques > Runs Test for Detecting Non-randomness (part 1 of 2)

Runs Test for Detecting Non-randomness

### Purpose: Detect Non-Randomness

The runs test (Bradley, 1968) can be used to decide if a data set is from a random process.

A run is defined as a series of increasing values or a series of decreasing values. The number of increasing, or decreasing, values is the length of the run. In a random data set, the probability that the (I+1)th value is larger or smaller than the Ith value follows a binomial distribution, which forms the basis of the runs test.

### Typical Analysis and Test Statistics

The first step in the runs test is to count the number of runs in the data sequence. There are several ways to define runs in the literature, however, in all cases the formulation must produce a dichotomous sequence of values. For example, a series of 20 coin tosses might produce the following sequence of heads (H) and tails (T).

H H T T H T H H H H T H H T T T T T H H

The number of runs for this series is nine. There are 11 heads and 9 tails in the sequence.

### Definition

We will code values above the median as positive and values below the median as negative. A run is defined as a series of consecutive positive (or negative) values. The runs test is defined as:

H_0:

the sequence was produced in a random manner

H_a:

the sequence was not produced in a random manner

Test Statistic:

The test statistic is

Z = (R - R̄)/s_R

where R is the observed number of runs, R̄, is the expected number of runs, and s_R is the standard deviation of the number of runs. The values of R̄ and s_R are computed as follows:

R̄ = (2 n_1 n_2)/(n_1 + n_2) + 1

s_R^2 = (2 n_1 n_2(2 n_1 n_2 - n_1 - n_2))/() (n_1 + n_2)^2 (n_1 + n_2 - 1)

with n_1 and n_2 denoting the number of positive and negative values in the series.

Significance Level:

α

Critical Region:

The runs test rejects the null hypothesis if

Z| > Z_1-α/2

For a large-sample runs test (where n_1 > 10 and n_2 > 10), the test statistic is compared to a standard normal table. That is, at the 5 % significance level, a test statistic with an absolute value greater than 1.96 indicates non-randomness. For a small-sample runs test, there are tables to determine critical values that depend on values of n_1 and n_2 (Mendenhall, 1982).

### Runs Test Example

A runs test was performed for 200 measurements of beam deflection contained in the LEW.DAT data set.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35d.htm

## Statistics > 1.3.5 Quantitative Techniques > Runs Test for Detecting Non-randomness (part 2 of 2)

```
 
H_0:  the sequence was produced in a random manner
H_a:  the sequence was not produced in a random manner  
```

```
Test statistic:  Z = 2.6938
Significance level:  α = 0.05
Critical value (upper tail):  Z_1-α/2 = 1.96 
Critical region: Reject H_0 if |Z| > 1.96 
```

Since the test statistic is greater than the critical value, we conclude that the data are not random at the 0.05 significance level.

### Question

The runs test can be used to answer the following question:

- Were these sample data generated from a random process?

### Importance

Randomness is one of the key assumptions in determining if a univariate statistical process is in control. If the assumptions of constant location and scale, randomness, and fixed distribution are reasonable, then the univariate process can be modeled as:

Y_i = A_0 + E_i

where E_i is an error term.

If the randomness assumption is not valid, then a different model needs to be used. This will typically be either a times series model or a non-linear model (with time as the independent variable).

### Related Techniques

Autocorrelation Run Sequence Plot Lag Plot

Heat flow meter data

Most general purpose statistical software programs support a runs test. Both Dataplot code and R code can be used to generate the analyses in this section. These scripts use the LEW.DAT data file.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35d.htm

## Statistics > 1.3.5 Quantitative Techniques > Anderson-Darling Test (part 1 of 3)

Anderson-Darling Test

### Purpose: Test for Distributional Adequacy

The Anderson-Darling test (Stephens, 1974) is used to test if a sample of data came from a population with a specific distribution. It is a modification of the Kolmogorov-Smirnov (K-S) test and gives more weight to the tails than does the K-S test. The K-S test is distribution free in the sense that the critical values do not depend on the specific distribution being tested (note that this is true only for a fully specified distribution, i.e. the parameters are known). The Anderson-Darling test makes use of the specific distribution in calculating critical values. This has the advantage of allowing a more sensitive test and the disadvantage that critical values must be calculated for each distribution. Currently, tables of critical values are available for the normal, uniform, lognormal, exponential, Weibull, extreme value type I, generalized Pareto, and logistic distributions. We do not provide the tables of critical values in this Handbook (see Stephens 1974, 1976, 1977, and 1979) since this test is usually applied with a statistical software program that will print the relevant critical values.

The Anderson-Darling test is an alternative to the chi-square and Kolmogorov-Smirnov goodness-of-fit tests.

### Definition

The Anderson-Darling test is defined as:

H_0:

The data follow a specified distribution.

H_a:

The data do not follow the specified distribution

Test Statistic:

The Anderson-Darling test statistic is defined as

A^2 = -N - S

where

S = Σ_(i = 1)^N ((2i - 1))/N [ ln F(Y_i) + ln (1 - F(Y_(N + 1 - i)))]

F is the cumulative distribution function of the specified distribution. Note that the Y_i are the ordered data.

Significance Level:

α

Critical Region:

The critical values for the Anderson-Darling test are dependent on the specific distribution that is being tested. Tabulated values and formulas have been published (Stephens, 1974, 1976, 1977, 1979) for a few specific distributions (normal, lognormal, exponential, Weibull, logistic, extreme value type 1 and others). The test is a one-sided test and the hypothesis that the distribution is of a specific form is rejected if the test statistic, A^2, is greater than the critical value.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35e.htm

## Statistics > 1.3.5 Quantitative Techniques > Anderson-Darling Test (part 2 of 3)

Note that for a given distribution, the Anderson-Darling statistic may be multiplied by a constant (which usually depends on the sample size, n). These constants are given in the various papers by Stephens. In the sample output below, the test statistic values are adjusted. Also, be aware that different constants (and therefore critical values) have been published. You just need to be aware of what constant was used for a given set of critical values (the needed constant is typically given with the critical values).

### Sample Output

We generated 1,000 random numbers for normal, double exponential, Cauchy, and lognormal distributions. In all four cases, the Anderson-Darling test was applied to test for a normal distribution.

The normal random numbers were stored in the variable Y1, the double exponential random numbers were stored in the variable Y2, the Cauchy random numbers were stored in the variable Y3, and the lognormal random numbers were stored in the variable Y4.

```
      Distribution                 Mean       Standard Deviation
      ------------               --------     ------------------
      Normal (Y1)                0.004360          1.001816
      Double Exponential (Y2)    0.020349          1.321627
      Cauchy (Y3)                1.503854         35.130590
      Lognormal (Y4)             1.518372          1.719969
      
      H_0:  the data are normally distributed
      H_a:  the data are not normally distributed

      Y1 adjusted test statistic:  A^2 =   0.2576
      Y2 adjusted test statistic:  A^2 =   5.8492
      Y3 adjusted test statistic:  A^2 = 288.7863
      Y4 adjusted test statistic:  A^2 =  83.3935

      Significance level:  α = 0.05
      Critical value:  0.752   
      Critical region:  Reject H_0 if A^2 > 0.752
      
```

When the data were generated using a normal distribution, the test statistic was small and the hypothesis of normality was not rejected. When the data were generated using the double exponential, Cauchy, and lognormal distributions, the test statistics were large, and the hypothesis of an underlying normal distribution was rejected at the 0.05 significance level.

### Questions

The Anderson-Darling test can be used to answer the following questions:

- Are the data from a normal distribution?

- Are the data from a log-normal distribution?

- Are the data from a Weibull distribution?

- Are the data from an exponential distribution?

- Are the data from a logistic distribution?

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35e.htm

## Statistics > 1.3.5 Quantitative Techniques > Anderson-Darling Test (part 3 of 3)

### Importance

Many statistical tests and procedures are based on specific distributional assumptions. The assumption of normality is particularly common in classical statistical tests. Much reliability modeling is based on the assumption that the data follow a Weibull distribution.

There are many non-parametric and robust techniques that do not make strong distributional assumptions. However, techniques based on specific distributional assumptions are in general more powerful than non-parametric and robust techniques. Therefore, if the distributional assumptions can be validated, they are generally preferred.

### Related Techniques

Chi-Square goodness-of-fit Test Kolmogorov-Smirnov Test Shapiro-Wilk Normality Test Probability Plot Probability Plot Correlation Coefficient Plot

Josephson junction cryothermometry case study.

The Anderson-Darling goodness-of-fit test is available in some general purpose statistical software programs. Both Dataplot code and R code can be used to generate the analyses in this section.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35e.htm

## Statistics > 1.3.5 Quantitative Techniques > Chi-Square Goodness-of-Fit Test (part 1 of 4)

Chi-Square Goodness-of-Fit Test

### Purpose: Test for distributional adequacy

The chi-square test (Snedecor and Cochran, 1989) is used to test if a sample of data came from a population with a specific distribution.

An attractive feature of the chi-square goodness-of-fit test is that it can be applied to any univariate distribution for which you can calculate the cumulative distribution function. The chi-square goodness-of-fit test is applied to binned data (i.e., data put into classes). This is actually not a restriction since for non-binned data you can simply calculate a histogram or frequency table before generating the chi-square test. However, the value of the chi-square test statistic are dependent on how the data is binned. Another disadvantage of the chi-square test is that it requires a sufficient sample size in order for the chi-square approximation to be valid.

The chi-square test is an alternative to the Anderson-Darling and Kolmogorov-Smirnov goodness-of-fit tests. The chi-square goodness-of-fit test can be applied to discrete distributions such as the binomial and the Poisson. The Kolmogorov-Smirnov and Anderson-Darling tests are restricted to continuous distributions.

Additional discussion of the chi-square goodness-of-fit test is contained in the product and process comparisons chapter (chapter 7).

### Definition

The chi-square test is defined for the hypothesis:

H_0:

The data follow a specified distribution.

H_a:

The data do not follow the specified distribution.

Test Statistic:

To compute the test statistic used in the chi-square goodness-of-fit test, one first partitions the range of possible observed values of the quantity of interest, Y, into k bins determined by y_1 < y_2 <... < y_(k + 1), such that bin i has lower endpoint y_i and upper endpoint y_(i + 1) for i = 1,...,k. Note that y_1 can be -∞ and y_(k + 1) can be + ∞.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35f.htm

## Statistics > 1.3.5 Quantitative Techniques > Chi-Square Goodness-of-Fit Test (part 2 of 4)

The test statistic is defined as χ^2 = Σ_(i = 1)^k (O_i - E_i)^2/E_i where O_i denotes the number of observations that fall in bin i (under some convention for how to count observations that fall on the boundary between two consecutive bins: for example, that an observation equal to y_i is counted as being in bin i + 1), and E_i denotes the number of observations expected to fall in bin i based on the probability model under test. If this model is specified in terms of its cumulative distribution function, F_θ, then the expected counts are computed as E_i = N (F_θ(y_(i + 1)) - F_θ(y_i). where N denotes the sample size, and under the convention that F_θ(-∞) = 0 and F_θ(+ ∞) = 1.

Note that, in general, this cumulative distribution function depends on a possibly vectorial parameter, θ, hence the notation F_θ in the foregoing equation for E_i. For example, if the probability model is Gaussian, then θ = (μ, σ), where μ and σ denote the mean and standard deviation of the Gaussian distribution. However, if the probability model is Poisson, then θ is a scalar, θ = λ, the corresponding mean. In any case, to be able to compute E_i one needs first to estimate θ.

The chi-square test assumes that the estimate of θ is the maximum likelihood estimate derived from the observed bin counts, not from the individual observations. Such estimate, which we denote θ̃, can be computed by numerical maximization of the log-likelihood function, l, with respect to θ: l(θ) = Σ_(i = 1)^k O_i log (F_θ(y_(i + 1)) - F_θ(y_i)). The expected bin counts are then computed as E_i = N (F_(θ̃)(y_(i + 1)) - F_(θ̃)(y_i) for i = 1,...,k.

Significance Level:

α

Critical Region:

The test statistic follows, approximately, a chi-square distribution with (k - c) degrees of freedom where k is the number of non-empty cells and c = the number of estimated parameters (including location and scale parameters and shape parameters) for the distribution + 1. For example, for a 3-parameter Weibull distribution, c = 4.

Therefore, the hypothesis that the data are from a population with the specified distribution is rejected if

χ^2 > χ^2_(1 - α, k - c)

where χ^2_(1 - α, k - c) is the chi-square critical value with k - c degrees of freedom and significance level α.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35f.htm

## Statistics > 1.3.5 Quantitative Techniques > Chi-Square Goodness-of-Fit Test (part 3 of 4)

### Chi-Square Test Example

We generated 1,000 random numbers for normal, double exponential, t with 3 degrees of freedom, and lognormal distributions. In all cases, a chi-square test with k = 32 bins was applied to test for normally distributed data. Because the normal distribution has two parameters, c = 2 + 1 = 3

The normal random numbers were stored in the variable Y1, the double exponential random numbers were stored in the variable Y2, the t random numbers were stored in the variable Y3, and the lognormal random numbers were stored in the variable Y4.

```
H_0:  the data are normally distributed
H_a:  the data are not normally distributed  

Y1 Test statistic:  Χ^ 2 =   32.256
Y2 Test statistic:  Χ^ 2 =   91.776
Y3 Test statistic:  Χ^ 2 =  101.488
Y4 Test statistic:  Χ^ 2 = 1085.104

Significance level:  α = 0.05
Degrees of freedom:  k - c = 32 - 3 = 29
Critical value:  Χ^ 2_1-α, k-c = 42.557
Critical region: Reject H_0 if Χ^ 2 > 42.557
```

As we would hope, the chi-square test fails to reject the null hypothesis for the normally distributed data set and rejects the null hypothesis for the three non-normal data sets.

### Application Example

This example uses the data set described in Fatigue Life of Aluminum Alloy Specimens, which comprises 101 measured values of the fatigue life (thousands of cycles until rupture) of rectangular strips of aluminum sheeting that were subjected to periodic loading until failure. To test whether these data are consistent with a 3-parameter Weibull probability model, one can employ the chi-square goodness-of-fit test, after binning the measured values into k = 10 bins chosen so that each is expected to include about 10 observations. The maximum likelihood estimates of the Weibull parameters based on the bin counts are slightly different from their counterparts based on the individual observations. The p - value corresponding to the test statistic is 0.15, thus not questioning the adequacy of the 3-parameter Weibull distribution as probability model for these data. The R code mentioned below includes an implementation of the test, as just described.

### Questions

The chi-square test can be used to answer the following types of questions:

- Are the data from a normal distribution?

- Are the data from a log-normal distribution?

- Are the data from a Weibull distribution?

- Are the data from an exponential distribution?

- Are the data from a logistic distribution?

- Are the data from a binomial distribution?

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35f.htm

## Statistics > 1.3.5 Quantitative Techniques > Chi-Square Goodness-of-Fit Test (part 4 of 4)

### Importance

Many statistical tests and procedures are based on specific distributional assumptions. The assumption of normality is particularly common in classical statistical tests. Much reliability modeling is based on the assumption that the distribution of the data follows a Weibull distribution.

There are many non-parametric and robust techniques that are not based on strong distributional assumptions. By non-parametric, we mean a technique, such as the sign test, that is not based on a specific distributional assumption. By robust, we mean a statistical technique that performs well under a wide range of distributional assumptions. However, techniques based on specific distributional assumptions are in general more powerful than these non-parametric and robust techniques. By power, we mean the ability to detect a difference when that difference actually exists. Therefore, if the distributional assumption can be confirmed, the parametric techniques are generally preferred.

If you are using a technique that makes a normality (or some other type of distributional) assumption, it is important to confirm that this assumption is in fact justified. If it is, the more powerful parametric techniques can be used. If the distributional assumption is not justified, a non-parametric or robust technique may be required.

### Related Techniques

Anderson-Darling Goodness-of-Fit Test Kolmogorov-Smirnov Test Shapiro-Wilk Normality Test Probability Plots Probability Plot Correlation Coefficient Plot

Some general purpose statistical software programs provide a chi-square goodness-of-fit test for at least some of the common distributions. Both Dataplot code and R code can be used to generate the analyses in this section.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35f.htm

## Statistics > 1.3.5 Quantitative Techniques > Kolmogorov-Smirnov Goodness-of-Fit Test (part 1 of 4)

Kolmogorov-Smirnov Goodness-of-Fit Test

### Purpose: Test for Distributional Adequacy

The Kolmogorov-Smirnov test (Chakravart, Laha, and Roy, 1967) is used to decide if a sample comes from a population with a specific distribution.

The Kolmogorov-Smirnov (K-S) test is based on the empirical distribution function (ECDF). Given N ordered data points Y_1, Y_2, ..., Y_N, the ECDF is defined as

E_N = n(i)/N

where n(i) is the number of points less than Y_i and the Y_i are ordered from smallest to largest value. This is a step function that increases by 1/N at the value of each ordered data point.

The graph below is a plot of the empirical distribution function with a normal cumulative distribution function for 100 normal random numbers. The K-S test is based on the maximum distance between these two curves.

### Characteristics and Limitations of the K-S Test

An attractive feature of this test is that the distribution of the K-S test statistic itself does not depend on the underlying cumulative distribution function being tested. Another advantage is that it is an exact test (the chi-square goodness-of-fit test depends on an adequate sample size for the approximations to be valid). Despite these advantages, the K-S test has several important limitations:

- It only applies to continuous distributions.

- It tends to be more sensitive near the center of the distribution than at the tails.

- Perhaps the most serious limitation is that the distribution must be fully specified. That is, if location, scale, and shape parameters are estimated from the data, the critical region of the K-S test is no longer valid. It typically must be determined by simulation.

Several goodness-of-fit tests, such as the Anderson-Darling test and the Cramer Von-Mises test, are refinements of the K-S test. As these refined tests are generally considered to be more powerful than the original K-S test, many analysts prefer them. Also, the advantage for the K-S test of having the critical values be indpendendent of the underlying distribution is not as much of an advantage as first appears. This is due to limitation 3 above (i.e., the distribution parameters are typically not known and have to be estimated from the data). So in practice, the critical values for the K-S test have to be determined by simulation just as for the Anderson-Darling and Cramer Von-Mises (and related) tests.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35g.htm

## Statistics > 1.3.5 Quantitative Techniques > Kolmogorov-Smirnov Goodness-of-Fit Test (part 2 of 4)

Note that although the K-S test is typically developed in the context of continuous distributions for uncensored and ungrouped data, the test has in fact been extended to discrete distributions and to censored and grouped data. We do not discuss those cases here.

### Definition

The Kolmogorov-Smirnov test is defined by:

H_0:

The data follow a specified distribution

H_a:

The data do not follow the specified distribution

Test Statistic:

The Kolmogorov-Smirnov test statistic is defined as

D = max_(1 ≤ i ≤ N) (F(Y_i) - (i - 1)/N, i/N - F(Y_i))

where F is the theoretical cumulative distribution of the distribution being tested which must be a continuous distribution (i.e., no discrete distributions such as the binomial or Poisson), and it must be fully specified (i.e., the location, scale, and shape parameters cannot be estimated from the data).

Significance Level:

α

Critical Values:

The hypothesis regarding the distributional form is rejected if the test statistic, D, is greater than the critical value obtained from a table. There are several variations of these tables in the literature that use somewhat different scalings for the K-S test statistic and critical regions. These alternative formulations should be equivalent, but it is necessary to ensure that the test statistic is calculated in a way that is consistent with how the critical values were tabulated.

We do not provide the K-S tables in the Handbook since software programs that perform a K-S test will provide the relevant critical values.

### Technical Note

Previous editions of e-Handbook gave the following formula for the computation of the Kolmogorov-Smirnov goodness of fit statistic:

D = max_(1 ≤ i ≤ N) | F(Y_i) - i/N

This formula is in fact not correct. Note that this formula can be rewritten as:

D = max_(1 ≤ i ≤ N) (F(Y_i) - i/N, i/N - F(Y_i))

This form makes it clear that an upper bound on the difference between these two formulas is i/N. For actual data, the difference is likely to be less than the upper bound.

For example, for N = 20, the upper bound on the difference between these two formulas is 0.05 (for comparison, the 5% critical value is 0.294). For N = 100, the upper bound is 0.001. In practice, if you have moderate to large sample sizes (say N ≥ 50), these formulas are essentially equivalent.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35g.htm

## Statistics > 1.3.5 Quantitative Techniques > Kolmogorov-Smirnov Goodness-of-Fit Test (part 3 of 4)

### Kolmogorov-Smirnov Test Example

We generated 1,000 random numbers for normal, double exponential, t with 3 degrees of freedom, and lognormal distributions. In all cases, the Kolmogorov-Smirnov test was applied to test for a normal distribution.

The normal random numbers were stored in the variable Y1, the double exponential random numbers were stored in the variable Y2, the t random numbers were stored in the variable Y3, and the lognormal random numbers were stored in the variable Y4.

```
      H_0:  the data are normally distributed
      H_a:  the data are not normally distributed

      Y1 test statistic:  D = 0.0241492  
      Y2 test statistic:  D = 0.0514086 
      Y3 test statistic:  D = 0.0611935
      Y4 test statistic:  D = 0.5354889

      Significance level:  α = 0.05
      Critical value:  0.04301    
      Critical region:  Reject H_0 if D > 0.04301
      
```

As expected, the null hypothesis is not rejected for the normally distributed data, but is rejected for the remaining three data sets that are not normally distributed.

### Questions

The Kolmogorov-Smirnov test can be used to answer the following types of questions:

- Are the data from a normal distribution?

- Are the data from a log-normal distribution?

- Are the data from a Weibull distribution?

- Are the data from an exponential distribution?

- Are the data from a logistic distribution?

### Importance

Many statistical tests and procedures are based on specific distributional assumptions. The assumption of normality is particularly common in classical statistical tests. Much reliability modeling is based on the assumption that the data follow a Weibull distribution.

There are many non-parametric and robust techniques that are not based on strong distributional assumptions. By non-parametric, we mean a technique, such as the sign test, that is not based on a specific distributional assumption. By robust, we mean a statistical technique that performs well under a wide range of distributional assumptions. However, techniques based on specific distributional assumptions are in general more powerful than these non-parametric and robust techniques. By power, we mean the ability to detect a difference when that difference actually exists. Therefore, if the distributional assumptions can be confirmed, the parametric techniques are generally preferred.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35g.htm

## Statistics > 1.3.5 Quantitative Techniques > Kolmogorov-Smirnov Goodness-of-Fit Test (part 4 of 4)

If you are using a technique that makes a normality (or some other type of distributional) assumption, it is important to confirm that this assumption is in fact justified. If it is, the more powerful parametric techniques can be used. If the distributional assumption is not justified, using a non-parametric or robust technique may be required.

### Related Techniques

Anderson-Darling goodness-of-fit Test Chi-Square goodness-of-fit Test Shapiro-Wilk Normality Test Probability Plots Probability Plot Correlation Coefficient Plot

Some general purpose statistical software programs support the Kolmogorov-Smirnov goodness-of-fit test, at least for the more common distributions. Both Dataplot code and R code can be used to generate the analyses in this section.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35g.htm

## Statistics > 1.3.5 Quantitative Techniques > Grubbs' Test for Outliers (part 1 of 4)

Detection of Outliers

### Introduction

An outlier is an observation that appears to deviate markedly from other observations in the sample.

Identification of potential outliers is important for the following reasons.

- An outlier may indicate bad data. For example, the data may have been coded incorrectly or an experiment may not have been run correctly. If it can be determined that an outlying point is in fact erroneous, then the outlying value should be deleted from the analysis (or corrected if possible).

- In some cases, it may not be possible to determine if an outlying point is bad data. Outliers may be due to random variation or may indicate something scientifically interesting. In any event, we typically do not want to simply delete the outlying observation. However, if the data contains significant outliers, we may need to consider the use of robust statistical techniques.

### Labeling, Accomodation, Identification

Iglewicz and Hoaglin distinguish the three following issues with regards to outliers.

- outlier labeling - flag potential outliers for further investigation (i.e., are the potential outliers erroneous data, indicative of an inappropriate distributional model, and so on).

- outlier accomodation - use robust statistical techniques that will not be unduly affected by outliers. That is, if we cannot determine that potential outliers are erroneous observations, do we need modify our statistical analysis to more appropriately account for these observations?

- outlier identification - formally test whether observations are outliers.

This section focuses on the labeling and identification issues.

### Normality Assumption

Identifying an observation as an outlier depends on the underlying distribution of the data. In this section, we limit the discussion to univariate data sets that are assumed to follow an approximately normal distribution. If the normality assumption for the data being tested is not valid, then a determination that there is an outlier may in fact be due to the non-normality of the data rather than the prescence of an outlier.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35h.htm
