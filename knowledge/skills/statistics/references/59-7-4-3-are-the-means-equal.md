<!-- membrick-skill-reference -->
# 7.4.3 Are the means equal?

## Statistics > 7.4.3 Are the means equal? > Are the means equal? (part 1 of 2)

Are the means equal?

### Test equality of means

The procedure known as the Analysis of Variance or ANOVA is used to test hypotheses concerning means when we have several populations.

The Analysis of Variance (ANOVA)

### The ANOVA procedure is one of the most powerful statistical techniques

ANOVA is a general technique that can be used to test the hypothesis that the means among two or more groups are equal, under the assumption that the sampled populations are normally distributed.

A couple of questions come immediately to mind: what means? and why analyze variances in order to derive conclusions about the means?

Both questions will be answered as we delve further into the subject.

### Introduction to ANOVA

To begin, let us study the effect of temperature on a passive component such as a resistor. We select three different temperatures and observe their effect on the resistors. This experiment can be conducted by measuring all the participating resistors before placing n resistors each in three different ovens.

Each oven is heated to a selected temperature. Then we measure the resistors again after, say, 24 hours and analyze the responses, which are the differences between before and after being subjected to the temperatures. The temperature is called a factor. The different temperature settings are called levels. In this example there are three levels or settings of the factor Temperature.

### What is a factor?

A factor is an independent treatment variable whose settings (values) are controlled and varied by the experimenter. The intensity setting of a factor is the level.

- Levels may be quantitative numbers or, in many cases, simply "present" or "not present" ("0" or "1").

### The one-way ANOVA

In the experiment above, there is only one factor, temperature, and the analysis of variance that we will be using to analyze the effect of temperature is called a one-way or one-factor ANOVA.

### The two-way or three-way ANOVA

We could have opted to also study the effect of positions in the oven. In this case there would be two factors, temperature and oven position. Here we speak of a two-way or two-factor ANOVA. Furthermore, we may be interested in a third factor, the effect of time. Now we deal with a three-way or three-factor ANOVA. In each of these ANOVA techniques we test a variety of hypotheses of equality of means (or average responses when the factors are varied).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc43.htm

## Statistics > 7.4.3 Are the means equal? > Are the means equal? (part 2 of 2)

### Hypotheses that can be tested in an ANOVA

First consider the one-way ANOVA. The null hypothesis is: there is no difference in the population means of the different levels of factor A (the only factor).

The alternative hypothesis is: the means are not the same.

For the two-way ANOVA, the possible null hypotheses are:

- There is no difference in the means of factor A

- There is no difference in means of factor B

- There is no interaction between factors A and B

The alternative hypothesis for cases 1 and 2 is: the means are not equal.

The alternative hypothesis for case 3 is: there is an interaction between A and B.

For the three-way ANOVA, the main effects are factors A, B, and C, and the two-factor interactions are AB, AC, and BC. There is also a three-factor interaction, ABC.

For each of the seven cases the null hypothesis is the same: there is no difference in means, and the alternative hypothesis is the means are not equal.

### The n-way ANOVA

In general, the number of main effects and interactions can be found by the following expression:

N = (n; 0) + (n; 1) + (n; 2) +... + (n; n).

The first term is for the overall mean, and is always 1. The second term is for the number of main effects. The third term is for the number of two-factor interactions, and so on. The last term is for the n-factor interaction and is always 1.

In what follows, we will discuss only the one-way and two-way ANOVA.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc43.htm

## Statistics > 7.4.3 Are the means equal? > 1-Way ANOVA overview

One-way ANOVA overview

### Overview and principles

This section gives an overview of the one-way ANOVA. First we explain the principles involved in the one-way ANOVA.

### Partition response into components

In an analysis of variance the variation in the response measurements is partitoned into components that correspond to different sources of variation.

The goal in this procedure is to split the total variation in the data into a portion due to random error and portions due to changes in the values of the independent variable(s).

### Variance of n measurements

The variance of n measurements is given by

s^2 = (Σ_(i = 1)^n (y_i - ȳ)^2)/(n - 1),

where ȳ is the mean of the n measurements.

### Sums of squares and degrees of freedom

The numerator part is called the sum of squares of deviations from the mean, and the denominator is called the degrees of freedom.

The variance, after some algebra, can be rewritten as:

s^2 = (Σ_(i = 1)^n y_i^2 - 1/n (Σ_(i = 1)^n y_i)^2)/(n - 1).

