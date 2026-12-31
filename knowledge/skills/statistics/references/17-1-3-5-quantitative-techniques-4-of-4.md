<!-- membrick-skill-reference -->
# 1.3.5 Quantitative Techniques (4 of 4)

## Statistics > 1.3.5 Quantitative Techniques > Grubbs' Test for Outliers (part 2 of 4)

For this reason, it is recommended that you generate a normal probability plot of the data before applying an outlier test. Although you can also perform formal tests for normality, the prescence of one or more outliers may cause the tests to reject normality when it is in fact a reasonable assumption for applying the outlier test.

In addition to checking the normality assumption, the lower and upper tails of the normal probability plot can be a useful graphical technique for identifying potential outliers. In particular, the plot can help determine whether we need to check for a single outlier or whether we need to check for multiple outliers.

The box plot and the histogram can also be useful graphical tools in checking the normality assumption and in identifying potential outliers.

### Single Versus Multiple Outliers

Some outlier tests are designed to detect the prescence of a single outlier while other tests are designed to detect the prescence of multiple outliers. It is not appropriate to apply a test for a single outlier sequentially in order to detect multiple outliers.

In addition, some tests that detect multiple outliers may require that you specify the number of suspected outliers exactly.

### Masking and Swamping

Masking can occur when we specify too few outliers in the test. For example, if we are testing for a single outlier when there are in fact two (or more) outliers, these additional outliers may influence the value of the test statistic enough so that no points are declared as outliers.

On the other hand, swamping can occur when we specify too many outliers in the test. For example, if we are testing for two or more outliers when there is in fact only a single outlier, both points may be declared outliers (many tests will declare either all or none of the tested points as outliers).

Due to the possibility of masking and swamping, it is useful to complement formal outlier tests with graphical methods. Graphics can often help identify cases where masking or swamping may be an issue. Swamping and masking are also the reason that many tests require that the exact number of outliers being tested must be specified.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35h.htm

## Statistics > 1.3.5 Quantitative Techniques > Grubbs' Test for Outliers (part 3 of 4)

Also, masking is one reason that trying to apply a single outlier test sequentially can fail. For example, if there are multiple outliers, masking may cause the outlier test for the first outlier to return a conclusion of no outliers (and so the testing for any additional outliers is not performed).

### Z-Scores and Modified Z-Scores

The Z-score of an observation is defined as

Z_i = (Y_i - Ȳ)/s

with Ȳ and s denoting the sample mean and sample standard deviation, respectively. In other words, data is given in units of how many standard deviations it is from the mean.

Although it is common practice to use Z-scores to identify possible outliers, this can be misleading (particularly for small sample sizes) due to the fact that the maximum Z-score is at most (n - 1)/√(n)

Iglewicz and Hoaglin recommend using the modified Z-score

M_i = (0.6745(x_i - x̃))/MAD

with MAD denoting the median absolute deviation and x̃ denoting the median.

These authors recommend that modified Z-scores with an absolute value of greater than 3.5 be labeled as potential outliers.

### Formal Outlier Tests

A number of formal outlier tests have proposed in the literature. These can be grouped by the following characteristics:

- What is the distributional model for the data? We restrict our discussion to tests that assume the data follow an approximately normal distribution.

- Is the test designed for a single outlier or is it designed for multiple outliers?

- If the test is designed for multiple outliers, does the number of outliers need to be specified exactly or can we specify an upper bound for the number of outliers?

The following are a few of the more commonly used outlier tests for normally distributed data. This list is not exhaustive (a large number of outlier tests have been proposed in the literature). The tests given here are essentially based on the criterion of "distance from the mean". This is not the only criterion that could be used. For example, the Dixon test, which is not discussed here, is based a value being too large (or small) compared to its nearest neighbor.

- Grubbs' Test - this is the recommended test when testing for a single outlier.

- Tietjen-Moore Test - this is a generalization of the Grubbs' test to the case of more than one outlier. It has the limitation that the number of outliers must be specified exactly.

