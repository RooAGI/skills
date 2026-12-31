<!-- membrick-skill-reference -->
# 5.4 Analysis of DOE data (2 of 2)

## Statistics > 5.4 Analysis of DOE data > Fractional factorial example (part 2 of 9)

```
distance height start bands length stop order
   28.00   3.25     0    1      0   80     1
   99.00      4    10    2      2   62     2
  126.50   4.75    20    2      4   80     3
  126.50   4.75     0    2      4   45     4
   45.00   3.25    20    2      4   45     5
   35.00   4.75     0    1      0   45     6
   45.00      4    10    1      2   62     7
   28.25   4.75    20    1      0   80     8
   85.00   4.75     0    1      4   80     9
    8.00   3.25    20    1      0   45    10
   36.50   4.75    20    1      4   45    11
   33.00   3.25     0    1      4   45    12
   84.50      4    10    2      2   62    13
   28.50   4.75    20    2      0   45    14
   33.50   3.25     0    2      0   45    15
   36.00   3.25    20    2      0   80    16
   84.00   4.75     0    2      0   80    17
   45.00   3.25    20    1      4   80    18
   37.50      4    10    1      2   62    19
  106.00   3.25     0    2      4   80    20
```

### One discrete factor

Note that four of the factors are continuous, and one, number of rubber bands, is discrete. Due to the presence of this discrete factor, we actually have two different centerpoints, each with two runs. Runs 7 and 19 are with one rubber band, and the center of the other factors, while runs 2 and 13 are with two rubber bands and the center of the other factors.

### Five confirmatory runs

After analyzing the 20 runs and determining factor settings needed to achieve predicted distances of 30, 60 and 90 inches, the team was asked to conduct five confirmatory runs at each of the derived settings.

Analysis of the Experiment

The analyses shown in this page can be generated using R code.

Step 1: Look at the data

### Histogram , box plot , normal probability plot , and run order plot of the response

We start by plotting the data several ways to see if any trends or anomalies appear that would not be accounted for by the models.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section4/pri472.htm

## Statistics > 5.4 Analysis of DOE data > Fractional factorial example (part 3 of 9)

We can see the large spread of the data and a pattern to the data that should be explained by the analysis. The run order plot does not indicate an obvious time sequence. The four highlighted points in the run order plot are the center points in the design. Recall that runs 2 and 13 had two rubber bands and runs 7 and 19 had one rubber band. There may be a slight aging of the rubber bands in that the second center point resulted in a distance that was a little shorter than the first for each pair.

### Plots of responses versus factor columns

Next look at the plots of responses sorted by factor columns.

Several factors appear to change the average response level and most have large spread at each of the levels.

Step 2: Create the theoretical model

### The resolution V design can estimate main effects and all two-factor interactions

With a resolution V design we are able to estimate all the main effects and all two-factor interactions without worrying about confounding. Therefore, the initial model will have 16 terms: the intercept term, the 5 main effects, and the 10 two-factor interactions.

Step 3: Create the actual model from the data

### Variable coding

Note we have used the orthogonally coded columns for the analysis, and have abbreviated the factor names as follows:

Height (h) = band height Start (s) = start angle Bands (b) = number of rubber bands Stop (e) = stop angle Length (l) = arm length.

### Trial model with all main factors and two-factor interactions

The results of fitting the trial model that includes all main factors and two-factor interactions follow.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section4/pri472.htm

## Statistics > 5.4 Analysis of DOE data > Fractional factorial example (part 4 of 9)

