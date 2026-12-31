<!-- membrick-skill-reference -->
# 5.5 What if classical designs don't work? (3 of 5)

## Statistics > 5.5 What if classical designs don't work? > Statistical significance (part 1 of 2)

Statistical significance

### Formal statistical methods

Formal statistical methods to answer the question of statistical significance commonly involve the use of

- ANOVA (analysis of variance); and

- t-based confidence intervals for the effects.

### ANOVA

The virtue of ANOVA is that it is a powerful, flexible tool with many applications. The drawback of ANOVA is that

- it is heavily quantitative and non-intuitive;

- it must have an assumed underlying model; and

- its validity depends on assumptions of a constant error variance and normality of the errors.

### t confidence intervals

T confidence intervals for the effects, using the t-distribution, are also heavily used for determining factor significance. As part of the t approach, one first needs to determine sd(effect), the standard deviation of an effect. For 2-level full and fractional factorial designs, such a standard deviation is related to σ, the standard deviation of an observation under fixed conditions, via the formula:

sd(effect) = (2 σ)/√(n)

which in turn leads to forming 95% confidence intervals for an effect via

c * sd(effect)

for an appropriate multiple c (from the t distribution). Thus in the context of the |effects| plot, "drawing the line" at c * sd(effect) would serve to separate, as desired, the list of effects into 2 domains:

- significant (that is, important); and

- not significant (that is, unimportant).

### Estimating sd(effect)

The key in the above approach is to determine an estimate for sd(effect). Three statistical approaches are common:

- Prior knowledge about σ:

- If σ is known, we can compute sd(effect) from the above expression and make use of a conservative (normal-based) 95% confidence interval by drawing the line at

2 sd(effect) = 2 ((2 σ)/√(n))

This method is rarely used in practice because σ is rarely known.

- Replication in the experimental design:

- Replication will allow &sigma& to be estimated from the data without depending on the correctness of a deterministic model. This is a real benefit. On the other hand, the downside of such replication is that it increases the number of runs, time, and expense of the experiment. If replication can be afforded, this method should be used. In such a case, the analyst separates important from unimportant terms by drawing the line at

t *sd(effect) = t * ((2σ̂)/√(n))

with t denoting the 97.5 percent point from the appropriate Student's-t distribution.

- Assume 3-factor interactions and higher are zero:

- This approach "assumes away" all 3-factor interactions and higher and uses the data pertaining to these interactions to estimate σ. Specifically,

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri5971.htm

## Statistics > 5.5 What if classical designs don't work? > Statistical significance (part 2 of 2)

σ̂ = √(SSQ/h)

with h denoting the number of 3-factor interactions and higher, and SSQ is the sum of squares for these higher-order effects. The analyst separates important from unimportant effects by drawing the line at

t *sd(effect) = t * ((2 σ̂)/√(n))

with t denoting the 97.5 percent point from the appropriate (with h degrees of freedom) Student's-t distribution.

This method warrants caution:

- it involves an untestable assumption (that such interactions = 0);

- it can result in an estimate for sd(effect) based on few terms (even a single term); and

- it is virtually unusable for highly-fractionated designs (since high-order interactions are not directly estimable).

### Non-statistical considerations

The above statistical methods can and should be used. Additionally, the non-statistical considerations discussed in the next few sections are frequently insightful in practice and have their place in the EDA approach as advocated here.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri5971.htm

## Statistics > 5.5 What if classical designs don't work? > Engineering significance

Engineering significance

### Engineering cutoff

Draw the horizontal line on the chart at that value which you as an engineer have declared beforehand as the engineering cutoff. Any effect larger than this cutoff will be considered as significant from an engineering point of view.

### Specifying a cutoff value requires non-statistical thinking, but is frequently useful

