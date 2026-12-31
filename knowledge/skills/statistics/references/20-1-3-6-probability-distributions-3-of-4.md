<!-- membrick-skill-reference -->
# 1.3.6 Probability Distributions (3 of 4)

## Statistics > 1.3.6 Probability Distributions > Power Lognormal Distribution (part 1 of 2)

Power Lognormal Distribution

### Probability Density Function

The formula for the probability density function of the standard form of the power lognormal distribution is

f(x; p,σ) = (p/xσ)φ((log x)/σ) (Φ((- log x)/σ))^(p - 1) x, p, σ > 0

where p (also referred to as the power parameter) and σ are the shape parameters, Φ is the cumulative distribution function of the standard normal distribution, and φ is the probability density function of the standard normal distribution.

As with other probability distributions, the power lognormal distribution can be transformed with a location parameter, μ, and a scale parameter, B. We omit the equation for the general form of the power lognormal distribution. Since the general form of probability functions can be expressed in terms of the standard distribution, all subsequent formulas in this section are given for the standard form of the function.

The following is the plot of the power lognormal probability density function with four values of p and σ set to 1.

### Cumulative Distribution Function

The formula for the cumulative distribution function of the power lognormal distribution is

F(x; p,σ) = 1 - (Φ((- log x)/σ))^p x, p, σ > 0

where Φ is the cumulative distribution function of the standard normal distribution.

The following is the plot of the power lognormal cumulative distribution function with the same values of p as the pdf plots above.

### Percent Point Function

The formula for the percent point function of the power lognormal distribution is

G(f; p,σ) = exp (Φ^-1(1 - (1 - f)^(1/p))σ) 0 0

where φ^-1 is the percent point function of the standard normal distribution.

The following is the plot of the power lognormal percent point function with the same values of p as the pdf plots above.

### Hazard Function

The formula for the hazard function of the power lognormal distribution is

h(x,p,σ) = (p(1/xσ)φ((log x)/() σ))/(Φ((- log x)/σ)) x, p, σ > 0

where Φ is the cumulative distribution function of the standard normal distribution, and φ is the probability density function of the standard normal distribution.

Note that this is simply a multiple (p) of the lognormal hazard function.

The following is the plot of the power lognormal hazard function with the same values of p as the pdf plots above.

### Cumulative Hazard Function

The formula for the cumulative hazard function of the power lognormal distribution is

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda366e.htm

## Statistics > 1.3.6 Probability Distributions > Power Lognormal Distribution (part 2 of 2)

H(x; p,σ) = - log ((Φ((- log x)/σ))^p) x, p, σ > 0

The following is the plot of the power lognormal cumulative hazard function with the same values of p as the pdf plots above.

### Survival Function

The formula for the survival function of the power lognormal distribution is

S(x; p,σ) = (Φ((- log x)/σ))^p x, p, σ > 0

The following is the plot of the power lognormal survival function with the same values of p as the pdf plots above.

### Inverse Survival Function

The formula for the inverse survival function of the power lognormal distribution is

Z(f; p,σ) = exp (Φ^-1(1 - f^(1/p))σ) 0 0

The following is the plot of the power lognormal inverse survival function with the same values of p as the pdf plots above.

### Common Statistics

The statistics for the power lognormal distribution are complicated and require tables. Nelson discusses the mean, median, mode, and standard deviation of the power lognormal distribution and provides references to the appropriate tables.

### Parameter Estimation

Nelson discusses maximum likelihood estimation for the power lognormal distribution. These estimates need to be performed with computer software. Software for maximum likelihood estimation of the parameters of the power lognormal distribution is not as readily available as for other reliability distributions such as the exponential, Weibull, and lognormal.

Most general purpose statistical software programs do not support the probability functions for the power lognormal distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda366e.htm

## Statistics > 1.3.6 Probability Distributions > Tukey-Lambda Distribution (part 1 of 2)

Tukey-Lambda Distribution

### Probability Density Function

The Tukey-Lambda density function does not have a simple, closed form. It is computed numerically.

The Tukey-Lambda distribution has the shape parameter λ. As with other probability distributions, the Tukey-Lambda distribution can be transformed with a location parameter, μ, and a scale parameter, σ. Since the general form of probability functions can be expressed in terms of the standard distribution, all subsequent formulas in this section are given for the standard form of the function.

The following is the plot of the Tukey-Lambda probability density function for four values of λ.

### Cumulative Distribution Function

The Tukey-Lambda distribution does not have a simple, closed form. It is computed numerically.