```
Source      Estimate  Std. Error  t value  Pr(>|t|) 
---------   --------  ----------  -------  --------
Intercept    57.5375      2.9691   19.378  4.18e-05 ***
h            13.4844      3.3196    4.062   0.01532 *  
s           -11.0781      3.3196   -3.337   0.02891 *  
b            19.4125      2.9691    6.538   0.00283 ** 
l            20.1406      3.3196    6.067   0.00373 ** 
e            12.0469      3.3196    3.629   0.02218 *  
h*s          -2.7656      3.3196   -0.833   0.45163    
h*b           4.6406      3.3196    1.398   0.23467    
h*l           4.7031      3.3196    1.417   0.22950    
h*e           0.1094      3.3196    0.033   0.97529    
s*b          -3.1719      3.3196   -0.955   0.39343    
s*l          -1.1094      3.3196   -0.334   0.75502    
s*e           2.6719      3.3196    0.805   0.46601    
b*l           7.6094      3.3196    2.292   0.08365 .  
b*e           2.8281      3.3196    0.852   0.44225    
l*e           3.1406      3.3196    0.946   0.39768    

Significance codes:  0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1 

Residual standard error:  13.28, based on 4 degrees of freedom
Multiple R-squared:  0.9709     
Adjusted R-squared:  0.8619 
F-statistic:  8.905, based on 15 and 4 degrees of freedom
p-value: 0.02375 
```

### Use p-values and a normal probability plot to help select significant effects

The model has a good R^2 value, but the fact that R^2 adjusted is considerably smaller indicates that we undoubtedly have some terms in our model that are not significant. Scanning the column of p-values (labeled Pr(>|t|)) for small values shows five significant effects at the 0.05 level and another one at the 0.10 level.

A normal probability plot of effects is a useful graphical tool to determine significant effects. The graph below shows that there are nine terms in the model that can be assumed to be noise. That would leave six terms to be included in the model. Whereas the output above shows a p-value of 0.0836 for the interaction of Bands (b) and Length (l), the normal plot suggests we treat this interaction as significant.

### Refit using just the effects that appear to matter

Remove the non-significant terms from the model and refit to produce the following analysis of variance table.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section4/pri472.htm

## Statistics > 5.4 Analysis of DOE data > Fractional factorial example (part 5 of 9)

```
Source           Df Sum of Sq  Mean Sq   F value   Pr(>F)
-----------      -- ---------  -------   -------   ------
Model             6  22148.55   3691.6
Total error      13   2106.99    162.1     22.77  3.5e-06

Lack-of-fit      11   1973.74    179.4
Pure error        2    133.25     66.6      2.69   0.3018

Residual standard error:  12.73 based on 13 degrees of freedom
Multiple R-squared:  0.9131
Adjusted R-squared:  0.873 
p-value:  
```

### R 2 is OK and there is no significant model "lack of fit"

The R^2 and R^2 adjusted values are acceptable. The ANOVA table shows us that the model is significant, and the lack-of-fit test is not significant. Parameter estimates are below.

```
Source      Estimate  Std. Error  t value  Pr(>|t|)  
---------   --------  ----------  -------  --------  
Intercept     57.537       2.847   20.212  3.33e-11 ***
h             13.484       3.183    4.237   0.00097 ***
s            -11.078       3.183   -3.481   0.00406 ** 
b             19.412       2.847    6.819  1.23e-05 ***
l             20.141       3.183    6.328  2.62e-05 ***
e             12.047       3.183    3.785   0.00227 ** 
b*l            7.609       3.183    2.391   0.03264 *  

Significance codes:  0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1 
```

Step 4: Test the model assumptions using residual graphs (adjust and simplify as needed)

### Diagnostic residual plots

To examine the assumption that the residuals are approximately normally distributed, are independent, and have equal variances, we generate four plots of the residuals: a normal probability plot, box plot, histogram, and a run-order plot of the residuals. In the run-order plot, the highlighted points are the centerpoint values. Recall that run numbers 2 and 13 had two rubber bands while run numbers 7 and 19 had only one rubber band.

The residuals do appear to have, at least approximately, a normal distributed.

### Plot of residuals versus predicted values

Next we plot the residuals versus the predicted values.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section4/pri472.htm

## Statistics > 5.4 Analysis of DOE data > Fractional factorial example (part 6 of 9)

