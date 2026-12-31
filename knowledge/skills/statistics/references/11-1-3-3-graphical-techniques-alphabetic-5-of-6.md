<!-- membrick-skill-reference -->
# 1.3.3 Graphical Techniques: Alphabetic (5 of 6)

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Scatterplot Matrix (part 2 of 3)

### Sample Plot

This sample plot was generated from pollution data collected by NIST chemist Lloyd Currie.

There are a number of ways to view this plot. If we are primarily interested in a particular variable, we can scan the row and column for that variable. If we are interested in finding the strongest relationship, we can scan all the plots and then determine which variables are related.

### Definition

Given k variables, scatter plot matrices are formed by creating k rows and k columns. Each row and column defines a single scatter plot

The individual plot for row i and column j is defined as

- Vertical axis: Variable X_i

- Horizontal axis: Variable X_j

### Questions

The scatterplot matrix can provide answers to the following questions:

- Are there pairwise relationships between the variables?

- If there are relationships, what is the nature of these relationships?

- Are there outliers in the data?

- Is there clustering by groups in the data?

### Linking and Brushing

The scatterplot matrix serves as the foundation for the concepts of linking and brushing.

By linking, we mean showing how a point, or set of points, behaves in each of the plots. This is accomplished by highlighting these points in some fashion. For example, the highlighted points could be drawn as a filled circle while the remaining points could be drawn as unfilled circles. A typical application of this would be to show how an outlier shows up in each of the individual pairwise plots. Brushing extends this concept a bit further. In brushing, the points to be highlighted are interactively selected by a mouse and the scatterplot matrix is dynamically updated (ideally in real time). That is, we can select a rectangular region of points in one plot and see how those points are reflected in the other plots. Brushing is discussed in detail by Becker, Cleveland, and Wilks in the paper "Dynamic Graphics for Data Analysis" (Cleveland and McGill, 1988).

### Related Techniques

Star plot Scatter plot Conditioning plot Locally weighted least squares

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33qb.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Scatterplot Matrix (part 3 of 3)

Scatterplot matrices are becoming increasingly common in general purpose statistical software programs. If a software program does not generate scatterplot matrices, but it does provide multiple plots per page and scatter plots, it should be possible to write a macro to generate a scatterplot matrix. Brushing is available in a few of the general purpose statistical software programs that emphasize graphical approaches.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33qb.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Conditioning Plot (part 1 of 2)

Conditioning Plot

A conditioning plot, also known as a coplot or subset plot, is a plot of two variables conditional on the value of a third variable (called the conditioning variable). The conditioning variable may be either a variable that takes on only a few discrete values or a continuous variable that is divided into a limited number of subsets.

One limitation of the scatterplot matrix is that it cannot show interaction effects with another variable. This is the strength of the conditioning plot. It is also useful for displaying scatter plots for groups in the data. Although these groups can also be plotted on a single plot with different plot symbols, it can often be visually easier to distinguish the groups using the conditioning plot.

Although the basic concept of the conditioning plot matrix is simple, there are numerous alternatives in the details of the plots.

- It can be helpful to overlay some type of fitted curve on the scatter plot. Although a linear or quadratic fit can be used, the most common alternative is to overlay a lowess curve.

- Due to the potentially large number of plots, it can be somewhat tricky to provide the axis labels in a way that is both informative and visually pleasing. One alternative that seems to work well is to provide axis labels on alternating rows and columns. That is, row one will have tic marks and axis labels on the left vertical axis for the first plot only while row two will have the tic marks and axis labels for the right vertical axis for the last plot in the row only. This alternating pattern continues for the remaining rows. A similar pattern is used for the columns and the horizontal axis labels. Note that this approach only works if the axes limits are fixed to common values for all of the plots.

- Some analysts prefer to connect the scatter plots. Others prefer to leave a little gap between each plot. Alternatively, each plot can have its own labeling with the plots not connected.

- Although this plot type is most commonly used for scatter plots, the basic concept is both simple and powerful and extends easily to other plot formats.

### Sample Plot

In this plot of of the PR1.DAT data set, temperature has six distinct values. We plot torque versus time for each of these temperatures. This example is discussed in more detail in the process modeling chapter.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33qc.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Conditioning Plot (part 2 of 2)

