<!-- membrick-skill-reference -->
# 5.5 What if classical designs don't work? (4 of 5)

## Statistics > 5.5 What if classical designs don't work? > Motivation: How do we Construct a Good Model? (part 2 of 2)

In the previous steps in our analysis, we developed a ranked list of factors and interactions. We thus have a ready-made ordering of the terms that could be added, one at a time, to the model. This ranked list of effects is precisely what we need to cumulatively build more complicated, but better fitting, models.

### Step through the ranked list of factors

Our procedure will thus be to step through, one by one, the ranked list of effects, cumulatively augmenting our current model by the next term in the list, and then compute (for all n design points) the predicted values, residuals, and residual standard deviation. We continue this one-term-at-a-time augmentation until the predicted values are acceptably close to the observed responses Y (and hence the residuals and residual standard deviation become acceptably close to zero).

Starting with the simple average, each cumulative model in this iteration process will have its own associated residual standard deviation. In practice, the iteration continues until the residual standard deviations become sufficiently small.

### Cumulative residual standard deviation plot

The cumulative residual standard deviation plot is a graphical summary of the above model-building process. On the horizontal axis is a series of terms (starting with the average, and continuing on with various main effects and interactions). After the average, the ordering of terms on the horizontal axis is identical to the ordering of terms based on the half-normal probability plot ranking based on effect magnitude.

On the vertical axis is the corresponding residual standard deviation that results when the cumulative model has its coefficients fitted via least squares, and then has its predicted values, residuals, and residual standard deviations computed. The first residual standard deviation (on the far left of the cumulative residual standard deviation plot) is that which results from the model consisting of

- the average.

The second residual standard deviation plotted is from the model consisting of

- the average, plus

- the term with the largest |effect|.

The third residual standard deviation plotted is from the model consisting of

- the average, plus

- the term with the largest |effect|, plus

- the term with the second largest |effect|.

and so forth.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri5993.htm

## Statistics > 5.5 What if classical designs don't work? > Motivation: How do we Know When to Stop Adding Terms?

Motivation: How do we Know When to Stop Adding Terms?

### Cumulative residual standard deviation plot typically has a hockey stick appearance

Proceeding left to right, as we add more terms to the model, the cumulative residual standard deviation "curve" will typically decrease. At the beginning (on the left), as we add large-effect terms, the decrease from one residual standard deviation to the next residual standard deviation will be large. The incremental improvement (decrease) then tends to drop off slightly. At some point the incremental improvement will typically slacken off considerably. Appearance-wise, it is thus very typical for such a curve to have a "hockey stick" appearance:

- starting with a series of large decrements between successive residual standard deviations; then

- hitting an elbow; then

- having a series of gradual decrements thereafter.

### Stopping rule

The cumulative residual standard deviation plot provides a visual answer to the question:

What is a good model?

by answering the related question:

When do we stop adding terms to the cumulative model?

Graphically, the most common stopping rule for adding terms is to cease immediately upon encountering the "elbow". We include all terms up to and including the elbow point since each of these terms decreased the residual standard deviation by a large amount. However, we exclude any terms afterward since these terms do not decrease the residual standard deviation fast enough to warrant inclusion in the model.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri5994.htm

## Statistics > 5.5 What if classical designs don't work? > Motivation: What is the Form of the Model?

### Models for various values of k

From the above discussion, we thus note and recommend a form of the model that consists of an additive constant plus a linear combination of main effects and interactions. What then is the specific form for the linear combination?

The following are the full models for various values of k. The selected final model will be a subset of the full model.

- For the k = 1 factor case:

- Y = f(X_1) + ε = c + B_1 X_1 + ε

- For the k = 2 factor case:

- Y = f(X_1,X_2) + ε; = c + B_1 X_1 + B_2 X_2 + B_12 X_1 X_2 + ε

- For the k = 3 factor case:

