<!-- membrick-skill-reference -->
# 7.2.3 Are the data consistent with a nominal standard deviation?

## Statistics > 7.2.3 Are the data consistent with a nominal standard deviation? > Are the data consistent with a nominal standard deviation?

Are the data consistent with a nominal standard deviation?

### The testing of H_0 for a single population mean

Given a random sample of measurements, Y_1,..., Y_N, there are three types of questions regarding the true standard deviation of the population that can be addressed with the sample data. They are:

- Does the true standard deviation agree with a nominal value?

- Is the true standard deviation of the population less than or equal to a nominal value?

- Is the true stanard deviation of the population at least as large as a nominal value?

### Corresponding null hypotheses

The corresponding null hypotheses that test the true standard deviation, σ, against the nominal value, σ_0, are:

- H_0: σ = σ_0

- H_0: σ ≤ σ_0

- H_0: σ ≥ σ_0

### Test statistic

The basic test statistic is the chi-square statistic

χ^2 = ((N - 1)s^2)/(σ_0^2),

with N - 1 degrees of freedom where s is the sample standard deviation; i.e.,

s = √(1/(N - 1) Σ_(i = 1)^N (Y_i - Ȳ)^2).

### Comparison with critical values

For a test at significance level α, where α is chosen to be small, typically 0.01, 0.05 or 0.10, the hypothesis associated with each case enumerated above is rejected if:

1. χ^2 ≥ χ^2_(1 - α/2) or χ^2 ≤ χ^2_(α/2); 2. χ^2 ≥ χ^2_(1 - α); 3. χ^2 ≤ χ^2_α,

where χ^2_(α/2) is the α/2 critical value from the chi-square distribution with N - 1 degrees of freedom and similarly for cases (2) and (3). Critical values can be found in the chi-square table in Chapter 1.

### Warning

Because the chi-square distribution is a non-negative, asymmetrical distribution, care must be taken in looking up critical values from tables. For two-sided tests, critical values are required for both tails of the distribution.

### Example

A supplier of 100 ohm^.cm silicon wafers claims that his fabrication process can produce wafers with sufficient consistency so that the standard deviation of resistivity for the lot does not exceed 10 ohm^.cm. A sample of N = 10 wafers taken from the lot has a standard deviation of 13.97 ohm.cm. Is the suppliers claim reasonable? This question falls under null hypothesis (2) above. For a test at significance level, α = 0.05, the test statistic,

χ^2 = ((N - 1)s^2)/(σ_0^2) = (9(13.97)^2)/100 = 17.56,

is compared with the critical value, χ_(0.95, 9)^2 = 16.92.

Since the test statistic (17.56) exceeds the critical value (16.92) of the chi-square distribution with 9 degrees of freedom, the manufacturer's claim is rejected.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc23.htm

## Statistics > 7.2.3 Are the data consistent with a nominal standard deviation? > Confidence interval approach

Confidence interval approach

### Confidence intervals for the standard deviation

Confidence intervals for the true standard deviation can be constructed using the chi-square distribution. The 100(1 - α) % confidence intervals that correspond to the tests of hypothesis on the previous page are given by

- Two-sided confidence interval for σ

- (s√(N - 1))/(√(χ^2_(1 - α/2, N - 1))) ≤ σ ≤ (s√(N - 1))/(√(χ^2_(α/2, N - 1))),

- Lower one-sided confidence interval for σ

- σ ≥ (s√(N - 1))/(√(χ^2_(1 - α, N - 1))),

- Upper one-sided confidence interval for σ

- 0 ≤ σ ≤ (s√(N - 1))/(√(χ^2_(α, N - 1))).

For case (1), χ_(α/2)^2 is the α/2 critical value from the chi-square distribution with N - 1 degrees of freedom and similarly for cases (2) and (3). Critical values can be found in the chi-square table in Chapter 1.

### Choice of risk level α can change the conclusion

Confidence interval (1) is equivalent to a two-sided test for the standard deviation. That is, if the hypothesized or nominal value, σ_0, is not contained within these limits, then the hypothesis that the standard deviation is equal to the nominal value is rejected.

### A dilemma of hypothesis testing

A change in α can lead to a change in the conclusion. This poses a dilemma. What should α be? Unfortunately, there is no clear-cut answer that will work in all situations. The usual strategy is to set α small so as to guarantee that the null hypothesis is wrongly rejected in only a small number of cases. The risk, β, of failing to reject the null hypothesis when it is false depends on the size of the discrepancy, and also depends on α. The discussion on the next page shows how to choose the sample size so that this risk is kept small for specific discrepancies.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc231.htm