The first term in the numerator is called the "raw sum of squares" and the second term is called the "correction term for the mean". Another name for the numerator is the "corrected sum of squares", and this is usually abbreviated by Total SS or SS(Total).

The SS in a one-way ANOVA can be split into two components, called the "sum of squares of treatments" and "sum of squares of error", abbreviated as SST and SSE, respectively.

Algebraically, this is expressed by

SS(Total) = SST + SSE; Σ_(i = 1)^k Σ_(j = 1)^n_i (y_ij - ȳ_(· ·))^2 = Σ_(i = 1)^k n_i (ȳ_(i ·) - ȳ_(· ·))^2 + Σ_(i = 1)^k Σ_(j = 1)^n_i (y_ij - ȳ_(i ·))^2,

where k is the number of treatments and the bar over the y_(· ·) denotes the "grand" or "overall" mean. Each n_i is the number of observations for treatment i. The total number of observations is N (the sum of the n_i).

### Note on subscripting

Don't be alarmed by the double subscripting. The SS(Total) can be written single or double subscripted. The double subscript stems from the way the data are arranged in the data table. The table is usually a rectangular array with k columns and each column consists of n_i rows (however, the lengths of the rows, or the n_i, may be unequal).

### Definition of "Treatment"

We introduced the concept of treatment. The definition is: A treatment is a specific combination of factor levels whose effect is to be compared with other treatments.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc431.htm

## Statistics > 7.4.3 Are the means equal? > The 1-way ANOVA model and assumptions

The one-way ANOVA model and assumptions

The mathematical model that describes the relationship between the response and treatment for the one-way ANOVA is given by

Y_ij = μ + τ_i + ε_ij,

where Y_ij represents the j-th observation (j = 1, 2,..., n_i) on the i-th treatment (i = 1, 2,..., k levels). So, Y_23 represents the third observation using level 2 of the factor. μ is the common effect for the whole experiment, τ_i represents the i-th treatment effect, and ε_ij represents the random error present in the j-th observation on the i-th treatment.

### Fixed effects model

The errors ε_ij are assumed to be normally and independently (NID) distributed, with mean zero and variance σ_ε^2. μ is always a fixed parameter, and τ_1, τ_2,..., τ_k are considered to be fixed parameters if the levels of the treatment are fixed and not a random sample from a population of possible levels. It is also assumed that μ is chosen so that

Σ τ_i = 0, i = 1,..., k

holds. This is the fixed effects model.

### Random effects model

If the k levels of treatment are chosen at random, the model equation remains the same. However, now the τ_i values are random variables assumed to be NID(0, σ_τ) This is the random effects model.

Whether the levels are fixed or random depends on how these levels are chosen in a given experiment.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc432.htm

## Statistics > 7.4.3 Are the means equal? > The ANOVA table and tests of hypotheses about means (part 1 of 2)

The ANOVA table and tests of hypotheses about means

### Sums of Squares help us compute the variance estimates displayed in ANOVA Tables

The sums of squares SST and SSE previously computed for the one-way ANOVA are used to form two mean squares, one for treatments and the second for error. These mean squares are denoted by MST and MSE, respectively. These are typically displayed in a tabular form, known as an ANOVA Table. The ANOVA table also shows the statistics used to test hypotheses about the population means.

### Ratio of MST and MSE

When the null hypothesis of equal means is true, the two mean squares estimate the same quantity (error variance), and should be of approximately equal magnitude. In other words, their ratio should be close to 1. If the null hypothesis is false, MST should be larger than MSE.

### Divide sum of squares by degrees of freedom to obtain mean squares

The mean squares are formed by dividing the sum of squares by the associated degrees of freedom.

Let N = Σ n_i. Then, the degrees of freedom for treatment are

DFT = k - 1,

and the degrees of freedom for error are

DFE = N - k.

The corresponding mean squares are:

MST = SST / DFT

MSE = SSE / DFE.

### The F-test

The test statistic, used in testing the equality of treatment means is: F = MST / MSE.

The critical value is the tabular value of the F distribution, based on the chosen α level and the degrees of freedom DFT and DFE.

The calculations are displayed in an ANOVA table, as follows:

### ANOVA table

Source | SS | DF | MS | F | Treatments | SST | k - 1 | SST / (k - 1) | MST/MSE | Error | SSE | N - k | SSE / (N - k)

Total (corrected)