- Generalized Extreme Studentized Deviate (ESD) Test - this test requires only an upper bound on the suspected number of outliers and is the recommended test when the exact number of outliers is not known.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35h.htm

## Statistics > 1.3.5 Quantitative Techniques > Grubbs' Test for Outliers (part 4 of 4)

### Lognormal Distribution

The tests discussed here are specifically based on the assumption that the data follow an approximately normal disribution. If your data follow an approximately lognormal distribution, you can transform the data to normality by taking the logarithms of the data and then applying the outlier tests discussed here.

### Further Information

Iglewicz and Hoaglin provide an extensive discussion of the outlier tests given above (as well as some not given above) and also give a good tutorial on the subject of outliers. Barnett and Lewis provide a book length treatment of the subject.

In addition to discussing additional tests for data that follow an approximately normal distribution, these sources also discuss the case where the data are not normally distributed.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35h.htm

## Statistics > 1.3.5 Quantitative Techniques > Yates Analysis (part 1 of 2)

Yates Algorithm

### Purpose: Estimate Factor Effects in a 2-Level Factorial Design

Full factorial and fractional factorial designs are common in designed experiments for engineering and scientific applications.

In these designs, each factor is assigned two levels. These are typically called the low and high levels. For computational purposes, the factors are scaled so that the low level is assigned a value of -1 and the high level is assigned a value of +1. These are also commonly referred to as "-" and "+".

A full factorial design contains all possible combinations of low/high levels for all the factors. A fractional factorial design contains a carefully chosen subset of these combinations. The criterion for choosing the subsets is discussed in detail in the process improvement chapter.

The Yates algorithm exploits the special structure of these designs to generate least squares estimates for factor effects for all factors and all relevant interactions.

The mathematical details of the Yates algorithm are given in chapter 10 of Box, Hunter, and Hunter (1978). Natrella (1963) also provides a procedure for testing the significance of effect estimates.

The effect estimates are typically complemented by a number of graphical techniques such as the DOE mean plot and the DOE contour plot ("DOE" represents "design of experiments"). These are demonstrated in the eddy current case study.

### Yates Order

Before performing the Yates algorithm, the data should be arranged in "Yates order". That is, given k factors, the kth column consists of 2^k-1 minus signs (i.e., the low level of the factor) followed by 2^k-1 plus signs (i.e., the high level of the factor). For example, for a full factorial design with three factors, the design matrix is

Determining the Yates order for fractional factorial designs requires knowledge of the confounding structure of the fractional factorial design.

### Yates Algorithm

The Yates algorithm is demonstrated for the eddy current data set. The data set contains eight measurements from a two-level, full factorial design with three factors. The purpose of the experiment is to identify factors that have the most effect on eddy current measurements.

In the "Effect" column, we list the main effects and interactions from our factorial experiment in standard order. In the "Response" column, we list the measurement results from our experiment in Yates order.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35i.htm

## Statistics > 1.3.5 Quantitative Techniques > Yates Analysis (part 2 of 2)

```
Effect    Response  Col 1    Col 2    Col 3  Estimate
------    --------  -----    -----    -----  --------
Mean       1.70      6.27    10.21    21.27   2.65875
X1         4.57      3.94    11.06    12.41   1.55125
X2         0.55      6.10     5.71    -3.47  -0.43375
X1*X2      3.39      4.96     6.70     0.51   0.06375
X3         1.51      2.87    -2.33     0.85   0.10625
X1*X3      4.59      2.84    -1.14     0.99   0.12375
X2*X3      0.67      3.08    -0.03     1.19   0.14875
X1*X2*X3   4.29      3.62     0.54     0.57   0.07125

Sum of responses:           21.27			
Sum-of-squared responses:   77.7707
Sum-of-squared Col 3:      622.1656
```

