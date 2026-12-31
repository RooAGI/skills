<!-- membrick-skill-reference -->
# 1.3.6 Probability Distributions (1 of 4)

## Statistics > 1.3.6 Probability Distributions > Probability Distributions

Probability Distributions

### Probability Distributions

Probability distributions are a fundamental concept in statistics. They are used both on a theoretical level and a practical level.

Some practical uses of probability distributions are:

- To calculate confidence intervals for parameters and to calculate critical regions for hypothesis tests.

- For univariate data, it is often useful to determine a reasonable distributional model for the data.

- Statistical intervals and hypothesis tests are often based on specific distributional assumptions. Before computing an interval or test based on a distributional assumption, we need to verify that the assumption is justified for the given data set. In this case, the distribution does not need to be the best-fitting distribution for the data, but an adequate enough model so that the statistical technique yields valid conclusions.

- Simulation studies with random numbers generated from using a specific probability distribution are often needed.

### Table of Contents

- What is a probability distribution?

- Related probability functions

- Families of distributions

- Location and scale parameters

- Estimating the parameters of a distribution

- A gallery of common distributions

- Tables for probability distributions

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda36.htm

## Statistics > 1.3.6 Probability Distributions > What is a Probability Distribution (part 1 of 2)

What is a Probability Distribution

### Discrete Distributions

The mathematical definition of a discrete probability function, p(x), is a function that satisfies the following properties.

- The probability that x can take a specific value is p(x). That is

- P[X = x] = p(x) = p_x

- p(x) is non-negative for all real x.

- The sum of p(x) over all possible values of x is 1, that is

- Σ_j p_j = 1

where j represents all possible values that x can have and p_j is the probability at x_j.

One consequence of properties 2 and 3 is that 0 <= p(x) <= 1.

What does this actually mean? A discrete probability function is a function that can take a discrete number of values (not necessarily finite). This is most often the non-negative integers or some subset of the non-negative integers. There is no mathematical restriction that discrete probability functions only be defined at integers, but in practice this is usually what makes sense. For example, if you toss a coin 6 times, you can get 2 heads or 3 heads but not 2 1/2 heads. Each of the discrete values has a certain probability of occurrence that is between zero and one. That is, a discrete function that allows negative values or values greater than one is not a probability function. The condition that the probabilities sum to one means that at least one of the values has to occur.

### Continuous Distributions

The mathematical definition of a continuous probability function, f(x), is a function that satisfies the following properties.

- The probability that x is between two points a and b is

- p[a ≤ x ≤ b] = ∫_a^b f(x)dx

- It is non-negative for all real x.

- The integral of the probability function is one, that is

- ∫_(-∞)^(∞) f(x)dx = 1

What does this actually mean? Since continuous probability functions are defined for an infinite number of points over a continuous interval, the probability at a single point is always zero. Probabilities are measured over intervals, not single points. That is, the area under the curve between two distinct points defines the probability for that interval. This means that the height of the probability function can in fact be greater than one. The property that the integral must equal one is equivalent to the property for discrete distributions that the sum of all the probabilities must equal one.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda361.htm

## Statistics > 1.3.6 Probability Distributions > What is a Probability Distribution (part 2 of 2)

### Probability Mass Functions Versus Probability Density Functions

Discrete probability functions are referred to as probability mass functions and continuous probability functions are referred to as probability density functions. The term probability functions covers both discrete and continuous distributions.

There are a few occasions in the e-Handbook when we use the term probability density function in a generic sense where it may apply to either probability density or probability mass functions. It should be clear from the context whether we are referring only to continuous distributions or to either continuous or discrete distributions.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda361.htm

## Statistics > 1.3.6 Probability Distributions > Related Distributions (part 1 of 2)

Related Distributions

Probability distributions are typically defined in terms of the probability density function. However, there are a number of probability functions used in applications.

### Probability Density Function

For a continuous function, the probability density function (pdf) is the probability that the variate has the value x. Since for continuous distributions the probability at a single point is zero, this is often expressed in terms of an integral between two points.

∫_a^b f(x) dx = Pr[a ≤ X ≤ b]

For a discrete distribution, the pdf is the probability that the variate takes the value x.

f(x) = Pr[X = x]

The following is the plot of the normal probability density function.

### Cumulative Distribution Function

The cumulative distribution function (cdf) is the probability that the variable takes a value less than or equal to x. That is

