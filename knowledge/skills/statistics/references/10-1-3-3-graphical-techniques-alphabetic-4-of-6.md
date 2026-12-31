<!-- membrick-skill-reference -->
# 1.3.3 Graphical Techniques: Alphabetic (4 of 6)

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Normal Probability Plot: Data Have Short Tails

Normal Probability Plot: Data Have Short Tails

### Normal Probability Plot for Data with Short Tails

The following is a normal probability plot for 500 random numbers generated from a Tukey-Lambda distribution with the parameter equal to 1.1.

### Conclusions

We can make the following conclusions from the above plot.

- The normal probability plot shows a non-linear pattern.

- The normal distribution is not a good model for these data.

### Discussion

For data with short tails relative to the normal distribution, the non-linearity of the normal probability plot shows up in two ways. First, the middle of the data shows an S-like pattern. This is common for both short and long tails. Second, the first few and the last few points show a marked departure from the reference fitted line. In comparing this plot to the long tail example in the next section, the important difference is the direction of the departure from the fitted line for the first few and last few points. For short tails, the first few points show increasing departure from the fitted line above the line and last few points show increasing departure from the fitted line below the line. For long tails, this pattern is reversed.

In this case, we can reasonably conclude that the normal distribution does not provide an adequate fit for this data set. For probability plots that indicate short-tailed distributions, the next step might be to generate a Tukey Lambda PPCC plot. The Tukey Lambda PPCC plot can often be helpful in identifying an appropriate distributional family.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33l2.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Normal Probability Plot: Data Have Long Tails

Normal Probability Plot: Data Have Long Tails

### Normal Probability Plot for Data with Long Tails

The following is a normal probability plot of 500 numbers generated from a double exponential distribution. The double exponential distribution is symmetric, but relative to the normal it declines rapidly and has longer tails.

### Conclusions

We can make the following conclusions from the above plot.

- The normal probability plot shows a reasonably linear pattern in the center of the data. However, the tails, particularly the lower tail, show departures from the fitted line.

- A distribution other than the normal distribution would be a good model for these data.

### Discussion

For data with long tails relative to the normal distribution, the non-linearity of the normal probability plot can show up in two ways. First, the middle of the data may show an S-like pattern. This is common for both short and long tails. In this particular case, the S pattern in the middle is fairly mild. Second, the first few and the last few points show marked departure from the reference fitted line. In the plot above, this is most noticeable for the first few data points. In comparing this plot to the short-tail example in the previous section, the important difference is the direction of the departure from the fitted line for the first few and the last few points. For long tails, the first few points show increasing departure from the fitted line below the line and last few points show increasing departure from the fitted line above the line. For short tails, this pattern is reversed.

In this case we can reasonably conclude that the normal distribution can be improved upon as a model for these data. For probability plots that indicate long-tailed distributions, the next step might be to generate a Tukey Lambda PPCC plot. The Tukey Lambda PPCC plot can often be helpful in identifying an appropriate distributional family.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33l3.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Normal Probability Plot: Data are Skewed Right

Normal Probability Plot: Data are Skewed Right

### Conclusions

We can make the following conclusions from the above plot of the SUNSPOT.DAT data set.

- The normal probability plot shows a strongly non-linear pattern. Specifically, it shows a quadratic pattern in which all the points are below a reference line drawn between the first and last points.

- The normal distribution is not a good model for these data.

### Discussion

This quadratic pattern in the normal probability plot is the signature of a significantly right-skewed data set. Similarly, if all the points on the normal probability plot fell above the reference line connecting the first and last points, that would be the signature pattern for a significantly left-skewed data set.

In this case we can quite reasonably conclude that we need to model these data with a right skewed distribution such as the Weibull or lognormal.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33l4.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Probability Plot (part 1 of 2)

Probability Plot

### Purpose: Check If Data Follow a Given Distribution

The probability plot (Chambers et al., 1983) is a graphical technique for assessing whether or not a data set follows a given distribution such as the normal or Weibull.

The data are plotted against a theoretical distribution in such a way that the points should form approximately a straight line. Departures from this straight line indicate departures from the specified distribution.

