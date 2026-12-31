<!-- membrick-skill-reference -->
# 1.3.6 Probability Distributions (2 of 4)

## Statistics > 1.3.6 Probability Distributions > t Distribution (part 1 of 2)

t Distribution

### Probability Density Function

The formula for the probability density function of the t distribution is

f(x) = ((1 + (x^2)/ν)^((-(ν + 1))/2))/() B(0.5,0.5ν)√(ν)

where B is the beta function and ν is a positive integer shape parameter. The formula for the beta function is

B(α,β) = ∫_0^1 t^(α - 1)(1 - t)^(β - 1) dt

In a testing context, the t distribution is treated as a "standardized distribution" (i.e., no location or scale parameters). However, in a distributional modeling context (as with other probability distributions), the t distribution itself can be transformed with a location parameter, μ, and a scale parameter, σ.

The following is the plot of the t probability density function for 4 different values of the shape parameter.

These plots all have a similar shape. The difference is in the heaviness of the tails. In fact, the t distribution with ν equal to 1 is a Cauchy distribution. The t distribution approaches a normal distribution as ν becomes large. The approximation is quite good for values of ν > 30.

### Cumulative Distribution Function

The formula for the cumulative distribution function of the t distribution is complicated and is not included here. It is given in the Evans, Hastings, and Peacock book.

The following are the plots of the t cumulative distribution function with the same values of ν as the pdf plots above.

### Percent Point Function

The formula for the percent point function of the t distribution does not exist in a simple closed form. It is computed numerically.

The following are the plots of the t percent point function with the same values of ν as the pdf plots above.

### Other Probability Functions

Since the t distribution is typically used to develop hypothesis tests and confidence intervals and rarely for modeling applications, we omit the formulas and plots for the hazard, cumulative hazard, survival, and inverse survival probability functions.

### Common Statistics

Mean

0 (It is undefined for ν equal to 1.)

Median | 0 | Mode | 0 | Range | -∞ to ∞

Standard Deviation

√(ν/((ν - 2)))

It is undefined for ν equal to 1 or 2.

Coefficient of Variation

Undefined

Skewness

0. It is undefined for ν less than or equal to 3. However, the t distribution is symmetric in all cases.

Kurtosis

(3(ν - 2))/((ν - 4))

It is undefined for ν less than or equal to 4.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3664.htm

## Statistics > 1.3.6 Probability Distributions > t Distribution (part 2 of 2)

### Parameter Estimation

Since the t distribution is typically used to develop hypothesis tests and confidence intervals and rarely for modeling applications, we omit any discussion of parameter estimation.

### Comments

The t distribution is used in many cases for the critical regions for hypothesis tests and in determining confidence intervals. The most common example is testing if data are consistent with the assumed process mean.

Most general purpose statistical software programs support at least some of the probability functions for the t distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3664.htm

## Statistics > 1.3.6 Probability Distributions > F Distribution (part 1 of 2)

F Distribution

### Probability Density Function

The F distribution is the ratio of two chi-square distributions with degrees of freedom ν_1 and ν_2, respectively, where each chi-square has first been divided by its degrees of freedom. The formula for the probability density function of the F distribution is

f(x) = (Γ((ν_1 + ν_2)/2) (ν_1/() ν_2)^(ν_1/2) x^(ν_1/2 - 1))/() Γ(ν_1/2) Γ(ν_2/2) (1 + (ν_1 x)/ν_2)^((ν_1 + ν_2)/2)

where ν_1 and ν_2 are the shape parameters and Γ is the gamma function. The formula for the gamma function is

Γ(a) = ∫_0^(∞) t^(a - 1) e^-t dt

In a testing context, the F distribution is treated as a "standardized distribution" (i.e., no location or scale parameters). However, in a distributional modeling context (as with other probability distributions), the F distribution itself can be transformed with a location parameter, μ, and a scale parameter, σ.

The following is the plot of the F probability density function for 4 different values of the shape parameters.

### Cumulative Distribution Function

The formula for the Cumulative distribution function of the F distribution is

F(x) = 1 - I_k(ν_2/2,ν_1/2) where k = ν_2/(ν_2 + ν_1 · x) and I_k is the incomplete beta function. The formula for the incomplete beta function is