### Definition

Given the variables X, Y, and Z, the conditioning plot is formed by dividing the values of Z into k groups. There are several ways that these groups may be formed. There may be a natural grouping of the data, the data may be divided into several equal sized groups, the grouping may be determined by clusters in the data, and so on. The page will be divided into n rows and c columns where nc ≥ k. Each row and column defines a single scatter plot.

The individual plot for row i and column j is defined as

- Vertical axis: Variable Y

- Horizontal axis: Variable X

where only the points in the group corresponding to the ith row and jth column are used.

### Questions

The conditioning plot can provide answers to the following questions:

- Is there a relationship between two variables?

- If there is a relationship, does the nature of the relationship depend on the value of a third variable?

- Are groups in the data similar?

- Are there outliers in the data?

### Related Techniques

Scatter plot Scatterplot matrix Locally weighted least squares

Conditioning plots are becoming increasingly common in general purpose statistical software programs, including R and Dataplot. If a software program does not generate conditioning plots, but it does provide multiple plots per page and scatter plots, it should be possible to write a macro to generate a conditioning plot.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33qc.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Spectral Plot

Spectral Plot

### Purpose: Examine Cyclic Structure

A spectral plot ( Jenkins and Watts 1968 or Bloomfield 1976) is a graphical technique for examining cyclic structure in the frequency domain. It is a smoothed Fourier transform of the autocovariance function.

The frequency is measured in cycles per unit time where unit time is defined to be the distance between 2 points. A frequency of 0 corresponds to an infinite cycle while a frequency of 0.5 corresponds to a cycle of 2 data points. Equi-spaced time series are inherently limited to detecting frequencies between 0 and 0.5.

Trends should typically be removed from the time series before applying the spectral plot. Trends can be detected from a run sequence plot. Trends are typically removed by differencing the series or by fitting a straight line (or some other polynomial curve) and applying the spectral analysis to the residuals.

Spectral plots are often used to find a starting value for the frequency, ω, in the sinusoidal model

Y_i = C + α sin (2πω t_i + φ) + E_i

See the beam deflection case study for an example of this.

### Sample Plot

This spectral plot of the LEW.DAT data set shows one dominant frequency of approximately 0.3 cycles per observation.

### Definition: Variance Versus Frequency

The spectral plot is formed by:

- Vertical axis: Smoothed variance (power)

- Horizontal axis: Frequency (cycles per observation)

The computations for generating the smoothed variances can be involved and are not discussed further here. The details can be found in the Jenkins and Bloomfield references and in most texts that discuss the frequency analysis of time series.

### Questions

The spectral plot can be used to answer the following questions:

- How many cyclic components are there?

- Is there a dominant cyclic frequency?

- If there is a dominant cyclic frequency, what is it?

### Importance Check Cyclic Behavior of Time Series

The spectral plot is the primary technique for assessing the cyclic nature of univariate time series in the frequency domain. It is almost always the second plot (after a run sequence plot) generated in a frequency domain analysis of a time series.

### Examples

- Random (= White Noise)

- Strong autocorrelation and autoregressive model

- Sinusoidal model

### Related Techniques

Autocorrelation Plot Complex Demodulation Amplitude Plot Complex Demodulation Phase Plot

The spectral plot is demonstrated in the beam deflection data case study.

Spectral plots are a fundamental technique in the frequency analysis of time series. They are available in many general purpose statistical software programs.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33r.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Spectral Plot: Random Data

Spectral Plot: Random Data

### Conclusions

We can make the following conclusions from the above plot of 200 normal random numbers.

- There are no dominant peaks.

- There is no identifiable pattern in the spectrum.

- The data are random.

### Discussion

For random data, the spectral plot should show no dominant peaks or distinct pattern in the spectrum. For the sample plot above, there are no clearly dominant peaks and the peaks seem to fluctuate at random. This type of appearance of the spectral plot indicates that there are no significant cyclic patterns in the data.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33r1.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Spectral Plot: Strong Autocorrelation and Autoregressive Model

Spectral Plot: Strong Autocorrelation and Autoregressive Model

### Conclusions