This approach requires preliminary, data-free thinking on the part of the analyst as to how big (= what number?) an effect (any effect) must be before the analyst would "care" as an engineer/scientist? In other words, in the units of the response variable, how much would the response variable have to change consistently before the analyst would say "that's a big enough change for me from an engineering point of view"? An engineering number, a cutoff value, is needed here. This value is non-statistical; thie value must emanate from the engineer's head.

If upon reflection the analyst does not have such a value in mind, this "engineering significance" approach would be set aside. From experience, it has been found that the engineering soul-searching that goes into evoking such a cutoff value is frequently useful and should be part of the decision process, independent of statistical considerations, of separating the effects into important/unimportant categories.

### A rough engineering cutoff

In the absence of a known engineering cutoff, a rough cutoff value is commonly 5 % or 10 % of the average (or current) production response for the system. Thus, if a chemical reaction production process is yielding a reaction rate of about 70, then 5 % of 70 = 3. The engineer may declare any future effect that causes an average change of 3 or more units in the response (that is, any estimated effect whose magnitude exceeds 3) to be "engineering significant". In the context of the |effects| plot, the engineer would draw the line at a height of 3 on the plot, and all effects that are above the line are delared as significant and all below the line are declared not significant.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri5972.htm

## Statistics > 5.5 What if classical designs don't work? > Numerical significance

Numerical significance

### 10 % of the largest effect

Note the height of the largest bar (= the magnitude of the largest effect). Declare as "significant" any effect that exceeds 10 % of the largest effect. The 10 % is arbitrary and has no statistical (or engineering) basis, but it does have a "numeric" basis in that it results in keeping the largest effect and any effects that are within 90 % of the largest effect.

### Apply with caution

As with any rule-of-thumb, some caution should be used in applying this critierion. Specifically, if the largest effect is in fact not very large, this rule-of-thumb may not be useful.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri5973.htm

## Statistics > 5.5 What if classical designs don't work? > Pattern significance

Pattern significance

### Look for L-shaped pattern

The |effects| plot has a characteristic horizontally-elongated L-shaped pattern. The vertical arm of the L consists of important factors. The horizontal arm is comprised of unimportant factors. If a factor is important, the bar height will be large and succeeding bar heights may drop off considerably (perhaps by 50 %)--such factors make up the left arm of the L. On the other hand, if a factor is not important, its bar height will tend to be small and near-zero--such factors make up the bottom arm of the L. It is of interest to note where the kink is in the L. Factors to the left of that kink are arguably declared important while factors at the kink point and to the right of it are declared unimportant.

### Factor labels

As a consequence of this "kinking", note the labels on the far right margin of the plot. Factors to the left and above the kink point tend to have far-right labels distinct and isolated. Factors at, to the right, and below the kink point tend to have far right labels that are overstruck and hard to read. A (rough) rule-of-thumb would then be to declare as important those factors/interactions whose far-right labels are easy to distinguish, and to declare as unimportant those factors/interactions whose far-right labels are overwritten and hard to distinguish.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri5974.htm

## Statistics > 5.5 What if classical designs don't work? > Half-normal probability plot (part 1 of 5)

Half-normal probability plot

### Purpose

The half-normal probability plot answers the question:

What are the important factors (including interactions)?

Quantitatively, the estimated effect of a given main effect or interaction and its rank relative to other main effects and interactions is given via least squares estimation (that is, forming effect estimates that minimize the sum of the squared differences between raw data and the fitted values from such estimates). Having such estimates in hand, one could then construct a list of the main effects and interactions ordered by the effect magnitude.

The half-normal probability plot is a graphical tool that uses these ordered estimated effects to help assess which factors are important and which are unimportant.

A half-normal distribution is the distribution of the |X| with X having a normal distribution.

### Output

The outputs from the half-normal probablity plot are

