<!-- membrick-skill-reference -->
# 1.3.3 Graphical Techniques: Alphabetic (1 of 6)

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Graphical Techniques: Alphabetic

Graphical Techniques: Alphabetic

This section provides a gallery of some useful graphical techniques. The techniques are ordered alphabetically, so this section is not intended to be read in a sequential fashion. The use of most of these graphical techniques is demonstrated in the case studies in this chapter. A few of these graphical techniques are demonstrated in later chapters.

Autocorrelation Plot: 1.3.3.1

Bihistogram: 1.3.3.2

Block Plot: 1.3.3.3

Bootstrap Plot: 1.3.3.4

Box-Cox Linearity Plot: 1.3.3.5

Box-Cox Normality Plot: 1.3.3.6

Box Plot: 1.3.3.7

Complex Demodulation Amplitude Plot: 1.3.3.8

Complex Demodulation Phase Plot: 1.3.3.9

Contour Plot: 1.3.3.10

DOE Scatter Plot: 1.3.3.11

DOE Mean Plot: 1.3.3.12

DOE Standard Deviation Plot: 1.3.3.13

Histogram: 1.3.3.14

Lag Plot: 1.3.3.15

Linear Correlation Plot: 1.3.3.16

Linear Intercept Plot: 1.3.3.17

Linear Slope Plot: 1.3.3.18

Linear Residual Standard Deviation Plot: 1.3.3.19

Mean Plot: 1.3.3.20

Normal Probability Plot: 1.3.3.21

Probability Plot: 1.3.3.22

Probability Plot Correlation Coefficient Plot: 1.3.3.23

Quantile-Quantile Plot: 1.3.3.24

Run Sequence Plot: 1.3.3.25

Scatter Plot: 1.3.3.26

Spectrum: 1.3.3.27

Standard Deviation Plot: 1.3.3.28

Star Plot: 1.3.3.29

Weibull Plot: 1.3.3.30

Youden Plot: 1.3.3.31

4-Plot: 1.3.3.32

6-Plot: 1.3.3.33

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Autocorrelation Plot (part 1 of 3)

Autocorrelation Plot

### Purpose: Check Randomness

Autocorrelation plots (Box and Jenkins, pp. 28-32) are a commonly-used tool for checking randomness in a data set. This randomness is ascertained by computing autocorrelations for data values at varying time lags. If random, such autocorrelations should be near zero for any and all time-lag separations. If non-random, then one or more of the autocorrelations will be significantly non-zero.

In addition, autocorrelation plots are used in the model identification stage for Box-Jenkins autoregressive, moving average time series models.

### Autocorrelation is Only One Measure of Randomness

Note that uncorrelated does not necessarily mean random. Data that has significant autocorrelation is not random. However, data that does not show significant autocorrelation can still exhibit non-randomness in other ways. Autocorrelation is just one measure of randomness. In the context of model validation (which is the primary type of randomness we dicuss in the Handbook), checking for autocorrelation is typically a sufficient test of randomness since the residuals from a poor fitting models tend to display non-subtle randomness. However, some applications require a more rigorous determination of randomness. In these cases, a battery of tests, which might include checking for autocorrelation, are applied since data can be non-random in many different and often subtle ways.

An example of where a more rigorous check for randomness is needed would be in testing random number generators.

This sample autocorrelation plot of the FLICKER.DAT data set shows that the time series is not random, but rather has a high degree of autocorrelation between adjacent and near-adjacent observations.

### Definition: r(h) versus h

Autocorrelation plots are formed by

- Vertical axis: Autocorrelation coefficient

R_h = C_h/C_0

where C_h is the autocovariance function

C_h = 1/N Σ_(t = 1)^(N - h)(Y_t - Ȳ)(Y_(t + h) - Ȳ)

and C_0 is the variance function

C_0 = (Σ_(t = 1)^N(Y_t - Ȳ)^2)/N

Note that R_h is between -1 and +1.

Note that some sources may use the following formula for the autocovariance function

C_h = 1/(N - h) Σ_(t = 1)^(N - h)(Y_t - Ȳ)(Y_(t + h) - Ȳ)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda331.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Autocorrelation Plot (part 2 of 3)

Although this definition has less bias, the (1/N) formulation has some desirable statistical properties and is the form most commonly used in the statistics literature. See pages 20 and 49-50 in Chatfield for details.

- Horizontal axis: Time lag h (h = 1, 2, 3, ...)