F(x) = Pr[X ≤ x] = α

For a continuous distribution, this can be expressed mathematically as

F(x) = ∫_(-∞)^x f(μ) dμ

For a discrete distribution, the cdf can be expressed as

F(x) = Σ_(i = 0)^x f(i)

The following is the plot of the normal cumulative distribution function.

The horizontal axis is the allowable domain for the given probability function. Since the vertical axis is a probability, it must fall between zero and one. It increases from zero to one as we go from left to right on the horizontal axis.

### Percent Point Function

The percent point function (ppf) is the inverse of the cumulative distribution function. For this reason, the percent point function is also commonly referred to as the inverse distribution function. That is, for a distribution function we calculate the probability that the variable is less than or equal to x for a given x. For the percent point function, we start with the probability and compute the corresponding x for the cumulative distribution. Mathematically, this can be expressed as

Pr[X ≤ G(α)] = α

or alternatively

x = G(α) = G(F(x))

The following is the plot of the normal percent point function.

Since the horizontal axis is a probability, it goes from zero to one. The vertical axis goes from the smallest to the largest value of the cumulative distribution function.

### Hazard Function

The hazard function is the ratio of the probability density function to the survival function, S(x).

h(x) = (f(x))/(S(x)) = (f(x))/(1 - F(x))

The following is the plot of the normal distribution hazard function.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda362.htm

## Statistics > 1.3.6 Probability Distributions > Related Distributions (part 2 of 2)

Hazard plots are most commonly used in reliability applications. Note that Johnson, Kotz, and Balakrishnan refer to this as the conditional failure density function rather than the hazard function.

### Cumulative Hazard Function

The cumulative hazard function is the integral of the hazard function.

H(x) = ∫_(-∞)^x h(μ) dμ

This can alternatively be expressed as

H(x) = - ln (1 - F(x))

The following is the plot of the normal cumulative hazard function.

Cumulative hazard plots are most commonly used in reliability applications. Note that Johnson, Kotz, and Balakrishnan refer to this as the hazard function rather than the cumulative hazard function.

### Survival Function

Survival functions are most often used in reliability and related fields. The survival function is the probability that the variate takes a value greater than x.

S(x) = Pr[X > x] = 1 - F(x)

The following is the plot of the normal distribution survival function.

For a survival function, the y value on the graph starts at 1 and monotonically decreases to zero. The survival function should be compared to the cumulative distribution function.

### Inverse Survival Function

Just as the percent point function is the inverse of the cumulative distribution function, the survival function also has an inverse function. The inverse survival function can be defined in terms of the percent point function.

Z(α) = G(1 - α)

The following is the plot of the normal distribution inverse survival function.

As with the percent point function, the horizontal axis is a probability. Therefore the horizontal axis goes from 0 to 1 regardless of the particular distribution. The appearance is similar to the percent point function. However, instead of going from the smallest to the largest value on the vertical axis, it goes from the largest to the smallest value.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda362.htm

## Statistics > 1.3.6 Probability Distributions > Families of Distributions

Families of Distributions

### Shape Parameters

Many probability distributions are not a single distribution, but are in fact a family of distributions. This is due to the distribution having one or more shape parameters.

Shape parameters allow a distribution to take on a variety of shapes, depending on the value of the shape parameter. These distributions are particularly useful in modeling applications since they are flexible enough to model a variety of data sets.

### Example: Weibull Distribution

The Weibull distribution is an example of a distribution that has a shape parameter. The following graph plots the Weibull pdf with the following values for the shape parameter: 0.5, 1.0, 2.0, and 5.0.

The shapes above include an exponential distribution, a right-skewed distribution, and a relatively symmetric distribution.

The Weibull distribution has a relatively simple distributional form. However, the shape parameter allows the Weibull to assume a wide variety of shapes. This combination of simplicity and flexibility in the shape of the Weibull distribution has made it an effective distributional model in reliability applications. This ability to model a wide variety of distributional shapes using a relatively simple distributional form is possible with many other distributional families as well.

### PPCC Plots

The PPCC plot is an effective graphical tool for selecting the member of a distributional family with a single shape parameter that best fits a given set of data.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda363.htm

## Statistics > 1.3.6 Probability Distributions > Location and Scale Parameters (part 1 of 2)

Location and Scale Parameters

### Normal PDF

A probability distribution is characterized by location and scale parameters. Location and scale parameters are typically used in modeling applications.