The following is the plot of the Tukey-Lambda cumulative distribution function with the same values of λ as the pdf plots above.

### Percent Point Function

The formula for the percent point function of the standard form of the Tukey-Lambda distribution is

G(p; λ) = (p^λ - (1 - p)^λ)/λ

The following is the plot of the Tukey-Lambda percent point function with the same values of λ as the pdf plots above.

### Other Probability Functions

The Tukey-Lambda distribution is typically used to identify an appropriate distribution (see the comments below) and not used in statistical models directly. For this reason, we omit the formulas, and plots for the hazard, cumulative hazard, survival, and inverse survival functions. We also omit the common statistics and parameter estimation sections.

### Comments

The Tukey-Lambda distribution is actually a family of distributions that can approximate a number of common distributions. For example,

λ = -1

approximately Cauchy

λ = 0

exactly logistic

λ = 0.14

approximately normal

λ = 0.5

U-shaped

λ = 1

exactly uniform (from -1 to +1)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda366f.htm

## Statistics > 1.3.6 Probability Distributions > Tukey-Lambda Distribution (part 2 of 2)

The most common use of this distribution is to generate a Tukey-Lambda PPCC plot of a data set. Based on the ppcc plot, an appropriate model for the data is suggested. For example, if the maximum correlation occurs for a value of λ at or near 0.14, then the data can be modeled with a normal distribution. Values of λ less than this imply a heavy-tailed distribution (with -1 approximating a Cauchy). That is, as the optimal value of λ goes from 0.14 to -1, increasingly heavy tails are implied. Similarly, as the optimal value of λ becomes greater than 0.14, shorter tails are implied.

As the Tukey-Lambda distribution is a symmetric distribution, the use of the Tukey-Lambda PPCC plot to determine a reasonable distribution to model the data only applies to symmetric distributions. A histogram of the data should provide evidence as to whether the data can be reasonably modeled with a symmetric distribution.

Most general purpose statistical software programs do not support the probability functions for the Tukey-Lambda distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda366f.htm

## Statistics > 1.3.6 Probability Distributions > Extreme Value Type I Distribution (part 1 of 2)

Extreme Value Type I Distribution

### Probability Density Function

The extreme value type I distribution has two forms. One is based on the smallest extreme and the other is based on the largest extreme. We call these the minimum and maximum cases, respectively. Formulas and plots for both cases are given. The extreme value type I distribution is also referred to as the Gumbel distribution.

The general formula for the probability density function of the Gumbel (minimum) distribution is

f(x) = 1/β e^((x - μ)/β) e^(-e^((x - μ)/() β))

where μ is the location parameter and β is the scale parameter. The case where μ = 0 and β = 1 is called the standard Gumbel distribution. The equation for the standard Gumbel distribution (minimum) reduces to

f(x) = e^x e^(-e^x)

The following is the plot of the Gumbel probability density function for the minimum case.

The general formula for the probability density function of the Gumbel (maximum) distribution is

f(x) = 1/β e^(-(x - μ)/β) e^(-e^(-(x - μ)/() β))

where μ is the location parameter and β is the scale parameter. The case where μ = 0 and β = 1 is called the standard Gumbel distribution. The equation for the standard Gumbel distribution (maximum) reduces to

f(x) = e^-x e^(-e^-x)

The following is the plot of the Gumbel probability density function for the maximum case.

Since the general form of probability functions can be expressed in terms of the standard distribution, all subsequent formulas in this section are given for the standard form of the function.

### Cumulative Distribution Function

The formula for the cumulative distribution function of the Gumbel distribution (minimum) is

F(x) = 1 - e^(-e^x)

The following is the plot of the Gumbel cumulative distribution function for the minimum case.

The formula for the cumulative distribution function of the Gumbel distribution (maximum) is

F(x) = e^(-e^-x)

The following is the plot of the Gumbel cumulative distribution function for the maximum case.

### Percent Point Function

The formula for the percent point function of the Gumbel distribution (minimum) is

G(p) = ln (ln (1/(1 - p)))

The following is the plot of the Gumbel percent point function for the minimum case.

The formula for the percent point function of the Gumbel distribution (maximum) is

G(p) = - ln (ln (1/p))

The following is the plot of the Gumbel percent point function for the maximum case.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda366g.htm

## Statistics > 1.3.6 Probability Distributions > Extreme Value Type I Distribution (part 2 of 2)

### Hazard Function