- The above line also contains several horizontal reference lines. The middle line is at zero. The other four lines are 95 % and 99 % confidence bands. Note that there are two distinct formulas for generating the confidence bands.

- If the autocorrelation plot is being used to test for randomness (i.e., there is no time dependence in the data), the following formula is recommended:

± (z_(1 - α/2))/√(N)

where N is the sample size, z is the cumulative distribution function of the standard normal distribution and α is the significance level. In this case, the confidence bands have fixed width that depends on the sample size. This is the formula that was used to generate the confidence bands in the above plot.

- Autocorrelation plots are also used in the model identification stage for fitting ARIMA models. In this case, a moving average model is assumed for the data and the following confidence bands should be generated:

± z_(1 - α/2) √(1/N (1 + 2 Σ_(i = 1)^ky_i^2))

where k is the lag, N is the sample size, z is the cumulative distribution function of the standard normal distribution and α is the significance level. In this case, the confidence bands increase as the lag increases.

### Questions

The autocorrelation plot can provide answers to the following questions:

- Are the data random?

- Is an observation related to an adjacent observation?

- Is an observation related to an observation twice-removed? (etc.)

- Is the observed time series white noise?

- Is the observed time series sinusoidal?

- Is the observed time series autoregressive?

- What is an appropriate model for the observed time series?

- Is the model

Y = constant + error

valid and sufficient?

- Is the formula

- s_(Ȳ) = s/√(N)

valid?

### Importance: Ensure validity of engineering conclusions

Randomness (along with fixed model, fixed variation, and fixed distribution) is one of the four assumptions that typically underlie all measurement processes. The randomness assumption is critically important for the following three reasons:

- Most standard statistical tests depend on randomness. The validity of the test conclusions is directly linked to the validity of the randomness assumption.

- Many commonly-used statistical formulae depend on the randomness assumption, the most common formula being the formula for determining the standard deviation of the sample mean:

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda331.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Autocorrelation Plot (part 3 of 3)

s_(Ȳ) = s/√(N)

where s is the standard deviation of the data. Although heavily used, the results from using this formula are of no value unless the randomness assumption holds.

- For univariate data, the default model is

Y = constant + error

If the data are not random, this model is incorrect and invalid, and the estimates for the parameters (such as the constant) become nonsensical and invalid.

In short, if the analyst does not check for randomness, then the validity of many of the statistical conclusions becomes suspect. The autocorrelation plot is an excellent way of checking for such randomness.

### Examples

Examples of the autocorrelation plot for several common situations are given in the following pages.

- Random (= White Noise)

- Weak autocorrelation

- Strong autocorrelation and autoregressive model

- Sinusoidal model

### Related Techniques

Partial Autocorrelation Plot Lag Plot Spectral Plot Seasonal Subseries Plot

The autocorrelation plot is demonstrated in the beam deflection data case study.

Autocorrelation plots are available in most general purpose statistical software programs.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda331.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Autocorrelation Plot: Random Data

Autocorrelation Plot: Random Data

### Autocorrelation Plot

The following is a sample autocorrelation plot.

### Conclusions

We can make the following conclusions from this plot.

- There are no significant autocorrelations.

- The data are random.

### Discussion

Note that with the exception of lag 0, which is always 1 by definition, almost all of the autocorrelations fall within the 95% confidence limits. In addition, there is no apparent pattern (such as the first twenty-five being positive and the second twenty-five being negative). This is the abscence of a pattern we expect to see if the data are in fact random.

A few lags slightly outside the 95% and 99% confidence limits do not neccessarily indicate non-randomness. For a 95% confidence interval, we might expect about one out of twenty lags to be statistically significant due to random fluctuations.

There is no associative ability to infer from a current value Y_i as to what the next value Y_i+1 will be. Such non-association is the essense of randomness. In short, adjacent observations do not "co-relate", so we call this the "no autocorrelation" case.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3311.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Autocorrelation Plot: Moderate Autocorrelation

Autocorrelation Plot: Moderate Autocorrelation

### Autocorrelation Plot

The following is a sample autocorrelation plot of the FLICKER.DAT data set.

### Conclusions

We can make the following conclusions from this plot.

- The data come from an underlying autoregressive model with moderate positive autocorrelation.

### Discussion