I_k(x,α,β) = (∫_0^x t^(α - 1)(1 - t)^(β - 1) dt)/(B(α,β))

where B is the beta function

B(α,β) = ∫_0^1 t^(α - 1)(1 - t)^(β - 1) dt

The following is the plot of the F cumulative distribution function with the same values of ν_1 and ν_2 as the pdf plots above.

### Percent Point Function

The formula for the percent point function of the F distribution does not exist in a simple closed form. It is computed numerically.

The following is the plot of the F percent point function with the same values of ν_1 and ν_2 as the pdf plots above.

### Other Probability Functions

Since the F distribution is typically used to develop hypothesis tests and confidence intervals and rarely for modeling applications, we omit the formulas and plots for the hazard, cumulative hazard, survival, and inverse survival probability functions.

### Common Statistics

The formulas below are for the case where the location parameter is zero and the scale parameter is one.

Mean

ν_2/((ν_2 - 2)) ν_2 > 2

Mode

(ν_2(ν_1 - 2))/(ν_1(ν_2 + 2)) ν_1 > 2

Range

0 to ∞

Standard Deviation

√((2ν_2^2(ν_1 + ν_2 - 2))/() ν_1(ν_2 - 2)^2(ν_2 - 4)) ν_2 > 4

Coefficient of Variation

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3665.htm

## Statistics > 1.3.6 Probability Distributions > F Distribution (part 2 of 2)

√((2(ν_1 + ν_2 - 2))/(ν_1(ν_2 - 4))) ν_2 > 4

Skewness

((2ν_1 + ν_2 - 2)√(8(ν_2 - 4)))/() √(ν_1)(ν_2 - 6)√((ν_1 + ν_2 - 2)) ν_2 > 6

### Parameter Estimation

Since the F distribution is typically used to develop hypothesis tests and confidence intervals and rarely for modeling applications, we omit any discussion of parameter estimation.

### Comments

The F distribution is used in many cases for the critical regions for hypothesis tests and in determining confidence intervals. Two common examples are the analysis of variance and the F test to determine if the variances of two populations are equal.

Most general purpose statistical software programs support at least some of the probability functions for the F distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3665.htm

## Statistics > 1.3.6 Probability Distributions > Chi-Square Distribution (part 1 of 2)

Chi-Square Distribution

### Probability Density Function

The chi-square distribution results when ν independent variables with standard normal distributions are squared and summed. The formula for the probability density function of the chi-square distribution is

f(x) = (e^((-x)/2) x^(ν/2 - 1))/() 2^(ν/2)Γ(ν/2) for x ≥ 0

where ν is the shape parameter and Γ is the gamma function. The formula for the gamma function is

Γ(a) = ∫_0^(∞) t^(a - 1) e^-t dt

In a testing context, the chi-square distribution is treated as a "standardized distribution" (i.e., no location or scale parameters). However, in a distributional modeling context (as with other probability distributions), the chi-square distribution itself can be transformed with a location parameter, μ, and a scale parameter, σ.

The following is the plot of the chi-square probability density function for 4 different values of the shape parameter.

### Cumulative Distribution Function

The formula for the cumulative distribution function of the chi-square distribution is

F(x) = (γ(ν/2,x/2))/() Γ(ν/2) for x ≥ 0

where Γ is the gamma function defined above and γ is the incomplete gamma function. The formula for the incomplete gamma function is

Γ_x(a) = ∫_0^x t^(a - 1) e^-t dt

The following is the plot of the chi-square cumulative distribution function with the same values of ν as the pdf plots above.

### Percent Point Function

The formula for the percent point function of the chi-square distribution does not exist in a simple closed form. It is computed numerically.

The following is the plot of the chi-square percent point function with the same values of ν as the pdf plots above.

### Other Probability Functions

Since the chi-square distribution is typically used to develop hypothesis tests and confidence intervals and rarely for modeling applications, we omit the formulas and plots for the hazard, cumulative hazard, survival, and inverse survival probability functions.

### Common Statistics

Mean

ν

Median

approximately ν - 2/3 for large ν

Mode

ν - 2 for ν > 2

Range

0 to ∞

Standard Deviation

√(2ν)

Coefficient of Variation