The formula for the hazard function of the Gumbel distribution (minimum) is

h(x) = e^x

The following is the plot of the Gumbel hazard function for the minimum case.

The formula for the hazard function of the Gumbel distribution (maximum) is

h(x) = (e^-x)/(e^(e^-x) - 1)

The following is the plot of the Gumbel hazard function for the maximum case.

### Cumulative Hazard Function

The formula for the cumulative hazard function of the Gumbel distribution (minimum) is

H(x) = e^x

The following is the plot of the Gumbel cumulative hazard function for the minimum case.

The formula for the cumulative hazard function of the Gumbel distribution (maximum) is

H(x) = - ln (1 - e^(-e^-x))

The following is the plot of the Gumbel cumulative hazard function for the maximum case.

### Survival Function

The formula for the survival function of the Gumbel distribution (minimum) is

S(x) = e^(-e^x)

The following is the plot of the Gumbel survival function for the minimum case.

The formula for the survival function of the Gumbel distribution (maximum) is

S(x) = 1 - e^(-e^-x)

The following is the plot of the Gumbel survival function for the maximum case.

### Inverse Survival Function

The formula for the inverse survival function of the Gumbel distribution (minimum) is

Z(p) = ln (ln (1/p))

The following is the plot of the Gumbel inverse survival function for the minimum case.

The formula for the inverse survival function of the Gumbel distribution (maximum) is

Z(p) = - ln (ln (1/(1 - p)))

The following is the plot of the Gumbel inverse survival function for the maximum case.

### Common Statistics

The formulas below are for the maximum order statistic case.

Mean

μ + 0.5772β

The constant 0.5772 is Euler's number.

Median

μ - β ln (ln (2))

Mode | μ | Range | -∞ to ∞

Standard Deviation

βπ/√(6) | Skewness | 1.13955 | Kurtosis | 5.4

Coefficient of Variation

βπ/(√(6)(μ + 0.5772β))

### Parameter Estimation

The method of moments estimators of the Gumbel (maximum) distribution are

β̃ = (s√(6))/π

μ̃ = X̄ - 0.5772 β̃ = X̄ - 0.45006 s

where X̄ and s are the sample mean and standard deviation, respectively.

The method of moments estimators of the Gumbel (minimum) distribution are

β̃ = (s√(6))/π

μ̃ = X̄ + 0.5772 β̃ = X̄ + 0.45006 s

The maximum likelihood estimates for the maximum case are the solution to the following simultaneous equations

x̄ - (Σ_(i = 1)^nx_i exp (-x_i/β̂))/() Σ_(i = 1)^n exp (-x_i/β̂) - β̂ = 0

-β̂ log (1/n Σ_(i = 1)^n exp (-x_i/β̂)) - μ̂ = 0

For the minimum case, replace -x_i with x_i in the above equations.

These equations need to be solved numerically and this is typically accomplished by using statistical software packages.

Some general purpose statistical software programs support at least some of the probability functions for the extreme value type I distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda366g.htm

## Statistics > 1.3.6 Probability Distributions > Beta Distribution (part 1 of 2)

Beta Distribution

### Probability Density Function

The general formula for the probability density function of the beta distribution is

f(x) = ((x - a)^(p - 1)(b - x)^(q - 1))/(B(p,q) (b - a)^(p + q - 1)) a ≤ x ≤ b; p, q > 0

where p and q are the shape parameters, a and b are the lower and upper bounds, respectively, of the distribution, and B(p,q) is the beta function. The beta function has the formula

B(α,β) = ∫_0^1 t^(α - 1)(1 - t)^(β - 1) dt

The case where a = 0 and b = 1 is called the standard beta distribution. The equation for the standard beta distribution is

f(x) = (x^(p - 1)(1 - x)^(q - 1))/(B(p,q)) 0 ≤ x ≤ 1; p, q > 0

Typically we define the general form of a distribution in terms of location and scale parameters. The beta is different in that we define the general distribution in terms of the lower and upper bounds. However, the location and scale parameters can be defined in terms of the lower and upper limits as follows:

location = a scale = b - a

Since the general form of probability functions can be expressed in terms of the standard distribution, all subsequent formulas in this section are given for the standard form of the function.

The following is the plot of the beta probability density function for four different values of the shape parameters.

### Cumulative Distribution Function

The formula for the cumulative distribution function of the beta distribution is also called the incomplete beta function ratio (commonly denoted by I_x) and is defined as