There does not appear to be a pattern to the residuals. One observation about the graph, from a single point, is that the model performs poorly in predicting a short distance. In fact, run number 10 had a measured distance of 8 inches, but the model predicts -11 inches, giving a residual of 19 inches. The fact that the model predicts an impossible negative distance is an obvious shortcoming of the model. We may not be successful at predicting the catapult settings required to hit a distance less than 25 inches. This is not surprising since there is only one data value less than 28 inches. Recall that the objective is to achieve distances of 30, 60, and 90 inches.

### Plots of residuals versus the factor variables

Next we look at the residual values versus each of the factors.

### The residual graphs are not ideal, although the model passes the lack-of-fit test

Most of the residual graphs versus the factors appear to have a slight "frown" on the graph (higher residuals in the center). This may indicate a lack of fit, or sign of curvature at the centerpoint values. The lack- of-fit test, however, indicates that the lack of fit is not significant.

### Consider a transformation of the response variable to see if we can obtain a better model

At this point, since there are several unsatisfactory features of the model we have fit and the resultant residuals, we should consider whether a simple transformation of the response variable (Y = "Distance") might improve the situation.

There are at least two good reasons to suspect that using the logarithm of distance as the response might lead to a better model.

- A linear model fit to ln(Y) will always predict a positive distance when converted back to the original scale for any possible combination of X factor values.

- Physical considerations suggest that a realistic model for distance might require quadratic terms since gravity plays a key role - taking logarithms often reduces the impact of non-linear terms.

To see whether using ln(Y) as the response leads to a more satisfactory model, we return to step 3.

Step 3a: Fit the full model using ln(Y) as the response

Proceeding as before, using the coded values of the factor levels and the natural logarithm of distance as the response, we obtain the following parameter estimates.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section4/pri472.htm

## Statistics > 5.4 Analysis of DOE data > Fractional factorial example (part 7 of 9)

```
Source      Estimate  Std. Error  t value  Pr(>|t|) 
---------   --------  ----------  -------  --------   
(Intercept)  3.85702     0.06865   56.186  6.01e-07 ***
h            0.25735     0.07675    3.353   0.02849 *  
s           -0.24174     0.07675   -3.150   0.03452 *  
b            0.34880     0.06865    5.081   0.00708 ** 
l            0.39437     0.07675    5.138   0.00680 ** 
e            0.26273     0.07675    3.423   0.02670 *  
h*s         -0.02582     0.07675   -0.336   0.75348    
h*b         -0.02035     0.07675   -0.265   0.80403    
h*l         -0.01396     0.07675   -0.182   0.86457    
h*e         -0.04873     0.07675   -0.635   0.55999    
s*b          0.00853     0.07675    0.111   0.91686    
s*l          0.06775     0.07675    0.883   0.42724    
s*e          0.07955     0.07675    1.036   0.35855    
b*l          0.01499     0.07675    0.195   0.85472    
b*e         -0.01152     0.07675   -0.150   0.88794    
l*e         -0.01120     0.07675   -0.146   0.89108    

Signif. codes:  0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1 

Residual standard error:  0.307 based on 4 degrees of freedom
Multiple R-squared:  0.9564
Adjusted R-squared:  0.7927 
F-statistic:  5.845 based on 15 and 4 degrees of freedom
p-value:  0.0502
```

```
A simpler model with just main effects has a satisfactory fit
```

```
Examining the p-values of the 16 model coefficients, only the
intercept and the 5 main effect terms appear significant. Refitting the
model with just these terms yields the following results.
```

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section4/pri472.htm

## Statistics > 5.4 Analysis of DOE data > Fractional factorial example (part 8 of 9)