The correlation coefficient associated with the linear fit to the data in the probability plot is a measure of the goodness of the fit. Estimates of the location and scale parameters of the distribution are given by the intercept and slope. Probability plots can be generated for several competing distributions to see which provides the best fit, and the probability plot generating the highest correlation coefficient is the best choice since it generates the straightest probability plot.

For distributions with shape parameters (not counting location and scale parameters), the shape parameters must be known in order to generate the probability plot. For distributions with a single shape parameter, the probability plot correlation coefficient (PPCC) plot provides an excellent method for estimating the shape parameter.

We cover the special case of the normal probability plot separately due to its importance in many statistical applications.

### Sample Plot

This data is a set of 500 Weibull random numbers with a shape parameter = 2, location parameter = 0, and scale parameter = 1. The Weibull probability plot indicates that the Weibull distribution does in fact fit these data well.

The probability plot is formed by:

- Vertical axis: Ordered response values

- Horizontal axis: Order statistic medians for the given distribution

The order statistic medians (see Filliben 1975) can be approximated by:

N_i = G(U_i)

where U_i are the uniform order statistic medians (defined below) and G is the percent point function for the desired distribution. The percent point function is the inverse of the cumulative distribution function (probability that x is less than or equal to some value). That is, given a probability, we want the corresponding x of the cumulative distribution function.

The uniform order statistic medians are defined as:

m_i = 1 - m_n for i = 1 m_i = (i - 0.3175)/(n + 0.365) for i = 2, 3, ..., n-1 m_i = 0.5^(1/n) for i = n

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33m.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Probability Plot (part 2 of 2)

In addition, a straight line can be fit to the points and added as a reference line. The further the points vary from this line, the greater the indication of a departure from the specified distribution.

This definition implies that a probability plot can be easily generated for any distribution for which the percent point function can be computed.

One advantage of this method of computing proability plots is that the intercept and slope estimates of the fitted line are in fact estimates for the location and scale parameters of the distribution. Although this is not too important for the normal distribution (the location and scale are estimated by the mean and standard deviation, respectively), it can be useful for many other distributions.

### Questions

The probability plot is used to answer the following questions:

- Does a given distribution, such as the Weibull, provide a good fit to my data?

- What distribution best fits my data?

- What are good estimates for the location and scale parameters of the chosen distribution?

### Importance: Check distributional assumption

The discussion for the normal probability plot covers the use of probability plots for checking the fixed distribution assumption.

Some statistical models assume data have come from a population with a specific type of distribution. For example, in reliability applications, the Weibull, lognormal, and exponential are commonly used distributional models. Probability plots can be useful for checking this distributional assumption.

### Related Techniques

Histogram Probability Plot Correlation Coefficient (PPCC) Plot Hazard Plot Quantile-Quantile Plot Anderson-Darling Goodness of Fit Chi-Square Goodness of Fit Kolmogorov-Smirnov Goodness of Fit

The probability plot is demonstrated in the uniform random numbers case study.

Most general purpose statistical software programs support probability plots for at least a few common distributions.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33m.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Probability Plot Correlation Coefficient Plot (part 1 of 3)

Probability Plot Correlation Coefficient Plot

The probability plot correlation coefficient (PPCC) plot (Filliben 1975) is a graphical technique for identifying the shape parameter for a distributional family that best describes the data set. This technique is appropriate for families, such as the Weibull, that are defined by a single shape parameter and location and scale parameters, and it is not appropriate for distributions, such as the normal, that are defined only by location and scale parameters.

The PPCC plot is generated as follows. For a series of values for the shape parameter, the correlation coefficient is computed for the probability plot associated with a given value of the shape parameter. These correlation coefficients are plotted against their corresponding shape parameters. The maximum correlation coefficient corresponds to the optimal value of the shape parameter. For better precision, two iterations of the PPCC plot can be generated; the first is for finding the right neighborhood and the second is for fine tuning the estimate.

The PPCC plot is used first to find a good value of the shape parameter. The probability plot is then generated to find estimates of the location and scale parameters and in addition to provide a graphical assessment of the adequacy of the distributional fit.

### Compare Distributions