√(2/ν) | Skewness | (2^1.5)/√(ν) | Kurtosis | 3 + 12/ν

### Parameter Estimation

Since the chi-square distribution is typically used to develop hypothesis tests and confidence intervals and rarely for modeling applications, we omit any discussion of parameter estimation.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3666.htm

## Statistics > 1.3.6 Probability Distributions > Chi-Square Distribution (part 2 of 2)

### Comments

The chi-square distribution is used in many cases for the critical regions for hypothesis tests and in determining confidence intervals. Two common examples are the chi-square test for independence in an RxC contingency table and the chi-square test to determine if the standard deviation of a population is equal to a pre-specified value.

Most general purpose statistical software programs support at least some of the probability functions for the chi-square distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3666.htm

## Statistics > 1.3.6 Probability Distributions > Exponential Distribution (part 1 of 2)

Exponential Distribution

### Probability Density Function

The general formula for the probability density function of the exponential distribution is

f(x) = 1/β e^(-(x - μ)/β) x ≥ μ; β > 0

where μ is the location parameter and β is the scale parameter (the scale parameter is often referred to as λ which equals 1/β). The case where μ = 0 and β = 1 is called the standard exponential distribution. The equation for the standard exponential distribution is

f(x) = e^-x for x ≥ 0

The general form of probability functions can be expressed in terms of the standard distribution. Subsequent formulas in this section are given for the 1-parameter (i.e., with scale parameter) form of the function.

The following is the plot of the exponential probability density function.

### Cumulative Distribution Function

The formula for the cumulative distribution function of the exponential distribution is

F(x) = 1 - e^(-x/β) x ≥ 0; β > 0

The following is the plot of the exponential cumulative distribution function.

### Percent Point Function

The formula for the percent point function of the exponential distribution is

G(p) = -β ln (1 - p) 0 ≤ p 0

The following is the plot of the exponential percent point function.

### Hazard Function

The formula for the hazard function of the exponential distribution is

h(x) = 1/β x ≥ 0; β > 0

The following is the plot of the exponential hazard function.

### Cumulative Hazard Function

The formula for the cumulative hazard function of the exponential distribution is

H(x) = x/β x ≥ 0; β > 0

The following is the plot of the exponential cumulative hazard function.

### Survival Function

The formula for the survival function of the exponential distribution is

S(x) = e^(-x/β) x ≥ 0; β > 0

The following is the plot of the exponential survival function.

### Inverse Survival Function

The formula for the inverse survival function of the exponential distribution is

Z(p) = -β ln (p) 0 ≤ p 0

The following is the plot of the exponential inverse survival function.

### Common Statistics

Mean | μ + β | Median | μ + β ln 2 | Mode | μ | Range | μ to ∞

Standard Deviation

β

Coefficient of Variation

1 | Skewness | 2 | Kurtosis | 9

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3667.htm

## Statistics > 1.3.6 Probability Distributions > Exponential Distribution (part 2 of 2)

### Parameter Estimation

For the full sample case, the maximum likelihood estimator of the scale parameter is the sample mean. Maximum likelihood estimation for the exponential distribution is discussed in the chapter on reliability (Chapter 8). It is also discussed in chapter 19 of Johnson, Kotz, and Balakrishnan.

### Comments

The exponential distribution is primarily used in reliability applications. The exponential distribution is used to model data with a constant failure rate (indicated by the hazard plot which is simply equal to a constant).

Most general purpose statistical software programs support at least some of the probability functions for the exponential distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3667.htm

## Statistics > 1.3.6 Probability Distributions > Weibull Distribution (part 1 of 2)

Weibull Distribution

### Probability Density Function

The formula for the probability density function of the general Weibull distribution is

f(x) = γ/α ((x - μ)/() α)^((γ - 1)) exp (-((x - μ)/α)^γ) x ≥ μ; γ, α > 0

where γ is the shape parameter, μ is the location parameter and α is the scale parameter. The case where μ = 0 and α = 1 is called the standard Weibull distribution. The case where μ = 0 is called the 2-parameter Weibull distribution. The equation for the standard Weibull distribution reduces to

f(x) = γ x^((γ - 1)) exp (-(x^γ)) x ≥ 0; γ > 0