The plot starts with a moderately high autocorrelation at lag 1 (approximately 0.75) that gradually decreases. The decreasing autocorrelation is generally linear, but with significant noise. Such a pattern is the autocorrelation plot signature of "moderate autocorrelation", which in turn provides moderate predictability if modeled properly.

### Recommended Next Step

The next step would be to estimate the parameters for the autoregressive model:

Y_i = A_0 + A_1*Y_(i - 1) + E_i

Such estimation can be performed by using least squares linear regression or by fitting a Box-Jenkins autoregressive (AR) model.

The randomness assumption for least squares fitting applies to the residuals of the model. That is, even though the original data exhibit non-randomness, the residuals after fitting Y_i against Y_i-1 should result in random residuals. Assessing whether or not the proposed model in fact sufficiently removed the randomness is discussed in detail in the Process Modeling chapter.

The residual standard deviation for this autoregressive model will be much smaller than the residual standard deviation for the default model

Y_i = A_0 + E_i

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3312.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Autocorrelation Plot: Strong Autocorrelation and Autoregressive Model

Autocorrelation Plot: Strong Autocorrelation and Autoregressive Model

### Autocorrelation Plot for Strong Autocorrelation

The following is a sample autocorrelation plot of a random walk data set.

### Conclusions

We can make the following conclusions from the above plot.

- The data come from an underlying autoregressive model with strong positive autocorrelation.

### Discussion

The plot starts with a high autocorrelation at lag 1 (only slightly less than 1) that slowly declines. It continues decreasing until it becomes negative and starts showing an incresing negative autocorrelation. The decreasing autocorrelation is generally linear with little noise. Such a pattern is the autocorrelation plot signature of "strong autocorrelation", which in turn provides high predictability if modeled properly.

### Recommended Next Step

The next step would be to estimate the parameters for the autoregressive model:

Y_i = A_0 + A_1*Y_(i - 1) + E_i

Such estimation can be performed by using least squares linear regression or by fitting a Box-Jenkins autoregressive (AR) model.

The randomness assumption for least squares fitting applies to the residuals of the model. That is, even though the original data exhibit non-randomness, the residuals after fitting Y_i against Y_i-1 should result in random residuals. Assessing whether or not the proposed model in fact sufficiently removed the randomness is discussed in detail in the Process Modeling chapter.

The residual standard deviation for this autoregressive model will be much smaller than the residual standard deviation for the default model

Y_i = A_0 + E_i

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3313.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Autocorrelation Plot: Sinusoidal Model

Autocorrelation Plot: Sinusoidal Model

### Autocorrelation Plot for Sinusoidal Model

The following is a sample autocorrelation plot of the LEW.DAT data set.

### Conclusions

We can make the following conclusions from the above plot.

- The data come from an underlying sinusoidal model.

### Discussion

The plot exhibits an alternating sequence of positive and negative spikes. These spikes are not decaying to zero. Such a pattern is the autocorrelation plot signature of a sinusoidal model.

### Recommended Next Step

The beam deflection case study gives an example of modeling a sinusoidal model.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3314.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Bihistogram (part 1 of 2)

Bihistogram

### Purpose: Check for a change in location, variation, or distribution

The bihistogram is an EDA tool for assessing whether a before-versus-after engineering modification has caused a change in

- location;

- variation; or

- distribution.

It is a graphical alternative to the two-sample t-test. The bihistogram can be more powerful than the t-test in that all of the distributional features (location, scale, skewness, outliers) are evident on a single plot. It is also based on the common and well-understood histogram.

From the above bihistogram of the JAHANMI2.DAT data set, we can see that batch 1 is centered at a ceramic strength value of approximately 725 while batch 2 is centered at a ceramic strength value of approximately 625. That indicates that these batches are displaced by about 100 strength units. Thus the batch factor has a significant effect on the location (typical value) for strength and hence batch is said to be "significant" or to "have an effect". We thus see graphically and convincingly what a t-test or analysis of variance would indicate quantitatively.

With respect to variation, note that the spread (variation) of the above-axis batch 1 histogram does not appear to be that much different from the below-axis batch 2 histogram. With respect to distributional shape, note that the batch 1 histogram is skewed left while the batch 2 histogram is more symmetric with even a hint of a slight skewness to the right.

Thus the bihistogram reveals that there is a clear difference between the batches with respect to location and distribution, but not in regard to variation. Comparing batch 1 and batch 2, we also note that batch 1 is the "better batch" due to its 100-unit higher average strength (around 725).

### Definition: Two adjoined histograms