In addition to finding a good choice for estimating the shape parameter of a given distribution, the PPCC plot can be useful in deciding which distributional family is most appropriate. For example, given a set of reliabilty data, you might generate PPCC plots for a Weibull, lognormal, gamma, and inverse Gaussian distributions, and possibly others, on a single page. This one page would show the best value for the shape parameter for several distributions and would additionally indicate which of these distributional families provides the best fit (as measured by the maximum probability plot correlation coefficient). That is, if the maximum PPCC value for the Weibull is 0.99 and only 0.94 for the lognormal, then we could reasonably conclude that the Weibull family is the better choice.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33n.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Probability Plot Correlation Coefficient Plot (part 2 of 3)

### Tukey-Lambda PPCC Plot for Symmetric Distributions

The Tukey Lambda PPCC plot, with shape parameter λ, is particularly useful for symmetric distributions. It indicates whether a distribution is short or long tailed and it can further indicate several common distributions. Specifically,

- λ = -1: distribution is approximately Cauchy

- λ = 0: distribution is exactly logistic

- λ = 0.14: distribution is approximately normal

- λ = 0.5: distribution is U-shaped

- λ = 1: distribution is exactly uniform

If the Tukey Lambda PPCC plot gives a maximum value near 0.14, we can reasonably conclude that the normal distribution is a good model for the data. If the maximum value is less than 0.14, a long-tailed distribution such as the double exponential or logistic would be a better choice. If the maximum value is near -1, this implies the selection of very long-tailed distribution, such as the Cauchy. If the maximum value is greater than 0.14, this implies a short-tailed distribution such as the Beta or uniform.

The Tukey-Lambda PPCC plot is used to suggest an appropriate distribution. You should follow-up with PPCC and probability plots of the appropriate alternatives.

### Use Judgement When Selecting An Appropriate Distributional Family

When comparing distributional models, do not simply choose the one with the maximum PPCC value. In many cases, several distributional fits provide comparable PPCC values. For example, a lognormal and Weibull may both fit a given set of reliability data quite well. Typically, we would consider the complexity of the distribution. That is, a simpler distribution with a marginally smaller PPCC value may be preferred over a more complex distribution. Likewise, there may be theoretical justification in terms of the underlying scientific model for preferring a distribution with a marginally smaller PPCC value in some cases. In other cases, we may not need to know if the distributional model is optimal, only that it is adequate for our purposes. That is, we may be able to use techniques designed for normally distributed data even if other distributions fit the data somewhat better.

### Sample Plot

The following is a PPCC plot of 100 normal random numbers. The maximum value of the correlation coefficient = 0.997 at λ = 0.099.

This PPCC plot shows that:

- the best-fit symmetric distribution is nearly normal;

- the data are not long tailed;

- the sample mean would be an appropriate estimator of location.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33n.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Probability Plot Correlation Coefficient Plot (part 3 of 3)

We can follow-up this PPCC plot with a normal probability plot to verify the normality model for the data.

### Definition:

The PPCC plot is formed by:

- Vertical axis: Probability plot correlation coefficient;

- Horizontal axis: Value of shape parameter.

### Questions

The PPCC plot answers the following questions:

- What is the best-fit member within a distributional family?

- Does the best-fit member provide a good fit (in terms of generating a probability plot with a high correlation coefficient)?

- Does this distributional family provide a good fit compared to other distributions?

- How sensitive is the choice of the shape parameter?

### Importance

Many statistical analyses are based on distributional assumptions about the population from which the data have been obtained. However, distributional families can have radically different shapes depending on the value of the shape parameter. Therefore, finding a reasonable choice for the shape parameter is a necessary step in the analysis. In many analyses, finding a good distributional model for the data is the primary focus of the analysis. In both of these cases, the PPCC plot is a valuable tool.

### Related Techniques

Probability Plot Maximum Likelihood Estimation Least Squares Estimation Method of Moments Estimation

PPCC plots are currently not available in most common general purpose statistical software programs. However, the underlying technique is based on probability plots and correlation coefficients, so it should be possible to write macros for PPCC plots in statistical programs that support these capabilities. Dataplot supports PPCC plots.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33n.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Quantile-Quantile Plot (part 1 of 2)