The first four values in Col 1 are obtained by adding adjacent pairs of responses, for example 4.57 + 1.70 = 6.27, and 3.39 + 0.55 = 3.94. The second four values in Col 1 are obtained by subtracting the same adjacent pairs of responses, for example, 4.57 - 1.70 = 2.87, and 3.39 - 0.55 = 2.84. The values in Col 2 are calculated in the same way, except that we are adding and subtracting adjacent values from Col 1. Col 3 is computed using adjacent values from Col 2. Finally, we obtain the "Estimate" column by dividing the values in Col 3 by the total number of responses, 8.

We can check our calculations by making sure that the first value in Col 3 (21.27) is the sum of all the responses. In addition, the sum-of-squared responses (77.7707) should equal the sum-of-squared Col 3 values divided by 8 (622.1656/8 = 77.7707).

### Practical Considerations

The Yates algorithm provides a convenient method for computing effect estimates; however, the same information is easily obtained from statistical software using either an analysis of variance or regression procedure. The methods for analyzing data from a designed experiment are discussed more fully in the chapter on Process Improvement.

### Graphical Presentation

The following plots may be useful to complement the quantitative information from the Yates algorithm.

- Ordered data plot

- Ordered absolute effects plot

- Cumulative residual standard deviation plot

### Questions

The Yates algorithm can be used to answer the following question.

- What is the estimated effect of a factor on the response?

### Related Techniques

Multi-factor analysis of variance DOE mean plot Block plot DOE contour plot

The analysis of a full factorial design is demonstrated in the eddy current case study.

All statistical software packages are capable of estimating effects using an analysis of variance or least squares regression procedure.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35i.htm

## Statistics > 1.3.5 Quantitative Techniques > Defining Models and Prediction Equations

Defining Models and Prediction Equations

### For Orthogonal Designs, Parameter Estimates Don't Change as Additional Terms Are Added

In most cases of least-squares fitting, the model coefficients for previously added terms change depending on what was successively added. For example, the X1 coefficient might change depending on whether or not an X2 term was included in the model. This is not the case when the design is orthogonal, as is a 2^3 full factorial design. For orthogonal designs, the estimates for the previously included terms do not change as additional terms are added. This means the ranked list of parameter estimates are the least-squares coefficient estimates for progressively more complicated models.

### Example Prediction Equation

We use the parameter estimates derived from a least-squares analysis for the eddy current data set to create an example prediction equation.

```
     Parameter    Estimate
     ---------    --------
     Mean          2.65875    
     X1            1.55125 
     X2           -0.43375
     X1*X2         0.06375  
     X3            0.10625    
     X1*X3         0.12375   
     X2*X3         0.14875
     X1*X2*X3      0.07125 
```

A prediction equation predicts a value of the reponse variable for given values of the factors. The equation we select can include all the factors shown above, or it can include a subset of the factors. For example, one possible prediction equation using only two factors, X1 and X2, is:

Ŷ = 2.65875 + 1.55125 · X_1 - 0.43375 · X_2

The least-squares parameter estimates in the prediction equation reflect the change in response for a one-unit change in the factor value. To obtain "full" effect estimates (as computed using the Yates algorithm) for the change in factor levels from -1 to +1, the effect estimates (except for the intercept) would be multiplied by two.

Remember that the Yates algorithm is just a convenient method for computing effects, any statistical software package with least-squares regression capabilities will produce the same effects as well as many other useful analyses.

### Model Selection

We want to select the most appropriate model for our data while balancing the following two goals.

- We want the model to include all important factors.

- We want the model to be parsimonious. That is, the model should be as simple as possible.

Note that the residual standard deviation alone is insufficient for determining the most appropriate model as it will always be decreased by adding additional factors. The next section describes a number of approaches for determining which factors (and interactions) to include in the model.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35i1.htm

## Statistics > 1.3.5 Quantitative Techniques > Important Factors (part 1 of 6)

Important Factors

### Identify Important Factors

We want to select the most appropriate model to represent our data. This requires balancing the following two goals.

- We want the model to include all important factors.

- We want the model to be parsimonious. That is, the model should be as simple as possible.

In short, we want our model to include all the important factors and interactions and to omit the unimportant factors and interactions.

