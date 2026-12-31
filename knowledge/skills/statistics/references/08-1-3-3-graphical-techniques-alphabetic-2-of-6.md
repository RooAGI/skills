<!-- membrick-skill-reference -->
# 1.3.3 Graphical Techniques: Alphabetic (2 of 6)

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Complex Demodulation Amplitude Plot (part 1 of 2)

Complex Demodulation Amplitude Plot

### Purpose: Detect Changing Amplitude in Sinusoidal Models

In the frequency analysis of time series models, a common model is the sinusoidal model:

Y_i = C + α sin (2πω t_i + φ) + E_i

In this equation, α is the amplitude, φ is the phase shift, and ω is the dominant frequency. In the above model, α and φ are constant, that is they do not vary with time, t_i.

The complex demodulation amplitude plot (Granger, 1964) is used to determine if the assumption of constant amplitude is justifiable. If the slope of the complex demodulation amplitude plot is not zero, then the above model is typically replaced with the model:

Y_i = C + α_i sin (2πω t_i + φ) + E_i

where α̂_i is some type of linear model fit with standard least squares. The most common case is a linear fit, that is the model becomes

Y_i = C + (B_0 + B_1*t_i) sin (2πω t_i + φ) + E_i

Quadratic models are sometimes used. Higher order models are relatively rare.

### Sample Plot:

This complex demodulation amplitude plot of the LEW.DAT data set shows that:

- the amplitude is fixed at approximately 390;

- there is a start-up effect; and

- there is a change in amplitude at around x = 160 that should be investigated for an outlier.

### Definition:

The complex demodulation amplitude plot is formed by:

- Vertical axis: Amplitude

- Horizontal axis: Time

The mathematical computations for determining the amplitude are beyond the scope of the Handbook. Consult Granger (Granger, 1964) for details.

### Questions

The complex demodulation amplitude plot answers the following questions:

- Does the amplitude change over time?

- Are there any outliers that need to be investigated?

- Is the amplitude different at the beginning of the series (i.e., is there a start-up effect)?

### Importance: Assumption Checking

As stated previously, in the frequency analysis of time series models, a common model is the sinusoidal model:

Y_i = C + α sin (2πω t_i + φ) + E_i

In this equation, α is assumed to be constant, that is it does not vary with time. It is important to check whether or not this assumption is reasonable.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda338.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Complex Demodulation Amplitude Plot (part 2 of 2)

The complex demodulation amplitude plot can be used to verify this assumption. If the slope of this plot is essentially zero, then the assumption of constant amplitude is justified. If it is not, α should be replaced with some type of time-varying model. The most common cases are linear (B_0 + B_1*t) and quadratic (B_0 + B_1*t + B_2*t^2).

### Related Techniques

Spectral Plot Complex Demodulation Phase Plot Non-Linear Fitting

The complex demodulation amplitude plot is demonstrated in the beam deflection data case study.

Complex demodulation amplitude plots are available in some, but not most, general purpose statistical software programs.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda338.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Complex Demodulation Phase Plot

Complex Demodulation Phase Plot

### Purpose: Improve the estimate of frequency in sinusoidal time series models

As stated previously, in the frequency analysis of time series models, a common model is the sinusoidal model:

Y_i = C + α sin (2πω t_i + φ) + E_i

In this equation, α is the amplitude, φ is the phase shift, and ω is the dominant frequency. In the above model, α and φ are constant, that is they do not vary with time t_i.

The complex demodulation phase plot (Granger, 1964) is used to improve the estimate of the frequency (i.e., ω) in this model.

If the complex demodulation phase plot shows lines sloping from left to right, then the estimate of the frequency should be increased. If it shows lines sloping right to left, then the frequency should be decreased. If there is essentially zero slope, then the frequency estimate does not need to be modified.

### Sample Plot:

This complex demodulation phase plot of the LEW.DAT data set shows that:

- the specified demodulation frequency is incorrect;

- the demodulation frequency should be increased.

### Definition

The complex demodulation phase plot is formed by:

- Vertical axis: Phase

- Horizontal axis: Time

The mathematical computations for the phase plot are beyond the scope of the Handbook. Consult Granger (Granger, 1964) for details.