Quantile-Quantile Plot

### Purpose: Check If Two Data Sets Can Be Fit With the Same Distribution

The quantile-quantile (q-q) plot is a graphical technique for determining if two data sets come from populations with a common distribution.

A q-q plot is a plot of the quantiles of the first data set against the quantiles of the second data set. By a quantile, we mean the fraction (or percent) of points below the given value. That is, the 0.3 (or 30%) quantile is the point at which 30% percent of the data fall below and 70% fall above that value.

A 45-degree reference line is also plotted. If the two sets come from a population with the same distribution, the points should fall approximately along this reference line. The greater the departure from this reference line, the greater the evidence for the conclusion that the two data sets have come from populations with different distributions.

The advantages of the q-q plot are:

- The sample sizes do not need to be equal.

- Many distributional aspects can be simultaneously tested. For example, shifts in location, shifts in scale, changes in symmetry, and the presence of outliers can all be detected from this plot. For example, if the two data sets come from populations whose distributions differ only by a shift in location, the points should lie along a straight line that is displaced either up or down from the 45-degree reference line.

The q-q plot is similar to a probability plot. For a probability plot, the quantiles for one of the data samples are replaced with the quantiles of a theoretical distribution.

### Sample Plot

This q-q plot of the JAHANMI2.DAT data set shows that

- These 2 batches do not appear to have come from populations with a common distribution.

- The batch 1 values are significantly higher than the corresponding batch 2 values.

- The differences are increasing from values 525 to 625. Then the values for the 2 batches get closer again.

### Definition: Quantiles for Data Set 1 Versus Quantiles of Data Set 2

The q-q plot is formed by:

- Vertical axis: Estimated quantiles from data set 1

- Horizontal axis: Estimated quantiles from data set 2

Both axes are in units of their respective data sets. That is, the actual quantile level is not plotted. For a given point on the q-q plot, we know that the quantile level is the same for both points, but not what that quantile level actually is.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33o.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Quantile-Quantile Plot (part 2 of 2)

If the data sets have the same size, the q-q plot is essentially a plot of sorted data set 1 against sorted data set 2. If the data sets are not of equal size, the quantiles are usually picked to correspond to the sorted values from the smaller data set and then the quantiles for the larger data set are interpolated.

### Questions

The q-q plot is used to answer the following questions:

- Do two data sets come from populations with a common distribution?

- Do two data sets have common location and scale?

- Do two data sets have similar distributional shapes?

- Do two data sets have similar tail behavior?

### Importance: Check for Common Distribution

When there are two data samples, it is often desirable to know if the assumption of a common distribution is justified. If so, then location and scale estimators can pool both data sets to obtain estimates of the common location and scale. If two samples do differ, it is also useful to gain some understanding of the differences. The q-q plot can provide more insight into the nature of the difference than analytical methods such as the chi-square and Kolmogorov-Smirnov 2-sample tests.

### Related Techniques

Bihistogram T Test F Test 2-Sample Chi-Square Test 2-Sample Kolmogorov-Smirnov Test

The quantile-quantile plot is demonstrated in the ceramic strength data case study.

Q-Q plots are available in some general purpose statistical software programs. If the number of data points in the two samples are equal, it should be relatively easy to write a macro in statistical programs that do not support the q-q plot. If the number of points are not equal, writing a macro for a q-q plot may be difficult.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33o.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Run-Sequence Plot

Run-Sequence Plot

### Purpose: Check for Shifts in Location and Scale and Outliers

Run sequence plots (Chambers 1983) are an easy way to graphically summarize a univariate data set. A common assumption of univariate data sets is that they behave like:

- random drawings;

- from a fixed distribution;

- with a common location; and

- with a common scale.

With run sequence plots, shifts in location and scale are typically quite evident. Also, outliers can easily be detected.

### Sample Plot: Last Third of Data Shows a Shift of Location

This sample run sequence plot of the MAVRO.DAT data set shows that the location shifts up for the last third of the data.

### Definition: y(i) Versus i

Run sequence plots are formed by:

- Vertical axis: Response variable Y_i

- Horizontal axis: Index i (i = 1, 2, 3, ... )