SS

N - 1

The word "source" stands for source of variation. Some authors prefer to use "between" and "within" instead of "treatments" and "error", respectively.

ANOVA Table Example

### A numerical example

The data below resulted from measuring the difference in resistance resulting from subjecting identical resistors to three different temperatures for a period of 24 hours. The sample size of each group was 5. In the language of design of experiments, we have an experiment in which each of three treatments was replicated 5 times.

Level 1 | Level 2 | Level 3 | 6.9 | 8.3 | 8.0 | 5.4 | 6.8 | 10.5 | 5.8 | 7.8 | 8.1 | 4.6 | 9.2 | 6.9 | 4.0 | 6.5 | 9.3 | means | 5.34 | 7.72 | 8.56

The resulting ANOVA table is

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc433.htm

## Statistics > 7.4.3 Are the means equal? > The ANOVA table and tests of hypotheses about means (part 2 of 2)

### Example ANOVA table

Source | SS | DF | MS | F | Treatments | 27.897 | 2 | 13.949 | 9.59 | Error | 17.452 | 12 | 1.454

Total (corrected)

45.349

14

Correction Factor

779.041

1

### Interpretation of the ANOVA table

The test statistic is the F value of 9.59. Using an α of 0.05, we have F_(0.05; 2, 12) = 3.89 (see the F distribution table in Chapter 1). Since the test statistic is much larger than the critical value, we reject the null hypothesis of equal population means and conclude that there is a (statistically) significant difference among the population means. The p-value for 9.59 is 0.00325, so the test statistic is significant at that level.

### Techniques for further analysis

The populations here are resistor readings while operating under the three different temperatures. What we do not know at this point is whether the three means are all different or which of the three means is different from the other two, and by how much.

There are several techniques we might use to further analyze the differences. These are:

- constructing confidence intervals around the difference of two means,

- estimating combinations of factor levels with confidence bounds

- multiple comparisons of combinations of factor levels tested simultaneously.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc433.htm

## Statistics > 7.4.3 Are the means equal? > 1-Way ANOVA calculations

One-way ANOVA calculations

### Formulas for one-way ANOVA hand calculations

Although computer programs that do ANOVA calculations now are common, for reference purposes this page describes how to calculate the various entries in an ANOVA table. Remember, the goal is to produce two variances (of treatments and error) and their ratio. The various computational formulas will be shown and applied to the data from the previous example.

### Step 1: compute CM

STEP 1 Compute CM, the correction for the mean.

CM = ((Σ_(i = 1)^3 Σ_(j = 1)^5 y_ij)^2)/N_total = ((Total of all observations)^2)/N_total = ((108.1)^2)/15 = 779.041

### Step 2: compute SS(Total)

STEP 2 Compute the total SS.

The total SS = SS(Total) = sum of squares of all observations - CM.

SS(Total) = Σ_(i = 1)^3 Σ_(j = 1)^5 y_ij^2 - CM; = (6.9)^2 + (5.4)^2 +... + (6.9)^2 + (9.3)^2 - CM; = 829.390 - 779.041 = 45.439

The value of 829.390 is called the "raw" or "uncorrected " sum of squares.

### Step 3: compute SST

STEP 3 Compute SST, the treatment sum of squares.

First we compute the total (sum) for each treatment.

T_1 = 6.9 + 5.4 +... + 4.0 = 26.7; T_2 = 8.3 + 6.8 +... + 6.5 = 38.6; T_3 = 8.0 + 10.5 +... + 9.3 = 42.8

Then,

SST = Σ_(i = 1)^3 (T_i^2)/n_i - CM = ((26.7)^2)/5 + ((38.6)^2)/5 + ((42.8)^2)/5 - 779.041 = 27.897.

### Step 4: compute SSE

STEP 4 Compute SSE, the error sum of squares.

Here we utilize the property that the treatment sum of squares plus the error sum of squares equals the total sum of squares. Hence,

SSE = SS(Total) - SST = 45.349 - 27.897 = 17.45.

### Step 5: Compute MST, MSE, and F

STEP 5 Compute MST, MSE, and their ratio, F.

MST is the mean square of treatments, MSE is the mean square of error (MSE is also frequently denoted by σ̂_e^2).

MST = SST/(k - 1) = 27.897/2 = 13.949

MSE = SSE/(N - k) = 17.452/12 = 1.454

where N is the total number of observations and k is the number of treatments. Finally, compute F as