### Questions

The complex demodulation phase plot answers the following question:

Is the specified demodulation frequency correct?

### Importance of a Good Initial Estimate for the Frequency

The non-linear fitting for the sinusoidal model:

Y_i = C + α sin (2πω t_i + φ) + E_i

is usually quite sensitive to the choice of good starting values. The initial estimate of the frequency, ω, is obtained from a spectral plot. The complex demodulation phase plot is used to assess whether this estimate is adequate, and if it is not, whether it should be increased or decreased. Using the complex demodulation phase plot with the spectral plot can significantly improve the quality of the non-linear fits obtained.

### Related Techniques

Spectral Plot Complex Demodulation Phase Plot Non-Linear Fitting

The complex demodulation amplitude plot is demonstrated in the beam deflection data case study.

Complex demodulation phase plots are available in some, but not most, general purpose statistical software programs.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda339.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Contour Plot (part 1 of 2)

Contour Plot

### Purpose: Display 3-d surface on 2-d plot

A contour plot is a graphical technique for representing a 3-dimensional surface by plotting constant z slices, called contours, on a 2-dimensional format. That is, given a value for z, lines are drawn for connecting the (x,y) coordinates where that z value occurs.

The contour plot is an alternative to a 3-D surface plot.

### Sample Plot:

This contour plot shows that the surface is symmetric and peaks in the center.

### Definition

The contour plot is formed by:

- Vertical axis: Independent variable 2

- Horizontal axis: Independent variable 1

- Lines: iso-response values

The independent variables are usually restricted to a regular grid. The actual techniques for determining the correct iso-response values are rather complex and are almost always computer generated.

An additional variable may be required to specify the Z values for drawing the iso-lines. Some software packages require explicit values. Other software packages will determine them automatically.

If the data (or function) do not form a regular grid, you typically need to perform a 2-D interpolation to form a regular grid.

### Questions

The contour plot is used to answer the question

How does Z change as a function of X and Y?

### Importance: Visualizing 3-dimensional data

For univariate data, a run sequence plot and a histogram are considered necessary first steps in understanding the data. For 2-dimensional data, a scatter plot is a necessary first step in understanding the data.

In a similar manner, 3-dimensional data should be plotted. Small data sets, such as result from designed experiments, can typically be represented by block plots, DOE mean plots, and the like ("DOE" stands for "Design of Experiments"). For large data sets, a contour plot or a 3-D surface plot should be considered a necessary first step in understanding the data.

### DOE Contour Plot

The DOE contour plot is a specialized contour plot used in the design of experiments. In particular, it is useful for full and fractional designs.

### Related Techniques

3-D Plot

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33a.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Contour Plot (part 2 of 2)

Contour plots are available in most general purpose statistical software programs. They are also available in many general purpose graphics and mathematics programs. These programs vary widely in the capabilities for the contour plots they generate. Many provide just a basic contour plot over a rectangular grid while others permit color filled or shaded contours.

Most statistical software programs that support design of experiments will provide a DOE contour plot capability.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33a.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > DOE Contour Plot (part 1 of 3)

DOE Contour Plot

### DOE Contour Plot: Introduction

The DOE contour plot is a specialized contour plot used in the analysis of full and fractional experimental designs. These designs often have a low level, coded as "-1" or "-", and a high level, coded as "+1" or "+" for each factor. In addition, there can optionally be one or more center points. Center points are at the mid-point between the low and high level for each factor and are coded as "0".

The DOE contour plot is generated for two factors. Typically, this would be the two most important factors as determined by previous analyses (e.g., through the use of the DOE mean plots and an analysis of variance). If more than two factors are important, you may want to generate a series of DOE contour plots, each of which is drawn for two of these factors. You can also generate a matrix of all pairwise DOE contour plots for a number of important factors (similar to the scatter plot matrix for scatter plots).

The typical application of the DOE contour plot is in determining settings that will maximize (or minimize) the response variable. It can also be helpful in determining settings that result in the response variable hitting a pre-determined target value. The DOE contour plot plays a useful role in determining the settings for the next iteration of the experiment. That is, the initial experiment is typically a fractional factorial design with a fairly large number of factors. After the most important factors are determined, the DOE contour plot can be used to help define settings for a full factorial or response surface design based on a smaller number of factors.