### Questions

The run sequence plot can be used to answer the following questions

- Are there any shifts in location?

- Are there any shifts in variation?

- Are there any outliers?

The run sequence plot can also give the analyst an excellent feel for the data.

### Importance: Check Univariate Assumptions

For univariate data, the default model is

Y = constant + error

where the error is assumed to be random, from a fixed distribution, and with constant location and scale. The validity of this model depends on the validity of these assumptions. The run sequence plot is useful for checking for constant location and scale.

Even for more complex models, the assumptions on the error term are still often the same. That is, a run sequence plot of the residuals (even from very complex models) is still vital for checking for outliers and for detecting shifts in location and scale.

### Related Techniques

Scatter Plot Histogram Autocorrelation Plot Lag Plot

The run sequence plot is demonstrated in the Filter transmittance data case study.

Run sequence plots are available in most general purpose statistical software programs.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33p.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Scatter Plot (part 1 of 2)

Scatter Plot

### Purpose: Check for Relationship

A scatter plot (Chambers 1983) reveals relationships or association between two variables. Such relationships manifest themselves by any non-random structure in the plot. Various common types of patterns are demonstrated in the examples.

### Sample Plot: Linear Relationship Between Variables Y and X

This sample plot of the Alaska pipeline data reveals a linear relationship between the two variables indicating that a linear regression model might be appropriate.

### Definition: Y Versus X

A scatter plot is a plot of the values of Y versus the corresponding values of X:

- Vertical axis: variable Y--usually the response variable

- Horizontal axis: variable X--usually some variable we suspect may ber related to the response

### Questions

Scatter plots can provide answers to the following questions:

- Are variables X and Y related?

- Are variables X and Y linearly related?

- Are variables X and Y non-linearly related?

- Does the variation in Y change depending on X?

- Are there outliers?

### Examples

- No relationship

- Strong linear (positive correlation)

- Strong linear (negative correlation)

- Exact linear (positive correlation)

- Quadratic relationship

- Exponential relationship

- Sinusoidal relationship (damped)

- Variation of Y doesn't depend on X (homoscedastic)

- Variation of Y does depend on X (heteroscedastic)

- Outlier

### Combining Scatter Plots

Scatter plots can also be combined in multiple plots per page to help understand higher-level structure in data sets with more than two variables.

The scatterplot matrix generates all pairwise scatter plots on a single page. The conditioning plot, also called a co-plot or subset plot, generates scatter plots of Y versus X dependent on the value of a third variable.

### Causality Is Not Proved By Association

The scatter plot uncovers relationships in data. "Relationships" means that there is some structured association (linear, quadratic, etc.) between X and Y. Note, however, that even though

causality implies association

association does NOT imply causality.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33q.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Scatter Plot (part 2 of 2)

Scatter plots are a useful diagnostic tool for determining association, but if such association exists, the plot may or may not suggest an underlying cause-and-effect mechanism. A scatter plot can never "prove" cause and effect--it is ultimately only the researcher (relying on the underlying science/engineering) who can conclude that causality actually exists.

### Appearance

The most popular rendition of a scatter plot is

- some plot character (e.g., X) at the data points, and

- no line connecting data points.

Other scatter plot format variants include

- an optional plot character (e.g, X) at the data points, but

- a solid line connecting data points.

In both cases, the resulting plot is referred to as a scatter plot, although the former (discrete and disconnected) is the author's personal preference since nothing makes it onto the screen except the data--there are no interpolative artifacts to bias the interpretation.

### Related Techniques

Run Sequence Plot Box Plot Block Plot

The scatter plot is demonstrated in the load cell calibration data case study.

Scatter plots are a fundamental technique that should be available in any general purpose statistical software program. Scatter plots are also available in most graphics and spreadsheet programs as well.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33q.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Scatter Plot: No Relationship

Scatter Plot: No Relationship

### Discussion

Note in the plot above how for a given value of X (say X = 0.5), the corresponding values of Y range all over the place from Y = -2 to Y = +2. The same is true for other values of X. This lack of predictablility in determining Y from a given value of X, and the associated amorphous, non-structured appearance of the scatter plot leads to the summary conclusion: no relationship.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33q1.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Scatter Plot: Strong Linear (positive correlation) Relationship