For example, the following graph is the probability density function for the standard normal distribution, which has the location parameter equal to zero and scale parameter equal to one.

### Location Parameter

The next plot shows the probability density function for a normal distribution with a location parameter of 10 and a scale parameter of 1.

The effect of the location parameter is to translate the graph, relative to the standard normal distribution, 10 units to the right on the horizontal axis. A location parameter of -10 would have shifted the graph 10 units to the left on the horizontal axis.

That is, a location parameter simply shifts the graph left or right on the horizontal axis.

### Scale Parameter

The next plot has a scale parameter of 3 (and a location parameter of zero). The effect of the scale parameter is to stretch out the graph. The maximum y value is approximately 0.13 as opposed 0.4 in the previous graphs. The y value, i.e., the vertical axis value, approaches zero at about (+/-) 9 as opposed to (+/-) 3 with the first graph.

In contrast, the next graph has a scale parameter of 1/3 (=0.333). The effect of this scale parameter is to squeeze the pdf. That is, the maximum y value is approximately 1.2 as opposed to 0.4 and the y value is near zero at (+/-) 1 as opposed to (+/-) 3.

The effect of a scale parameter greater than one is to stretch the pdf. The greater the magnitude, the greater the stretching. The effect of a scale parameter less than one is to compress the pdf. The compressing approaches a spike as the scale parameter goes to zero. A scale parameter of 1 leaves the pdf unchanged (if the scale parameter is 1 to begin with) and non-positive scale parameters are not allowed.

### Location and Scale Together

The following graph shows the effect of both a location and a scale parameter. The plot has been shifted right 10 units and stretched by a factor of 3.

### Standard Form

The standard form of any distribution is the form that has location parameter zero and scale parameter one.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda364.htm

## Statistics > 1.3.6 Probability Distributions > Location and Scale Parameters (part 2 of 2)

It is common in statistical software packages to only compute the standard form of the distribution. There are formulas for converting from the standard form to the form with other location and scale parameters. These formulas are independent of the particular probability distribution.

### Formulas for Location and Scale Based on the Standard Form

The following are the formulas for computing various probability functions based on the standard form of the distribution. The parameter a refers to the location parameter and the parameter b refers to the scale parameter. Shape parameters are not included.

Cumulative Distribution Function

F(x;a,b) = F((x-a)/b;0,1)

Probability Density Function

f(x;a,b) = (1/b)f((x-a)/b;0,1)

Percent Point Function

G(α;a,b) = a + bG(α;0,1)

Hazard Function

h(x;a,b) = (1/b)h((x-a)/b;0,1)

Cumulative Hazard Function

H(x;a,b) = H((x-a)/b;0,1)

Survival Function

S(x;a,b) = S((x-a)/b;0,1)

Inverse Survival Function

Z(α;a,b) = a + bZ(α;0,1)

Random Numbers

Y(a,b) = a + bY(0,1)

### Relationship to Mean and Standard Deviation

For the normal distribution, the location and scale parameters correspond to the mean and standard deviation, respectively. However, this is not necessarily true for other distributions. In fact, it is not true for most distributions.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda364.htm

## Statistics > 1.3.6 Probability Distributions > Estimating the Parameters of a Distribution

Estimating the Parameters of a Distribution

### Model a univariate data set with a probability distribution

One common application of probability distributions is modeling univariate data with a specific probability distribution. This involves the following two steps:

- Determination of the "best-fitting" distribution.

- Estimation of the parameters (shape, location, and scale parameters) for that distribution.

### Various Methods

There are various methods, both numerical and graphical, for estimating the parameters of a probability distribution.

- Method of moments

- Maximum likelihood

- Least squares

- PPCC and probability plots

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda365.htm

## Statistics > 1.3.6 Probability Distributions > Method of Moments

Method of Moments

### Method of Moments

The method of moments equates sample moments to parameter estimates. When moment methods are available, they have the advantage of simplicity. The disadvantage is that they are often not available and they do not have the desirable optimality properties of maximum likelihood and least squares estimators.

The primary use of moment estimates is as starting values for the more precise maximum likelihood and least squares estimates.

Most general purpose statistical software does not include explicit method of moments parameter estimation commands. However, when utilized, the method of moment formulas tend to be straightforward and can be easily implemented in most statistical software programs.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3651.htm

## Statistics > 1.3.6 Probability Distributions > Maximum Likelihood (part 1 of 2)