```
Source           Df Sum of Sq  Mean Sq   F value    Pr(>F)
-----------      -- ---------  -------   -------    ------
Model             5   8.02079   1.60416   36.285   1.6e-07
Total error      14   0.61896   0.04421

Lack-of-fit      12   0.58980   0.04915
Pure error        2   0.02916   0.01458    3.371    0.2514


Source      Estimate  Std. Error  t value  Pr(>|t|) 
---------   --------  ----------  -------  --------   
Intercept    3.85702     0.04702   82.035   < 2e-16 ***
h            0.25735     0.05257    4.896  0.000236 ***
s           -0.24174     0.05257   -4.599  0.000413 ***
b            0.34880     0.04702    7.419  3.26e-06 ***
l            0.39437     0.05257    7.502  2.87e-06 ***
e            0.26273     0.05257    4.998  0.000195 ***

Signif. codes:  0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1 

Residual standard error:  0.2103 based on 14 degrees of freedom
Multiple R-squared:  0.9284
Adjusted R-squared:  0.9028 
```

This is a simpler model than previously obtained in Step 3 (no interaction term). All the terms are highly significant and there is no indication of a significant lack of fit.

We next look at the residuals for this new model fit.

Step 4a: Test the (new) model assumptions using residual graphs (adjust and simplify as needed)

### Normal probability plot, box plot, histogram, and run-order plot of the residuals

The following normal plot, box plot, histogram and run-order plot of the residuals shows no problems.

Residuals plotted versus run order again show a possible slight decreasing trend (rubber band fatigue?).

### Plot of residuals versus predicted ln(Y) values

A plot of the residuals versus the predicted ln(Y) values looks reasonable, although there might be a tendency for the model to overestimate slightly for high predicted values.

### Plot of residuals versus the factor variables

These plots still appear to have a slight "frown" on the graph (higher residuals in the center). However, the model is generally an improvement over the previous model and will be accepted as possibly the best that can be done without conducting a new experiment designed to fit a quadratic model.

Step 5: Use the results to answer the questions in your experimental objectives

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section4/pri472.htm

## Statistics > 5.4 Analysis of DOE data > Fractional factorial example (part 9 of 9)

### Final step: Predict the settings that should be used to obtain desired distances

Based on the analyses and plots, we can select factor settings that maximize the log-transaformed distance. Translating from "-1", "0", and "+1" back to the actual factor settings, we have: band height at "0" or 3.5 inches; start angle at "0" or 10 degrees; number of rubber bands at "1" or 2 bands; arm length at "1" or 4 inches , and stop angle at "0" or 80 degrees.

### "Confirmation" runs were successful

In the confirmatory runs that followed the experiment, the team was successful at hitting all three targets, but did not hit them all five times. The model discovery and fitting process, as illustrated in this analysis, is often an iterative process.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section4/pri472.htm

## Statistics > 5.4 Analysis of DOE data > Response surface model example (part 1 of 7)

Response surface model example

Data Source

### A CCD with two responses

This example uses experimental data published in Czitrom and Spagon, (1997), Statistical Case Studies for Industrial Process Improvement. The material is copyrighted by the American Statistical Association and the Society for Industrial and Applied Mathematics, and is used with their permission. Specifically, Chapter 15, titled "Elimination of TiN Peeling During Exposure to CVD Tungsten Deposition Process Using Designed Experiments", describes a semiconductor wafer processing experiment (labeled Experiment 2).

### Goal, response variables, and factor variables

The goal of this experiment was to fit response surface models to the two responses, deposition layer Uniformity and deposition layer Stress, as a function of two particular controllable factors of the chemical vapor deposition (CVD) reactor process. These factors were Pressure (measured in torr) and the ratio of the gaseous reactants H_2 and WF_6 (called H_2/WF_6). The experiment also included an important third (categorical) response - the presence or absence of titanium nitride (TiN) peeling. The third response has been omitted in this example in order to focus on the response surface aspects of the experiment.

To summarize, the goal is to obtain a response surface model for two responses, Uniformity and Stress. The factors are: Pressure and H_2/WF_6.

Experiment Description

### The design is a 13-run CCI design with 3 centerpoints