- Y = f(X_1,X_2,X_3) + ε; = c + B_1 X_1 + B_2 X_2 + B_3 X_3 +; B_12 X_1 X_2 + B_13 X_1 X_3 + B_23 X_2 X_3 +; B_123 X_1 X_2 X_3 + ε

- and for the general k case:

- Y = f(X_1,X_2,..., X_k) + ε; = c + linear combination of all main; effects and all interactions + ε

Note that the model equations shown above include coefficients that represent the change in Y for a one-unit change in X_i. To obtain an effect estimate, which represents a two-unit change in X_i if the levels of X_i are +1 and -1, simply multiply the coefficient by two.

### Ordered linear combination

The listing above has the terms ordered with the main effects, then the 2-factor interactions, then the 3-factor interactions, etc. In practice, it is recommended that the terms be ordered by importance (whether they be main effects or interactions). Aside from providing a functional representation of the response, models should help reinforce what is driving the response, which such a re-ordering does. Thus for k = 2, if factor 2 is most important, the 2-factor interaction is next in importance, and factor 1 is least important, then it is recommended that the above ordering of

Y = f(X_1,X_2) + ε; = c + B_1 X_1 + B_2 X_2 + B_12 X_1 X_2 + ε

be rewritten as

Y = f(X_1,X_2) + ε; = c + B_2 X_2 + B_12 X_1 X_2 + B_1 X_1 + ε

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri5995.htm

## Statistics > 5.5 What if classical designs don't work? > Motivation: Why is the 1/2 in the Model?

Motivation: What are the Advantages of the Linear Combinatoric Model?

### Advantages: perfect fit and comparable coefficients

The linear model consisting of main effects and all interactions has two advantages:

- Perfect Fit: If we choose to include in the model all of the main effects and all interactions (of all orders), then the resulting least squares fitted model will have the property that the predicted values will be identical to the raw response values Y. We will illustrate this in the next section.

- Comparable Coefficients: Since the model fit has been carried out in the coded factor (-1, +1) units rather than the units of the original factor (temperature, time, pressure, catalyst concentration, etc.), the factor coefficients immediately become comparable to one another, which serves as an immediate mechanism for the scale-free ranking of the relative importance of the factors.

### Example

To illustrate in detail the above latter point, suppose the (-1, +1) factor X_1 is really a coding of temperature T with the original temperature ranging from 300 to 350 degrees and the (-1, +1) factor X_2 is really a coding of time t with the original time ranging from 20 to 30 minutes. Given that, a linear model in the original temperature T and time t would yield coefficients whose magnitude depends on the magnitude of T (300 to 350) and t (20 to 30), and whose value would change if we decided to change the units of T (e.g., from Fahrenheit degrees to Celsius degrees) and t (e.g., from minutes to seconds). All of this is avoided by carrying out the fit not in the original units for T (300,350) and t (20, 30), but in the coded units of X_1 (-1, +1) and X_2 (-1, +1). The resulting coefficients are unit-invariant, and thus the coefficient magnitudes reflect the true contribution of the factors and interactions without regard to the unit of measurement.

### Coding does not lead to loss of generality

Such coding leads to no loss of generality since the coded factor may be expressed as a simple linear relation of the original factor (X_1 to T, X_2 to t). The unit-invariant coded coefficients may be easily transformed to unit-sensitive original coefficients if so desired.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri5996.htm

## Statistics > 5.5 What if classical designs don't work? > Motivation: What are the Advantages of the LinearCombinatoric Model? (part 1 of 3)

Motivation: How do we use the Model to Generate Predicted Values?

### Design matrix with response for two factors

To illustrate the details as to how a model may be used for prediction, let us consider a simple case and generalize from it. Consider the simple Yates-order 2^2 full factorial design in X_1 and X_2, augmented with a response vector Y:

X_1 | X_2 | Y | 2 | 4 | 6 | 8

### Geometric representation

This can be represented geometrically

### Determining the prediction equation

For this case, we might consider the model

Y = c + B_1 X_1 + B_2 X_2 + B_12 X_1 X_2 + ε