Since the general form of probability functions can be expressed in terms of the standard distribution, all subsequent formulas in this section are given for the standard form of the function.

The following is the plot of the Weibull probability density function.

### Cumulative Distribution Function

The formula for the cumulative distribution function of the Weibull distribution is

F(x) = 1 - e^(-(x^γ)) x ≥ 0; γ > 0

The following is the plot of the Weibull cumulative distribution function with the same values of γ as the pdf plots above.

### Percent Point Function

The formula for the percent point function of the Weibull distribution is

G(p) = (- ln (1 - p))^(1/γ) 0 ≤ p 0

The following is the plot of the Weibull percent point function with the same values of γ as the pdf plots above.

### Hazard Function

The formula for the hazard function of the Weibull distribution is

h(x) = γ x^((γ - 1)) x ≥ 0; γ > 0

The following is the plot of the Weibull hazard function with the same values of γ as the pdf plots above.

### Cumulative Hazard Function

The formula for the cumulative hazard function of the Weibull distribution is

H(x) = x^γ x ≥ 0; γ > 0

The following is the plot of the Weibull cumulative hazard function with the same values of γ as the pdf plots above.

### Survival Function

The formula for the survival function of the Weibull distribution is

S(x) = exp - (x^γ) x ≥ 0; γ > 0

The following is the plot of the Weibull survival function with the same values of γ as the pdf plots above.

### Inverse Survival Function

The formula for the inverse survival function of the Weibull distribution is

Z(p) = (- ln (p))^(1/γ) 0 ≤ p 0

The following is the plot of the Weibull inverse survival function with the same values of γ as the pdf plots above.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3668.htm

## Statistics > 1.3.6 Probability Distributions > Weibull Distribution (part 2 of 2)

### Common Statistics

The formulas below are with the location parameter equal to zero and the scale parameter equal to one.

Mean

Γ((γ + 1)/γ)

where Γ is the gamma function

Γ(a) = ∫_0^(∞) t^(a - 1) e^-t dt

Median

ln (2)^(1/γ)

Mode

(1 - 1/γ)^(1/γ) γ > 1 0 γ ≤ 1

Range

0 to ∞.

Standard Deviation

√(Γ((γ + 2)/γ) - (Γ((γ + 1)/γ))^2)

Coefficient of Variation

√((Γ((γ + 2)/γ))/() (Γ((γ + 1)/γ))^2 - 1)

### Parameter Estimation

Maximum likelihood estimation for the Weibull distribution is discussed in the Reliability chapter (Chapter 8). It is also discussed in Chapter 21 of Johnson, Kotz, and Balakrishnan.

### Comments

The Weibull distribution is used extensively in reliability applications to model failure times.

Most general purpose statistical software programs support at least some of the probability functions for the Weibull distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3668.htm

## Statistics > 1.3.6 Probability Distributions > Lognormal Distribution (part 1 of 2)

### Probability Density Function

A variable X is lognormally distributed if Y = ln (X) is normally distributed with "LN" denoting the natural logarithm. The general formula for the probability density function of the lognormal distribution is

f(x) = (e^(-((ln ((x - θ)/m))^2/(2σ^2))))/() (x - θ)σ√(2π) x > θ; m, σ > 0

where σ is the shape parameter (and is the standard deviation of the log of the distribution), θ is the location parameter and m is the scale parameter (and is also the median of the distribution). If x = θ, then f(x) = 0. The case where θ = 0 and m = 1 is called the standard lognormal distribution. The case where θ equals zero is called the 2-parameter lognormal distribution.

The equation for the standard lognormal distribution is

f(x) = (e^(-((ln x)^2/2σ^2)))/() xσ√(2π) x > 0; σ > 0

Since the general form of probability functions can be expressed in terms of the standard distribution, all subsequent formulas in this section are given for the standard form of the function.

Note that the lognormal distribution is commonly parameterized with

μ = log (m)

The μ parameter is the mean of the log of the distribution. If the μ parameterization is used, the lognormal pdf is

f(x) = (e^(-(ln (x - θ) - μ)^2/(2σ^2)))/() (x - θ)σ√(2π) x > θ; σ > 0

We prefer to use the m parameterization since m is an explicit scale parameter.