F(x) = I_x(p,q) = (∫_0^xt^(p - 1)(1 - t)^(q - 1) dt)/(B(p,q)) 0 ≤ x ≤ 1; p, q > 0

where B is the beta function defined above.

The following is the plot of the beta cumulative distribution function with the same values of the shape parameters as the pdf plots above.

### Percent Point Function

The formula for the percent point function of the beta distribution does not exist in a simple closed form. It is computed numerically.

The following is the plot of the beta percent point function with the same values of the shape parameters as the pdf plots above.

### Other Probability Functions

Since the beta distribution is not typically used for reliability applications, we omit the formulas and plots for the hazard, cumulative hazard, survival, and inverse survival probability functions.

### Common Statistics

The formulas below are for the case where the lower limit is zero and the upper limit is one.

Mean

p/(p + q)

Mode

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda366h.htm

## Statistics > 1.3.6 Probability Distributions > Beta Distribution (part 2 of 2)

(p - 1)/(p + q - 2) p, q > 1

Range

0 to 1

Standard Deviation

√(pq/((p + q)^2(p + q + 1)))

Coefficient of Variation

√(q/(p(p + q + 1)))

Skewness

(2(q - p)√(p + q + 1))/((p + q + 2)√(pq))

### Parameter Estimation

First consider the case where a and b are assumed to be known. For this case, the method of moments estimates are

p = x̄((x̄(1 - x̄))/(s^2) - 1)

q = (1 - x̄)((x̄(1 - x̄))/(s^2) - 1)

where x̄ is the sample mean and s^2 is the sample variance. If a and b are not 0 and 1, respectively, then replace x̄ with (x̄ - a)/(b - a) and s^2 with (s^2)/((b - a)^2) in the above equations.

For the case when a and b are known, the maximum likelihood estimates can be obtained by solving the following set of equations

ψ(p̂) - ψ(p̂ + q̂) = 1/n Σ_(i = 1)^n log ((Y_i - a)/(b - a))

ψ(q̂) - ψ(p̂ + q̂) = 1/n Σ_(i = 1)^n log ((b - Y_i)/(b - a))

Maximum likelihood estimation for the case when a and b are not known can sometimes be problematic. Chapter 14 of Bury discusses both moment and maximum likelihood estimation for this case.

Most general purpose statistical software programs support at least some of the probability functions for the beta distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda366h.htm

## Statistics > 1.3.6 Probability Distributions > Binomial Distribution

Binomial Distribution

### Probability Mass Function

The binomial distribution is used when there are exactly two mutually exclusive outcomes of a trial. These outcomes are appropriately labeled "success" and "failure". The binomial distribution is used to obtain the probability of observing x successes in N trials, with the probability of success on a single trial denoted by p. The binomial distribution assumes that p is fixed for all trials.

The formula for the binomial probability mass function is

P(x; p,n) = (n; x) (p)^x(1 - p)^((n - x)) for $x = 0, 1, 2, \cdots, n$

where

(n; x) = (n!)/() x!(n - x)!

The following is the plot of the binomial probability density function for four values of p and n = 100.

### Cumulative Distribution Function

The formula for the binomial cumulative probability function is

F(x; p,n) = Σ_(i = 0)^x(n; i) (p)^i(1 - p)^((n - i))

The following is the plot of the binomial cumulative distribution function with the same values of p as the pdf plots above.

### Percent Point Function

The binomial percent point function does not exist in simple closed form. It is computed numerically. Note that because this is a discrete distribution that is only defined for integer values of x, the percent point function is not smooth in the way the percent point function typically is for a continuous distribution.

The following is the plot of the binomial percent point function with the same values of p as the pdf plots above.

### Common Statistics

Mean

np

Mode

p(n + 1) - 1 ≤ x ≤ p(n + 1)

Range

0 to n

Standard Deviation

√(np(1 - p))

Coefficient of Variation

√(((1 - p))/np)

Skewness

((1 - 2p))/(√(np(1 - p)))

Kurtosis

3 - 6/n + 1/(np(1 - p))

### Comments

The binomial distribution is probably the most commonly used discrete distribution.

### Parameter Estimation

The maximum likelihood estimator of p (for fixed n) is

p̃ = x/n

Most general purpose statistical software programs support at least some of the probability functions for the binomial distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm

## Statistics > 1.3.6 Probability Distributions > Poisson Distribution

Poisson Distribution

### Probability Mass Function

The Poisson distribution is used to model the number of events occurring within a given time interval.

The formula for the Poisson probability mass function is