F = MST/MSE = 9.59.

That is it. These numbers are the quantities that are assembled in the ANOVA table that was shown previously.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc434.htm

## Statistics > 7.4.3 Are the means equal? > Confidence intervals for the difference of treatment means

Confidence intervals for the difference of treatment means

### Confidence intervals for the difference between two means

This page shows how to construct a confidence interval around (μ_i - μ_j) for the one-way ANOVA by continuing the example shown on a previous page.

### Formula for the confidence interval

The formula for a 100(1 - α) % confidence interval for the difference between two treatment means is:

(μ_î - μ_ĵ) ± t_(1 - α/2, N - k) √(σ̂^2_ε (1/n_i + 1/n_j)),

where σ̂_ε^2 = MSE.

### Computation of the confidence interval for μ_3 - μ_1

For the example, we have the following quantities for the formula.

- ȳ_3 = 8.56

- ȳ_1 = 5.34

- √(1.454(1/5 + 1/5)) = 0.763

- t_(0.975, 12) = 2.179

Substituting these values yields (8.56 - 5.34) ± 2.179(0.763) or 3.22 ± 1.663.

That is, the confidence interval is (1.557, 4.883).

### Additional 95 % confidence intervals

A 95 % confidence interval for μ_3 - μ_2 is: (-0.823, 2.503).

A 95 % confidence interval for μ_2 - μ_1 is: (0.717, 4.043).

### Contrasts discussed later

Later on the topic of estimating more general linear combinations of means (primarily contrasts) will be discussed, including how to put confidence bounds around contrasts.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc435.htm

## Statistics > 7.4.3 Are the means equal? > Assessing the response from any factor combination (part 1 of 3)

Assessing the response from any factor combination

### Contrasts

This page treats how to estimate and put confidence bounds around the response to different combinations of factors. Primary focus is on the combinations that are known as contrasts. We begin, however, with the simple case of a single factor-level mean.

Estimation of a Factor Level Mean With Confidence Bounds

### Estimating factor level means

An unbiased estimator of the factor level mean μ_i in the one-way ANOVA model is given by:

μ̂_i = Ȳ_(i ·),

where

Ȳ_(i ·) = (Σ_(j = 1)^n_i Y_ij)/n_i = (Y_(i ·))/n_i.

### Variance of the factor level means

The variance of this sample mean estimator is

s_(Ȳ_(i ·))^2 = MSE/n_i = (σ̂_e^2)/n_i.

### Confidence intervals for the factor level means

It can be shown that:

t = (Ȳ_(i ·) - μ_i)/(s_(Ȳ_(i ·))),

has a t distribution with (N - k) degrees of freedom for the ANOVA model under consideration, where N is the total number of observations and k is the number of factor levels or groups. The degrees of freedom are the same as were used to calculate the MSE in the ANOVA table. That is: dfe (degrees of freedom for error) = N - k. From this we can calculate100(1 - α) % confidence limits for each μ_i. These are given by:

Ȳ_(i·) ± t_(1 - α/2, N - k) √((σ̂^2_ε)/n_i).

Example 1

### Example for a 4-level treatment (or 4 different treatments)

The data in the accompanying table resulted from an experiment run in a completely randomized design in which each of four treatments was replicated five times.

Total | Mean | Group 1 | 6.9 | 5.4 | 5.8 | 4.6 | 4.0 | 26.70 | 5.34 | Group 2 | 8.3 | 6.8 | 7.8 | 9.2 | 6.5 | 38.60 | 7.72 | Group 3 | 8.0 | 10.5 | 8.1 | 6.9 | 9.3 | 42.80 | 8.56 | Group 4 | 5.8 | 3.8 | 6.1 | 5.6 | 6.2 | 27.50 | 5.50 | All Groups | 135.60 | 6.78

### One-way ANOVA table layout

This experiment can be illustrated by the table layout for this one-way ANOVA experiment shown below:

Level | Sample j | i | 1 | 2 | 5 | Sum | Mean | N | 1 | Y_11 | Y_12 | Y_15 | Y_1. | _1. | n_1 | 2 | Y_21 | Y_22 | Y_25 | Y_2. | _2. | n_2 | 3 | Y_31 | Y_32 | Y_35 | Y_3. | _3. | n_3 | 4 | Y_41 | Y_42 | Y_45 | Y_4. | _4. | n_4 | All | Y_. | _.. | n_t