Maximum Likelihood

### Maximum Likelihood

Maximum likelihood estimation begins with the mathematical expression known as a likelihood function of the sample data. Loosely speaking, the likelihood of a set of data is the probability of obtaining that particular set of data given the chosen probability model. This expression contains the unknown parameters. Those values of the parameter that maximize the sample likelihood are known as the maximum likelihood estimates.

The reliability chapter contains some examples of the likelihood functions for a few of the commonly used distributions in reliability analysis.

### Advantages

The advantages of this method are:

- Maximum likelihood provides a consistent approach to parameter estimation problems. This means that maximum likelihood estimates can be developed for a large variety of estimation situations. For example, they can be applied in reliability analysis to censored data under various censoring models.

- Maximum likelihood methods have desirable mathematical and optimality properties. Specifically,

- They become minimum variance unbiased estimators as the sample size increases. By unbiased, we mean that if we take (a very large number of) random samples with replacement from a population, the average value of the parameter estimates will be theoretically exactly equal to the population value. By minimum variance, we mean that the estimator has the smallest variance, and thus the narrowest confidence interval, of all estimators of that type.

- They have approximate normal distributions and approximate sample variances that can be used to generate confidence bounds and hypothesis tests for the parameters.

- Several popular statistical software packages provide excellent algorithms for maximum likelihood estimates for many of the commonly used distributions. This helps mitigate the computational complexity of maximum likelihood estimation.

### Disadvantages

The disadvantages of this method are:

- The likelihood equations need to be specifically worked out for a given distribution and estimation problem. The mathematics is often non-trivial, particularly if confidence intervals for the parameters are desired.

- The numerical estimation is usually non-trivial. Except for a few cases where the maximum likelihood formulas are in fact simple, it is generally best to rely on high quality statistical software to obtain maximum likelihood estimates. Fortunately, high quality maximum likelihood software is becoming increasingly common.

- Maximum likelihood estimates can be heavily biased for small samples. The optimality properties may not apply for small samples.

- Maximum likelihood can be sensitive to the choice of starting values.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3652.htm

## Statistics > 1.3.6 Probability Distributions > Maximum Likelihood (part 2 of 2)

Most general purpose statistical software programs support maximum likelihood estimation (MLE) in some form. MLE estimation can be supported in two ways.

- A software program may provide a generic function minimization (or equivalently, maximization) capability. This is also referred to as function optimization. Maximum likelihood estimation is essentially a function optimization problem.

- This type of capability is particularly common in mathematical software programs.

- A software program may provide MLE computations for a specific problem. For example, it may generate ML estimates for the parameters of a Weibull distribution.

- Statistical software programs will often provide ML estimates for many specific problems even when they do not support general function optimization.

The advantage of function minimization software is that it can be applied to many different MLE problems. The drawback is that you have to specify the maximum likelihood equations to the software. As the functions can be non-trivial, there is potential for error in entering the equations.

The advantage of the specific MLE procedures is that greater efficiency and better numerical stability can often be obtained by taking advantage of the properties of the specific estimation problem. The specific methods often return explicit confidence intervals. In addition, you do not have to know or specify the likelihood equations to the software. The disadvantage is that each MLE problem must be specifically coded.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3652.htm

## Statistics > 1.3.6 Probability Distributions > Least Squares

Least Squares

### Least Squares

Non-linear least squares provides an alternative to maximum likelihood.

### Advantages

The advantages of this method are:

- Non-linear least squares software may be available in many statistical software packages that do not support maximum likelihood estimates.

- It can be applied more generally than maximum likelihood. That is, if your software provides non-linear fitting and it has the ability to specify the probability function you are interested in, then you can generate least squares estimates for that distribution. This will allow you to obtain reasonable estimates for distributions even if the software does not provide maximum likelihood estimates.

### Disadvantages

The disadvantages of this method are:

- It is not readily applicable to censored data.

- It is generally considered to have less desirable optimality properties than maximum likelihood.

- It can be quite sensitive to the choice of starting values.

Non-linear least squares fitting is available in many general purpose statistical software programs.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3653.htm

## Statistics > 1.3.6 Probability Distributions > PPCC and Probability Plots

PPCC and Probability Plots

### PPCC and Probability Plots

The PPCC plot can be used to estimate the shape parameter of a distribution with a single shape parameter. After finding the best value of the shape parameter, the probability plot can be used to estimate the location and scale parameters of a probability distribution.