p(x; λ) = (e^-λλ^x)/(x!) for x = 0, 1, 2,...

λ is the shape parameter which indicates the average number of events in the given time interval.

The following is the plot of the Poisson probability density function for four values of λ.

### Cumulative Distribution Function

The formula for the Poisson cumulative probability function is

F(x; λ) = Σ_(i = 0)^x (e^-λλ^i)/(i!)

The following is the plot of the Poisson cumulative distribution function with the same values of λ as the pdf plots above.

### Percent Point Function

The Poisson percent point function does not exist in simple closed form. It is computed numerically. Note that because this is a discrete distribution that is only defined for integer values of x, the percent point function is not smooth in the way the percent point function typically is for a continuous distribution.

The following is the plot of the Poisson percent point function with the same values of λ as the pdf plots above.

### Common Statistics

Mean

λ

Mode

For non-integer λ, it is the largest integer less than λ. For integer λ, x = λ and x = λ - 1 are both the mode.

Range

0 to ∞

Standard Deviation

√(λ)

Coefficient of Variation

1/√(λ) | Skewness | 1/√(λ) | Kurtosis | 3 + 1/λ

### Parameter Estimation

The maximum likelihood estimator of λ is

λ̃ = X̄

where X̄ is the sample mean.

Most general purpose statistical software programs support at least some of the probability functions for the Poisson distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda366j.htm

## Statistics > 1.3.6 Probability Distributions > Tables for Probability Distributions

Tables for Probability Distributions

### Tables

Several commonly used tables for probability distributions can be referenced below.

The values from these tables can also be obtained from most general purpose statistical software programs. Most introductory statistics textbooks (e.g., Snedecor and Cochran) contain more extensive tables than are included here. These tables are included for convenience.

- Cumulative distribution function for the standard normal distribution

- Upper critical values of Student's t-distribution with degrees of freedom

- Upper critical values of the F-distribution with ν_1 and ν_2 degrees of freedom

- Upper critical values of the chi-square distribution with ν degrees of freedom

- Critical values of t^* distribution for testing the output of a linear calibration line at 3 points

- Upper critical values of the normal PPCC distribution

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda367.htm

## Statistics > 1.3.6 Probability Distributions > Cumulative Distribution Function of the Standard Normal Distribution (part 1 of 2)

Cumulative Distribution Function of the Standard Normal Distribution

### How to Use This Table

The table below contains the area under the standard normal curve from 0 to z. This can be used to compute the cumulative distribution function values for the standard normal distribution.

The table utilizes the symmetry of the normal distribution, so what in fact is given is

P[0 ≤ x ≤ |a|]

where a is the value of interest. This is demonstrated in the graph below for a = 0.5. The shaded area of the curve represents the probability that x is between 0 and a.

This can be clarified by a few simple examples.

- What is the probability that x is less than or equal to 1.53? Look for 1.5 in the X column, go right to the 0.03 column to find the value 0.43699. Now add 0.5 (for the probability less than zero) to obtain the final result of 0.93699.

- What is the probability that x is less than or equal to -1.53? For negative values, use the relationship

- P[x ≤ a] = 1 - P[x ≤ |a|] for $x < 0$

- From the first example, this gives 1 - 0.93699 = 0.06301.

- What is the probability that x is between -1 and 0.5? Look up the values for 0.5 (0.5 + 0.19146 = 0.69146) and -1 (1 - (0.5 + 0.34134) = 0.15866). Then subtract the results (0.69146 - 0.15866) to obtain the result 0.5328.

To use this table with a non-standard normal distribution (either the location parameter is not 0 or the scale parameter is not 1), standardize your value by subtracting the mean and dividing the result by the standard deviation. Then look up the value for this standardized value.

A few particularly important numbers derived from the table below, specifically numbers that are commonly used in significance tests, are summarized in the following table:

p | 0.001 | 0.005 | 0.010 | 0.025 | 0.050 | 0.100 | Z_p | -3.090 | -2.576 | -2.326 | -1.960 | -1.645 | -1.282 | p | 0.999 | 0.995 | 0.990 | 0.975 | 0.950 | 0.900 | Z_p | +3.090 | +2.576 | +2.326 | +1.960 | +1.645 | +1.282

These are critical values for the normal distribution.

```
                           Area under the Normal Curve from 0 to X
```

```
X       0.00    0.01    0.02    0.03    0.04    0.05    0.06    0.07    0.08    0.09
```

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3671.htm