We can make the following conclusions from the above plot of the FLICKER.DAT data set.

- Strong dominant peak near zero.

- Peak decays rapidly towards zero.

- An autoregressive model is an appropriate model.

### Discussion

This spectral plot starts with a dominant peak near zero and rapidly decays to zero. This is the spectral plot signature of a process with strong positive autocorrelation. Such processes are highly non-random in that there is high association between an observation and a succeeding observation. In short, if you know Y_i you can make a strong guess as to what Y_i+1 will be.

### Recommended Next Step

The next step would be to determine the parameters for the autoregressive model:

Y_i = A_0 + A_1*Y_(i - 1) + E_i

Such estimation can be done by linear regression or by fitting a Box-Jenkins autoregressive (AR) model.

The residual standard deviation for this autoregressive model will be much smaller than the residual standard deviation for the default model

Y_i = A_0 + E_i

Then the system should be reexamined to find an explanation for the strong autocorrelation. Is it due to the

- phenomenon under study; or

- drifting in the environment; or

- contamination from the data acquisition system (DAS)?

Oftentimes the source of the problem is item (3) above where contamination and carry-over from the data acquisition system result because the DAS does not have time to electronically recover before collecting the next data point. If this is the case, then consider slowing down the sampling rate to re-achieve randomness.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33r2.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Spectral Plot: Sinusoidal Model

Spectral Plot: Sinusoidal Model

### Conclusions

We can make the following conclusions from the above plot of the LEW.DAT data set.

- There is a single dominant peak at approximately 0.3.

- There is an underlying single-cycle sinusoidal model.

### Discussion

This spectral plot shows a single dominant frequency. This indicates that a single-cycle sinusoidal model might be appropriate.

If one were to naively assume that the data represented by the graph could be fit by the model

Y_i = A_0 + E_i

and then estimate the constant by the sample mean, the analysis would be incorrect because

- the sample mean is biased;

- the confidence interval for the mean, which is valid only for random data, is meaningless and too small.

On the other hand, the choice of the proper model

Y_i = C + α sin (2πω t_i + φ) + E_i

where α is the amplitude, ω is the frequency (between 0 and .5 cycles per observation), and φ is the phase, can be fit by non-linear least squares. The beam deflection data case study demonstrates fitting this type of model.

### Recommended Next Steps

The recommended next steps are to:

- Estimate the frequency from the spectral plot. This will be helpful as a starting value for the subsequent non-linear fitting. A complex demodulation phase plot can be used to fine tune the estimate of the frequency before performing the non-linear fit.

- Do a complex demodulation amplitude plot to obtain an initial estimate of the amplitude and to determine if a constant amplitude is justified.

- Carry out a non-linear fit of the model

Y_i = C + α sin (2πω t_i + φ) + E_i

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33r3.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Standard Deviation Plot (part 1 of 2)

Standard Deviation Plot

### Purpose: Detect Changes in Scale Between Groups

Standard deviation plots are used to see if the standard deviation varies between different groups of the data. The grouping is determined by the analyst. In most cases, the data provide a specific grouping variable. For example, the groups may be the levels of a factor variable. In the sample plot below, the months of the year provide the grouping.

Standard deviation plots can be used with ungrouped data to determine if the standard deviation is changing over time. In this case, the data are broken into an arbitrary number of equal-sized groups. For example, a data series with 400 points can be divided into 10 groups of 40 points each. A standard deviation plot can then be generated with these groups to see if the standard deviation is increasing or decreasing over time.

Although the standard deviation is the most commonly used measure of scale, the same concept applies to other measures of scale. For example, instead of plotting the standard deviation of each group, the median absolute deviation or the average absolute deviation might be plotted instead. This might be done if there were significant outliers in the data and a more robust measure of scale than the standard deviation was desired.

Standard deviation plots are typically used in conjunction with mean plots. The mean plot would be used to check for shifts in location while the standard deviation plot would be used to check for shifts in scale.

### Sample Plot

This sample standard deviation plot of the PBF11.DAT data set shows

- there is a shift in variation;

- greatest variation is during the summer months.

### Definition: Group Standard Deviations Versus Group ID

Standard deviation plots are formed by:

- Vertical axis: Group standard deviations

- Horizontal axis: Group identifier

A reference line is plotted at the overall standard deviation.

### Questions

The standard deviation plot can be used to answer the following questions.

- Are there any shifts in variation?

- What is the magnitude of the shifts in variation?

- Is there a distinct pattern in the shifts in variation?

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33s.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Standard Deviation Plot (part 2 of 2)

### Importance: Checking Assumptions

A common assumption in 1-factor analyses is that of equal variances. That is, the variance is the same for different levels of the factor variable. The standard deviation plot provides a graphical check for that assumption. A common assumption for univariate data is that the variance is constant. By grouping the data into equi-sized intervals, the standard deviation plot can provide a graphical test of this assumption.

### Related Techniques

Mean Plot DOE Standard Deviation Plot

Most general purpose statistical software programs do not support a standard deviation plot. However, if the statistical program can generate the standard deviation for a group, it should be feasible to write a macro to generate this plot.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33s.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Star Plot (part 1 of 2)

Star Plot

### Purpose: Display Multivariate Data

The star plot (Chambers 1983) is a method of displaying multivariate data. Each star represents a single observation. Typically, star plots are generated in a multi-plot format with many stars on each page and each star representing one observation.

Star plots are used to examine the relative values for a single data point (e.g., point 3 is large for variables 2 and 4, small for variables 1, 3, 5, and 6) and to locate similar points or dissimilar points.

### Sample Plot

The plot below contains the star plots of 16 cars. The data file actually contains 74 cars, but we restrict the plot to what can reasonably be shown on one page. The variable list for the sample star plot is

- Price

- Mileage (MPG)

- 1978 Repair Record (1 = Worst, 5 = Best)

- 1977 Repair Record (1 = Worst, 5 = Best)

- Headroom

- Rear Seat Room

- Trunk Space

- Weight

- 9

- Length

We can look at these plots individually or we can use them to identify clusters of cars with similar features. For example, we can look at the star plot of the Cadillac Seville and see that it is one of the most expensive cars, gets below average (but not among the worst) gas mileage, has an average repair record, and has average-to-above-average roominess and size. We can then compare the Cadillac models (the last three plots) with the AMC models (the first three plots). This comparison shows distinct patterns. The AMC models tend to be inexpensive, have below average gas mileage, and are small in both height and weight and in roominess. The Cadillac models are expensive, have poor gas mileage, and are large in both size and roominess.

### Definition

The star plot consists of a sequence of equi-angular spokes, called radii, with each spoke representing one of the variables. The data length of a spoke is proportional to the magnitude of the variable for the data point relative to the maximum magnitude of the variable across all data points. A line is drawn connecting the data values for each spoke. This gives the plot a star-like appearance and the origin of the name of this plot.

### Questions

The star plot can be used to answer the following questions:

- What variables are dominant for a given observation?

- Which observations are most similar, i.e., are there clusters of observations?

- Are there outliers?

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33t.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Star Plot (part 2 of 2)

### Weakness in Technique

Star plots are helpful for small-to-moderate-sized multivariate data sets. Their primary weakness is that their effectiveness is limited to data sets with less than a few hundred points. After that, they tend to be overwhelming.

Graphical techniques suited for large data sets are discussed by Scott.

### Related Techniques

Alternative ways to plot multivariate data are discussed in Chambers, du Toit, and Everitt.

Star plots are available in some general purpose statistical software progams.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33t.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Weibull Plot (part 1 of 2)

Weibull Plot

The Weibull plot (Nelson 1982) is a graphical technique for determining if a data set comes from a population that would logically be fit by a 2-parameter Weibull distribution (the location is assumed to be zero).

The Weibull plot has special scales that are designed so that if the data do in fact follow a Weibull distribution, the points will be linear (or nearly linear). The least squares fit of this line yields estimates for the shape and scale parameters of the Weibull distribution (the location is assumed to be zero).

Specifically, the shape parameter is the reciprocal of the slope of the fitted line and the scale parameter is the exponent of the intercept of the fitted line.

The Weibull distribution also has the property that the scale parameter falls at the 63.2% point irrespective of the value of the shape parameter. The plot shows a horizontal line at this 63.2% point and a vertical line where the horizontal line intersects the least squares fitted line. This vertical line shows the value of scale parameter.