- Primary: Grouping of factors and interactions into two categories: important and unimportant. For full factorial designs, interactions include the full complement of interactions of all orders; for fractional factorial designs, interactions include only some, and occasionally none, of the actual interactions (when they aren't estimable).

- Secondary: Ranked list of factors and interactions from most important down to least important.

### Definition

A half-normal probability plot is formed by

- Vertical Axis: Ordered (largest to smallest) absolute value of the estimated effects for the main factors and available interactions. If n data points (no replication) have been collected, then typically (n-1) effects will be estimated and the (n-1) |effects| will be plotted.

- Horizontal Axis: (n-1) theoretical order statistic medians from a half-normal distribution. These (n-1) values are not data-dependent. They depend only on the half-normal distribution and the number of items plotted (= n-1). The theoretical medians represent an "ideal" typical ordered data set that would have been obtained from a random drawing of (n-1) samples from a half-normal distribution.

- Far right margin : Factor/interaction identification:

1 indicates factor X_1; 2 indicates factor X_2; ... 12 indicates the 2-factor X_1*X_2 interaction 123 indicates the 3-factor X_1*X_2*X_3 interaction, etc.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri598.htm

## Statistics > 5.5 What if classical designs don't work? > Half-normal probability plot (part 2 of 5)

If the design is a fractional factorial, the confounding structure is provided for main effects and 2-factor interactions.

### Motivation

To provide a rationale for the half-normal probability plot, we first dicuss the motivation for the normal probability plot (which also finds frequent use in these 2-level designs).

The basis for the normal probability plot is the mathematical form for each (and all) of the estimated effects. As discussed for the |effects| plot, the estimated effects are the optimal least squares estimates. Because of the orthogonality of the 2^k full factorial and the 2^k-p fractional factorial designs, all least squares estimators for main effects and interactions simplify to the form:

estimated effect = Ȳ(+) - Ȳ(-)

with Ȳ(+) the average of all response values for which the factor or interaction takes on a "+" value, and where Ȳ(-) is the average of all response values for which the factor or interaction takes on a "-" value.

Under rather general conditions, the Central Limit Thereom allows that the difference-of-sums form for the estimated effects tends to follow a normal distribution (for a large enough sample size n) a normal distribution.

The question arises as to what normal distribution; that is, a normal distribution with what mean and what standard deviation? Since all estimators have an identical form (a difference of averages), the standard deviations, though unknown, will in fact be the same under the assumption of constant σ. This is good in that it simplifies the normality analysis.

As for the means, however, there will be differences from one effect to the next, and these differences depend on whether a factor is unimportant or important. Unimportant factors are those that have near-zero effects and important factors are those whose effects are considerably removed from zero. Thus, unimportant effects tend to have a normal distribution centered near zero while important effects tend to have a normal distribution centered at their respective true large (but unknown) effect values.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri598.htm

## Statistics > 5.5 What if classical designs don't work? > Half-normal probability plot (part 3 of 5)

In the simplest experimental case, if the experiment were such that no factors were important (that is, all effects were near zero), the (n-1) estimated effects would behave like random drawings from a normal distribution centered at zero. We can test for such normality (and hence test for a null-effect experiment) by using the normal probability plot. Normal probability plots are easy to interpret. In simplest terms:

if linear, then normal

If the normal probability plot of the (n-1) estimated effects is linear, this implies that all of the true (unknown) effects are zero or near-zero. That is, no factor is important.

On the other hand, if the truth behind the experiment is that there is exactly one factor that was important (that is, significantly non-zero), and all remaining factors are unimportant (that is, near-zero), then the normal probability plot of all (n-1) effects is near-linear for the (n-2) unimportant factors and the remaining single important factor would stand well off the line.

Similarly, if the experiment were such that some subset of factors were important and all remaining factors were unimportant, then the normal probability plot of all (n-1) effects would be near-linear for all unimportant factors with the remaining important factors all well off the line.

In real life, with the number of important factors unknown, this suggests that one could form a normal probability plot of the (n-1) estimated effects and draw a line through those (unimportant) effects in the vicinity of zero. This identifies and extracts all remaining effects off the line and declares them as important.

The above rationale and methodology works well in practice, with the net effect that the normal probability plot of the effects is an important, commonly used and successfully employed tool for identifying important factors in 2-level full and factorial experiments. Following the lead of Cuthbert Daniel (1976), we augment the methodology and arrive at a further improvement. Specifically, the sign of each estimate is completely arbitrary and will reverse depending on how the initial assignments were made (e.g., we could assign "-" to treatment A and "+" to treatment B or just as easily assign "+" to treatment A and "-" to treatment B).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri598.htm

## Statistics > 5.5 What if classical designs don't work? > Half-normal probability plot (part 4 of 5)

This arbitrariness is addressed by dealing with the effect magnitudes rather than the signed effects. If the signed effects follow a normal distribution, the absolute values of the effects follow a half-normal distribution.

In this new context, one tests for important versus unimportant factors by generating a half-normal probability plot of the absolute value of the effects. As before, linearity implies half-normality, which in turn implies all factors are unimportant. More typically, however, the half-normal probability plot will be only partially linear. Unimportant (that is, near-zero) effects manifest themselves as being near zero and on a line while important (that is, large) effects manifest themselves by being off the line and well-displaced from zero.

### Plot for defective springs data

The half-normal probability plot of the effects for the defectice springs data set is as follows.

### How to interpret

From the half-normal probability plot, we look for the following:

- Identifying Important Factors:

- Determining the subset of important factors is the most important task of the half-normal probability plot of |effects|. As discussed above, the estimated |effect| of an unimportant factor will typically be on or close to a near-zero line, while the estimated |effect| of an important factor will typically be displaced well off the line.

- The separation of factors into important/unimportant categories is thus done by answering the question:

Which points on the half-normal probability plot of |effects| are large and well-off the linear collection of points drawn in the vicinity of the origin?

This line of unimportant factors typically encompasses the majority of the points on the plot. The procedure consists, therefore, of the following:

- identifying this line of near-zero (unimportant) factors; then

- declaring the remaining off-line factors as important.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri598.htm

## Statistics > 5.5 What if classical designs don't work? > Half-normal probability plot (part 5 of 5)

Note that the half-normal probability plot of |effects| and the |effects| plot have the same vertical axis; namely, the ordered |effects|, so the following discussion about right-margin factor identifiers is relevant to both plots. As a consequence of the natural on-line/off-line segregation of the |effects| in half-normal probability plots, factors off-line tend to have far-right labels that are distinct and isolated while factors near the line tend to have far-right labels that are overstruck and hard to read. The rough rule-of-thumb would then be to declare as important those factors/interactions whose far-right labels are easy to distinguish and to declare as unimportant those factors/interactions whose far-right labels are overwritten and hard to distinguish.

- Ranked List of Factors (including interactions):

- This is a minor objective of the half-normal probability plot (it is better done via the |effects| plot). To determine the ranked list of factors from a half-normal probability plot, simply scan the vertical axis |effects

- Which |effect| is largest? Note the factor identifier associated with this largest |effect| (this is the "most important factor").

- Which |effect| is next in size? Note the factor identifier associated with this next largest |effect| (this is the "second most important factor").

- Continue for the remaining factors. In practice, the bottom end of the ranked list (the unimportant factors) will be hard to extract because of overstriking, but the top end of the ranked list (the important factors) will be easy to determine.

In summary, it should be noted that since the signs of the estimated effects are arbitrary, we recommend the use of the half-normal probability plot of |effects| technique over the normal probability plot of the |effects|. These probability plots are among the most commonly-employed EDA procedure for identification of important factors in 2-level full and factorial designs. The half-normal probability plot enjoys widespread usage across both "classical" and Taguchi camps. It deservedly plays an important role in our recommended 10-step graphical procedure for the analysis of 2-level designed experiments.

### Conclusions for the defective springs data

The application of the half-normal probability plot to the defective springs data set results in the following conclusions:

- Ranked list of factors (including interactions):

- X_1 (most important)

- X_1*X_3 (next most important)

- X_2

- other factors are of lesser importance

- Separation of factors into important/unimportant categories:

Important: X_1, X_1*X_3, and X_2 Unimportant: the remainder

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri598.htm

## Statistics > 5.5 What if classical designs don't work? > Cumulative residual standard deviation plot (part 1 of 5)

Cumulative residual standard deviation plot

### Purpose

The cumulative residual sd (standard deviation) plot answers the question:

What is a good model for the data?

The prior 8 steps in this analysis sequence addressed the two important goals:

- Factors: determining the most important factors that affect the response, and

- Settings: determining the best settings for these factors.

In addition to the above, a third goal is of interest:

- Model: determining a model (that is, a prediction equation) that functionally relates the observed response Y with the various main effects and interactions.

Such a function makes particular sense when all of the individual factors are continuous and ordinal (such as temperature, pressure, humidity, concentration, etc.) as opposed to any of the factors being discrete and non-ordinal (such as plant, operator, catalyst, supplier).

In the continuous-factor case, the analyst could use such a function for the following purposes.

- Reproduction/Smoothing: predict the response at the observed design points.

- Interpolation: predict what the response would be at (unobserved) regions between the design points.

- Extrapolation: predict what the response would be at (unobserved) regions beyond the design points.

For the discrete-factor case, the methods developed below to arrive at such a function still apply, and so the resulting model may be used for reproduction. However, the interpolation and extrapolation aspects do not apply.

In modeling, we seek a function f in the k factors X_1, X_2, ..., X_k such that the predicted values

Ŷ = f(X_1, X_2,..., X_k)

are "close" to the observed raw data values Y. To this end, two tasks exist:

- Determine a good functional form f;

- Determine good estimates for the coefficients in that function f.

For example, if we had two factors X_1 and X_2, our goal would be to

- determine some function f(X_1,X_2); and

- estimate the parameters in f

such that the resulting model would yield predicted values Ŷ that are as close as possible to the observed response values Y. If the form f has been wisely chosen, a good model will result and that model will have the characteristic that the differences ("residuals" = Y - Ŷ) will be uniformly near zero. On the other hand, a poor model (from a poor choice of the form f) will have the characteristic that some or all of the residuals will be "large".

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri599.htm

## Statistics > 5.5 What if classical designs don't work? > Cumulative residual standard deviation plot (part 2 of 5)

For a given model, a statistic that summarizes the quality of the fit via the typical size of the n residuals is the residual standard deviation:

s_res = √((Σ_(i = 1)^nr_i^2)/(n - p))

with p denoting the number of terms in the model (including the constant term) and r denoting the ith residual. We are also assuming that the mean of the residuals is zero, which will be the case for models with a constant term that are fit using least squares.

If we have a good-fitting model, s_res will be small. If we have a poor-fitting model, s_res will be large.

For a given data set, each proposed model has its own quality of fit, and hence its own residual standard deviation. Clearly, the residual standard deviation is more of a model-descriptor than a data-descriptor. Whereas "nature" creates the data, the analyst creates the models. Theoretically, for the same data set, it is possible for the analyst to propose an indefinitely large number of models.

In practice, however, an analyst usually forwards only a small, finite number of plausible models for consideration. Each model will have its own residual standard deviation. The cumulative residual standard deviation plot is simply a graphical representation of this collection of residual standard deviations for various models. The plot is beneficial in that

- good models are distinguished from bad models;

- simple good models are distinguished from complicated good models.

In summary, then, the cumulative residual standard deviation plot is a graphical tool to help assess

- which models are poor (least desirable); and

- which models are good but complex (more desirable); and

- which models are good and simple (most desirable).

### Output

The outputs from the cumulative residual standard deviation plot are

- Primary: A good-fitting prediction equation consisting of an additive constant plus the most important main effects and interactions.

- Secondary: The residual standard deviation for this good-fitting model.

### Definition

A cumulative residual sd plot is formed by

- Vertical Axis: Ordered (largest to smallest) residual standard deviations of a sequence of progressively more complicated fitted models.

- Horizontal Axis: Factor/interaction identification of the last term included into the linear model:

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri599.htm

## Statistics > 5.5 What if classical designs don't work? > Cumulative residual standard deviation plot (part 3 of 5)

1 indicates factor X_1; 2 indicates factor X_2; ... 12 indicates the 2-factor X_1*X_2 interaction 123 indicates the 3-factor X_1*X_2*X_3 interaction etc.

- Far right margin: Factor/interaction identification (built-in redundancy):

If the design is a fractional factorial, the confounding structure is provided for main effects and 2-factor interactions.

The cumulative residual standard deviations plot is thus a Pareto-style, largest to smallest, graphical summary of residual standard deviations for a selected series of progressively more complicated linear models.

The plot shows, from left to right, a model with only a constant and the model then augmented by including, one at a time, remaining factors and interactions. Each factor and interaction is incorporated into the model in an additive (rather than in a multiplicative or logarithmic or power, etc. fashion). At any stage, the ordering of the next term to be added to the model is such that it will result in the maximal decrease in the resulting residual standard deviation.

### Motivation

This section addresses the following questions:

- What is a model?

- How do we select a goodness-of-fit metric for a model?

- How do we construct a good model?

- How do we know when to stop adding terms?

- What is the final form for the model?

- What are the advantages of the linear model?

- How do we use the model to generate predicted values?

- How do we use the model beyond the data domain?

- What is the best confirmation point for interpolation?

- How do we use the model for interpolation?

- How do we use the model for extrapolation?

### Plot for defective springs data

Applying the cumulative residual standard deviation plot to the defective springs data set yields the following plot.

### How to interpret

As discussed in detail under question 4 in the Motivation section, the cumulative residual standard deviation "curve" will characteristically decrease left to right as we add more terms to the model. The incremental improvement (decrease) tends to be large at the beginning when important factors are being added, but then the decrease tends to be marginal at the end as unimportant factors are being added.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri599.htm

## Statistics > 5.5 What if classical designs don't work? > Cumulative residual standard deviation plot (part 4 of 5)

Including all terms would yield a perfect fit (residual standard deviation = 0) but would also result in an unwieldy model. Including only the first term (the average) would yield a simple model (only one term!) but typically will fit poorly. Although a formal quantitative stopping rule can be developed based on statistical theory, a less-rigorous (but good) alternative stopping rule that is graphical, easy to use, and highly effective in practice is as follows:

Keep adding terms to the model until the curve's "elbow" is encountered. The "elbow point" is that value in which there is a consistent, noticeably shallower slope (decrease) in the curve. Include all terms up to (and including) the elbow point (after all, each of these included terms decreased the residual standard deviation by a large amount). Exclude any terms after the elbow point since all such successive terms decreased the residual standard deviation so slowly that the terms were "not worth the complication of keeping".

From the residual standard deviation plot for the defective springs data, we note the following:

- The residual standard deviation (rsd) for the "baseline" model

Ŷ = Ȳ = 71.25

is s_res = 13.7.

- As we add the next term, X_1, the rsd drops nearly 7 units (from 13.7 to 6.6).

- If we add the term X_1*X_3, the rsd drops another 3 units (from 6.6 to 3.4).

- If we add the term X_2, the rsd drops another 2 units (from 3.4 to 1.5).

- When the term X_3 is added, the reduction in the rsd (from about 1.5 to 1.3) is negligible.

- Thereafter to the end, the total reduction in the rsd is from only 1.3 to 0.

In step 5, note that when we have effects of equal magnitude (the X_3 effect is equal to the X_1*X_2 interaction effect), we prefer including a main effect before an interaction effect and a lower-order interaction effect before a higher-order interaction effect.

In this case, the "kink" in the residual standard deviation curve is at the X_2 term. Prior to that, all added terms (including X_2) reduced the rsd by a large amount (7, then 3, then 2). After the addition of X_2, the reduction in the rsd was small (all less than 1): 0.2, then 0.8, then 0.5, then 0.

The final recommended model in this case thus involves p = 4 terms:

- the average

- factor X_1

- the X_1*X_3 interaction

- factor X_2

The fitted model thus takes on the form

Ŷ = Ȳ + B_1 X_1 + B_13 X_1 X_3 + B_2 X_2

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri599.htm

## Statistics > 5.5 What if classical designs don't work? > Cumulative residual standard deviation plot (part 5 of 5)

The least-squares estimates for the coefficients in this model are

Ŷ = 71.25 B_1 = 11.5 B_13 = 5 B_2 = -2.5

The B_1 = 11.5, B_13 = 5, and B_2 = -2.5 least-squares values are, of course, one half of the estimated effects E_1 = 23, E_13 = 10, and E_2 = -5. Effects, calculated as Ŷ(+1) - Ŷ(-1), were previously derived in step 7 of the recommended 10-step DOE analysis procedure.

The final fitted model is thus

Ŷ = 71.25 + 11.5 X_1 + 5 X_1 X_3 - 2.5 X_2

Applying this prediction equation to the 8 design points yields: predicted values Ŷ that are close to the data Y, and residuals (Res = Y - Ŷ) that are close to zero:

X_1 | X_2 | X_3 | Y | Ŷ | Res

67 | 67.25 | -0.25 | 79 | 80.25 | -1.25 | 61 | 62.25 | -1.25 | 75 | 75.25 | -0.25 | 59 | 57.25 | +1.75 | 90 | 90.25 | -0.25 | 52 | 52.25 | -0.25 | 87 | 85.25 | +1.75

Computing the residual standard deviation:

s_res = √((Σ_(i = 1)^nr_i^2)/(n - p))

with n = 8 data points, and p = 4 estimated coefficients (including the average) yields

s_res = 1.54 (or 1.5 if rounded to 1 decimal place)

The detailed s_res = 1.54 calculation brings us full circle, for 1.54 is the value given above the X_3 term on the cumulative residual standard deviation plot.

### Conclusions for the defective springs data

The application of the Cumulative Residual Standard Deviation Plot to the defective springs data set results in the following conclusions:

- Good-fitting Parsimonious (constant + 3 terms) Model:

- Residual Standard Deviation for this Model (as a measure of the goodness-of-fit for the model):

s_res = 1.54

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri599.htm

## Statistics > 5.5 What if classical designs don't work? > Motivation: What is a Model?

Motivation: What is a Model?

### Mathematical models: functional form and coefficients

A model is a mathematical function that relates the response Y to the factors X_1 to X_k. A model has a

- functional form; and

- coefficients.

An excellent and easy-to-use functional form that we find particularly useful is a linear combination of the main effects and the interactions (the selected model is a subset of the full model and almost always a proper subset). The coefficients in this linear model are easy to obtain via application of the least squares estimation criterion (regression). A given functional form with estimated coefficients is referred to as a "fitted model" or a "prediction equation".

### Predicted values and residuals

For given settings of the factors X_1 to X_k, a fitted model will yield predicted values. For each (and every) setting of the X_i's, a "perfect-fit" model is one in which the predicted values are identical to the observed responses Y at these X_i's. In other words, a perfect-fit model would yield a vector of predicted values identical to the observed vector of response values. For these same X_i's, a "good-fitting" model is one that yields predicted values "acceptably near", but not necessarily identical to, the observed responses Y.

The residuals (= deviations = error) of a model are the vector of differences (Y - Ŷ) between the responses and the predicted values from the model. For a perfect-fit model, the vector of residuals would be all zeros. For a good-fitting model, the vector of residuals will be acceptably (from an engineering point of view) close to zero.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri5991.htm

## Statistics > 5.5 What if classical designs don't work? > Motivation: How do we Construct a Goodness-of-fit Metric for a Model?

Motivation: How do we Construct a Goodness-of-fit Metric for a Model?

### Motivation

This question deals with the issue of how to construct a metric, a statistic, that may be used to ascertain the quality of the fitted model. The statistic should be such that for one range of values, the implication is that the model is good, whereas for another range of values, the implication is that the model gives a poor fit.

### Sum of absolute residuals

Since a model's adequacy is inversely related to the size of its residuals, one obvious statistic is the sum of the absolute residuals.

AR = Σ_(i = 1)^n|r_i

Clearly, for a fixed n,the smaller this sum is, the smaller are the residuals, which implies the closer the predicted values are to the raw data Y, and hence the better the fitted model. The primary disadvantage of this statistic is that it may grow larger simply as the sample size n grows larger.

### Average absolute residual

A better metric that does not change (much) with increasing sample size is the average absolute residual:

AAR = (Σ_(i = 1)^n|r_i|)/n

with n denoting the number of response values. Again, small values for this statistic imply better-fitting models.

### Square root of the average squared residual

An alternative, but similar, metric that has better statistical properties is the square root of the average squared residual.

√((Σ_(i = 1)^nr_i^2)/n)

As with the previous statistic, the smaller this statistic, the better the model.

### Residual standard deviation

Our final metric, which is used directly in inferential statistics, is the residual standard deviation

s_res = √((Σ_(i = 1)^nr_i^2)/(n - p))

with p denoting the number of fitted coefficients in the model. This statistic is the standard deviation of the residuals from a given model. The smaller is this residual standard deviation, the better fitting is the model. We shall use the residual standard deviation as our metric of choice for evaluating and comparing various proposed models.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri5992.htm

## Statistics > 5.5 What if classical designs don't work? > Motivation: How do we Construct a Good Model? (part 1 of 2)

Motivation: How do we Construct a Good Model?

### Models for 2 k and 2 k - p designs

Given that we have a statistic to measure the quality of a model, any model, we move to the question of how to construct reasonable models for fitting data from 2^k and 2^k-p designs.

### Initial simple model

The simplest such proposed model is

Y = c + ε

that is, the response Y = a constant + random error. This trivial model says that all of the factors (and interactions) are in fact worthless for prediction and so the best-fit model is one that consists of a simple horizontal straight line through the body of the data. The least squares estimate for this constant c in the above model is the sample mean Ȳ. The prediction equation for this model is thus

Ŷ = Ȳ

The predicted values Ŷ for this fitted trivial model are thus given by a vector consisting of the same value (namely Ȳ) throughout. The residual vector for this model will thus simplify to simple deviations from the mean:

Y - Ȳ

Since the number of fitted coefficients in this model is 1 (namely the constant c), the residual standard deviation is the following:

s_res = √((Σ_(i = 1)^n(Y_i - Ȳ)^2)/(n - 1))

which is of course the familiar, commonly employed sample standard deviation. If the residual standard deviation for this trivial model were "small enough", then we could terminate the model-building process right there with no further inclusion of terms. In practice, however, this trivial model does not yield a residual standard deviation that is small enough (because the common value Ȳ will not be close enough to some of the raw responses Y) and so the model must be augmented--but how?

### Next-step model

The logical next-step proposed model will consist of the above additive constant plus some term that will improve the predicted values the most. This will equivalently reduce the residuals the most and thus reduce the residual standard deviation the most.

### Using the most important effects

As it turns out, it is a mathematical fact that the factor or interaction that has the largest estimated effect

Ê = Ȳ(+) - Ȳ(-)

will necessarily, after being included in the model, yield the "biggest bang for the buck" in terms of improving the predicted values toward the response values Y. Hence at this point the model-building process and the effect estimation process merge.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri5993.htm