### Advantages

The advantages of this method are:

- It is based on two well-understood concepts.

- The linearity (i.e., straightness) of the probability plot is a good measure of the adequacy of the distributional fit.

- The correlation coefficient between the points on the probability plot is a good measure of the linearity of the probability plot.

- It is an easy technique to implement for a wide variety of distributions with a single shape parameter. The basic requirement is to be able to compute the percent point function, which is needed in the computation of both the probability plot and the PPCC plot.

- The PPCC plot provides insight into the sensitivity of the shape parameter. That is, if the PPCC plot is relatively flat in the neighborhood of the optimal value of the shape parameter, this is a strong indication that the fitted model will not be sensitive to small deviations, or even large deviations in some cases, in the value of the shape parameter.

- The maximum correlation value provides a method for comparing across distributions as well as identifying the best value of the shape parameter for a given distribution. For example, we could use the PPCC and probability fits for the Weibull, lognormal, and possibly several other distributions. Comparing the maximum correlation coefficient achieved for each distribution can help in selecting which is the best distribution to use.

### Disadvantages

The disadvantages of this method are:

- It is limited to distributions with a single shape parameter.

- PPCC plots are not widely available in statistical software packages other than Dataplot (Dataplot provides PPCC plots for 40+ distributions). Probability plots are generally available. However, many statistical software packages only provide them for a limited number of distributions.

- Significance levels for the correlation coefficient (i.e., if the maximum correlation value is above a given value, then the distribution provides an adequate fit for the data with a given confidence level) have only been worked out for a limited number of distributions.

### Other Graphical Methods

For reliability applications, the hazard plot and the Weibull plot are alternative graphical methods that are commonly used to estimate parameters.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3654.htm

## Statistics > 1.3.6 Probability Distributions > Gallery of Distributions

Gallery of Distributions

### Gallery of Common Distributions

Detailed information on a few of the most common distributions is available below. There are a large number of distributions used in statistical applications. It is beyond the scope of this Handbook to discuss more than a few of these. Two excellent sources for additional detailed information on a large array of distributions are Johnson, Kotz, and Balakrishnan and Evans, Hastings, and Peacock.

Equations for the probability functions are given for the standard form of the distribution. Formulas exist for defining the functions with location and scale parameters in terms of the standard form of the distribution.

The sections on parameter estimation are restricted to the method of moments and maximum likelihood. This is because the least squares and PPCC and probability plot estimation procedures are generic. The maximum likelihood equations are not listed if they involve solving simultaneous equations. This is because these methods require sophisticated computer software to solve. Except where the maximum likelihood estimates are trivial, you should depend on a statistical software program to compute them. References are given for those who are interested.

Be aware that different sources may give formulas that are different from those shown here. In some cases, these are simply mathematically equivalent formulations. In other cases, a different parameterization may be used.

### Continuous Distributions

Normal Distribution

Uniform Distribution

Cauchy Distribution

t Distribution

F Distribution

Chi-Square Distribution

Exponential Distribution

Weibull Distribution

Lognormal Distribution

Birnbaum-Saunders (Fatigue Life) Distribution

Gamma Distribution

Double Exponential Distribution

Power Normal Distribution

Power Lognormal Distribution

Tukey-Lambda Distribution

Extreme Value Type I Distribution

Beta Distribution

### Discrete Distributions

Binomial Distribution

Poisson Distribution

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda366.htm

## Statistics > 1.3.6 Probability Distributions > Normal Distribution (part 1 of 2)

Normal Distribution

### Probability Density Function

The general formula for the probability density function of the normal distribution is

f(x) = (e^(-(x - μ)^2/(2σ^2)))/(σ√(2π))

where μ is the location parameter and σ is the scale parameter. The case where μ = 0 and σ = 1 is called the standard normal distribution. The equation for the standard normal distribution is

f(x) = (e^(-x^2/2))/√(2π)

Since the general form of probability functions can be expressed in terms of the standard distribution, all subsequent formulas in this section are given for the standard form of the function.

The following is the plot of the standard normal probability density function.

### Cumulative Distribution Function

The formula for the cumulative distribution function of the standard normal distribution is

F(x) = ∫_(-∞)^x (e^(-x^2/2))/√(2π)

Note that this integral does not exist in a simple closed formula. It is computed numerically.

The following is the plot of the normal cumulative distribution function.