### Sample Plot

This Weibull plot of the FULLER2.DAT data set shows that:

- the assumption of a Weibull distribution is reasonable;

- the scale parameter estimate is computed to be 33.32;

- the shape parameter estimate is computed to be 5.28; and

- there are no outliers.

Note that the values on the x-axis ("0", "1", and "2") are the exponents. These actually denote the value 10^0 = 1, 10^1 = 10, and 10^2 = 100.

### Definition: Weibull Cumulative Probability Versus LN(Ordered Response)

The Weibull plot is formed by:

- Vertical axis: Weibull cumulative probability expressed as a percentage

- Horizontal axis: ordered failure times (in a LOG10 scale)

The vertical scale is ln(-ln(1-p)) where p=(i-0.3)/(n+0.4) and i is the rank of the observation. This scale is chosen in order to linearize the resulting plot for Weibull data.

### Questions

The Weibull plot can be used to answer the following questions:

- Do the data follow a 2-parameter Weibull distribution?

- What is the best estimate of the shape parameter for the 2-parameter Weibull distribution?

- What is the best estimate of the scale (= variation) parameter for the 2-parameter Weibull distribution?

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33u.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Weibull Plot (part 2 of 2)

### Importance: Check Distributional Assumptions

Many statistical analyses, particularly in the field of reliability, are based on the assumption that the data follow a Weibull distribution. If the analysis assumes the data follow a Weibull distribution, it is important to verify this assumption and, if verified, find good estimates of the Weibull parameters.

### Related Techniques

Weibull Probability Plot Weibull PPCC Plot Weibull Hazard Plot

The Weibull probability plot (in conjunction with the Weibull PPCC plot), the Weibull hazard plot, and the Weibull plot are all similar techniques that can be used for assessing the adequacy of the Weibull distribution as a model for the data, and additionally providing estimation for the shape, scale, or location parameters.

The Weibull hazard plot and Weibull plot are designed to handle censored data (which the Weibull probability plot does not).

The Weibull plot is demonstrated in the fatigue life of aluminum alloy specimens case study.

Weibull plots are generally available in statistical software programs that are designed to analyze reliability data.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33u.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Youden Plot

Youden Plot

### Purpose: Interlab Comparisons

Youden plots are a graphical technique for analyzing interlab data when each lab has made two runs on the same product or one run on two different products.

The Youden plot is a simple but effective method for comparing both the within-laboratory variability and the between-laboratory variability.

### Sample Plot

This plot shows:

- Not all labs are equivalent.

- Lab 4 is biased low.

- Lab 3 has within-lab variability problems.

- Lab 5 has an outlying run.

### Definition: Response 1 Versus Response 2 Coded by Lab

Youden plots are formed by:

- Vertical axis: Response variable 1 (i.e., run 1 or product 1 response value)

- Horizontal axis: Response variable 2 (i.e., run 2 or product 2 response value)

In addition, the plot symbol is the lab id (typically an integer from 1 to k where k is the number of labs). Sometimes a 45-degree reference line is drawn. Ideally, a lab generating two runs of the same product should produce reasonably similar results. Departures from this reference line indicate inconsistency from the lab. If two different products are being tested, then a 45-degree line may not be appropriate. However, if the labs are consistent, the points should lie near some fitted straight line.

### Questions

The Youden plot can be used to answer the following questions:

- Are all labs equivalent?

- What labs have between-lab problems (reproducibility)?

- What labs have within-lab problems (repeatability)?

- What labs are outliers?

### Importance

In interlaboratory studies or in comparing two runs from the same lab, it is useful to know if consistent results are generated. Youden plots should be a routine plot for analyzing this type of data.

### DOE Youden Plot

The DOE Youden plot is a specialized Youden plot used in the design of experiments. In particular, it is useful for full and fractional designs.

### Related Techniques

Scatter Plot

The Youden plot is essentially a scatter plot, so it should be feasible to write a macro for a Youden plot in any general purpose statistical program that supports scatter plots.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3331.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > DOE Youden Plot (part 1 of 2)

DOE Youden Plot