Bihistograms are formed by vertically juxtaposing two histograms:

- Above the axis: Histogram of the response variable for condition 1

- Below the axis: Histogram of the response variable for condition 2

### Questions

The bihistogram can provide answers to the following questions:

- Is a (2-level) factor significant?

- Does a (2-level) factor have an effect?

- Does the location change between the 2 subgroups?

- Does the variation change between the 2 subgroups?

- Does the distributional shape change between subgroups?

- Are there any outliers?

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda332.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Bihistogram (part 2 of 2)

### Importance: Checks 3 out of the 4 underlying assumptions of a measurement process

The bihistogram is an important EDA tool for determining if a factor "has an effect". Since the bihistogram provides insight into the validity of three (location, variation, and distribution) out of the four (missing only randomness) underlying assumptions in a measurement process, it is an especially valuable tool. Because of the dual (above/below) nature of the plot, the bihistogram is restricted to assessing factors that have only two levels. However, this is very common in the before-versus-after character of many scientific and engineering experiments.

### Related Techniques

t test (for shift in location) F test (for shift in variation) Kolmogorov-Smirnov test (for shift in distribution) Quantile-quantile plot (for shift in location and distribution)

The bihistogram is demonstrated in the ceramic strength data case study.

The bihistogram is not widely available in general purpose statistical software programs. Bihistograms can be generated using Dataplot and R software.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda332.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Block Plot (part 1 of 3)

Block Plot

The block plot (Filliben 1993) is an EDA tool for assessing whether the factor of interest (the primary factor) has a statistically significant effect on the response, and whether that conclusion about the primary factor effect is valid robustly over all other nuisance or secondary factors in the experiment.

It replaces the analysis of variance test with a less assumption-dependent binomial test and should be routinely used whenever we are trying to robustly decide whether a primary factor has an effect.

### Sample Plot: Weld method 2 is lower (better) than weld method 1 in 10 of 12 cases

This block plot of the SHEESLE2.DAT data set reveals that in 10 of the 12 cases (bars), weld method 2 is lower (better) than weld method 1. From a binomial point of view, weld method is statistically significant.

### Definition

Block Plots are formed as follows:

- Vertical axis: Response variable Y

- Horizontal axis: All combinations of all levels of all nuisance (secondary) factors X1, X2, ...

- Plot Character: Levels of the primary factor XP

### Discussion: Primary factor is denoted by plot character: within-bar plot character.

Average number of defective lead wires per hour from a study with four factors,

- weld method (2 levels)

- plant (2 levels)

- speed (2 levels)

- shift (3 levels)

are shown in the plot above. Weld method is the primary factor and the other three factors are nuisance factors. The 12 distinct positions along the horizontal axis correspond to all possible combinations of the three nuisance factors, i.e., 12 = 2 plants x 2 speeds x 3 shifts. These 12 conditions provide the framework for assessing whether any conclusions about the 2 levels of the primary factor (weld method) can truly be called "general conclusions". If we find that one weld method setting does better (smaller average defects per hour) than the other weld method setting for all or most of these 12 nuisance factor combinations, then the conclusion is in fact general and robust.

### Ordering along the horizontal axis

In the above chart, the ordering along the horizontal axis is as follows:

- The left 6 bars are from plant 1 and the right 6 bars are from plant 2.

- The first 3 bars are from speed 1, the next 3 bars are from speed 2, the next 3 bars are from speed 1, and the last 3 bars are from speed 2.

- Bars 1, 4, 7, and 10 are from the first shift, bars 2, 5, 8, and 11 are from the second shift, and bars 3, 6, 9, and 12 are from the third shift.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda333.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Block Plot (part 2 of 3)

### Setting 2 is better than setting 1 in 10 out of 12 cases

In the block plot for the first bar (plant 1, speed 1, shift 1), weld method 1 yields about 28 defects per hour while weld method 2 yields about 22 defects per hour--hence the difference for this combination is about 6 defects per hour and weld method 2 is seen to be better (smaller number of defects per hour).

Is "weld method 2 is better than weld method 1" a general conclusion?

For the second bar (plant 1, speed 1, shift 2), weld method 1 is about 37 while weld method 2 is only about 18. Thus weld method 2 is again seen to be better than weld method 1. Similarly for bar 3 (plant 1, speed 1, shift 3), we see weld method 2 is smaller than weld method 1. Scanning over all of the 12 bars, we see that weld method 2 is smaller than weld method 1 in 10 of the 12 cases, which is highly suggestive of a robust weld method effect.