## Statistics > 1.3.6 Probability Distributions > Cumulative Distribution Function of the Standard Normal Distribution (part 2 of 2)

```
0.0     0.00000 0.00399 0.00798 0.01197 0.01595 0.01994 0.02392 0.02790 0.03188 0.03586
0.1     0.03983 0.04380 0.04776 0.05172 0.05567 0.05962 0.06356 0.06749 0.07142 0.07535
0.2     0.07926 0.08317 0.08706 0.09095 0.09483 0.09871 0.10257 0.10642 0.11026 0.11409
0.3     0.11791 0.12172 0.12552 0.12930 0.13307 0.13683 0.14058 0.14431 0.14803 0.15173
0.4     0.15542 0.15910 0.16276 0.16640 0.17003 0.17364 0.17724 0.18082 0.18439 0.18793
0.5     0.19146 0.19497 0.19847 0.20194 0.20540 0.20884 0.21226 0.21566 0.21904 0.22240
0.6     0.22575 0.22907 0.23237 0.23565 0.23891 0.24215 0.24537 0.24857 0.25175 0.25490
0.7     0.25804 0.26115 0.26424 0.26730 0.27035 0.27337 0.27637 0.27935 0.28230 0.28524
0.8     0.28814 0.29103 0.29389 0.29673 0.29955 0.30234 0.30511 0.30785 0.31057 0.31327
0.9     0.31594 0.31859 0.32121 0.32381 0.32639 0.32894 0.33147 0.33398 0.33646 0.33891
1.0     0.34134 0.34375 0.34614 0.34849 0.35083 0.35314 0.35543 0.35769 0.35993 0.36214
1.1     0.36433 0.36650 0.36864 0.37076 0.37286 0.37493 0.37698 0.37900 0.38100 0.38298
1.2     0.38493 0.38686 0.38877 0.39065 0.39251 0.39435 0.39617 0.39796 0.39973 0.40147
1.3     0.40320 0.40490 0.40658 0.40824 0.40988 0.41149 0.41308 0.41466 0.41621 0.41774
1.4     0.41924 0.42073 0.42220 0.42364 0.42507 0.42647 0.42785 0.42922 0.43056 0.43189
1.5     0.43319 0.43448 0.43574 0.43699 0.43822 0.43943 0.44062 0.44179 0.44295 0.44408
1.6     0.44520 0.44630 0.44738 0.44845 0.44950 0.45053 0.45154 0.45254 0.45352 0.45449
1.7     0.45543 0.45637 0.45728 0.45818 0.45907 0.45994 0.46080 0.46164 0.46246 0.46327
1.8     0.46407 0.46485 0.46562 0.46638 0.46712 0.46784 0.46856 0.46926 0.46995 0.47062
1.9     0.47128 0.47193 0.47257 0.47320 0.47381 0.47441 0.47500 0.47558 0.47615 0.47670
2.0     0.47725 0.47778 0.47831 0.47882 0.47932 0.47982 0.48030 0.48077 0.48124 0.48169
2.1     0.48214 0.48257 0.48300 0.48341 0.48382 0.48422 0.48461 0.48500 0.48537 0.48574
2.2     0.48610 0.48645 0.48679 0.48713 0.48745 0.48778 0.48809 0.48840 0.48870 0.48899
2.3     0.48928 0.48956 0.48983 0.49010 0.49036 0.49061 0.49086 0.49111 0.49134 0.49158
2.4     0.49180 0.49202 0.49224 0.49245 0.49266 0.49286 0.49305 0.49324 0.49343 0.49361
2.5     0.49379 0.49396 0.49413 0.49430 0.49446 0.49461 0.49477 0.49492 0.49506 0.49520
2.6     0.49534 0.49547 0.49560 0.49573 0.49585 0.49598 0.49609 0.49621 0.49632 0.49643
2.7     0.49653 0.49664 0.49674 0.49683 0.49693 0.49702 0.49711 0.49720 0.49728 0.49736
2.8     0.49744 0.49752 0.49760 0.49767 0.49774 0.49781 0.49788 0.49795 0.49801 0.49807
2.9     0.49813 0.49819 0.49825 0.49831 0.49836 0.49841 0.49846 0.49851 0.49856 0.49861
3.0     0.49865 0.49869 0.49874 0.49878 0.49882 0.49886 0.49889 0.49893 0.49896 0.49900
3.1     0.49903 0.49906 0.49910 0.49913 0.49916 0.49918 0.49921 0.49924 0.49926 0.49929
3.2     0.49931 0.49934 0.49936 0.49938 0.49940 0.49942 0.49944 0.49946 0.49948 0.49950
3.3     0.49952 0.49953 0.49955 0.49957 0.49958 0.49960 0.49961 0.49962 0.49964 0.49965
3.4     0.49966 0.49968 0.49969 0.49970 0.49971 0.49972 0.49973 0.49974 0.49975 0.49976
3.5     0.49977 0.49978 0.49978 0.49979 0.49980 0.49981 0.49981 0.49982 0.49983 0.49983
3.6     0.49984 0.49985 0.49985 0.49986 0.49986 0.49987 0.49987 0.49988 0.49988 0.49989
3.7     0.49989 0.49990 0.49990 0.49990 0.49991 0.49991 0.49992 0.49992 0.49992 0.49992
3.8     0.49993 0.49993 0.49993 0.49994 0.49994 0.49994 0.49994 0.49995 0.49995 0.49995
3.9     0.49995 0.49995 0.49996 0.49996 0.49996 0.49996 0.49996 0.49996 0.49997 0.49997
4.0     0.49997 0.49997 0.49997 0.49997 0.49997 0.49997 0.49998 0.49998 0.49998 0.49998
```

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3671.htm