### Construction of DOE Contour Plot

The following are the primary steps in the construction of the DOE contour plot.

- The x and y axes of the plot represent the values of the first and second factor (independent) variables.

- The four vertex points are drawn. The vertex points are (-1,-1), (-1,1), (1,1), (1,-1). At each vertex point, the average of all the response values at that vertex point is printed.

- Similarly, if there are center points, a point is drawn at (0,0) and the average of the response values at the center points is printed.

- The linear DOE contour plot assumes the model:

Y = μ + β_1 · U_1 + β_2 · U_2 + β_12 · U_1 · U_2

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33a1.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > DOE Contour Plot (part 2 of 3)

where μ is the overall mean of the response variable. The values of β_1, β_2, β_12, and μ are estimated from the vertex points using least squares estimation.

In order to generate a single contour line, we need a value for Y, say Y_0. Next, we solve for U_2 in terms of U_1 and, after doing the algebra, we have the equation:

U_2 = ((Y_0 - μ) - β_1 · U_1)/() β_2 + β_12 · U_1

We generate a sequence of points for U_1 in the range -2 to 2 and compute the corresponding values of U_2. These points constitute a single contour line corresponding to Y = Y_0.

The user specifies the target values for which contour lines will be generated.

The above algorithm assumes a linear model for the design. DOE contour plots can also be generated for the case in which we assume a quadratic model for the design. The algebra for solving for U_2 in terms of U_1 becomes more complicated, but the fundamental idea is the same. Quadratic models are needed for the case when the average for the center points does not fall in the range defined by the vertex point (i.e., there is curvature).

### Sample DOE Contour Plot

The following is a DOE contour plot for the data used in the Eddy current case study. The analysis in that case study demonstrated that X1 and X2 were the most important factors.

### Interpretation of the Sample DOE Contour Plot

From the above DOE contour plot we can derive the following information.

- Interaction significance;

- Best (data) setting for these two dominant factors;

### Interaction Significance

Note the appearance of the contour plot. If the contour curves are linear, then that implies that the interaction term is not significant; if the contour curves have considerable curvature, then that implies that the interaction term is large and important. In our case, the contour curves do not have considerable curvature, and so we conclude that the X1*X2 term is not significant.

### Best Settings

To determine the best factor settings for the already-run experiment, we first must define what "best" means. For the Eddy current data set used to generate this DOE contour plot, "best" means to maximize (rather than minimize or hit a target) the response. Hence from the contour plot we determine the best settings for the two dominant factors by simply scanning the four vertices and choosing the vertex with the largest value (= average response). In this case, it is (X1 = +1, X2 = +1).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33a1.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > DOE Contour Plot (part 3 of 3)

As for factor X3, the contour plot provides no best setting information, and so we would resort to other tools: the main effects plot, the interaction effects matrix, or the ordered data to determine optimal X3 settings.

The Eddy current case study demonstrates the use of the DOE contour plot in the context of the analysis of a full factorial design.

DOE Contour plots are available in many statistical software programs that analyze data from designed experiments.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33a1.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > DOE Scatter Plot (part 1 of 2)

DOE Scatter Plot

### Purpose: Determine Important Factors with Respect to Location and Scale

The DOE scatter plot shows the response values for each level of each factor (i.e., independent) variable. This graphically shows how the location and scale vary for both within a factor variable and between different factor variables. This graphically shows which are the important factors and can help provide a ranked list of important factors from a designed experiment. The DOE scatter plot is a complement to the traditional analyis of variance of designed experiments.

DOE scatter plots are typically used in conjunction with the DOE mean plot and the DOE standard deviation plot. The DOE mean plot replaces the raw response values with mean response values while the DOE standard deviation plot replaces the raw response values with the standard deviation of the response values. There is value in generating all 3 of these plots. The DOE mean and standard deviation plots are useful in that the summary measures of location and spread stand out (they can sometimes get lost with the raw plot). However, the raw data points can reveal subtleties, such as the presence of outliers, that might get lost with the summary statistics.

### Description of the Plot