### DOE Youden Plot: Introduction

The DOE (Design of Experiments) Youden plot is a specialized Youden plot used in the analysis of full and fractional experiment designs. In particular, it is used in conjunction with the Yates algorithm. These designs may have a low level, coded as "-1" or "-", and a high level, coded as "+1" or "+", for each factor. In addition, there can optionally be one or more center points. Center points are at the midpoint between the low and high levels for each factor and are coded as "0".

The Yates agorithm and the the DOE Youden plot only use the "-1" and "+1" points. The Yates agorithm is used to estimate factor effects. The DOE Youden plot can be used to help determine the approriate model to based on the effect estimates from the Yates algorithm.

### Construction of DOE Youden Plot

The following are the primary steps in the construction of the DOE Youden plot.

- For a given factor or interaction term, compute the mean of the response variable for the low level of the factor and for the high level of the factor. Any center points are omitted from the computation.

- Plot the point where the y-coordinate is the mean for the high level of the factor and the x-coordinate is the mean for the low level of the factor. The character used for the plot point should identify the factor or interaction term (e.g., "1" for factor 1, "13" for the interaction between factors 1 and 3).

- Repeat steps 1 and 2 for each factor and interaction term of the data.

The high and low values of the interaction terms are obtained by multiplying the corresponding values of the main level factors. For example, the interaction term X_13 is obtained by multiplying the values for X_1 with the corresponding values of X_3. Since the values for X_1 and X_3 are either "-1" or "+1", the resulting values for X_13 are also either "-1" or "+1".

In summary, the DOE Youden plot is a plot of the mean of the response variable for the high level of a factor or interaction term against the mean of the response variable for the low level of that factor or interaction term.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33311.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > DOE Youden Plot (part 2 of 2)

For unimportant factors and interaction terms, these mean values should be nearly the same. For important factors and interaction terms, these mean values should be quite different. So the interpretation of the plot is that unimportant factors should be clustered together near the grand mean. Points that stand apart from this cluster identify important factors that should be included in the model.

### Sample DOE Youden Plot

The following is a DOE Youden plot for the data used in the Eddy current case study. The analysis in that case study demonstrated that X1 and X2 were the most important factors.

### Interpretation of the Sample DOE Youden Plot

From the above DOE Youden plot, we see that factors 1 and 2 stand out from the others. That is, the mean response values for the low and high levels of factor 1 and factor 2 are quite different. For factor 3 and the 2 and 3-term interactions, the mean response values for the low and high levels are similar.

We would conclude from this plot that factors 1 and 2 are important and should be included in our final model while the remaining factors and interactions should be omitted from the final model.

The Eddy current case study demonstrates the use of the DOE Youden plot in the context of the analysis of a full factorial design.

DOE Youden plots are not typically available as built-in plots in statistical software programs. However, it should be relatively straightforward to write a macro to generate this plot in most general purpose statistical software programs.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33311.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > 4-Plot (part 1 of 3)

4-Plot

### Purpose: Check Underlying Statistical Assumptions

The 4-plot is a collection of 4 specific EDA graphical techniques whose purpose is to test the assumptions that underlie most measurement processes. A 4-plot consists of a

- run sequence plot;

- lag plot;

- histogram;

- normal probability plot.

If the 4 underlying assumptions of a typical measurement process hold, then the above 4 plots will have a characteristic appearance (see the normal random numbers case study below); if any of the underlying assumptions fail to hold, then it will be revealed by an anomalous appearance in one or more of the plots. Several commonly encountered situations are demonstrated in the case studies below.

Although the 4-plot has an obvious use for univariate and time series data, its usefulness extends far beyond that. Many statistical models of the form

Y_i = f(X_1,..., X_k) + E_i

have the same underlying assumptions for the error term. That is, no matter how complicated the functional fit, the assumptions on the underlying error term are still the same. The 4-plot can and should be routinely applied to the residuals when fitting models regardless of whether the model is simple or complicated.

This 4-plot reveals the following:

- the fixed location assumption is justified as shown by the run sequence plot in the upper left corner.

- the fixed variation assumption is justified as shown by the run sequence plot in the upper left corner.