### An event with chance probability of only 2%

What is the chance of 10 out of 12 happening by chance? This is probabilistically equivalent to testing whether a coin is fair by flipping it and getting 10 heads in 12 tosses. The chance (from the binomial distribution) of getting 10 (or more extreme: 11, 12) heads in 12 flips of a fair coin is about 2%. Such low-probability events are usually rejected as untenable and in practice we would conclude that there is a difference in weld methods.

### Advantage: Graphical and binomial

The advantages of the block plot are as follows:

- A quantitative procedure (analysis of variance) is replaced by a graphical procedure.

- An F-test (analysis of variance) is replaced with a binomial test, which requires fewer assumptions.

### Questions

The block plot can provide answers to the following questions:

- Is the factor of interest significant?

- Does the factor of interest have an effect?

- Does the location change between levels of the primary factor?

- Has the process improved?

- What is the best setting (= level) of the primary factor?

- How much of an average improvement can we expect with this best setting of the primary factor?

- Is there an interaction between the primary factor and one or more nuisance factors?

- Does the effect of the primary factor change depending on the setting of some nuisance factor?

- Are there any outliers?

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda333.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Block Plot (part 3 of 3)

### Importance: Robustly checks the significance of the factor of interest

The block plot is a graphical technique that pointedly focuses on whether or not the primary factor conclusions are in fact robustly general. This question is fundamentally different from the generic multi-factor experiment question where the analyst asks, "What factors are important and what factors are not" (a screening problem)? Global data analysis techniques, such as analysis of variance, can potentially be improved by local, focused data analysis techniques that take advantage of this difference.

### Related Techniques

t test (for shift in location for exactly 2 levels) ANOVA (for shift in location for 2 or more levels) Bihistogram (for shift in location, variation, and distribution for exactly 2 levels).

The block plot is demonstrated in the ceramic strength data case study.

Block plots are not currently available in most general purpose statistical software programs. However they can be generated using Dataplot and, with some programming, R software.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda333.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Bootstrap Plot (part 1 of 2)

Bootstrap Plot

### Purpose: Estimate uncertainty

The bootstrap (Efron and Gong) plot is used to estimate the uncertainty of a statistic.

### Generate subsamples with replacement

To generate a bootstrap uncertainty estimate for a given statistic from a set of data, a subsample of a size less than or equal to the size of the data set is generated from the data, and the statistic is calculated. This subsample is generated with replacement so that any data point can be sampled multiple times or not sampled at all. This process is repeated for many subsamples, typically between 500 and 1000. The computed values for the statistic form an estimate of the sampling distribution of the statistic.

For example, to estimate the uncertainty of the median from a dataset with 50 elements, we generate a subsample of 50 elements and calculate the median. This is repeated at least 500 times so that we have at least 500 values for the median. Although the number of bootstrap samples to use is somewhat arbitrary, 500 subsamples is usually sufficient. To calculate a 90% confidence interval for the median, the sample medians are sorted into ascending order and the value of the 25th median (assuming exactly 500 subsamples were taken) is the lower confidence limit while the value of the 475th median (assuming exactly 500 subsamples were taken) is the upper confidence limit.

### Sample Plot:

This bootstrap plot was generated from 500 uniform random numbers. Bootstrap plots and corresponding histograms were generated for the mean, median, and mid-range. The histograms for the corresponding statistics clearly show that for uniform random numbers the mid-range has the smallest variance and is, therefore, a superior location estimator to the mean or the median.

### Definition

The bootstrap plot is formed by:

- Vertical axis: Computed value of the desired statistic for a given subsample.

- Horizontal axis: Subsample number.

The bootstrap plot is simply the computed value of the statistic versus the subsample number. That is, the bootstrap plot generates the values for the desired statistic. This is usually immediately followed by a histogram or some other distributional plot to show the location and variation of the sampling distribution of the statistic.

### Questions

The bootstrap plot is used to answer the following questions:

- What does the sampling distribution for the statistic look like?

- What is a 95% confidence interval for the statistic?

- Which statistic has a sampling distribution with the smallest variance? That is, which statistic generates the narrowest confidence interval?

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda334.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Bootstrap Plot (part 2 of 2)

### Importance