For this sample plot of the BOXBIKE2.DAT data set, there are seven factors and each factor has two levels. For each factor, we define a distinct x coordinate for each level of the factor. For example, for factor 1, level 1 is coded as 0.8 and level 2 is coded as 1.2. The y coordinate is simply the value of the response variable. The solid horizontal line is drawn at the overall mean of the response variable. The vertical dotted lines are added for clarity.

Although the plot can be drawn with an arbitrary number of levels for a factor, it is really only useful when there are two or three levels for a factor.

### Conclusions

This sample DOE scatter plot shows that:

- there does not appear to be any outliers;

- the levels of factors 2 and 4 show distinct location differences; and

- the levels of factor 1 show distinct scale differences.

### Definition: Response Values Versus Factor Variables

DOE scatter plots are formed by:

- Vertical axis: Value of the response variable

- Horizontal axis: Factor variable (with each level of the factor coded with a slightly offset x coordinate)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33b.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > DOE Scatter Plot (part 2 of 2)

### Questions

The DOE scatter plot can be used to answer the following questions:

- Which factors are important with respect to location and scale?

- Are there outliers?

### Importance: Identify Important Factors with Respect to Location and Scale

The goal of many designed experiments is to determine which factors are important with respect to location and scale. A ranked list of the important factors is also often of interest. DOE scatter, mean, and standard deviation plots show this graphically. The DOE scatter plot additionally shows if outliers may potentially be distorting the results.

DOE scatter plots were designed primarily for analyzing designed experiments. However, they are useful for any type of multi-factor data (i.e., a response variable with two or more factor variables having a small number of distinct levels) whether or not the data were generated from a designed experiment.

### Extension for Interaction Effects

Using the concept of the scatterplot matrix, the DOE scatter plot can be extended to display first order interaction effects.

Specifically, if there are k factors, we create a matrix of plots with k rows and k columns. On the diagonal, the plot is simply a DOE scatter plot with a single factor. For the off-diagonal plots, we multiply the values of X_i and X_j. For the common 2-level designs (i.e., each factor has two levels) the values are typically coded as -1 and 1, so the multiplied values are also -1 and 1. We then generate a DOE scatter plot for this interaction variable. This plot is called a DOE interaction effects plot and an example is shown below.

### Interpretation of the DOE Interaction Effects Plot

We can first examine the diagonal elements for the main effects. These diagonal plots show a great deal of overlap between the levels for all three factors. This indicates that location and scale effects will be relatively small.

We can then examine the off-diagonal plots for the first order interaction effects. For example, the plot in the first row and second column is the interaction between factors X1 and X2. As with the main effect plots, no clear patterns are evident.

### Related Techniques

DOE mean plot DOE standard deviation plot Block plot Box plot Analysis of variance

The DOE scatter plot is demonstrated in the ceramic strength data case study.

DOE scatter plots are available in some general purpose statistical software programs, although the format may vary somewhat between these programs. They are essentially just scatter plots with the X variable defined in a particular way, so it should be feasible to write macros for DOE scatter plots in most statistical software programs.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33b.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > DOE Mean Plot (part 1 of 2)

DOE Mean Plot

### Purpose: Detect Important Factors With Respect to Location

The DOE mean plot is appropriate for analyzing data from a designed experiment, with respect to important factors, where the factors are at two or more levels. The plot shows mean values for the two or more levels of each factor plotted by factor. The means for a single factor are connected by a straight line. The DOE mean plot is a complement to the traditional analysis of variance of designed experiments.

This plot is typically generated for the mean. However, it can be generated for other location statistics such as the median.

### Sample Plot: Factors 4, 2, and 1 Are the Most Important Factors

This sample DOE mean plot of the BOXBIKE2.DAT data set shows that:

- factor 4 is the most important;

- factor 2 is the second most important;

- factor 1 is the third most important;

- factor 7 is the fourth most important;

- factor 6 is the fifth most important;

- factors 3 and 5 are relatively unimportant.

In summary, factors 4, 2, and 1 seem to be clearly important, factors 3 and 5 seem to be clearly unimportant, and factors 6 and 7 are borderline factors whose inclusion in any subsequent models will be determined by further analyses.

### Definition: Mean Response Versus Factor Variables