### ANOVA table

The resulting ANOVA table is

Source | SS | DF | MS | F | Treatments | 38.820 | 3 | 12.940 | 9.724 | Error | 21.292 | 16 | 1.331

Total (Corrected)

60.112 | 19 | Mean | 919.368 | 1 | Total (Raw) | 979.480 | 20

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc436.htm

## Statistics > 7.4.3 Are the means equal? > Assessing the response from any factor combination (part 2 of 3)

The estimate for the mean of group 1 is 5.34, and the sample size is n_1 = 5.

### Computing the confidence interval

Since the confidence interval is two-sided, the entry (1 - α/2) value for the t table is (1 - 0.05/2) = 0.975, and the associated degrees of freedom is N - 4, or 20 - 4 = 16.

From the t table in Chapter 1, we obtain t_(0.975, 16) = 2.120.

Next we need the standard error of the mean for group 1:

s_(Ȳ_(1 ·))^2 = MSE/n_1 = 1.331/5 = 0.2662

s_(Ȳ_(1 ·)) = √(0.2662) = 0.5159.

Hence, we obtain confidence limits 5.34 ± 2.120 (0.5159) and the confidence interval is

4.246 ≤ μ_1 ≤ 6.434.

Definition and Estimation of Contrasts

### Definition of contrasts and orthogonal contrasts

Definitions

A contrast is a linear combination of two or more factor level means with coefficients that sum to zero.

Two contrasts are orthogonal if the sum of the products of corresponding coefficients (i.e., coefficients for the same means) adds to zero.

Formally, the definition of a contrast is expressed below, using the notation μ_i for the i-th treatment mean:

C = c_1 μ_1 + c_2 μ_2 +... + c_j μ_j +... + c_k μ_k,

where

c_1 + c_2 +... + c_j +... + c_k = Σ_(j = 1)^k c_j = 0.

Simple contrasts include the case of the difference between two factor means, such as μ_1 - μ_2. If one wishes to compare treatments 1 and 2 with treatment 3, one way of expressing this is by: μ_1 + μ_2 - 2μ_3. Note that

μ_1 - μ_2 has coefficients +1, -1. μ_1 + μ_2 - 2μ_3 has coefficients +1, +1, -2. These coefficients sum to zero.

### An example of orthogonal contrasts

As an example of orthogonal contrasts, note the three contrasts defined by the table below, where the rows denote coefficients for the column treatment means.

μ_1 | μ_2 | μ_3 | μ_4 | c_1 | +1 | 0 | 0 | -1 | c_2 | 0 | +1 | -1 | 0 | c_3 | +1 | -1 | -1 | +1

### Some properties of orthogonal contrasts

The following is true:

- The sum of the coefficients for each contrast is zero.

- The sum of the products of coefficients of each pair of contrasts is also 0 (orthogonality property).

- The first two contrasts are simply pairwise comparisons, the third one involves all the treatments.

### Estimation of contrasts

As might be expected, contrasts are estimated by taking the same linear combination of treatment mean estimators. In other words:

Ĉ = Σ_(i = 1)^r c_i Ȳ_(i ·)

and

Var (Ĉ) = Σ_(i = 1)^r c_i^2 · Var (Ȳ_(i ·)) = Σ_(i = 1)^r c_i^2 ((σ^2)/n_i) = σ^2 Σ_(i = 1)^r (c_i^2)/n_i.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc436.htm

## Statistics > 7.4.3 Are the means equal? > Assessing the response from any factor combination (part 3 of 3)

Note: These formulas hold for any linear combination of treatment means, not just for contrasts.

Confidence Interval for a Contrast

### Confidence intervals for contrasts

An unbiased estimator for a contrast C is given by

Ĉ = Σ_(i = 1)^r c_i Ȳ_(i ·).

The estimator of Var (Ĉ) is

s_(Ĉ)^2 = σ̂_e^2 Σ_(i = 1)^r (c_i^2)/n_i.

The estimator Ĉ is normally distributed because it is a linear combination of independent normal random variables. It can be shown that:

(Ĉ - C)/(s_(Ĉ)),

is distributed as t_(N - r) for the one-way ANOVA model under discussion.

Therefore, the 1 - α confidence limits for C are:

Ĉ ± t_(1 - α/2, N - r) s_(Ĉ).

Example 2 (estimating contrast)

### Contrast to estimate