- the randomness assumption is violated as shown by the non-random (oscillatory) lag plot in the upper right corner.

- the assumption of a common, normal distribution is violated as shown by the histogram in the lower left corner and the normal probability plot in the lower right corner. The distribution is non-normal and is a U-shaped distribution.

- there are several outliers apparent in the lag plot in the upper right corner.

### Definition: 1. Run Sequence Plot; 2. Lag Plot; 3. Histogram; 4. Normal Probability Plot

The 4-plot consists of the following:

- Run sequence plot to test fixed location and variation.

- Vertically: Y_i

- Horizontally: i

- Lag Plot to test randomness.

- Vertically: Y_i

- Horizontally: Y_i-1

- Histogram to test (normal) distribution.

- Vertically: Counts

- Horizontally: Y

- Normal probability plot to test normal distribution.

- Vertically: Ordered Y_i

- Horizontally: Theoretical values from a normal N(0,1) distribution for ordered Y_i

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3332.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > 4-Plot (part 2 of 3)

### Questions

4-plots can provide answers to many questions:

- Is the process in-control, stable, and predictable?

- Is the process drifting with respect to location?

- Is the process drifting with respect to variation?

- Are the data random?

- Is an observation related to an adjacent observation?

- If the data are a time series, is is white noise?

- If the data are a time series and not white noise, is it sinusoidal, autoregressive, etc.?

- If the data are non-random, what is a better model?

- Does the process follow a normal distribution?

- If non-normal, what distribution does the process follow?

- Is the model

Y_i = A_0 + E_i

valid and sufficient?

- If the default model is insufficient, what is a better model?

- Is the formula s_(Ȳ) = s/√(N)valid?

- Is the sample mean a good estimator of the process location?

- If not, what would be a better estimator?

- Are there any outliers?

There are 4 assumptions that typically underlie all measurement processes; namely, that the data from the process at hand "behave like":

- random drawings;

- from a fixed distribution;

- with that distribution having a fixed location; and

- with that distribution having fixed variation.

Predictability is an all-important goal in science and engineering. If the above 4 assumptions hold, then we have achieved probabilistic predictability--the ability to make probability statements not only about the process in the past, but also about the process in the future. In short, such processes are said to be "statistically in control". If the 4 assumptions do not hold, then we have a process that is drifting (with respect to location, variation, or distribution), is unpredictable, and is out of control. A simple characterization of such processes by a location estimate, a variation estimate, or a distribution "estimate" inevitably leads to optimistic and grossly invalid engineering conclusions.

Inasmuch as the validity of the final scientific and engineering conclusions is inextricably linked to the validity of these same 4 underlying assumptions, it naturally follows that there is a real necessity for all 4 assumptions to be routinely tested. The 4-plot (run sequence plot, lag plot, histogram, and normal probability plot) is seen as a simple, efficient, and powerful way of carrying out this routine checking.

### Interpretation: Flat, Equi-Banded, Random, Bell-Shaped, and Linear

Of the 4 underlying assumptions:

- If the fixed location assumption holds, then the run sequence plot will be flat and non-drifting.

- If the fixed variation assumption holds, then the vertical spread in the run sequence plot will be approximately the same over the entire horizontal axis.

- If the randomness assumption holds, then the lag plot will be structureless and random.

- If the fixed distribution assumption holds (in particular, if the fixed normal distribution assumption holds), then the histogram will be bell-shaped and the normal probability plot will be approximatelylinear.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3332.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > 4-Plot (part 3 of 3)

If all 4 of the assumptions hold, then the process is "statistically in control". In practice, many processes fall short of achieving this ideal.

### Related Techniques

Run Sequence Plot Lag Plot Histogram Normal Probability Plot Autocorrelation Plot Spectral Plot PPCC Plot

### Case Studies

The 4-plot is used in most of the case studies in this chapter:

- Normal random numbers (the ideal)

- Uniform random numbers

- Random walk

- Josephson junction cryothermometry

- Beam deflections

- Filter transmittance

- Standard resistor

- Heat flow meter 1

It should be feasible to write a macro for the 4-plot in any general purpose statistical software program that supports the capability for multiple plots per page and supports the underlying plot techniques.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3332.htm