DOE mean plots are formed by:

- Vertical axis: Mean of the response variable for each level of the factor

- Horizontal axis: Factor variable

### Questions

The DOE mean plot can be used to answer the following questions:

- Which factors are important? The DOE mean plot does not provide a definitive answer to this question, but it does help categorize factors as "clearly important", "clearly not important", and "borderline importance".

- What is the ranking list of the important factors?

### Importance: Determine Significant Factors

The goal of many designed experiments is to determine which factors are significant. A ranked order listing of the important factors is also often of interest. The DOE mean plot is ideally suited for answering these types of questions and we recommend its routine use in analyzing designed experiments.

### Extension for Interaction Effects

Using the concept of the scatter plot matrix, the DOE mean plot can be extended to display first-order interaction effects.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33c.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > DOE Mean Plot (part 2 of 2)

Specifically, if there are k factors, we create a matrix of plots with k rows and k columns. On the diagonal, the plot is simply a DOE mean plot with a single factor. For the off-diagonal plots, measurements at each level of the interaction are plotted versus level, where level is X_i times X_j and X_i is the code for the ith main effect level and X_j is the code for the jth main effect. For the common 2-level designs (i.e., each factor has two levels) the values are typically coded as -1 and 1, so the multiplied values are also -1 and 1. We then generate a DOE mean plot for this interaction variable. This plot is called a DOE interaction effects plot and an example is shown below.

### DOE Interaction Effects Plot

This plot shows that the most significant factor is X1 and the most significant interaction is between X1 and X3.

### Related Techniques

DOE scatter plot DOE standard deviation plot Block plot Box plot Analysis of variance

The DOE mean plot and the DOE interaction effects plot are demonstrated in the ceramic strength data case study.

DOE mean plots are available in some general purpose statistical software programs, although the format may vary somewhat between these programs. It may be feasible to write macros for DOE mean plots in some statistical software programs that do not support this plot directly.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33c.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > DOE Standard Deviation Plot

DOE Standard Deviation Plot

### Purpose: Detect Important Factors With Respect to Scale

The DOE standard deviation plot is appropriate for analyzing data from a designed experiment, with respect to important factors, where the factors are at two or more levels and there are repeated values at each level. The plot shows standard deviation values for the two or more levels of each factor plotted by factor. The standard deviations for a single factor are connected by a straight line. The DOE standard deviation plot is a complement to the traditional analysis of variance of designed experiments.

This plot is typically generated for the standard deviation. However, it can also be generated for other scale statistics such as the range, the median absolute deviation, or the average absolute deviation.

### Sample Plot

This sample DOE standard deviation plot of the BOXBIKE2.DAT data set shows that:

- factor 1 has the greatest difference in standard deviations between factor levels;

- factor 4 has a significantly lower average standard deviation than the average standard deviations of other factors (but the level 1 standard deviation for factor 1 is about the same as the level 1 standard deviation for factor 4);

- for all factors, the level 1 standard deviation is smaller than the level 2 standard deviation.

### Definition: Response Standard Deviations Versus Factor Variables

DOE standard deviation plots are formed by:

- Vertical axis: Standard deviation of the response variable for each level of the factor

- Horizontal axis: Factor variable

### Questions

The DOE standard deviation plot can be used to answer the following questions:

- How do the standard deviations vary across factors?

- How do the standard deviations vary within a factor?

- Which are the most important factors with respect to scale?

- What is the ranked list of the important factors with respect to scale?

### Importance: Assess Variability

The goal with many designed experiments is to determine which factors are significant. This is usually determined from the means of the factor levels (which can be conveniently shown with a DOE mean plot). A secondary goal is to assess the variability of the responses both within a factor and between factors. The DOE standard deviation plot is a convenient way to do this.

### Related Techniques

DOE scatter plot DOE mean plot Block plot Box plot Analysis of variance

The DOE standard deviation plot is demonstrated in the ceramic strength data case study.

DOE standard deviation plots are not available in most general purpose statistical software programs. It may be feasible to write macros for DOE standard deviation plots in some statistical software programs that do not support them directly.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33d.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Histogram (part 1 of 2)

Histogram

### Purpose: Summarize a Univariate Data Set