The following is the plot of the lognormal probability density function for four values of σ.

There are several common parameterizations of the lognormal distribution. The form given here is from Evans, Hastings, and Peacock.

### Cumulative Distribution Function

The formula for the cumulative distribution function of the lognormal distribution is

F(x) = Φ((ln (x))/σ) x ≥ 0; σ > 0

where Φ is the cumulative distribution function of the normal distribution.

The following is the plot of the lognormal cumulative distribution function with the same values of σ as the pdf plots above.

### Percent Point Function

The formula for the percent point function of the lognormal distribution is

G(p) = exp (σΦ^-1(p)) 0 ≤ p 0

where Φ^-1 is the percent point function of the normal distribution.

The following is the plot of the lognormal percent point function with the same values of σ as the pdf plots above.

### Hazard Function

The formula for the hazard function of the lognormal distribution is

h(x,σ) = ((1/xσ)φ((ln x)/σ))/() Φ((- ln x)/σ) x > 0; σ > 0

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3669.htm

## Statistics > 1.3.6 Probability Distributions > Lognormal Distribution (part 2 of 2)

where φ is the probability density function of the normal distribution and Φ is the cumulative distribution function of the normal distribution.

The following is the plot of the lognormal hazard function with the same values of σ as the pdf plots above.

### Cumulative Hazard Function

The formula for the cumulative hazard function of the lognormal distribution is

H(x) = - ln (1 - Φ((ln (x))/σ)) x ≥ 0; σ > 0

The following is the plot of the lognormal cumulative hazard function with the same values of σ as the pdf plots above.

### Survival Function

The formula for the survival function of the lognormal distribution is

S(x) = 1 - Φ((ln (x))/σ) x ≥ 0; σ > 0

The following is the plot of the lognormal survival function with the same values of σ as the pdf plots above.

### Inverse Survival Function

The formula for the inverse survival function of the lognormal distribution is

Z(p) = exp (σΦ^-1(1 - p)) 0 ≤ p 0

The following is the plot of the lognormal inverse survival function with the same values of σ as the pdf plots above.

### Common Statistics

The formulas below are with the location parameter equal to zero and the scale parameter equal to one.

Mean

e^(0.5σ^2)

Median

Scale parameter m (= 1 if scale parameter not specified).

Mode | 1/(e^(σ^2)) | Range | 0 to ∞

Standard Deviation

√(e^(σ^2) (e^(σ^2) - 1))

Skewness

(e^(σ^2) + 2) √(e^(σ^2) - 1)

Kurtosis

(e^(σ^2))^4 + 2(e^(σ^2))^3 + 3(e^(σ^2))^2 - 3

Coefficient of Variation

√(e^(σ^2) - 1)

### Parameter Estimation

The maximum likelihood estimates for the scale parameter, m, and the shape parameter, σ, are

m̂ = exp μ̂

and

σ̂ = √((Σ_(i = 1)^N(ln (X_i) - μ̂)^2)/N)

where

μ̂ = (Σ_(i = 1)^N ln X_i)/N

If the location parameter is known, it can be subtracted from the original data points before computing the maximum likelihood estimates of the shape and scale parameters.

### Comments

The lognormal distribution is used extensively in reliability applications to model failure times. The lognormal and Weibull distributions are probably the most commonly used distributions in reliability applications.

Most general purpose statistical software programs support at least some of the probability functions for the lognormal distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda3669.htm

## Statistics > 1.3.6 Probability Distributions > Fatigue Life Distribution (part 1 of 2)

Birnbaum-Saunders (Fatigue Life) Distribution

### Probability Density Function

The Birnbaum-Saunders distribution is also commonly known as the fatigue life distribution. There are several alternative formulations of the Birnbaum-Saunders distribution in the literature.

The general formula for the probability density function of the Birnbaum-Saunders distribution is

f(x) = ((√((x - μ)/β) + √(β/() x - μ))/(2γ (x - μ))) φ ((√((x - μ)/β) - √(β/(x - μ)))/γ) x > μ; γ, β > 0

where γ is the shape parameter, μ is the location parameter, β is the scale parameter, φ is the probability density function of the standard normal distribution, and Φ is the cumulative distribution function of the standard normal distribution. The case where μ = 0 and β = 1 is called the standard Birnbaum-Saunders distribution. The equation for the standard Birnbaum-Saunders distribution reduces to