From the above diagram, we may deduce that the estimated factor effects are:

c

the average response = Ȳ (2 + 4 + 6 + 8) / 4 = 5

E_1

average change in Y as X_1 goes from -1 to +1 ((4-2) + (8-6)) / 2 = (2 + 2) / 2 = 2

Note: the (4-2) is the change in Y (due to X_1) on the lower axis; the (8-6) is the change in Y (due to X_1) on the upper axis.

E_2

average change in Y as X_2 goes from -1 to +1 ((6-2) + (8-4)) / 2 = (4 + 4) / 2 = 4

E_12

interaction = (the less obvious) average change in Y as X_1*X_2 goes from -1 to +1 ((2-4) + (8-6)) / 2 = (-2 + 2) / 2 = 0

For factors coded using +1 and -1, the least-squares estimate of a coefficient is one half of the effect estimate (B_i = E_i / 2), so the fitted model (that is, the prediction equation) is

Ŷ = 5 + 1 X_1 + 2 X_2 + 0 X_1 X_2

or with the terms rearranged in descending order of importance

Ŷ = 5 + 2 X_2 + X_1

### Table of fitted values

Substituting the values for the four design points into this equation yields the following fitted values

X_1 | X_2 | Y | Ŷ

2 | 2 | 4 | 4 | 6 | 6 | 8 | 8

### Perfect fit

This is a perfect-fit model. Such perfect-fit models will result anytime (in this orthogonal 2-level design family) we include all main effects and all interactions. Remarkably, this is true not only for k = 2 factors, but for general k.

### Residuals

For a given model (any model), the difference between the response value Y and the predicted value Ŷ is referred to as the "residual":

residual = Y - Ŷ

The perfect-fit full-blown (all main factors and all interactions of all orders) models will have all residuals identically zero.

The perfect fit is a mathematical property that comes if we choose to use the linear model with all possible terms.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri5997.htm

## Statistics > 5.5 What if classical designs don't work? > Motivation: What are the Advantages of the LinearCombinatoric Model? (part 2 of 3)

### Price for perfect fit

What price is paid for this perfect fit? One price is that the variance of Ŷ is increased unnecessarily. In addition, we have a non-parsimonious model. We must compute and carry the average and the coefficients of all main effects and all interactions. Including the average, there will in general be 2^k coefficients to fully describe the fitting of the n = 2^k points. This is very much akin to the Y = f(X) polynomial fitting of n distinct points. It is well known that this may be done "perfectly" by fitting a polynomial of degree n-1. It is comforting to know that such perfection is mathematically attainable, but in practice do we want to do this all the time or even anytime? The answer is generally "no" for two reasons:

- Noise: It is very common that the response data Y has noise (= error) in it. Do we want to go out of our way to fit such noise? Or do we want our model to filter out the noise and just fit the "signal"? For the latter, fewer coefficients may be in order, in the same spirit that we may forego a perfect-fitting (but jagged) 11-th degree polynomial to 12 data points, and opt out instead for an imperfect (but smoother) 3rd degree polynomial fit to the 12 points.

- Parsimony: For full factorial designs, to fit the n = 2^k points we would need to compute 2^k coefficients. We gain information by noting the magnitude and sign of such coefficients, but numerically we have n data values Y as input and n coefficients B as output, and so no numerical reduction has been achieved. We have simply used one set of n numbers (the data) to obtain another set of n numbers (the coefficients). Not all of these coefficients will be equally important. At times that importance becomes clouded by the sheer volume of the n = 2^k coefficients. Parsimony suggests that our result should be simpler and more focused than our n starting points. Hence fewer retained coefficients are called for.

The net result is that in practice we almost always give up the perfect, but unwieldy, model for an imperfect, but parsimonious, model.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri5997.htm

## Statistics > 5.5 What if classical designs don't work? > Motivation: What are the Advantages of the LinearCombinatoric Model? (part 3 of 3)