## Statistics > 7.2.3 Are the data consistent with a nominal standard deviation? > Sample sizes required (part 1 of 2)

Sample sizes required

### Sample sizes to minimize risk of false acceptance

The following procedure for computing sample sizes for tests involving standard deviations follows W. Diamond (1989). The idea is to find a sample size that is large enough to guarantee that the risk, β, of accepting a false hypothesis is small.

### Alternatives are specific departures from the null hypothesis

This procedure is stated in terms of changes in the variance, not the standard deviation, which makes it somewhat difficult to interpret. Tests that are generally of interest are stated in terms of δ, a discrepancy from the hypothesized variance. For example:

- Is the true variance larger than its hypothesized value by δ?

- Is the true variance smaller than its hypothesized value by δ?

That is, the tests of interest are:

- H_0: σ^2 ≥ σ_0^2 + δ; δ ≥ 0

- H_0: σ^2 ≤ σ_0^2 - δ; δ ≥ 0.

### Interpretation

The experimenter wants to assure that the probability of erroneously accepting the null hypothesis of unchanged variance is at most β. The sample size, N, required for this type of detection depends on the factor, δ; the significance level, α; and the risk, β.

### First choose the level of significance and beta risk

The sample size is determined by first choosing appropriate values of α and β and then following the directions below to find the degrees of freedom, ν, from the chi-square distribution.

### The calculations should be done by creating a table or spreadsheet

First compute

R = 1 + δ/(σ^2_0).

Then generate a table of degrees of freedom, ν, say between 1 and 200. For case (1) or (2) above, calculate β_ν and the corresponding value of C_ν for each value of degrees of freedom in the table where

1. β_ν = χ^2_(1 - α, ν) / R; C_ν = Pr (χ^2_ν β_ν)

The value of ν where C_ν is closest to β is the correct degrees of freedom and

N = ν + 1.

### Hints on using software packages to do the calculations

The quantity χ_(1 - α, ν)^2 is the critical value from the chi-square distribution with ν degrees of freedom which is exceeded with probability α. It is sometimes referred to as the percent point function (PPF) or the inverse chi-square function. The probability that is evaluated to get C_ν is called the cumulative density function (CDF).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc232.htm

## Statistics > 7.2.3 Are the data consistent with a nominal standard deviation? > Sample sizes required (part 2 of 2)

### Example

Consider the case where the variance for resistivity measurements on a lot of silicon wafers is claimed to be 100 (ohm^.cm)^2. A buyer is unwilling to accept a shipment if δ is greater than 55 ohm^.cm for a particular lot. This problem falls under case (1) above. How many samples are needed to assure risks of α = 0.05 and β = 0.01?

### Calculations

If software is available to compute the roots (or zero values) of a univariate function, then we can determine the sample size by finding the roots of a function that calculates C_ν for a given value of ν. The procedure is:

- Define constants.

- α = 0.05; β = 0.01; δ = 55; σ_0^2 = 100; R = 1 + δ / σ_0^2

- Create a function, C_ν.

- C_ν = F(F^-1(α, ν)/R, ν) - β

F(x, ν) returns the probability of a chi-square random variable with ν degrees of freedom that is less than or equal to x and F^-1(α, ν) returns x such that F(x, ν) = α.

- Find the value of ν for which the function, C_ν, is zero.

Using this procedure, C_ν is zero when ν is 169.3. Therefore, the minimum sample size needed to guarantee the risk level is N = 170.

Alternatively, we can determine the sample size by simply printing computed values of C_ν for various values of ν.

- Define constants.

- α = 0.05; δ = 55; σ_0^2 = 100; R = 1 + δ / σ_0^2

- Generate C_ν for values of ν from 1 to 200.

- β_ν = F^-1(α, ν) / R

C_ν = F(β_ν, ν)

The values of C_ν generated for ν between 165 and 175 degrees of freedom are shown below.

ν β_ν C_ν

```
  165   126.4344   0.0114
  166   127.1380   0.0110
  167   127.8414   0.0107
  168   128.5446   0.0104
  169   129.2477   0.0101
  170   129.9506   0.0098
  171   130.6533   0.0095
  172   131.3558   0.0092
  173   132.0582   0.0090
  174   132.7604   0.0087
  175   133.4625   0.0085
```

The value of C_ν closest to 0.01 is 0.0101, which is associated with ν = 169 degrees of freedom. Therefore, the minimum sample size needed to guarantee the risk level is N = 170.

The calculations used in this section can be performed using both Dataplot code and R code.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc232.htm