f(x) = ((√(x) + √(1/x))/(2γ x)) φ ((√(x) - √(1/x))/γ) x > 0; γ > 0

Since the general form of probability functions can be expressed in terms of the standard distribution, all subsequent formulas in this section are given for the standard form of the function.

The following is the plot of the Birnbaum-Saunders probability density function.

### Cumulative Distribution Function

The formula for the cumulative distribution function of the Birnbaum-Saunders distribution is

F(x) = Φ((√(x) - √(1/x))/γ) x > 0; γ > 0

where Φ is the cumulative distribution function of the standard normal distribution. The following is the plot of the Birnbaum-Saunders cumulative distribution function with the same values of γ as the pdf plots above.

### Percent Point Function

The formula for the percent point function of the Birnbaum-Saunders distribution is

G(p) = 1/4 [γ Φ^-1(p) + √(4 + (γ Φ^-1(p))^2)]^2

where Φ^-1 is the percent point function of the standard normal distribution. The following is the plot of the Birnbaum-Saunders percent point function with the same values of γ as the pdf plots above.

### Hazard Function

The Birnbaum-Saunders hazard function can be computed from the Birnbaum-Saunders probability density and cumulative distribution functions.

The following is the plot of the Birnbaum-Saunders hazard function with the same values of γ as the pdf plots above.

### Cumulative Hazard Function

The Birnbaum-Saunders cumulative hazard function can be computed from the Birnbaum-Saunders cumulative distribution function.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda366a.htm

## Statistics > 1.3.6 Probability Distributions > Fatigue Life Distribution (part 2 of 2)

The following is the plot of the Birnbaum-Saunders cumulative hazard function with the same values of γ as the pdf plots above.

### Survival Function

The Birnbaum-Saunders survival function can be computed from the Birnbaum-Saunders cumulative distribution function.

The following is the plot of the Birnbaum-Saunders survival function with the same values of γ as the pdf plots above.

### Inverse Survival Function

The Birnbaum-Saunders inverse survival function can be computed from the Birnbaum-Saunders percent point function.

The following is the plot of the gamma inverse survival function with the same values of γ as the pdf plots above.

### Common Statistics

The formulas below are with the location parameter equal to zero and the scale parameter equal to one.

Mean | 1 + (γ^2)/2 | Range | 0 to ∞.

Standard Deviation

γ√(1 + (5γ^2)/4)

Coefficient of Variation

(2 + γ^2)/(γ√(1 + 5γ^2))

### Parameter Estimation

Maximum likelihood estimation for the Birnbaum-Saunders distribution is discussed in the Reliability chapter.

### Comments

The Birnbaum-Saunders distribution is used extensively in reliability applications to model failure times.

Some general purpose statistical software programs, including Dataplot, support at least some of the probability functions for the Birnbaum-Saunders distribution. Support for this distribution is likely to be available for statistical programs that emphasize reliability applications.

The "bs" package implements support for the Birnbaum-Saunders distribution for the R package. See