The purpose of a histogram (Chambers) is to graphically summarize the distribution of a univariate data set.

The histogram graphically shows the following:

- center (i.e., the location) of the data;

- spread (i.e., the scale) of the data;

- skewness of the data;

- presence of outliers; and

- presence of multiple modes in the data.

These features provide strong indications of the proper distributional model for the data. The probability plot or a goodness-of-fit test can be used to verify the distributional model.

The examples section shows the appearance of a number of common features revealed by histograms.

### Sample Plot

The above plot is a histogram of the Michelson speed of light data set.

### Definition

The most common form of the histogram is obtained by splitting the range of the data into equal-sized bins (called classes). Then for each bin, the number of points from the data set that fall into each bin are counted. That is

- Vertical axis: Frequency (i.e., counts for each bin)

- Horizontal axis: Response variable

The classes can either be defined arbitrarily by the user or via some systematic rule. A number of theoretically derived rules have been proposed by Scott (Scott 1992).

The cumulative histogram is a variation of the histogram in which the vertical axis gives not just the counts for a single bin, but rather gives the counts for that bin plus all bins for smaller values of the response variable.

Both the histogram and cumulative histogram have an additional variant whereby the counts are replaced by the normalized counts. The names for these variants are the relative histogram and the relative cumulative histogram.

There are two common ways to normalize the counts.

- The normalized count is the count in a class divided by the total number of observations. In this case the relative counts are normalized to sum to one (or 100 if a percentage scale is used). This is the intuitive case where the height of the histogram bar represents the proportion of the data in each class.

- The normalized count is the count in the class divided by the number of observations times the class width. For this normalization, the area (or integral) under the histogram is equal to one. From a probabilistic point of view, this normalization results in a relative histogram that is most akin to the probability density function and a relative cumulative histogram that is most akin to the cumulative distribution function. If you want to overlay a probability density or cumulative distribution function on top of the histogram, use this normalization. Although this normalization is less intuitive (relative frequencies greater than 1 are quite permissible), it is the appropriate normalization if you are using the histogram to model a probability density function.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33e.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Histogram (part 2 of 2)

### Questions

The histogram can be used to answer the following questions:

- What kind of population distribution do the data come from?

- Where are the data located?

- How spread out are the data?

- Are the data symmetric or skewed?

- Are there outliers in the data?

### Examples

- Normal

- Symmetric, Non-Normal, Short-Tailed

- Symmetric, Non-Normal, Long-Tailed

- Symmetric and Bimodal

- Bimodal Mixture of 2 Normals

- Skewed (Non-Symmetric) Right

- Skewed (Non-Symmetric) Left

- Symmetric with Outlier

### Related Techniques

Box plot Probability plot

The techniques below are not discussed in the Handbook. However, they are similar in purpose to the histogram. Additional information on them is contained in the Chambers and Scott references.

Frequency Plot Stem and Leaf Plot Density Trace

The histogram is demonstrated in the heat flow meter data case study.

Histograms are available in most general purpose statistical software programs. They are also supported in most general purpose charting, spreadsheet, and business graphics programs.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33e.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Histogram Interpretation: Normal

Histogram Interpretation: Normal

### Symmetric, Moderate- Tailed Histogram

The above is a histogram of the ZARR13.DAT data set.

Note the classical bell-shaped, symmetric histogram with most of the frequency counts bunched in the middle and with the counts dying off out in the tails. From a physical science/engineering point of view, the normal distribution is that distribution which occurs most often in nature (due in part to the central limit theorem).

### Recommended Next Step

If the histogram indicates a symmetric, moderate tailed distribution, then the recommended next step is to do a normal probability plot to confirm approximate normality. If the normal probability plot is linear, then the normal distribution is a good model for the data.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33e1.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Histogram Interpretation: Symmetric, Non-Normal, Short-Tailed

Histogram Interpretation: Symmetric, Non-Normal, Short-Tailed

### Description of What Short-Tailed Means

The above is a histogram of the first 100 rows of the TUKLAMB.DAT data set.

For a symmetric distribution, the "body" of a distribution refers to the "center" of the distribution--commonly that region of the distribution where most of the probability resides--the "fat" part of the distribution. The "tail" of a distribution refers to the extreme regions of the distribution--both left and right. The "tail length" of a distribution is a term that indicates how fast these extremes approach zero.