### Percent Point Function

The formula for the percent point function of the normal distribution does not exist in a simple closed formula. It is computed numerically.

The following is the plot of the normal percent point function.

### Hazard Function

The formula for the hazard function of the normal distribution is

h(x) = (φ(x))/(Φ(-x))

where Φ is the cumulative distribution function of the standard normal distribution and φ is the probability density function of the standard normal distribution.

The following is the plot of the normal hazard function.

### Cumulative Hazard Function

The normal cumulative hazard function can be computed from the normal cumulative distribution function.

The following is the plot of the normal cumulative hazard function.

### Survival Function

The normal survival function can be computed from the normal cumulative distribution function.

The following is the plot of the normal survival function.

### Inverse Survival Function

The normal inverse survival function can be computed from the normal percent point function.

The following is the plot of the normal inverse survival function.

### Common Statistics

Mean

The location parameter μ.

Median

The location parameter μ.

Mode

The location parameter μ.

Range

-∞ to ∞.

Standard Deviation

The scale parameter σ.

Coefficient of Variation

σ/μ | Skewness | 0 | Kurtosis | 3

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3661.htm

## Statistics > 1.3.6 Probability Distributions > Normal Distribution (part 2 of 2)

### Parameter Estimation

The location and scale parameters of the normal distribution can be estimated with the sample mean and sample standard deviation, respectively.

### Comments

For both theoretical and practical reasons, the normal distribution is probably the most important distribution in statistics. For example,

- Many classical statistical tests are based on the assumption that the data follow a normal distribution. This assumption should be tested before applying these tests.

- In modeling applications, such as linear and non-linear regression, the error term is often assumed to follow a normal distribution with fixed location and scale.

- The normal distribution is used to find significance levels in many hypothesis tests and confidence intervals.

### Theroretical Justification - Central Limit Theorem

The normal distribution is widely used. Part of the appeal is that it is well behaved and mathematically tractable. However, the central limit theorem provides a theoretical basis for why it has wide applicability.

The central limit theorem basically states that as the sample size (N) becomes large, the following occur:

- The sampling distribution of the mean becomes approximately normal regardless of the distribution of the original variable.

- The sampling distribution of the mean is centered at the population mean, μ, of the original variable. In addition, the standard deviation of the sampling distribution of the mean approaches σ / √(N).

Most general purpose statistical software programs support at least some of the probability functions for the normal distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3661.htm

## Statistics > 1.3.6 Probability Distributions > Uniform Distribution (part 1 of 2)

Uniform Distribution

### Probability Density Function

The general formula for the probability density function of the uniform distribution is

f(x) = 1/(B - A) for A ≤ x ≤ B

where A is the location parameter and (B - A) is the scale parameter. The case where A = 0 and B = 1 is called the standard uniform distribution. The equation for the standard uniform distribution is

f(x) = 1 for 0 ≤ x ≤ 1

Since the general form of probability functions can be expressed in terms of the standard distribution, all subsequent formulas in this section are given for the standard form of the function.

The following is the plot of the uniform probability density function.

### Cumulative Distribution Function

The formula for the cumulative distribution function of the uniform distribution is

F(x) = x for 0 ≤ x ≤ 1

The following is the plot of the uniform cumulative distribution function.

### Percent Point Function

The formula for the percent point function of the uniform distribution is

G(p) = p for 0 ≤ p ≤ 1

The following is the plot of the uniform percent point function.

### Hazard Function

The formula for the hazard function of the uniform distribution is

h(x) = 1/(1 - x) for 0 ≤ x < 1

The following is the plot of the uniform hazard function.

### Cumulative Hazard Function

The formula for the cumulative hazard function of the uniform distribution is

H(x) = -ln(1 - x) for 0 ≤ x < 1

The following is the plot of the uniform cumulative hazard function.

### Survival Function

The formula for the uniform survival function is

S(x) = 1 - x for 0 ≤ x ≤ 1

The following is the plot of the uniform survival function.

### Inverse Survival Function

The formula for the uniform inverse survival function is

Z(p) = 1 - p for 0 ≤ p ≤ 1

The following is the plot of the uniform inverse survival function.

### Common Statistics

Mean | (A + B)/2 | Median | (A + B)/2 | Range | B - A

Standard Deviation

√(((B - A)^2)/12)

Coefficient of Variation

((B - A))/(√(3)(B + A))

