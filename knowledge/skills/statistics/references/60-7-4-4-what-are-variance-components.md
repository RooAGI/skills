<!-- membrick-skill-reference -->
# 7.4.4 What are variance components?

## Statistics > 7.4.4 What are variance components? > What are variance components? (part 1 of 3)

What are variance components?

Fixed and Random Factors and Components of Variance

In the previous example, the levels of the temperature factor were considered as fixed; that is, the three temperatures were the only ones that we were interested in. The model employed for fixed levels is called a fixed effects model.

The adequacy of the fixed effects model may be questionable in the previous example, but for a study involving fixed points of the International Temperature Scale of 1990 (ITS-90), treating the effects of temperature as fixed effects can be meaningful and very appropriate.

When the levels of a factor have been chosen by random sampling, such as operators, days, lots or batches, or more generally when they are of no specific interest in themselves, being regarded as representative of all possible levels that the factor may take, then the appropriate model is a random effects model. In these circumstances, the inferences drawn from the data are meant to apply to the whole collection of levels that the factor may conceivably take.

### Variance Components

Fitting a random effects model is often the means to obtain estimates of the contributions that different experimental factors make to the overall variability of the data, as expressed by their variance. These contributions are called variance components.

Example: Variance Components

### Data for the example

A company supplies a customer with a larger number of batches of raw materials. The customer makes three sample determinations from each of five randomly selected batches to control the quality of the incoming material. The model is

Y_ij = μ + τ_i + ε_ij,

and the k levels (e.g., the batches) are chosen at random from a population with variance σ_τ. The data are shown below.

Batch | B1 | B2 | B3 | B4 | B5 | 74 | 68 | 75 | 72 | 79 | 76 | 71 | 77 | 74 | 81 | 75 | 72 | 77 | 73 | 79

### ANOVA table for example

A one-way ANOVA performed on the data yielded the following results, where SS denotes the sums of squares, df denotes the numbers of degrees of freedom, MS denotes the mean squares, EMS denotes the expected mean squares, F is the value of the statistic used to test whether σ_τ = 0, followed by the p-value of the test.

ANOVA Table | Source | SS | df | MS | EMS | F | p-value | Batch | 147.73 | 4 | 36.933 | σ_ε^2 + 3σ_τ^2 | 20.52 | 8 × 10^-5 | Error | 18.00 | 10 | 1.800 | σ_ε^2 | Total | 165.73 | 14

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc44.htm

## Statistics > 7.4.4 What are variance components? > What are variance components? (part 2 of 3)

### Interpretation of the ANOVA table

The computations that produce the SS are the same for both the fixed and the random effects models. For the random effects model, however, the batch sum of squares, 147.73, is an estimate of {σ_ε^2 + 3 σ_τ^2}. This is shown in the EMS column of the ANOVA table.

The statistic used to test the hypothesis that there are no batch effects, that is σ_τ^2 = 0, is F = 36.933 / 1.800 = 20.52. The p-value is the probability of observing an F statistic this large or larger owing to the vagaries of sampling alone, when σ_τ^2 = 0.

Since the p-value is very small, we conclude that σ_τ^2 > 0, hence that there are significant batch effects. The validity of this conclusion rests on several assumptions: (i) the {τ_i} are a sample from a Gaussian distribution with mean 0 and standard deviation σ_τ; (ii) the {ε_ij} are a sample from a Gaussian distribution with mean 0 and standard deviation σ_ε; and (iii) the {τ_i} and the {ε_ij} are mutually independent.

To find out how much of the variance in the results of the experiment may be attributed to batch differences and how much to random error, we need to estimate the variance components, σ_τ^2 and σ_ε^2.

### Method of moments estimates of variance components

The classical estimates of σ_τ^2 and σ_ε^2 are computed using the method of moments, by equating expected and observed mean squares, and solving the two simultaneous equations for σ_τ^2 and σ_ε^2:

σ_ε^2 + 3 σ_τ^2 = 36.933; σ_ε^2 = 1.800.

The solution is σ̂_ε^2 = 1.800 and σ̂_τ^2 = (36.933 - 1.800)/3 = 11.71. The latter amounts to 11.71/ (1.800 + 11.71) = 86.7 % of the total variance, while the batch-specific errors contribute only 13.3 %. Note that, especially when σ_τ^2 is small relative to σ_ε^2, the batch MS can be smaller than the error MS. In these circumstances, the method of moments estimate of σ_τ^2 can be negative, which is nonsensical. For this reason, and for reasons related to the performance of the estimates, alternative estimates may be preferable, which we illustrate next.

### Restricted maximum likelihood estimates of variance components

The restricted maximum likelihood (REML) estimates of the variance components are generally preferable to the method of moments estimates. Searle (2006) discuss the matter in detail.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc44.htm

## Statistics > 7.4.4 What are variance components? > What are variance components? (part 3 of 3)

The companion R code shows how these estimates can be computed. In this case, the REML estimates of σ_τ^2 and of σ_ε^2 are identical to those obtained by application of the method of moments. However, the REML approach also yields confidence intervals for the variance components. A 95 % confidence interval for σ_τ^2 ranges from about 1 to 34; while confirming the significance of the batch effects, it also reveals that there is great uncertainty about the true value of this variance component.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc44.htm