For a short-tailed distribution, the tails approach zero very fast. Such distributions commonly have a truncated ("sawed-off") look. The classical short-tailed distribution is the uniform (rectangular) distribution in which the probability is constant over a given range and then drops to zero everywhere else--we would speak of this as having no tails, or extremely short tails.

For a moderate-tailed distribution, the tails decline to zero in a moderate fashion. The classical moderate-tailed distribution is the normal (Gaussian) distribution.

For a long-tailed distribution, the tails decline to zero very slowly--and hence one is apt to see probability a long way from the body of the distribution. The classical long-tailed distribution is the Cauchy distribution.

In terms of tail length, the histogram shown above would be characteristic of a "short-tailed" distribution.

The optimal (unbiased and most precise) estimator for location for the center of a distribution is heavily dependent on the tail length of the distribution. The common choice of taking N observations and using the calculated sample mean as the best estimate for the center of the distribution is a good choice for the normal distribution (moderate tailed), a poor choice for the uniform distribution (short tailed), and a horrible choice for the Cauchy distribution (long tailed). Although for the normal distribution the sample mean is as precise an estimator as we can get, for the uniform and Cauchy distributions, the sample mean is not the best estimator.

For the uniform distribution, the midrange

midrange = (smallest + largest) / 2

is the best estimator of location. For a Cauchy distribution, the median is the best estimator of location.

### Recommended Next Step

If the histogram indicates a symmetric, short-tailed distribution, the recommended next step is to generate a uniform probability plot. If the uniform probability plot is linear, then the uniform distribution is an appropriate model for the data.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33e2.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Histogram Interpretation: Symmetric, Non-Normal, Long-Tailed

Histogram Interpretation: Symmetric, Non-Normal, Long-Tailed

### Description of Long-Tailed

The above is a histogram of the DZIUBA1.DAT data set.

The previous example contains a discussion of the distinction between short-tailed, moderate-tailed, and long-tailed distributions.

In terms of tail length, the histogram shown above would be characteristic of a "long-tailed" distribution.

### Recommended Next Step

If the histogram indicates a symmetric, long tailed distribution, the recommended next step is to do a Cauchy probability plot. If the Cauchy probability plot is linear, then the Cauchy distribution is an appropriate model for the data. Alternatively, a Tukey Lambda PPCC plot may provide insight into a suitable distributional model for the data.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33e3.htm

## Statistics > 1.3.3 Graphical Techniques: Alphabetic > Histogram Interpretation: Symmetric and Bimodal

Histogram Interpretation: Symmetric and Bimodal

### Description of Bimodal

The above is a histogram of the LEW.DAT data set.

The mode of a distribution is that value which is most frequently occurring or has the largest probability of occurrence. The sample mode occurs at the peak of the histogram.

For many phenomena, it is quite common for the distribution of the response values to cluster around a single mode (unimodal) and then distribute themselves with lesser frequency out into the tails. The normal distribution is the classic example of a unimodal distribution.

The histogram shown above illustrates data from a bimodal (2 peak) distribution. The histogram serves as a tool for diagnosing problems such as bimodality. Questioning the underlying reason for distributional non-unimodality frequently leads to greater insight and improved deterministic modeling of the phenomenon under study. For example, for the data presented above, the bimodal histogram is caused by sinusoidality in the data.

### Recommended Next Step

If the histogram indicates a symmetric, bimodal distribution, the recommended next steps are to:

- Do a run sequence plot or a scatter plot to check for sinusoidality.

- Do a lag plot to check for sinusoidality. If the lag plot is elliptical, then the data are sinusoidal.

- If the data are sinusoidal, then a spectral plot is used to graphically estimate the underlying sinusoidal frequency.

- If the data are not sinusoidal, then a Tukey Lambda PPCC plot may determine the best-fit symmetric distribution for the data.

- The data may be fit with a mixture of two distributions. A common approach to this case is to fit a mixture of 2 normal or lognormal distributions. Further discussion of fitting mixtures of distributions is beyond the scope of this Handbook.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda33e4.htm