### Imperfect fit

The above calculations illustrated the computation of predicted values for the full model. On the other hand, as discussed above, it will generally be convenient for signal or parsimony purposes to deliberately omit some unimportant factors. When the analyst chooses such a model, we note that the methodology for computing predicted values Ŷ is precisely the same. In such a case, however, the resulting predicted values will in general not be identical to the original response values Y; that is, we no longer obtain a perfect fit. Thus, linear models that omit some terms will have virtually all non-zero residuals.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri5997.htm

## Statistics > 5.5 What if classical designs don't work? > Motivation: How do we use the Model to Generate Predicted Values? (part 1 of 2)

Motivation: How do we Use the Model Beyond the Data Domain?

### Interpolation and extrapolation

The previous section illustrated how to compute predicted values at the points included in the design. One of the virtues of modeling is that the resulting prediction equation is not restricted to the design data points. From the prediction equation, predicted values can be computed elsewhere and anywhere:

- within the domain of the data (interpolation);

- outside of the domain of the data (extrapolation).

In the hands of an expert scientist/engineer/analyst, the ability to predict elsewhere is extremely valuable. Based on the fitted model, we have the ability to compute predicted values for the response at a large number of internal and external points. Thus the analyst can go beyond the handful of factor combinations at hand and can get a feel (typically via subsequent contour plotting) as to what the nature of the entire response surface is.

This added insight into the nature of the response is "free" and is an incredibly important benefit of the entire model-building exercise.

### Predict with caution

Can we be fooled and misled by such a mathematical and computational exercise? After all, is not the only thing that is "real" the data, and everything else artificial? The answer is "yes", and so such interpolation/extrapolation is a double-edged sword that must be wielded with care. The best attitude, and especially for extrapolation, is that the derived conclusions must be viewed with extra caution.

By construction, the recommended fitted models should be good at the design points. If the full-blown model were used, the fit will be perfect. If the full-blown model is reduced just a bit, then the fit will still typically be quite good. By continuity, one would expect perfection/goodness at the design points would lead to goodness in the immediate vicinity of the design points. However, such local goodness does not guarantee that the derived model will be good at some distance from the design points.

### Do confirmation runs

Modeling and prediction allow us to go beyond the data to gain additional insights, but they must be done with great caution. Interpolation is generally safer than extrapolation, but mis-prediction, error, and misinterpretation are liable to occur in either case.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri5998.htm

## Statistics > 5.5 What if classical designs don't work? > Motivation: How do we use the Model to Generate Predicted Values? (part 2 of 2)

The analyst should definitely perform the model-building process and enjoy the ability to predict elsewhere, but the analyst must always be prepared to validate the interpolated and extrapolated predictions by collection of additional real, confirmatory data. The general empirical model that we recommend knows "nothing" about the engineering, physics, or chemistry surrounding your particular measurement problem, and although the model is the best generic model available, it must nonetheless be confirmed by additional data. Such additional data can be obtained pre-experimentally or post-experimentally. If done pre-experimentally, a recommended procedure for checking the validity of the fitted model is to augment the usual 2^k or 2^k-p designs with additional points at the center of the design. This is discussed in the next section.

### Applies only for continuous factors

Of course, all such discussion of interpolation and extrapolation makes sense only in the context of continuous ordinal factors such as temperature, time, pressure, size, etc. Interpolation and extrapolation make no sense for discrete non-ordinal factors such as supplier, operators, design types, etc.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri5998.htm

## Statistics > 5.5 What if classical designs don't work? > Motivation: How do we Use the Model Beyond the Data Domain?

Motivation: What is the Best Confirmation Point for Interpolation?

### Augment via center point

For the usual continuous factor case, the best (most efficient and highest leverage) additional model-validation point that may be added to a 2^k or 2^k-p design is at the center point. This center point augmentation "costs" the experimentalist only one additional run.

### Example