Scatter Plot: Strong Linear (positive correlation) Relationship

### Discussion

Note in the plot above of the LEW3.DAT data set how a straight line comfortably fits through the data; hence a linear relationship exists. The scatter about the line is quite small, so there is a strong linear relationship. The slope of the line is positive (small values of X correspond to small values of Y; large values of X correspond to large values of Y), so there is a positive co-relation (that is, a positive correlation) between X and Y.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33q2.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Scatter Plot: Strong Linear (negative correlation) Relationship

Scatter Plot: Strong Linear (negative correlation) Relationship

### Discussion

Note in the plot above how a straight line comfortably fits through the data; hence there is a linear relationship. The scatter about the line is quite small, so there is a strong linear relationship. The slope of the line is negative (small values of X correspond to large values of Y; large values of X correspond to small values of Y), so there is a negative co-relation (that is, a negative correlation) between X and Y.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33q3.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Scatter Plot: Exact Linear (positive correlation) Relationship

Scatter Plot: Exact Linear (positive correlation) Relationship

### Discussion

Note in the plot above how a straight line comfortably fits through the data; hence there is a linear relationship. The scatter about the line is zero--there is perfect predictability between X and Y), so there is an exact linear relationship. The slope of the line is positive (small values of X correspond to small values of Y; large values of X correspond to large values of Y), so there is a positive co-relation (that is, a positive correlation) between X and Y.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33q4.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Scatter Plot: Quadratic Relationship

Scatter Plot: Quadratic Relationship

### Discussion

Note in the plot above how no imaginable simple straight line could ever adequately describe the relationship between X and Y--a curved (or curvilinear, or non-linear) function is needed. The simplest such curvilinear function is a quadratic model

Y_i = A + BX_i + CX_i^2 + E_i

for some A, B, and C. Many other curvilinear functions are possible, but the data analysis principle of parsimony suggests that we try fitting a quadratic function first.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33q5.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Scatter Plot: Exponential Relationship

Scatter Plot: Exponential Relationship

### Discussion

Note that a simple straight line is grossly inadequate in describing the relationship between X and Y in this plot of the CHWIRUT2.DAT data set. A quadratic model would prove lacking, especially for large values of X. In this example, the large values of X correspond to nearly constant values of Y, and so a non-linear function beyond the quadratic is needed. Among the many other non-linear functions available, one of the simpler ones is the exponential model

Y_i = A + B e^CX_i + E_i

for some A, B, and C. In this case, an exponential function would, in fact, fit well, and so one is led to the summary conclusion of an exponential relationship.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33q6.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Scatter Plot: Sinusoidal Relationship (damped)

Scatter Plot: Sinusoidal Relationship (damped)

### Discussion

The complex relationship between X and Y in this plot of the LUTHER.DAT data set appears to be basically oscillatory, and so one is naturally drawn to the trigonometric sinusoidal model:

Y_i = C + α sin (2πω t_i + φ) + E_i

Closer inspection of the scatter plot reveals that the amount of swing (the amplitude α in the model) does not appear to be constant but rather is decreasing (damping) as X gets large. We thus would be led to the conclusion: damped sinusoidal relationship, with the simplest corresponding model being

Y_i = C + (B_0 + B_1*t_i) sin (2πω t_i + φ) + E_i

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33q7.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Scatter Plot: Variation of Y Does Not Depend on X (homoscedastic)

Scatter Plot: Variation of Y Does Not Depend on X (homoscedastic)

### Discussion

This scatter plot reveals a linear relationship between X and Y: for a given value of X, the predicted value of Y will fall on a line. The plot further reveals that the variation in Y about the predicted value is about the same (+- 10 units), regardless of the value of X. Statistically, this is referred to as homoscedasticity. Such homoscedasticity is very important as it is an underlying assumption for regression, and its violation leads to parameter estimates with inflated variances. If the data are homoscedastic, then the usual regression estimates can be used. If the data are not homoscedastic, then the estimates can be improved using weighting procedures as shown in the next example.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33q8.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Scatter Plot: Variation of Y Does Depend on X (heteroscedastic)