## Statistics > 1.3.6 Probability Distributions > Upper Critical Values of the Student's-t Distribution

Critical Values of the Student's t Distribution

### How to Use This Table

This table contains critical values of the Student's t distribution computed using the cumulative distribution function. The t distribution is symmetric so that

t_1-α,ν = -t_α,ν.

The t table can be used for both one-sided (lower and upper) and two-sided tests using the appropriate value of α.

The significance level, α, is demonstrated in the graph below, which displays a t distribution with 10 degrees of freedom. The most commonly used significance level is α = 0.05. For a two-sided test, we compute 1 - α/2, or 1 - 0.05/2 = 0.975 when α = 0.05. If the absolute value of the test statistic is greater than the critical value (0.975), then we reject the null hypothesis. Due to the symmetry of the t distribution, we only tabulate the positive critical values in the table below.

Given a specified value for α :

- For a two-sided test, find the column corresponding to 1-α/2 and reject the null hypothesis if the absolute value of the test statistic is greater than the value of t_1-α/2,ν in the table below.

- For an upper, one-sided test, find the column corresponding to 1-α and reject the null hypothesis if the test statistic is greater than the table value.

- For a lower, one-sided test, find the column corresponding to 1-α and reject the null hypothesis if the test statistic is less than the negative of the table value.

Critical values of Student's t distribution with ν degrees of freedom

```
     Probability less than the critical value (t_1-α,ν)

  ν         0.90    0.95   0.975    0.99   0.995   0.999
```

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3672.htm

## Statistics > 1.3.6 Probability Distributions > Upper Critical Values of the F Distribution

Upper Critical Values of the F Distribution

### How to Use This Table

This table contains the upper critical values of the F distribution. This table is used for one-sided F tests at the α = 0.05, 0.10, and 0.01 levels.

More specifically, a test statistic is computed with ν_1 and ν_2 degrees of freedom, and the result is compared to this table. For a one-sided test, the null hypothesis is rejected when the test statistic is greater than the tabled value. This is demonstrated with the graph of an F distribution with ν_1 = 10 and ν_2 = 10. The shaded area of the graph indicates the rejection region at the α significance level. Since this is a one-sided test, we have α probability in the upper tail of exceeding the critical value and zero in the lower tail. Because the F distribution is asymmetric, a two-sided test requires a set of of tables (not included here) that contain the rejection regions for both the lower and upper tails.

### Contents

The following tables for ν_2 from 1 to 100 are included:

- One sided, 5% significance level, ν_1 = 1 - 10

- One sided, 5% significance level, ν_1 = 11 - 20

- One sided, 10% significance level, ν_1 = 1 - 10

- One sided, 10% significance level, ν_1 = 11 - 20

- One sided, 1% significance level, ν_1 = 1 - 10

- One sided, 1% significance level, ν_1 = 11 - 20

Upper critical values of the F distribution for ν_1 numerator degrees of freedom and ν_2 denominator degrees of freedom

5% significance level

F_.05(ν_1,ν_2)

10% significance level

F_.10(ν_1,ν_2)

1% significance level

F_.01(ν_1,ν_2)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3673.htm

## Statistics > 1.3.6 Probability Distributions > Critical Values of the Chi-Square Distribution

Critical Values of the Chi-Square Distribution