Seven criteria are utilized to define important factors. These seven criteria are not all equally important, nor will they yield identical subsets, in which case a consensus subset or a weighted consensus subset must be extracted. In practice, some of these criteria may not apply in all situations.

These criteria will be examined in the context of the eddy current data set. The parameter estimates computed using least-squares analysis are shown below.

```
     Parameter    Estimate
     ---------    --------
     Mean          2.65875
     X1            1.55125
     X2           -0.43375
     X1*X2         0.06375
     X3            0.10625
     X1*X3         0.12375
     X2*X3         0.14875
     X1*X2*X3      0.07125
```

In practice, not all of these criteria will be used with every analysis (and some analysts may have additional criteria). These critierion are given as useful guidelines. Most analysts will focus on those criteria that they find most useful.

### Criteria for Including Terms in the Model

The seven criteria that we can use in determining whether to keep a factor in the model can be summarized as follows.

- Parameters: Engineering Significance

- Parameters: Order of Magnitude

- Parameters: Statistical Significance

- Parameters: Probability Plots

- Effects: Youden Plot

- Residual Standard Deviation: Engineering Significance

- Residual Standard Deviation: Statistical Significance

The first four criteria focus on parameter estimates with three numeric criteria and one graphical criteria. The fifth criteria focuses on effects, which are twice the parameter estimates. The last two criteria focus on the residual standard deviation of the model. We discuss each of these seven criteria in detail in the sections that following.

### Parameters: Engineering Significance

The minimum engineering significant difference is defined as

β_î| > Δ

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35i2.htm

## Statistics > 1.3.5 Quantitative Techniques > Important Factors (part 2 of 6)

where |β_î| is the absolute value of the parameter estimate and Δ is the minimum engineering significant difference.

That is, declare a factor as "important" if the parameter estimate is greater than some a priori declared engineering difference. This implies that the engineering staff have in fact stated what a minimum difference will be. Oftentimes this is not the case. In the absence of an a priori difference, a good rough rule for the minimum engineering significant Δ is to keep only those factors whose parameter estimate is greater than, say, 10% of the current production average. In this case, let's say that the average detector has a sensitivity of 2.5 ohms. This would suggest that we would declare all factors whose parameter is greater than 10 % of 2.5 ohms = 0.25 ohm to be significant (from an engineering point of view).

Based on this minimum engineering significant difference criterion, we conclude that we should keep two terms: X1 and X2.

### Parameters: Order of Magnitude

The order of magnitude criterion is defined as

β_î| < 0.10 · max |β_î

That is, exclude any factor that is less than 10 % of the maximum parameter size. We may or may not keep the other factors. This criterion is neither engineering nor statistical, but it does offer some additional numerical insight. For the current example, the largest parameter is from X1 (1.55125 ohms), and so 10 % of that is 0.155 ohms, which suggests keeping all factors whose parameters exceed 0.155 ohms.

Based on the order-of-magnitude criterion, we thus conclude that we should keep two terms: X1 and X2. A third term, X2*X3 (0.14875), is just slightly under the cutoff level, so we may consider keeping it based on the other criterion.

### Parameters: Statistical Significance

Statistical significance is defined as

β_î| > 2 · s.e. (β_î)

That is, declare a factor as important if its parameter is more than 2 standard deviations away from 0 (0, by definition, meaning "no effect").

The "2" comes from normal theory (more specifically, a value of 1.96 yields a 95 % confidence interval). More precise values would come from t-distribution theory.

The difficulty with this is that in order to invoke this criterion we need the standard deviation, σ of an observation. This is problematic because

- the engineer may not know σ;

- the experiment might not have replication, and so a model-free estimate of σ is not obtainable;

- obtaining an estimate of σ by assuming the sometimes employed assumption of ignoring 3-term interactions and higher may be incorrect from an engineering point of view.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35i2.htm

## Statistics > 1.3.5 Quantitative Techniques > Important Factors (part 3 of 6)

For the eddy current example:

- the engineer did not know σ;

- the design (a 2^3 full factorial) did not have replication;

- ignoring 3-term interactions and higher interactions leads to an estimate of σ based on omitting only a single term: the X1*X2*X3 interaction.

For the eddy current example, if one assumes that the 3-term interaction is nil and hence represents a single drawing from a population centered at zero, then an estimate of the standard deviation of a parameter is simply the estimate of the 3-factor interaction (0.07125). Two standard deviations is thus 0.1425. For this example, the rule is thus to keep all |β_î

This results in keeping three terms: X1 (1.55125), X2 (-0.43375), and X1*X2 (0.14875).

### Parameters: Probability Plots

Probability plots can be used in the following manner.

- Normal Probability Plot: Keep a factor as "important" if it is well off the line through zero on a normal probability plot of the parameter estimates.

- Half-Normal Probability Plot: Keep a factor as "important" if it is well off the line near zero on a half-normal probability plot of the absolute value of parameter estimates.

Both of these methods are based on the fact that the least-squares estimates of parameters for these two-level orthogonal designs are simply half the difference of averages and so the central limit theorem, loosely applied, suggests that (if no factor were important) the parameter estimates should have approximately a normal distribution with mean zero and the absolute value of the estimates should have a half-normal distribution.

Since the half-normal probability plot is only concerned with parmeter magnitudes as opposed to signed parameters (which are subject to the vagaries of how the initial factor codings +1 and -1 were assigned), the half-normal probability plot is preferred by some over the normal probability plot.

### Normal Probablity Plot of Parameters

The following normal probability plot shows the parameter estimates for the eddy current data.

For the example at hand, the probability plot clearly shows two factors (X1 and X2) displaced off the line. All of the remaining five parameters are behaving like random drawings from a normal distribution centered at zero, and so are deemed to be statistically non-significant. In conclusion, this rule keeps two factors: X1 (1.55125) and X2 (-0.43375).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35i2.htm

## Statistics > 1.3.5 Quantitative Techniques > Important Factors (part 4 of 6)

### Averages: Youden Plot

A Youden plot can be used in the following way. Keep a factor as "important" if it is displaced away from the central-tendancy "bunch" in a Youden plot of high and low averages. By definition, a factor is important when its average response for the low (-1) setting is significantly different from its average response for the high (+1) setting. (Note that effects are twice the parameter estimates.) Conversely, if the low and high averages are about the same, then what difference does it make which setting to use and so why would such a factor be considered important? This fact in combination with the intrinsic benefits of the Youden plot for comparing pairs of items leads to the technique of generating a Youden plot of the low and high averages.

### Youden Plot of Effect Estimates

The following is the Youden plot of the effect estimatess for the eddy current data.

For the example at hand, the Youden plot clearly shows a cluster of points near the grand average (2.65875) with two displaced points above (factor 1) and below (factor 2). Based on the Youden plot, we conclude to keep two factors: X1 (1.55125) and X2 (-0.43375).

### Residual Standard Deviation: Engineering Significance

This criterion is defined as

Residual Standard Deviation > Cutoff

That is, declare a factor as "important" if the cumulative model that includes the factor (and all larger factors) has a residual standard deviation smaller than an a priori engineering-specified minimum residual standard deviation.

This criterion is different from the others in that it is model focused. In practice, this criterion states that starting with the largest parameter, we cumulatively keep adding terms to the model and monitor how the residual standard deviation for each progressively more complicated model becomes smaller. At some point, the cumulative model will become complicated enough and comprehensive enough that the resulting residual standard deviation will drop below the pre-specified engineering cutoff for the residual standard deviation. At that point, we stop adding terms and declare all of the model-included terms to be "important" and everything not in the model to be "unimportant".

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35i2.htm

## Statistics > 1.3.5 Quantitative Techniques > Important Factors (part 5 of 6)