We wish to estimate, in our previous example, the following contrast:

C = (μ_1 + μ_2)/2 - (μ_3 + μ_4)/2,

and construct a 95 % confidence interval for C.

### Computing the point estimate and standard error

The point estimate is:

Ĉ = (Ȳ_1 + Ȳ_2)/2 - (Ȳ_3 + Ȳ_4)/2 = -0.5.

Applying the formulas above we obtain

Σ_(i = 1)^4 (c_i^2)/n_i = (4(1/2)^2)/5 = 0.2

and

s_(Ĉ)^2 = MSE Σ_(i = 1)^4 (c_i^2)/n_i = 1.331(0.2) = 0.2662,

and the standard error is √(0.2661) = 0.5159.

### Confidence interval

For a confidence coefficient of 95 % and df = 20 - 4 = 16, t_(0.975, 16) = 2.12. Therefore, the desired 95 % confidence interval is -0.5 ± 2.12(0.5159) or

(-1.594, 0.594).

Estimation of Linear Combinations

### Estimating linear combinations

Sometimes we are interested in a linear combination of the factor-level means that is not a contrast. Assume that in our sample experiment certain costs are associated with each group. For example, there might be costs associated with each factor as follows:

Factor | Cost in $ | 1 | 3 | 2 | 5 | 3 | 2 | 4 | 1

The following linear combination might then be of interest:

C = 3μ_1 + 5μ_2 + 2μ_3 + 1μ_4.

### Coefficients do not have to sum to zero for linear combinations

This resembles a contrast, but the coefficients c_i do not sum to zero. A linear combination is given by the definition:

C = Σ_(i = 1)^r c_i μ_i,

with no restrictions on the coefficients c_i.

### Confidence interval identical to contrast

Confidence limits for a linear combination C are obtained in precisely the same way as those for a contrast, using the same calculation for the point estimator and estimated variance.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc436.htm

## Statistics > 7.4.3 Are the means equal? > The two-way ANOVA

The two-way ANOVA

### Definition of a factorial experiment

The two-way ANOVA is probably the most popular layout in the Design of Experiments. To begin with, let us define a factorial experiment:

An experiment that utilizes every combination of factor levels as treatments is called a factorial experiment.

### Model for the two-way factorial experiment

In a factorial experiment with factor A at a levels and factor B at b levels, the model for the general layout can be written as

Y_ij = μ + τ_i + β_j + γ_ij + ε_ijk,

for i = 1, 2,..., a,; j = 1, 2,..., b,; k = 1, 2,..., r,

where μ is the overall mean response, τ_i is the effect due to the i-th level of factor A, β_j is the effect due to the j-th level of factor B and γ_ij is the effect due to any interaction between the i-th level of A and the j-th level of B.

### Fixed factors and fixed effects models

At this point, consider the levels of factor A and of factor B chosen for the experiment to be the only levels of interest to the experimenter such as predetermined levels for temperature settings or the length of time for process step. The factors A and B are said to be fixed factors and the model is a fixed-effects model. Random actors will be discussed later.

When an a × b factorial experiment is conducted with an equal number of observations per treatment combination, the total (corrected) sum of squares is partitioned as:

SS(total) = SS(A) + SS(B) + SS(AB) + SSE,

where AB represents the interaction between A and B.

For reference, the formulas for the sums of squares are:

SS(A) = rb Σ_(i = 1)^a (ȳ_(i · ·) - ȳ_(· · ·))^2; SS(B) = ra Σ_(j = 1)^b (ȳ_(· j ·) - ȳ_(· · ·))^2; SS(AB) = r Σ_(j = 1)^b Σ_(i = 1)^a (ȳ_(ij ·) - ȳ_(i · ·) - ȳ_(· j ·) + ȳ_(· · ·))^2; SSE = Σ_(k = 1)^r Σ_(j = 1)^b Σ_(i = 1)^a (y_ijk - ȳ_(ij ·))^2; SS(Total) = Σ_(k = 1)^r Σ_(j = 1)^b Σ_(i = 1)^a (y_ijk - ȳ_(· · ·))^2

### The breakdown of the total (corrected for the mean) sums of squares

The resulting ANOVA table for an a × b factorial experiment is

Source | SS | df | Mean Square | Factor A | SS(A) | (a - 1)

SS(A) / (a - 1)

Factor B

SS(B)

(b - 1)

SS(B) / (b - 1)

Interaction

SS(AB)