The most common uncertainty calculation is generating a confidence interval for the mean. In this case, the uncertainty formula can be derived mathematically. However, there are many situations in which the uncertainty formulas are mathematically intractable. The bootstrap provides a method for calculating the uncertainty in these cases.

### Cautuion on use of the bootstrap

The bootstrap is not appropriate for all distributions and statistics (Efron and Tibrashani). For example, because of the shape of the uniform distribution, the bootstrap is not appropriate for estimating the distribution of statistics that are heavily dependent on the tails, such as the range.

### Related Techniques

Histogram Jackknife

The jacknife is a technique that is closely related to the bootstrap. The jackknife is beyond the scope of this handbook. See the Efron and Gong article for a discussion of the jackknife.

The bootstrap plot is demonstrated in the uniform random numbers case study.

The bootstrap is becoming more common in general purpose statistical software programs. However, it is still not supported in many of these programs. Both R software and Dataplot support a bootstrap capability.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda334.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Box-Cox Linearity Plot

Box-Cox Linearity Plot

When performing a linear fit of Y against X, an appropriate transformation of X can often significantly improve the fit. The Box-Cox transformation (Box and Cox, 1964) is a particularly useful family of transformations. It is defined as:

T(X) = (X^λ - 1)/λ

where X is the variable being transformed and λ is the transformation parameter. For λ = 0, the natural log of the data is taken instead of using the above formula.

The Box-Cox linearity plot is a plot of the correlation between Y and the transformed X for given values of λ. That is, λ is the coordinate for the horizontal axis variable and the value of the correlation between Y and the transformed X is the coordinate for the vertical axis of the plot. The value of λ corresponding to the maximum correlation (or minimum for negative correlation) on the plot is then the optimal choice for λ.

Transforming X is used to improve the fit. The Box-Cox transformation applied to Y can be used as the basis for meeting the error assumptions. That case is not covered here. See page 225 of (Draper and Smith, 1981) or page 77 of (Ryan, 1997) for a discussion of this case.

### Sample Plot

The plot of the original data with the predicted values from a linear fit indicate that a quadratic fit might be preferable. The Box-Cox linearity plot shows a value of λ = 2.0. The plot of the transformed data with the predicted values from a linear fit with the transformed data shows a better fit (verified by the significant reduction in the residual standard deviation).

### Definition

Box-Cox linearity plots are formed by

- Vertical axis: Correlation coefficient from the transformed X and Y

- Horizontal axis: Value for λ

### Questions

The Box-Cox linearity plot can provide answers to the following questions:

- Would a suitable transformation improve my fit?

- What is the optimal value of the transformation parameter?

### Importance: Find a suitable transformation

Transformations can often significantly improve a fit. The Box-Cox linearity plot provides a convenient way to find a suitable transformation without engaging in a lot of trial and error fitting.

### Related Techniques

Linear Regression Box-Cox Normality Plot

The Box-Cox linearity plot is demonstrated in the Alaska pipeline data case study.

Box-Cox linearity plots are not a standard part of most general purpose statistical software programs. However, the underlying technique is based on a transformation and computing a correlation coefficient. So if a statistical program supports these capabilities, writing a macro for a Box-Cox linearity plot should be feasible.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda335.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Box-Cox Normality Plot (part 1 of 2)

Box-Cox Normality Plot

### Purpose: Find transformation to normalize data

Many statistical tests and intervals are based on the assumption of normality. The assumption of normality often leads to tests that are simple, mathematically tractable, and powerful compared to tests that do not make the normality assumption. Unfortunately, many real data sets are in fact not approximately normal. However, an appropriate transformation of a data set can often yield a data set that does follow approximately a normal distribution. This increases the applicability and usefulness of statistical techniques based on the normality assumption.

The Box-Cox transformation is a particulary useful family of transformations. It is defined as:

T(Y) = (Y^λ - 1)/λ

where Y is the response variable and λ is the transformation parameter. For λ = 0, the natural log of the data is taken instead of using the above formula.

Given a particular transformation such as the Box-Cox transformation defined above, it is helpful to define a measure of the normality of the resulting transformation. One measure is to compute the correlation coefficient of a normal probability plot. The correlation is computed between the vertical and horizontal axis variables of the probability plot and is a convenient measure of the linearity of the probability plot (the more linear the probability plot, the better a normal distribution fits the data).

The Box-Cox normality plot is a plot of these correlation coefficients for various values of the λ parameter. The value of λ corresponding to the maximum correlation on the plot is then the optimal choice for λ.