For example, for the k = 2 factor (Temperature (300 to 350), and time (20 to 30)) experiment discussed in the previous sections, the usual 4-run 2^2 full factorial design may be replaced by the following 5-run 2^2 full factorial design with a center point.

X_1 | X_2 | Y | 2 | 4 | 6 | 8 | 0 | 0

### Predicted value for the center point

Since "-" stands for -1 and "+" stands for +1, it is natural to code the center point as (0,0). Using the recommended model

Ŷ = 5 + 2 X_2 + X_1

we can substitute 0 for X_1 and X_2 to generate the predicted value of 5 for the confirmatory run.

### Importance of the confirmatory run

The importance of the confirmatory run cannot be overstated. If the confirmatory run at the center point yields a data value of, say, Y = 5.1, since the predicted value at the center is 5 and we know the model is perfect at the corner points, that would give the analyst a greater confidence that the quality of the fitted model may extend over the entire interior (interpolation) domain. On the other hand, if the confirmatory run yielded a center point data value quite different (e.g., Y = 7.5) from the center point predicted value of 5, then that would prompt the analyst to not trust the fitted model even for interpolation purposes. Hence when our factors are continuous, a single confirmatory run at the center point helps immensely in assessing the range of trust for our model.

### Replicated center points

In practice, this center point value frequently has two, or even three or more, replications. This not only provides a reference point for assessing the interpolative power of the model at the center, but it also allows us to compute model-free estimates of the natural error in the data. This in turn allows us a more rigorous method for computing the uncertainty for individual coefficients in the model and for rigorously carrying out a lack-of-fit test for assessing general model adequacy.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri5999.htm

## Statistics > 5.5 What if classical designs don't work? > Motivation: What is the Best Confirmation Point for Interpolation?

Motivation: How do we Use the Model for Interpolation?

### Design table in original data units

As for the mechanics of interpolation itself, consider a continuation of the prior k = 2 factor experiment. Suppose temperature T ranges from 300 to 350 and time t ranges from 20 to 30, and the analyst can afford n = 4 runs. A 2^2 full factorial design is run. Forming the coded temperature as X_1 and the coded time as X_2, we have the usual:

Temperature | Time | X_1 | X_2 | Y

300 | 20 | 2 | 350 | 20 | 4 | 300 | 30 | 6 | 350 | 30 | 8

### Graphical representation

Graphically the design and data are as follows:

### Typical interpolation question

As before, from the data, the prediction equation is

Ŷ = 5 + 2 X_2 + X_1

We now pose the following typical interpolation question:

From the model, what is the predicted response at, say, temperature = 310 and time = 26?

In short:

Ŷ(T = 310, t = 26) = ?

To solve this problem, we first view the k = 2 design and data graphically, and note (via an "X") as to where the desired (T = 310, t = 26) interpolation point is:

### Predicting the response for the interpolated point

The important next step is to convert the raw (in units of the original factors T and t) interpolation point into a coded (in units of X_1 and X_2) interpolation point. From the graph or otherwise, we note that a linear translation between T and X_1, and between t and X_2 yields

T = 300 => X_1 = -1 T = 350 => X_1 = +1

thus

X_1 = 0 is at T = 325

```
        |-------------|-------------|
       -1     ?       0            +1
       300   310     325           350
   
```

which in turn implies that

T = 310 => X_1 = -0.6

Similarly,

t = 20 => X_2 = -1 t = 30 => X_2 = +1

therefore,

X_2 = 0 is at t = 25

```
        |-------------|-------------|
       -1             0   ?        +1
       20             25 26        30
   
```

thus

t = 26 => X_2 = +0.2

Substituting X_1 = -0.6 and X_2 = +0.2 into the prediction equation

Ŷ = 5 + 2 X_2 + X_1

yields a predicted value of 4.8.

### Graphical representation of response value for interpolated data point

Thus

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri599a.htm

## Statistics > 5.5 What if classical designs don't work? > Motivation: How do we Use the Model for Interpolation?