(a - 1)(b - 1)

SS(AB) / ((a - 1)(b - 1))

Error | SSE | (N - ab) | SSE / (N - ab)

Total (Corrected)

SS(Total)

(N - 1)

### The ANOVA table can be used to test hypotheses about the effects and interactions

The various hypotheses that can be tested using this ANOVA table concern whether the different levels of Factor A, or Factor B, really make a difference in the response, and whether the AB interaction is significant (see previous discussion of ANOVA hypotheses).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc437.htm

## Statistics > 7.4.3 Are the means equal? > Models and calculations for the two-way ANOVA (part 1 of 2)

Models and calculations for the two-way ANOVA

Basic Layout

### The balanced two-way factorial layout

Factor A has 1, 2, ..., a levels. Factor B has 1, 2, ..., b levels. There are ab treatment combinations (or cells) in a complete factorial layout. Assume that each treatment cell has r independent obsevations (known as replications). When each cell has the same number of replications, the design is a balanced factorial. In this case, the abr data points {y_ijk} can be shown pictorially as follows:

Factor B; Factor A 1 2... b; 1 y_111, y_112,..., y_11r y_121, y_122,..., y_12r... y_1b1, y_1b2,..., y_1br; 2 y_211, y_212,..., y_21r y_221, y_222,..., y_22r... y_2b1, y_2b2,..., y_2br; ...............; a y_a11, y_a12,..., y_a1r y_a21, y_a22,..., y_a2r... y_ab1, y_ab2,..., y_abr

### How to obtain sums of squares for the balanced factorial layout

Next, we will calculate the sums of squares needed for the ANOVA table.

- Let A_i be the sum of all observations of level i of factor A, i = 1,..., a. The A_i are the row sums.

- Let B_j be the sum of all observations of level j of factor B, j = 1,..., b. The B_j are the column sums.

- Let (AB)_ij be the sum of all observations of level i of A and level j of B. These are cell sums.

- Let r be the number of replicates in the experiment; that is: the number of times each factorial treatment combination appears in the experiment.

Then the total number of observations for each level of factor A is rb and the total number of observations for each level of factor B is ra and the total number of observations for each interaction is r.

Finally, the total number of observations n in the experiment is abr.

With the help of these expressions, we obtain (omitting derivations):

CM = ((Sum of all observations)^2)/rab; SS_total = Σ (each observation)^2 - CM; SS(A) = (Σ_(i = 1)^a A_i^2)/rb - CM; SS(B) = (Σ_(j = 1)^b B_j^2)/ra - CM; SS(AB) = (Σ_(i = 1)^a Σ_(j = 1)^b (AB)_ij^2)/r - CM - SS(A) - SS(B); SSE = SS_total - SS(A) - SS(B) - SS(AB)

These expressions are used to calculate the ANOVA table entries for the (fixed effects) two-way ANOVA.

Two-Way ANOVA Example:

### Data

An evaluation of a new coating applied to 3 different materials was conducted at 2 different laboratories. Each laboratory tested 3 samples from each of the treated materials. The results are given in the next table:

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc438.htm

## Statistics > 7.4.3 Are the means equal? > Models and calculations for the two-way ANOVA (part 2 of 2)

Materials (B) | LABS (A) | 1 | 2 | 3 | 4.1 | 3.1 | 3.5 | 1 | 3.9 | 2.8 | 3.2 | 4.3 | 3.3 | 3.6 | 2.7 | 1.9 | 2.7 | 2 | 3.1 | 2.2 | 2.3 | 2.6 | 2.3 | 2.5

### Row and column sums

The preliminary part of the analysis yields a table of row and column sums.

Material (B) | Lab (A) | 1 | 2 | 3 | Total (A_i) | 1 | 12.3 | 9.2 | 10.3 | 31.8 | 2 | 8.4 | 6.4 | 7.5 | 22.3 | Total (B_j) | 20.7 | 15.6 | 17.8 | 54.1

### ANOVA table

From this table we generate the ANOVA table.

Source | SS | df | MS | F | p-value | A | 5.0139 | 1 | 5.0139 | 100.28 | 0 | B | 2.1811 | 2 | 1.0906 | 21.81 | .0001 | AB | 0.1344 | 2 | 0.0672 | 1.34 | .298 | Error | 0.6000 | 12 | 0.0500 | Total (Corr) | 7.9294 | 17

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section4/prc438.htm