Leiva, V., Hernandez, H., and Riquelme, M. (2006). A New Package for the Birnbaum-Saunders Distribution. Rnews, 6/4, 35-40. (http://www.r-project.org)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda366a.htm

## Statistics > 1.3.6 Probability Distributions > Gamma Distribution (part 1 of 2)

Gamma Distribution

### Probability Density Function

The general formula for the probability density function of the gamma distribution is

f(x) = (((x - μ)/β)^(γ - 1) exp (-(x - μ)/() β))/(βΓ(γ)) x ≥ μ; γ, β > 0

where γ is the shape parameter, μ is the location parameter, β is the scale parameter, and Γ is the gamma function which has the formula

Γ(a) = ∫_0^(∞) t^(a - 1) e^-t dt

The case where μ = 0 and β = 1 is called the standard gamma distribution. The equation for the standard gamma distribution reduces to

f(x) = (x^(γ - 1) e^-x)/(Γ(γ)) x ≥ 0; γ > 0

Since the general form of probability functions can be expressed in terms of the standard distribution, all subsequent formulas in this section are given for the standard form of the function.

The following is the plot of the gamma probability density function.

### Cumulative Distribution Function

The formula for the cumulative distribution function of the gamma distribution is

F(x) = (Γ_x(γ))/(Γ(γ)) x ≥ 0; γ > 0

where Γ is the gamma function defined above and Γ_x(a) is the incomplete gamma function. The incomplete gamma function has the formula

Γ_x(a) = ∫_0^x t^(a - 1) e^-t dt

The following is the plot of the gamma cumulative distribution function with the same values of γ as the pdf plots above.

### Percent Point Function

The formula for the percent point function of the gamma distribution does not exist in a simple closed form. It is computed numerically.

The following is the plot of the gamma percent point function with the same values of γ as the pdf plots above.

### Hazard Function

The formula for the hazard function of the gamma distribution is

h(x) = (x^(γ - 1) e^-x)/(Γ(γ) - Γ_x(γ)) x ≥ 0; γ > 0

The following is the plot of the gamma hazard function with the same values of γ as the pdf plots above.

### Cumulative Hazard Function

The formula for the cumulative hazard function of the gamma distribution is

H(x) = - log (1 - (Γ_x(γ))/(Γ(γ))) x ≥ 0; γ > 0

where Γ is the gamma function defined above and Γ_x(a) is the incomplete gamma function defined above.

The following is the plot of the gamma cumulative hazard function with the same values of γ as the pdf plots above.

### Survival Function

The formula for the survival function of the gamma distribution is

S(x) = 1 - (Γ_x(γ))/(Γ(γ)) x ≥ 0; γ > 0

The following is the plot of the gamma survival function with the same values of γ as the pdf plots above.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda366b.htm

## Statistics > 1.3.6 Probability Distributions > Gamma Distribution (part 2 of 2)

### Inverse Survival Function

The gamma inverse survival function does not exist in simple closed form. It is computed numberically.

The following is the plot of the gamma inverse survival function with the same values of γ as the pdf plots above.

### Common Statistics

The formulas below are with the location parameter equal to zero and the scale parameter equal to one.

Mean | γ | Mode | γ- 1 γ ≥ 1 | Range | 0 to ∞.

Standard Deviation

√(γ) | Skewness | 2/√(γ) | Kurtosis | 3 + 6/γ

Coefficient of Variation

1/√(γ)

### Parameter Estimation

The method of moments estimators of the 2-parameter gamma distribution are

γ̂ = ((x̄)/s)^2

β̂ = (s^2)/(x̄)

where x̄ and s are the sample mean and standard deviation, respectively.

The maximum likelihood estimates for the 2-parameter gamma distribution are the solutions of the following simultaneous equations

β̂ - (x̄)/(γ̂) = 0

log γ̂ - ψ(γ̂) - log ((x̄)/() (Π_(i = 1)^nx_i)^(1/n)) = 0

with ψ denoting the digamma function. These equations need to be solved numerically; this is typically accomplished by using statistical software packages.

Some general purpose statistical software programs support at least some of the probability functions for the gamma distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda366b.htm

## Statistics > 1.3.6 Probability Distributions > Double Exponential Distribution

Double Exponential Distribution

### Probability Density Function

The general formula for the probability density function of the double exponential distribution is

f(x) = (e^(-| (x - μ)/β |))/2β

where μ is the location parameter and β is the scale parameter. The case where μ = 0 and β = 1 is called the standard double exponential distribution. The equation for the standard double exponential distribution is

f(x) = (e^(-|x|))/2

Since the general form of probability functions can be expressed in terms of the standard distribution, all subsequent formulas in this section are given for the standard form of the function.

Note that the double exponential distribution is also commonly referred to as the Laplace distribution.

The following is the plot of the double exponential probability density function.

### Cumulative Distribution Function

The formula for the cumulative distribution function of the double exponential distribution is

F(x) = (e^x)/2 for $x < 0$; 1 - (e^-x)/2 for $x \ge 0$

The following is the plot of the double exponential cumulative distribution function.

### Percent Point Function

The formula for the percent point function of the double exponential distribution is

G(P) = log (2p) for $p \le 0.5$; - log (2(1 - p)) for $p > 0.5$

The following is the plot of the double exponential percent point function.

### Hazard Function

The formula for the hazard function of the double exponential distribution is

h(x) = (e^x)/(2 - e^x) for $x < 0$; 1 for $x \ge 0$

The following is the plot of the double exponential hazard function.

### Cumulative Hazard Function

The formula for the cumulative hazard function of the double exponential distribution is

H(x) = -log(1 - (e^x)/2) for $x < 0$; x + log (2) for $x \ge 0$

The following is the plot of the double exponential cumulative hazard function.

### Survival Function

The formula for the survival function of the double exponential distribution is

S(x) = 1 - (e^x)/2 for $x < 0$; (e^-x)/2 for $x \ge 0$

The following is the plot of the double exponential survival function.

### Inverse Survival Function

The formula for the inverse survival function of the double exponential distribution is

Z(P) = log (2(1 - p)) for $p \le 0.5$; - log (2p) for $p > 0.5$

The following is the plot of the double exponential inverse survival function.

### Common Statistics

Mean | μ | Median | μ | Mode | μ | Range | -∞ to ∞

Standard Deviation

√(2)β | Skewness | 0 | Kurtosis | 6

Coefficient of Variation

√(2)(β/μ)

### Parameter Estimation

The maximum likelihood estimators of the location and scale parameters of the double exponential distribution are

μ̂ = X̃

β̂ = (Σ_(i = 1)^N|X_i - X̃|)/N

where X̃ is the sample median.

Some general purpose statistical software programs support at least some of the probability functions for the double exponential distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda366c.htm

## Statistics > 1.3.6 Probability Distributions > Power Normal Distribution (part 1 of 2)

Power Normal Distribution

### Probability Density Function

The formula for the probability density function of the standard form of the power normal distribution is

f(x; p) = p φ(x) (Φ(-x))^(p - 1) x, p > 0

where p is the shape parameter (also referred to as the power parameter), Φ is the cumulative distribution function of the standard normal distribution, and φ is the probability density function of the standard normal distribution.

As with other probability distributions, the power normal distribution can be transformed with a location parameter, μ, and a scale parameter, σ. We omit the equation for the general form of the power normal distribution. Since the general form of probability functions can be expressed in terms of the standard distribution, all subsequent formulas in this section are given for the standard form of the function.

The following is the plot of the power normal probability density function with four values of p.

### Cumulative Distribution Function

The formula for the cumulative distribution function of the power normal distribution is

F(x; p) = 1 - (Φ(-x))^p x, p > 0

where Φ is the cumulative distribution function of the standard normal distribution.

The following is the plot of the power normal cumulative distribution function with the same values of p as the pdf plots above.

### Percent Point Function

The formula for the percent point function of the power normal distribution is

G(f) = Φ^-1(1 - (1 - f)^(1/p)) 0 0

where φ^-1 is the percent point function of the standard normal distribution.

The following is the plot of the power normal percent point function with the same values of p as the pdf plots above.

### Hazard Function

The formula for the hazard function of the power normal distribution is

h(x; p) = (pφ(x))/(Φ(-x)) x, p > 0

The following is the plot of the power normal hazard function with the same values of p as the pdf plots above.

### Cumulative Hazard Function

The formula for the cumulative hazard function of the power normal distribution is

H(x,p) = - log ((Φ(-x))^p) x, p > 0

The following is the plot of the power normal cumulative hazard function with the same values of p as the pdf plots above.

### Survival Function

The formula for the survival function of the power normal distribution is

S(x; p) = (Φ(-x))^p x, p > 0

The following is the plot of the power normal survival function with the same values of p as the pdf plots above.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda366d.htm

## Statistics > 1.3.6 Probability Distributions > Power Normal Distribution (part 2 of 2)

### Inverse Survival Function

The formula for the inverse survival function of the power normal distribution is

Z(f) = Φ^-1(1 - f^(1/p)) 0 0

The following is the plot of the power normal inverse survival function with the same values of p as the pdf plots above.

### Common Statistics

The statistics for the power normal distribution are complicated and require tables. Nelson discusses the mean, median, mode, and standard deviation of the power normal distribution and provides references to the appropriate tables.

Most general purpose statistical software programs do not support the probability functions for the power normal distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/eda/section3/eda366d.htm