Skewness | 0 | Kurtosis | 9/5

### Parameter Estimation

The method of moments estimators for A and B are

Â = x̄ - √(3)s B̂ = x̄ + √(3)s

The maximum likelihood estimators are usually given in terms of the parameters a and h where

A = a - h B = a + h

The maximum likelihood estimators for a and h are

â = midrange (Y_1, Y_2,..., Y_n) ĥ = 0.5[ range (Y_1, Y_2,..., Y_n)]

This gives the following maximum likelihood estimators for A and B

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3662.htm

## Statistics > 1.3.6 Probability Distributions > Uniform Distribution (part 2 of 2)

Â = midrange (Y_1, Y_2,..., Y_n) - 0.5[ range (Y_1, Y_2,..., Y_n)] = Y_1 B̂ = midrange (Y_1, Y_2,..., Y_n) + 0.5[ range (Y_1, Y_2,..., Y_n)] = Y_n

### Comments

The uniform distribution defines equal probability over a given range for a continuous distribution. For this reason, it is important as a reference distribution.

One of the most important applications of the uniform distribution is in the generation of random numbers. That is, almost all random number generators generate random numbers on the (0,1) interval. For other distributions, some transformation is applied to the uniform random numbers.

Most general purpose statistical software programs support at least some of the probability functions for the uniform distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3662.htm

## Statistics > 1.3.6 Probability Distributions > Cauchy Distribution (part 1 of 2)

Cauchy Distribution

### Probability Density Function

The general formula for the probability density function of the Cauchy distribution is

f(x) = 1/(sπ(1 + ((x - t)/s)^2))

where t is the location parameter and s is the scale parameter. The case where t = 0 and s = 1 is called the standard Cauchy distribution. The equation for the standard Cauchy distribution reduces to

f(x) = 1/(π(1 + x^2))

Since the general form of probability functions can be expressed in terms of the standard distribution, all subsequent formulas in this section are given for the standard form of the function.

The following is the plot of the standard Cauchy probability density function.

### Cumulative Distribution Function

The formula for the cumulative distribution function for the Cauchy distribution is

F(x) = 0.5 + (arctan (x))/π

The following is the plot of the Cauchy cumulative distribution function.

### Percent Point Function

The formula for the percent point function of the Cauchy distribution is

G(p) = - cot (π p)

The following is the plot of the Cauchy percent point function.

### Hazard Function

The formula for the Cauchy hazard function is

h(x) = 1/((1 + x^2)(0.5 π - arctan x))

The following is the plot of the Cauchy hazard function.

### Cumulative Hazard Function

The formula for the Cauchy cumulative hazard function is

H(x) = - ln (0.5 - (arctan x)/π)

The following is the plot of the Cauchy cumulative hazard function.

### Survival Function

The formula for the Cauchy survival function is

S(x) = 0.5 - (arctan (x))/π

The following is the plot of the Cauchy survival function.

### Inverse Survival Function

The formula for the Cauchy inverse survival function is

Z(p) = - cot (π (1 - p))

The following is the plot of the Cauchy inverse survival function.

### Common Statistics

Mean

The mean is undefined.

Median

The location parameter t.

Mode

The location parameter t.

Range

-∞ to ∞

Standard Deviation

The standard deviation is undefined.

Coefficient of Variation

The coefficient of variation is undefined.

Skewness

The skewness is 0.

Kurtosis

The kurtosis is undefined.

### Parameter Estimation

The likelihood functions for the Cauchy maximum likelihood estimates are given in chapter 16 of Johnson, Kotz, and Balakrishnan. These equations typically must be solved numerically on a computer.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3663.htm

## Statistics > 1.3.6 Probability Distributions > Cauchy Distribution (part 2 of 2)

### Comments

The Cauchy distribution is important as an example of a pathological case. Cauchy distributions look similar to a normal distribution. However, they have much heavier tails. When studying hypothesis tests that assume normality, seeing how the tests perform on data from a Cauchy distribution is a good indicator of how sensitive the tests are to heavy-tail departures from normality. Likewise, it is a good check for robust techniques that are designed to work well under a wide variety of distributional assumptions.

The mean and standard deviation of the Cauchy distribution are undefined. The practical meaning of this is that collecting 1,000 data points gives no more accurate an estimate of the mean and standard deviation than does a single point.

Many general purpose statistical software programs support at least some of the probability functions for the Cauchy distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3663.htm