The minimum and maximum values chosen for Pressure were 4 torr and 80 torr (0.5333 kPa and 10.6658 kPa). Although the international system of units indicates that the standard unit for pressure is Pascal, or 1 N/m^2, we use torr to be consistent with the analysis appearing in the paper by Czitrom and Spagon.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section4/pri473.htm

## Statistics > 5.4 Analysis of DOE data > Response surface model example (part 2 of 7)

The minimum and maximum H_2/WF_6 ratios were chosen to be 2 and 10. Since response curvature, especially for Uniformity, was a distinct possibility, an experimental design that allowed estimating a second order (quadratic) model was needed. The experimenters decided to use a central composite inscribed (CCI) design. For two factors, this design is typically recommended to have 13 runs with 5 centerpoint runs. However, the experimenters, perhaps to conserve a limited supply of wafer resources, chose to include only 3 centerpoint runs. The design is still rotatable, but the uniform precision property has been sacrificed.

### Table containing the CCI design points and experimental responses

The table below shows the CCI design and experimental responses, in the order in which they were run (presumably randomized). The last two columns show coded values of the factors. (The reader can download the data as a text file.)

### Low values of both responses are better than high

Uniformity is calculated from four-point probe sheet resistance measurements made at 49 different locations across a wafer. The value in the table is the standard deviation of the 49 measurements divided by their mean, expressed as a percentage. So a smaller value of Uniformity indicates a more uniform layer - hence, lower values are desirable. The Stress calculation is based on an optical measurement of wafer bow, and again lower values are more desirable.

Analysis of DOE Data

The analyses shown in this page can be generated using R code.

### Steps for fitting a response surface model

The steps for fitting a response surface (second-order or quadratic) model are as follows:

- Fit the full model to the first response.

- Use stepwise regression, forward selection, or backward elimination to identify important variables.

- When selecting variables for inclusion in the model, follow the hierarchy principle and keep all main effects that are part of significant higher-order terms or interactions, even if the main effect p-value is larger than you would like (note that not all analysts agree with this principle).

- Generate diagnostic residual plots (histograms, box plots, normal plots, etc.) for the model selected.

- Examine the fitted model plot, interaction plots, and ANOVA statistics (R^2, adjusted R^2, lack-of-fit test, etc.). Use all these plots and statistics to determine whether the model fit is satisfactory.

- Use contour plots of the response surface to explore the effect of changing factor levels on the response.

- Repeat all the above steps for the second response variable.

- After satisfactory models have been fit to both responses, you can overlay the surface contours for both responses.

- Find optimal factor settings.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section4/pri473.htm

## Statistics > 5.4 Analysis of DOE data > Response surface model example (part 3 of 7)

Fitting a Model to the Uniformity Response, Simplifying the Model and Checking Residuals

### Fit full quadratic model to Uniformity response

```
Source              Estimate  Std. Error  t value  Pr(>|t|)   
------              --------  ----------  -------  --------
Intercept            5.86613     0.41773   14.043  3.29e-05
Pressure            -1.90967     0.36103   -5.289  0.00322 
H2/WF6              -0.22408     0.36103   -0.621  0.56201   
Pressure*H2/WF6      1.68617     0.71766    2.350  0.06560
Pressure^2           0.13373     0.60733    0.220  0.83442
H2/WF6^2             0.03373     0.60733    0.056  0.95786


Residual standard error:  0.7235 based on 5 degrees of freedom
Multiple R-squared:  0.8716
Adjusted R-squared:  0.7431 
F-statistic:  6.787 based on 5 and 5 degrees of freedom
p-value:  0.0278
```

### Stepwise regression for Uniformity

```
Start:   AIC=-3.79
Model:   Uniformity ~ Pressure + H2/WF6 + Pressure*H2/WF6 + Pressure^2 + H2/WF6^2

Step 1:  Remove H2/WF6^2, AIC=-5.79
Model:   Uniformity ~ Pressure + H2/WF6 + Pressure*H2/WF6 + Pressure^2 

Step 2:  Remove Pressure^2,  AIC=-7.69
Model:   Uniformity ~ Pressure + H2/WF6 + Pressure*H2/WF6 

Step 3:  Remove H2/WF6,  AIC=-8.88
Model:   Uniformity ~ Pressure + Pressure*H2/WF6 
```