Scatter Plot: Variation of Y Does Depend on X (heteroscedastic)

### Discussion

This scatter plot of the Alaska pipeline data reveals an approximate linear relationship between X and Y, but more importantly, it reveals a statistical condition referred to as heteroscedasticity (that is, nonconstant variation in Y over the values of X). For a heteroscedastic data set, the variation in Y differs depending on the value of X. In this example, small values of X yield small scatter in Y while large values of X result in large scatter in Y.

Heteroscedasticity complicates the analysis somewhat, but its effects can be overcome by:

- proper weighting of the data with noisier data being weighted less, or by

- performing a Y variable transformation to achieve homoscedasticity. The Box-Cox normality plot can help determine a suitable transformation.

### Impact of Ignoring Unequal Variability in the Data

Fortunately, unweighted regression analyses on heteroscedastic data produce estimates of the coefficients that are unbiased. However, the coefficients will not be as precise as they would be with proper weighting.

Note further that if heteroscedasticity does exist, it is frequently useful to plot and model the local variation var (Y_i | X_i) as a function of X, as in var (Y_i | X_i) = g(X_i) This modeling has two advantages:

- it provides additional insight and understanding as to how the response Y relates to X; and

- it provides a convenient means of forming weights for a weighted regression by simply using

w_i = W(Y_i | X_i) = 1/(Var (Y_i | X_i)) = 1/(g(X_i))

The topic of non-constant variation is discussed in some detail in the process modeling chapter.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33q9.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Scatter Plot: Outlier

Scatter Plot: Outlier

### Discussion

The scatter plot here reveals

- a basic linear relationship between X and Y for most of the data, and

- a single outlier (at X = 375).

An outlier is defined as a data point that emanates from a different model than do the rest of the data. The data here appear to come from a linear model with a given slope and variation except for the outlier which appears to have been generated from some other model.

Outlier detection is important for effective modeling. Outliers should be excluded from such model fitting. If all the data here are included in a linear regression, then the fitted model will be poor virtually everywhere. If the outlier is omitted from the fitting process, then the resulting fit will be excellent almost everywhere (for all points except the outlying point).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33qa.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Scatterplot Matrix (part 1 of 3)

Scatterplot Matrix

### Purpose: Check Pairwise Relationships Between Variables

Given a set of variables X_1, X_2, ... , X_k, the scatterplot matrix contains all the pairwise scatter plots of the variables on a single page in a matrix format. That is, if there are k variables, the scatterplot matrix will have k rows and k columns and the ith row and jth column of this matrix is a plot of X_i versus X_j.

Although the basic concept of the scatterplot matrix is simple, there are numerous alternatives in the details of the plots.

- The diagonal plot is simply a 45-degree line since we are plotting X_i versus X_i. Although this has some usefulness in terms of showing the univariate distribution of the variable, other alternatives are common. Some users prefer to use the diagonal to print the variable label. Another alternative is to plot the univariate histogram on the diagonal. Alternatively, we could simply leave the diagonal blank.

- Since X_i versus X_j is equivalent to X_j versus X_i with the axes reversed, some prefer to omit the plots below the diagonal.

- It can be helpful to overlay some type of fitted curve on the scatter plot. Although a linear or quadratic fit can be used, the most common alternative is to overlay a lowess curve.

- Due to the potentially large number of plots, it can be somewhat tricky to provide the axes labels in a way that is both informative and visually pleasing. One alternative that seems to work well is to provide axis labels on alternating rows and columns. That is, row one will have tic marks and axis labels on the left vertical axis for the first plot only while row two will have the tic marks and axis labels for the right vertical axis for the last plot in the row only. This alternating pattern continues for the remaining rows. A similar pattern is used for the columns and the horizontal axes labels. Another alternative is to put the minimum and maximum scale value in the diagonal plot with the variable name.

- Some analysts prefer to connect the scatter plots. Others prefer to leave a little gap between each plot.

- Although this plot type is most commonly used for scatter plots, the basic concept is both simple and powerful and extends easily to other plot formats that involve pairwise plots such as the quantile-quantile plot and the bihistogram.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33qb.htm