### Sample Plot

The histogram in the upper left-hand corner shows a data set (first column) that has significant right skewness (and so does not follow a normal distribution). The Box-Cox normality plot shows that the maximum value of the correlation coefficient is at λ = -0.3. The histogram of the data after applying the Box-Cox transformation with λ = -0.3 shows a data set for which the normality assumption is reasonable. This is verified with a normal probability plot of the transformed data.

### Definition

Box-Cox normality plots are formed by:

- Vertical axis: Correlation coefficient from the normal probability plot after applying Box-Cox transformation

- Horizontal axis: Value for λ

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda336.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Box-Cox Normality Plot (part 2 of 2)

### Questions

The Box-Cox normality plot can provide answers to the following questions:

- Is there a transformation that will normalize my data?

- What is the optimal value of the transformation parameter?

### Importance: Normalization Improves Validity of Tests

Normality assumptions are critical for many univariate intervals and hypothesis tests. It is important to test the normality assumption. If the data are in fact clearly not normal, the Box-Cox normality plot can often be used to find a transformation that will approximately normalize the data.

### Related Techniques

Normal Probability Plot Box-Cox Linearity Plot

Box-Cox normality plots are not a standard part of most general purpose statistical software programs. However, the underlying technique is based on a normal probability plot and computing a correlation coefficient. So if a statistical program supports these capabilities, writing a macro for a Box-Cox normality plot should be feasible.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda336.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Box Plot (part 1 of 2)

Box Plot

### Purpose: Check location and variation shifts

Box plots (Chambers 1983) are an excellent tool for conveying location and variation information in data sets, particularly for detecting and illustrating location and variation changes between different groups of data.

This box plot, comparing four machines for energy output, shows that machine has a significant effect on energy with respect to both location and variation. Machine 3 has the highest energy response (about 72.5); machine 4 has the least variable energy response with about 50% of its readings being within 1 energy unit.

### Definition

Box plots are formed by

Vertical axis: Response variable Horizontal axis: The factor of interest

More specifically, we

- Calculate the median and the quartiles (the lower quartile is the 25th percentile and the upper quartile is the 75th percentile).

- Plot a symbol at the median (or draw a line) and draw a box (hence the name--box plot) between the lower and upper quartiles; this box represents the middle 50% of the data--the "body" of the data.

- Draw a line from the lower quartile to the minimum point and another line from the upper quartile to the maximum point. Typically a symbol is drawn at these minimum and maximum points, although this is optional.

Thus the box plot identifies the middle 50% of the data, the median, and the extreme points.

### Single or multiple box plots can be drawn

A single box plot can be drawn for one batch of data with no distinct groups. Alternatively, multiple box plots can be drawn together to compare multiple data sets or to compare groups in a single data set. For a single box plot, the width of the box is arbitrary. For multiple box plots, the width of the box plot can be set proportional to the number of points in the given group or sample (some software implementations of the box plot simply set all the boxes to the same width).

### Box plots with fences

There is a useful variation of the box plot that more specifically identifies outliers. To create this variation:

- Calculate the median and the lower and upper quartiles.

- Plot a symbol at the median and draw a box between the lower and upper quartiles.

- Calculate the interquartile range (the difference between the upper and lower quartile) and call it IQ.

- Calculate the following points:

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda337.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Box Plot (part 2 of 2)

L1 = lower quartile - 1.5*IQ L2 = lower quartile - 3.0*IQ U1 = upper quartile + 1.5*IQ U2 = upper quartile + 3.0*IQ

- The line from the lower quartile to the minimum is now drawn from the lower quartile to the smallest point that is greater than L1. Likewise, the line from the upper quartile to the maximum is now drawn to the largest point smaller than U1.

- Points between L1 and L2 or between U1 and U2 are drawn as small circles. Points less than L2 or greater than U2 are drawn as large circles.

### Questions

The box plot can provide answers to the following questions:

- Is a factor significant?

- Does the location differ between subgroups?

- Does the variation differ between subgroups?

- Are there any outliers?

### Importance: Check the significance of a factor

The box plot is an important EDA tool for determining if a factor has a significant effect on the response with respect to either location or variation.

The box plot is also an effective tool for summarizing large quantities of information.

### Related Techniques

Mean Plot Analysis of Variance

The box plot is demonstrated in the ceramic strength data case study.

Box plots are available in most general purpose statistical software programs.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda337.htm