### How to Use This Table

This table contains the critical values of the chi-square distribution. Because of the lack of symmetry of the chi-square distribution, separate tables are provided for the upper and lower tails of the distribution.

A test statistic with ν degrees of freedom is computed from the data. For upper-tail one-sided tests, the test statistic is compared with a value from the table of upper-tail critical values. For two-sided tests, the test statistic is compared with values from both the table for the upper-tail critical values and the table for the lower-tail critical values.

The significance level, α, is demonstrated with the graph below which shows a chi-square distribution with 3 degrees of freedom for a two-sided test at significance level α = 0.05. If the test statistic is greater than the upper-tail critical value or less than the lower-tail critical value, we reject the null hypothesis. Specific instructions are given below.

Given a specified value of α:

- For a two-sided test, find the column corresponding to 1-α/2 in the table for upper-tail critical values and reject the null hypothesis if the test statistic is greater than the tabled value. Similarly, find the column corresponding to α/2 in the table for lower-tail critical values and reject the null hypothesis if the test statistic is less than the tabled value.

- For an upper-tail one-sided test, find the column corresponding to 1-α in the table containing upper-tail critical and reject the null hypothesis if the test statistic is greater than the tabled value.

- For a lower-tail one-sided test, find the column corresponding to α in the lower-tail critical values table and reject the null hypothesis if the computed test statistic is less than the tabled value.

Upper-tail critical values of chi-square distribution with ν degrees of freedom

```
                Probability less than the critical value
  ν           0.90      0.95     0.975      0.99     0.999
```

Lower-tail critical values of chi-square distribution with ν degrees of freedom

```
                Probability less than the critical value
  ν           0.10     0.05     0.025      0.01     0.001
```

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3674.htm

## Statistics > 1.3.6 Probability Distributions > Critical Values of the t * Distribution (part 1 of 2)

Critical Values of the t^* Distribution

### How to Use This Table

This table contains upper critical values of the t* distribution that are appropriate for determining whether or not a calibration line is in a state of statistical control from measurements on a check standard at three points in the calibration interval. A test statistic with ν degrees of freedom is compared with the critical value. If the absolute value of the test statistic exceeds the tabled value, the calibration of the instrument is judged to be out of control.

Upper critical values of t* distribution at significance level 0.05 for testing the output of a linear calibration line at 3 points

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3675.htm

## Statistics > 1.3.6 Probability Distributions > Critical Values of the t * Distribution (part 2 of 2)

```
      ν                 ν      

      1     37.544            61      2.455
      2      7.582            62      2.454
      3      4.826            63      2.453
      4      3.941            64      2.452
      5      3.518            65      2.451
      6      3.274            66      2.450
      7      3.115            67      2.449
      8      3.004            68      2.448
      9      2.923            69      2.447
     10      2.860            70      2.446
     11      2.811            71      2.445
     12      2.770            72      2.445
     13      2.737            73      2.444
     14      2.709            74      2.443
     15      2.685            75      2.442
     16      2.665            76      2.441
     17      2.647            77      2.441
     18      2.631            78      2.440
     19      2.617            79      2.439
     20      2.605            80      2.439
     21      2.594            81      2.438
     22      2.584            82      2.437
     23      2.574            83      2.437
     24      2.566            84      2.436
     25      2.558            85      2.436
     26      2.551            86      2.435
     27      2.545            87      2.435
     28      2.539            88      2.434
     29      2.534            89      2.434
     30      2.528            90      2.433
     31      2.524            91      2.432
     32      2.519            92      2.432
     33      2.515            93      2.431
     34      2.511            94      2.431
     35      2.507            95      2.431
     36      2.504            96      2.430
     37      2.501            97      2.430
     38      2.498            98      2.429
     39      2.495            99      2.429
     40      2.492           100      2.428
     41      2.489           101      2.428
     42      2.487           102      2.428
     43      2.484           103      2.427
     44      2.482           104      2.427
     45      2.480           105      2.426
     46      2.478           106      2.426
     47      2.476           107      2.426
     48      2.474           108      2.425
     49      2.472           109      2.425
     50      2.470           110      2.425
     51      2.469           111      2.424
     52      2.467           112      2.424
     53      2.466           113      2.424
     54      2.464           114      2.423
     55      2.463           115      2.423
     56      2.461           116      2.423
     57      2.460           117      2.422
     58      2.459           118      2.422
     59      2.457           119      2.422
     60      2.456           120      2.422
```

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3675.htm