This approach implies that the engineer has considered what a minimum residual standard deviation should be. In effect, this relates to what the engineer can tolerate for the magnitude of the typical residual (the difference between the raw data and the predicted value from the model). In other words, how good does the engineer want the prediction equation to be. Unfortunately, this engineering specification has not always been formulated and so this criterion can become moot.

In the absence of a prior specified cutoff, a good rough rule for the minimum engineering residual standard deviation is to keep adding terms until the residual standard deviation just dips below, say, 5 % of the current production average. For the eddy current data, let's say that the average detector has a sensitivity of 2.5 ohms. Then this would suggest that we would keep adding terms to the model until the residual standard deviation falls below 5 % of 2.5 ohms = 0.125 ohms.

```
                                                            Residual 
Model                                                      Std. Dev.
-----------------------------------------------------      ---------
Mean + X1                                                    0.57272
Mean + X1 + X2                                               0.30429
Mean + X1 + X2 + X2*X3                                       0.26737
Mean + X1 + X2 + X2*X3 + X1*X3                               0.23341
Mean + X1 + X2 + X2*X3 + X1*X3 + X3                          0.19121
Mean + X1 + X2 + X2*X3 + X1*X3 + X3 + X1*X2*X3               0.18031
Mean + X1 + X2 + X2*X3 + X1*X3 + X3 + X1*X2*X3 + X1*X2            NA
```

Based on the minimum residual standard deviation criteria, and we would include all terms in order to drive the residual standard deviation below 0.125. Again, the 5 % rule is a rough-and-ready rule that has no basis in engineering or statistics, but is simply a "numerics". Ideally, the engineer has a better cutoff for the residual standard deviation that is based on how well he/she wants the equation to peform in practice. If such a number were available, then for this criterion and data set we would select something less than the entire collection of terms.

### Residual Standard Deviation: Statistical Significance

This criterion is defined as

Residual Standard Deviation > σ

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35i2.htm

## Statistics > 1.3.5 Quantitative Techniques > Important Factors (part 6 of 6)

where σ is the standard deviation of an observation under replicated conditions.

That is, declare a term as "important" until the cumulative model that includes the term has a residual standard deviation smaller than σ. In essence, we are allowing that we cannot demand a model fit any better than what we would obtain if we had replicated data; that is, we cannot demand that the residual standard deviation from any fitted model be any smaller than the (theoretical or actual) replication standard deviation. We can drive the fitted standard deviation down (by adding terms) until it achieves a value close to σ, but to attempt to drive it down further means that we are, in effect, trying to fit noise.

In practice, this criterion may be difficult to apply because

- the engineer may not know σ;

- the experiment might not have replication, and so a model-free estimate of σ is not obtainable.

For the current case study:

- the engineer did not know σ;

- the design (a 2^3 full factorial) did not have replication. The most common way of having replication in such designs is to have replicated center points at the center of the cube ((X1,X2,X3) = (0,0,0)).

Thus for this current case, this criteria could not be used to yield a subset of "important" factors.

### Conclusions

In summary, the seven criteria for specifying "important" factors yielded the following for the eddy current data:

- Parameters, Engineering Significance:

X1, X2

- Parameters, Numerically Significant:

X1, X2

- Parameters, Statistically Significant:

X1, X2, X2*X3

- Parameters, Probability Plots:

X1, X2

- Effects, Youden Plot:

X1, X2

- Residual SD, Engineering Significance:

all 7 terms

- Residual SD, Statistical Significance:

not applicable

Such conflicting results are common. Arguably, the three most important criteria (listed in order of most important) are:

- Parameters, Probability Plots:

X1, X2

- Parameters, Engineering Significance:

X1, X2

- Residual SD, Engineering Significance:

all 7 terms

Scanning all of the above, we thus declare the following consensus for the eddy current data:

- Important Factors: X1 and X2

- Parsimonious Prediction Equation:

Ŷ = 2.65875 + 1.55125 · X_1 - 0.43375 · X_2

(with a residual standard deviation of 0.30429 ohms)

Note that this is the initial model selection. We still need to perform model validation with a residual analysis.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda35i2.htm