The stepwise routine selects a model containing the intercept, Pressure, and the interaction term. However, many statisticians do not think an interaction term should be included in a model unless both main effects are also included. Thus, we will use the model from Step 2 that included Pressure, H2/WF6, and the interaction term. Interaction plots confirm the need for an interaction term in the model.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section4/pri473.htm

## Statistics > 5.4 Analysis of DOE data > Response surface model example (part 4 of 7)

### Analysis of model selected by stepwise regression for Uniformity

```
Source           DF Sum of Sq  Mean Sq   F value   Pr(>F)
------           -- ---------  -------   -------   ------
Model             3   17.739   5.9130      15.66   0.0017
Total error       7    2.643   0.3776                      

Lack-of-fit       5   1.4963   0.2993       0.52   0.7588
Pure error        2   1.1467   0.5734


Residual standard error:  0.6145 based on 7 degrees of freedom
Multiple R-squared:  0.8703
Adjusted R-squared:  0.8148 


Source           Estimate  Std. Error  t value  Pr(>|t|)   
------           --------  ----------  -------  -------- 
Intercept          5.9273     0.1853    31.993  7.54e-09
Pressure          -1.9097     0.3066    -6.228  0.000433
H2/WF6            -0.2241     0.3066    -0.731  0.488607   
Pressure*H2/WF6    1.6862     0.6095     2.767  0.027829
```

A contour plot and perspective plot of Uniformity provide a visual display of the response surface.

### Residual plots

We perform a residuals analysis to validate the model assumptions. We generate a normal plot, a box plot, a histogram and a run-order plot of the residuals.

The residual plots do not indicate problems with the underlying assumptions.

### Conclusions from the analysis

From the above output, we make the following conclusions.

- The R^2 is reasonable for fitting Uniformity (well known to be a difficult response to model).

- The lack-of-fit test is not significant (very small "Prob > F " would indicate a lack of fit).

- The residual plots do not reveal any major violations of the underlying assumptions.

- The interaction plot shows why an interaction term is needed (parallel lines would suggest no interaction).

Fitting a Model to the Stress Response, Simplifying the Model and Checking Residuals

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section4/pri473.htm

## Statistics > 5.4 Analysis of DOE data > Response surface model example (part 5 of 7)

### Fit full quadratic model to Stress response

```
Source            Estimate  Std. Error  t value  Pr(>|t|) 
------            --------   ---------  -------  --------
Intercept         8.056791    0.179561   44.869  1.04e-07
Pressure          0.735933    0.038524   19.103  7.25e-06 
H2/WF6            0.852099    0.198192    4.299   0.00772
Pressure*H2/WF6   0.069431    0.076578    0.907   0.40616
Pressure^2       -0.528848    0.064839   -8.156   0.00045
H2/WF6^2         -0.007414    0.004057   -1.827   0.12722 


Residual standard error:  0.07721 based on 5 degrees of freedom
Multiple R-squared:  0.9917
Adjusted R-squared:  0.9834 
F-statistic:  119.8 based on 5 and 5 degrees of freedom
p-value:  3.358e-05 
```

### Stepwise regression for Stress

```
Start:   AIC=-53.02
Model:   Stress ~ Pressure + H2/WF6 + Pressure*H2/WF6 + Pressure^2 + H2/WF6^2

Step 1:  AIC=-53.35
Model:   Stress ~ Pressure + H2/WF6 + Pressure^2 + H2/WF6^2
```

The stepwise routine identifies a model containing the intercept, the main effects, and both squared terms. However, the fit of the full quadratic model indicates that neither the H2/WF6 squared term nor the interaction term are significant. A comparison of the full model and the model containing just the main effects and squared pressure terms indicates that there is no significant difference between the two models.