Motivation: How do we Use the Model for Extrapolation?

### Graphical representation of extrapolation

Extrapolation is performed similarly to interpolation. For example, the predicted value at temperature T = 375 and time t = 28 is indicated by the "X":

and is computed by substituting the values X_1 = +2.0 (T=375) and X_2 = +0.8 (t=28) into the prediction equation

Ŷ = 5 + 2 X_2 + X_1

yielding a predicted value of 8.6. Thus we have

### Pseudo-data

The predicted value from the modeling effort may be viewed as pseudo-data, data obtained without the experimental effort. Such "free" data can add tremendously to the insight via the application of graphical techniques (in particular, the contour plots and can add significant insight and understanding as to the nature of the response surface relating Y to the X's.

But, again, a final word of caution: the "pseudo data" that results from the modeling process is exactly that, pseudo-data. It is not real data, and so the model and the model's predicted values must be validated by additional confirmatory (real) data points. A more balanced approach is that:

Models may be trusted as "real" [that is, to generate predicted values and contour curves], but must always be verified [that is, by the addition of confirmatory data points].

The rule of thumb is thus to take advantage of the available and recommended model-building mechanics for these 2-level designs, but do treat the resulting derived model with an equal dose of both optimism and caution.

### Summary

In summary, the motivation for model building is that it gives us insight into the nature of the response surface along with the ability to do interpolation and extrapolation; further, the motivation for the use of the cumulative residual standard deviation plot is that it serves as an easy-to-interpret tool for determining a good and parsimonious model.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri599b.htm

## Statistics > 5.5 What if classical designs don't work? > Motivation: How do we Use the Model for Extrapolation?

Motivation: How do we Use the Model for Extrapolation?

### Graphical representation of extrapolation

Extrapolation is performed similarly to interpolation. For example, the predicted value at temperature T = 375 and time t = 28 is indicated by the "X":

and is computed by substituting the values X1 = +2.0 (T=375) and X2 = +0.8 (t=28) into the prediction equation

yielding a predicted value of 8.6. Thus we have

### Pseudo-data

The predicted value from the modeling effort may be viewed as pseudo-data, data obtained without the experimental effort. Such "free" data can add tremendously to the insight via the application of graphical techniques (in particular, the contour plots and can add significant insight and understanding as to the nature of the response surface relating Y to the X's.

But, again, a final word of caution: the "pseudo data" that results from the modeling process is exactly that, pseudo-data. It is not real data, and so the model and the model's predicted values must be validated by additional confirmatory (real) data points. A more balanced approach is that:

Models may be trusted as "real" [that is, to generate predicted values and contour curves], but must always be verified [that is, by the addition of confirmatory data points].

The rule of thumb is thus to take advantage of the available and recommended model-building mechanics for these 2-level designs, but do treat the resulting derived model with an equal dose of both optimism and caution.

### Summary

In summary, the motivation for model building is that it gives us insight into the nature of the response surface along with the ability to do interpolation and extrapolation; further, the motivation for the use of the cumulative residual standard deviation plot is that it serves as an easy-to-interpret tool for determining a good and parsimonious model.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri599c.htm

## Statistics > 5.5 What if classical designs don't work? > DOE contour plot (part 1 of 3)

DOE contour plot

### Purpose

The DOE contour plot answers the question:

Where else could we have run the experiment to optimize the response?

Prior steps in this analysis have suggested the best setting for each of the k factors. These best settings may have been derived from

- Data: which of the n design points yielded the best response, and what were the settings of that design point, or from

- Averages: what setting of each factor yielded the best response "on the average".

This 10th (and last) step in the analysis sequence goes beyond the limitations of the n data points already chosen in the design and replaces the data-limited question

"From among the n data points, what was the best setting?"

to a region-related question:

"In general, what should the settings have been to optimize the response?"

### Output

The outputs from the DOE contour plot are

- Primary: Best setting (X_10, X_20, ..., X_k0) for each of the k factors. This derived setting should yield an optimal response.

- Secondary: Insight into the nature of the response surface and the importance/unimportance of interactions.

### Definition

A DOE contour plot is formed by

- Vertical Axis: The second most important factor in the experiment.

- Horizontal Axis: The most important factor in the experiment.

More specifically, the DOE contour plot is constructed and utilized via the following 7 steps:

- Axes

- Contour Curves

- Optimal Response Value

- Best Corner

- Steepest Ascent/Descent

- Optimal Curve

- Optimal Setting

with

- Axes: Choose the two most important factors in the experiment as the two axes on the plot.

- Contour Curves: Based on the fitted model and the best data settings for all of the remaining factors, draw contour curves involving the two dominant factors. This yields a graphical representation of the response surface. The details for constructing linear contour curves are given in a later section.

- Optimal Value: Identify the theoretical value of the response that constitutes "best." In particular, what value would we like to have seen for the response?

- Best "Corner": The contour plot will have four "corners" for the two most important factors X_i and X_j: (X_i, X_j) = (-, -), (-, +), (+, -), and (+, +). From the data, identify which of these four corners yields the highest average response Ȳ.

- Steepest Ascent/Descent: From this optimum corner point, and based on the nature of the contour lines near that corner, step out in the direction of steepest ascent (if maximizing) or steepest descent (if minimizing).

- Optimal Curve: Identify the curve on the contour plot that corresponds to the ideal optimal value.

- Optimal Setting: Determine where the steepest ascent/descent line intersects the optimum contour curve. This point represents our "best guess" as to where we could have run our experiment so as to obtain the desired optimal response.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri59a.htm

## Statistics > 5.5 What if classical designs don't work? > DOE contour plot (part 2 of 3)

### Motivation

In addition to increasing insight, most experiments have a goal of optimizing the response. That is, of determining a setting (X_10, X_20, ..., X_k0) for which the response is optimized.

The tool of choice to address this goal is the DOE contour plot. For a pair of factors X_i and X_j, the DOE contour plot is a 2-dimensional representation of the 3-dimensional Y = f(X_i, X_j) response surface. The position and spacing of the isocurves on the DOE contour plot are an easily interpreted reflection of the nature of the surface.

In terms of the construction of the DOE contour plot, there are three aspects of note:

- Pairs of Factors: A DOE contour plot necessarily has two axes (only); hence only two out of the k factors can be represented on this plot. All other factors must be set at a fixed value (their optimum settings as determined by the ordered data plot, the DOE mean plot, and the interaction effects matrix plot).

- Most Important Factor Pair: Many DOE contour plots are possible. For an experiment with k factors, there are (k; 2) (k!)/(2!(k - 2)!) = (k(k - 1))/2 possible contour plots. For example, for k = 4 factors there are 6 possible contour plots: X_1 and X_2, X_1 and X_3, X_1 and X_4, X_2 and X_3, X_2 and X_4, and X_3 and X_4. In practice, we usually generate only one contour plot involving the two most important factors.

- Main Effects Only: The contour plot axes involve main effects only, not interactions. The rationale for this is that the "deliverable" for this step is k settings, a best setting for each of the k factors. These k factors are real and can be controlled, and so optimal settings can be used in production. Interactions are of a different nature as there is no "knob on the machine" by which an interaction may be set to -, or to +. Hence the candidates for the axes on contour plots are main effects only--no interactions.

In summary, the motivation for the DOE contour plot is that it is an easy-to-use graphic that provides insight as to the nature of the response surface, and provides a specific answer to the question "Where (else) should we have collected the data so to have optimized the response?".

### Plot for defective springs data

Applying the DOE contour plot for the defective springs data set yields the following plot.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri59a.htm

## Statistics > 5.5 What if classical designs don't work? > DOE contour plot (part 3 of 3)

### How to interpret

From the DOE contour plot for the defective springs data, we note the following regarding the 7 framework issues:

- Axes

- Contour curves

- Optimal response value

- Optimal response curve

- Best corner

- Steepest Ascent/Descent

- Optimal setting

### Conclusions for the defective springs data

The application of the DOE contour plot to the defective springs data set results in the following conclusions:

- Optimal settings for the "next" run:

- Coded : (X_1, X_2, X_3) = (+1.5, +1.0, +1.3) Uncoded: (OT, CC, QT) = (1637.5, 0.7, 127.5)

- Nature of the response surface:

- The X_1*X_3 interaction is important, hence the effect of factor X_1 will change depending on the setting of factor X_3.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri59a.htm

## Statistics > 5.5 What if classical designs don't work? > How to Interpret: Axes (part 1 of 2)

How to Interpret: Axes

### What factors go on the two axes?

For this first item, we choose the two most important factors in the experiment as the plot axes.

These are determined from the ranked list of important factors as discussed in the previous steps. In particular, the |effects| plot includes a ranked factor table. For the defective springs data, that ranked list consists of

Factor/Interaction | Effect Estimate

X_1 | 23 | X_1*X_3 | 10 | X_2 | -5 | X_3 | 1.5 | X_1*X_2 | 1.5 | X_1*X_2*X_3 | 0.5 | X_2*X_3 | 0

### Possible choices

In general, the two axes of the contour plot could consist of

- X_1 and X_2,

- X_1 and X_3, or

- X_2 and X_3.

In this case, since X_1 is the top item in the ranked list, with an estimated effect of 23, X_1 is the most important factor and so will occupy the horizontal axis of the contour plot. The admissible list thus reduces to

- X_1 and X_2, or

- X_1 and X_3.

To decide between these two pairs, we look to the second item in the ranked list. This is the interaction term X_1*X_3, with an estimated effect of 10. Since interactions are not allowed as contour plot axes, X_1*X_3 must be set aside. On the other hand, the components of this interaction (X_1 and X_3) are not to be set aside. Since X_1 has already been identified as one axis in the contour plot, this suggests that the other component (X_3) be used as the second axis. We do so. Note that X_3 itself does not need to be important (in fact, it is noted that X_3 is ranked fourth in the listed table with a value of 1.5).

In summary then, for this example the contour plot axes are:

Horizontal Axis: X_1 Vertical Axis: X_3

### Four cases for recommended choice of axes

Other cases can be more complicated. In general, the recommended rule for selecting the two plot axes is that they be drawn from the first two items in the ranked list of factors. The following four cases cover most situations in practice:

- Case 1:

- Item 1 is a main effect (e.g., X_3)

- Item 2 is another main effect (e.g., X_5)

Recommended choice:

- Horizontal axis: item 1 (e.g., X_3);

- Vertical axis: item 2 (e.g., X_5).

- Case 2:

- Item 1 is a main effect (e.g., X_3)

- Item 2 is a (common-element) interaction (e.g., X_3*X_4)

Recommended choice:

- Horizontal axis: item 1 (e.g., X_3);

- Vertical axis: the remaining component in item 2 (e.g., X_4).

- Case 3:

- Item 1 is a main effect (e.g., X_3)

- Item 2 is a (non-common-element) interaction (e.g., X_2*X_4)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri59a1.htm

## Statistics > 5.5 What if classical designs don't work? > How to Interpret: Axes (part 2 of 2)

Recommended choice:

- Horizontal axis: item 1 (e.g., X_3);

- Vertical axis: either component in item 2 (e.g., X_2, or X_4), but preferably the one with the largest individual effect (thus scan the rest of the ranked factors and if the X_2 |effect| > X_4 |effect|, choose X_2; otherwise choose X_4).

- Case 4:

- Item 1 is a (2-factor) interaction (e.g., X_2*X_4)

- Item 2 is anything

Recommended choice:

- Horizontal axis: component 1 from the item 1 interaction (e.g., X_2);

- Horizontal axis: component 2 from the item 1 interaction (e.g., X_4).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri59a1.htm