```
Model 1: Stress ~ Pressure + H2/WF6 + Pressure^2
Model 2: Stress ~ Pressure + H2/WF6 + Pressure^2 + Pressure*H2/WF6 + H2/WF6^2

Source      DF Sum of Sq  Mean Sq   F value    Pr(>F)
------      -- ---------  -------   -------   -------
Model 1      2  0.024802  0.01240      2.08      0.22 
Model 2      5  0.029804  0.00596  
```

In addition, interaction plots do not indicate any significant interaction. Thus, we will proceed with the model containing main effects and the squared pressure term.

The fact that the stepwise procedure selected a model for Stress containing a term that was not significant indicates that all output generated by statistical software should be carefully examined. In this case, the stepwise procedure identified the model with the lowest AIC (Akaike information criterion), but did not take into account contributions by individual terms. Other software using a different criteria may identify a different model, so it is important to understand the algorithms being used.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section4/pri473.htm

## Statistics > 5.4 Analysis of DOE data > Response surface model example (part 6 of 7)

### Analysis of reduced model for Stress

```
Source           DF Sum of Sq  Mean Sq   F value    Pr(>F)
------           -- ---------  -------   -------   -------
Model             3    3.5454   1.1818     151.5   9.9e-07 
Total error       7    0.0546   0.0078                       

Lack-of-fit       5  0.032405  0.00065      0.58      0.73
Pure error        2  0.022200  0.01110


Residual standard error:  0.0883 based on 7 degrees of freedom
Multiple R-squared:  0.9848
Adjusted R-squared:  0.9783 


Source        Estimate  Std. Error  t value  Pr(>|t|)    
------        --------  ----------  -------  --------
Intercept      7.73410    0.03715   208.185  1.56e-14
Pressure       0.73593    0.04407    16.699  6.75e-07
H2/WF6         0.49686    0.04407    11.274  9.65e-06
Pressure^2    -0.49426    0.07094    -6.967  0.000218 
```

A contour plot and perspective plot of Stress provide a visual representation of the response surface.

### Residual plots

We perform a residuals analysis to validate the model by generating a run-order plot, box plot, histogram, and normal probability plot of the residuals.

The residual plots do not indicate any major violations of the underlying assumptions.

### Conclusions

- The R^2 is very good for fitting Stress.

- The lack-of-fit test is not significant (very small "Prob > F " would indicate a lack of fit).

- The residual plots do not reveal any major violations of the underlying assumptions.

- The nearly parallel lines in the interaction plots show why an interaction term is not needed.

Response Surface Contours for Both Responses

### Overlay contour plots

We overlay the contour plots for the two responses to visually compare the surfaces over the region of interest.

Summary

### Final response surface models

The response surface models fit to (coded) Uniformity and Stress were:

Uniformity = 5.93 - 1.91*Pressure - 0.22*H_2/WF_6 + 1.70*Pressure*H_2/WF_6

Stress = 7.73 + 0.74*Pressure + 0.50*H_2/WF_6 - 0.49*Pressure^2

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section4/pri473.htm

## Statistics > 5.4 Analysis of DOE data > Response surface model example (part 7 of 7)

### Trade-offs are often needed for multiple responses

The models and the corresponding contour plots show that trade-offs have to be made when trying to achieve low values for both Uniformity and Stress since a high value of Pressure is good for Uniformity while a low value of Pressure is good for Stress. While low values of H_2/WF_6 are good for both responses, the situation is further complicated by the fact that the Peeling response (not considered in this analysis) was unacceptable for values of H_2/WF_6 below approximately 5.

### Uniformity was chosen as more important

In this case, the experimenters chose to focus on optimizing Uniformity while keeping H_2/WF_6 at 5. That meant setting Pressure at 80 torr.

### Confirmation runs validated the model projections

A set of 16 verification runs at the chosen conditions confirmed that all goals, except those for the Stress response, were met by this set of process settings.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section4/pri473.htm
