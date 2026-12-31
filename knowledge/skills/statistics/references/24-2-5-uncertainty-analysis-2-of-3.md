<!-- membrick-skill-reference -->
# 2.5 Uncertainty analysis (2 of 3)

## Statistics > 2.5 Uncertainty analysis > Type A evaluations of bias (part 2 of 2)

### Only limited comparisons can be made among sources of possible bias

However, suppose that it is possible to make comparisons among, say, only two instruments and neither is known to be 'unbiased'. This scenario requires a different strategy because the average will not necessarily be an unbiased result. The best strategy if there is a significant difference between the instruments, and this should be tested, is to apply a 'zero' correction and assess a type A uncertainty of the correction.

### Guidelines for treatment of biases

The discussion above is intended to point out that there are many possible scenarios for biases and that they should be treated on a case-by-case basis. A plan is needed for:

- gathering data

- testing for bias (graphically and/or statistically)

- estimating biases

- assessing uncertainties associated with significant biases.

caused by:

- instruments

- operators

- configurations, geometries, etc.

- inhomogeneities

### Plan for testing for assessing bias

Measurements needed for assessing biases among instruments, say, requires a random sample of I (I > 1) instruments from those available and measurements on Q (Q >2) artifacts with each instrument. The same can be said for the other sources of possible bias. General strategies for dealing with significant biases are given in the table below.

Data collection and analysis for assessing biases related to:

- lack of resolution of instrument

- non-linearity of instrument

- drift

are addressed in the section on gauge studies.

### Sources of data for evaluating this type of bias

Databases for evaluating bias may be available from:

- check standards

- gauge R and R studies

- control measurements

Strategies for assessing corrections and uncertainties associated with significant biases

Type of bias | Examples | Type of correction | Uncertainty

1. Inconsistent | Sign change (+ to -) Varying magnitude | Zero | Based on maximum bias

2. Consistent | Instrument bias ~ same magnitude over many artifacts | Bias (for a single instrument) = difference from average over several instruments | Standard deviation of correction

3. Not correctable because of sparse data - consistent or inconsistent | Limited testing; e.g., only 2 instruments, operators, configurations, etc. | Zero | Standard deviation of correction

4. Not correctable - consistent | Lack of resolution, non-linearity, drift, material inhomogeneity | Zero | Based on maximum bias

### Strategy for no significant bias

If there is no significant bias over time, there is no correction and no contribution to uncertainty.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc533.htm

## Statistics > 2.5 Uncertainty analysis > Inconsistent bias

Inconsistent bias

### Strategy for inconsistent bias -- apply a zero correction

If there is significant bias but it changes direction over time, a zero correction is assumed and the standard deviation of the correction is reported as a type A uncertainty; namely,

s_correction = 1/√(3) MaxBias

### Computations based on uniform or normal distribution

The equation for estimating the standard deviation of the correction assumes that biases are uniformly distributed between {-max |bias|, + max |bias|}. This assumption is quite conservative. It gives a larger uncertainty than the assumption that the biases are normally distributed. If normality is a more reasonable assumption, substitute the number '3' for the 'square root of 3' in the equation above.

### Example of change in bias over time

The results of resistivity measurements with five probes on five silicon wafers are shown below for probe #283, which is the probe of interest at this level with the artifacts being 1 ohm.cm wafers. The bias for probe #283 is negative for run 1 and positive for run 2 with the runs separated by a two-month time period. The correction is taken to be zero.

```
          Table of biases (ohm.cm) for probe 283
            Wafer Probe    Run 1       Run 2

            -----------------------------------

              11   283   0.0000340  -0.0001841
              26   283  -0.0001000   0.0000861
              42   283   0.0000181   0.0000781
             131   283  -0.0000701   0.0001580
             208   283  -0.0000240   0.0001879

          Average  283  -0.0000284   0.0000652
```

A conservative assumption is that the bias could fall somewhere within the limits ± a, with a = maximum bias or 0.0000652 ohm.cm. The standard deviation of the correction is included as a type A systematic component of the uncertainty.

s_correction = 1/√(3) MaxBias = 0.000038 ohm.cm

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc5331.htm

## Statistics > 2.5 Uncertainty analysis > Consistent bias (part 1 of 2)

Consistent bias

### Consistent bias

Bias that is significant and persists consistently over time for a specific instrument, operator, or configuration should be corrected if it can be reliably estimated from repeated measurements. Results with the instrument of interest are then corrected to:

Corrected result = Measurement - Estimate of bias

The example below shows how bias can be identified graphically from measurements on five artifacts with five instruments and estimated from the differences among the instruments.

### Graph showing consistent bias for probe #5

An analysis of bias for five instruments based on measurements on five artifacts shows differences from the average for each artifact plotted versus artifact with instruments individually identified by a special plotting symbol. The plot is examined to determine if some instruments always read high or low relative to the other instruments, and if this behavior is consistent across artifacts. Notice that on the graph for resistivity probes, probe #2362, (#5 on the graph), which is the instrument of interest for this measurement process, consistently reads low relative to the other probes. This behavior is consistent over 2 runs that are separated by a two-month time period.

### Strategy - correct for bias

Because there is significant and consistent bias for the instrument of interest, the measurements made with that instrument should be corrected for its average bias relative to the other instruments.

### Computation of bias

Given the measurements,

Y_qi(q = 1,..., Q, I = 1,..., I)

on Q artifacts with I instruments, the average bias for instrument, I' say, is

B̄_(I') = 1/Q Σ_(q = 1)^Q (Y_(qI') - Ȳ_(q •))

where

Ȳ_(q •) = 1/I Σ_(i = 1)^I Y_qi.

### Computation of correction

The correction that should be made to measurements made with instrument I' is

Y_corrected = Y_measured - B̄_(I')

### Type A uncertainty of the correction

The type A uncertainty of the correction is the standard deviation of the average bias or

s_correction = 1/√(Q) s_bias = 1/√(Q) √(1/(Q - 1) Σ_(q = 1)^Q (Y_(qI') - Ȳ_(q •) - B̄_(I'))^2)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc5332.htm

## Statistics > 2.5 Uncertainty analysis > Consistent bias (part 2 of 2)

### Example of consistent bias for probe #2362 used to measure resistivity of silicon wafers

The table below comes from the table of resistivity measurements from a type A analysis of random effects with the average for each wafer subtracted from each measurement. The differences, as shown, represent the biases for each probe with respect to the other probes. Probe #2362 has an average bias, over the five wafers, of -0.02724 ohm.cm. If measurements made with this probe are corrected for this bias, the standard deviation of the correction is a type A uncertainty.

```
 Table of biases for probes and silicon wafers (ohm.cm)

                        Wafers
Probe      138      139       140       141      142
-------------------------------------------------------
    1   0.02476  -0.00356   0.04002   0.03938   0.00620
  181   0.01076   0.03944   0.01871  -0.01072   0.03761
  182   0.01926   0.00574  -0.02008   0.02458  -0.00439
 2062  -0.01754  -0.03226  -0.01258  -0.02802  -0.00110
 2362  -0.03725  -0.00936  -0.02608  -0.02522  -0.03830

Average bias for probe #2362 = - 0.02724

Standard deviation of bias = 0.01171 with
4 degrees of freedom  

Standard deviation of correction =
0.01171/sqrt(5) = 0.00523
```

### Note on different approaches to instrument bias

The analysis on this page considers the case where only one instrument is used to make the certification measurements; namely probe #2362, and the certified values are corrected for bias due to this probe. The analysis in the section on type A analysis of random effects considers the case where any one of the probes could be used to make the certification measurements.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc5332.htm

## Statistics > 2.5 Uncertainty analysis > Bias with sparse data (part 1 of 2)

### Strategy for dealing with limited data

The purpose of this discussion is to outline methods for dealing with biases that may be real but which cannot be estimated reliably because of the sparsity of the data. For example, a test between two, of many possible, configurations of the measurement process cannot produce a reliable enough estimate of bias to permit a correction, but it can reveal problems with the measurement process. The strategy for a significant bias is to apply a 'zero' correction. The type A uncertainty component is the standard deviation of the correction, and the calculation depends on whether the bias is

- inconsistent

- consistent

### Example of differences among wiring settings

An example is given of a study of wiring settings for a single gauge. The gauge, a 4-point probe for measuring resistivity of silicon wafers, can be wired in several ways. Because it was not possible to test all wiring configurations during the gauge study, measurements were made in only two configurations as a way of identifying possible problems.

### Data on wiring configurations

Measurements were made on six wafers over six days (except for 5 measurements on wafer 39) with probe #2062 wired in two configurations. This sequence of measurements was repeated after about a month resulting in two runs. A database of differences between measurements in the two configurations on the same day are analyzed for significance.

### Run software macro for making plotting differences between the 2 wiring configurations

A plot of the differences between the 2 configurations shows that the differences for run 1 are, for the most part, < zero, and the differences for run 2 are > zero. The following Dataplot commands produce the plot:

```
dimension 30 columns
skip 25
read mpc536.dat wafer day probe d1 d2
let n = count probe
let t = sequence 1 1 n
let zero = 0 for i = 1 1 n
lines dotted blank blank
characters blank 1 2
x1label = DIFFERENCES BETWEEN 2 WIRING CONFIGURATIONS 
x2label SEQUENCE BY WAFER AND DAY
plot zero d1 d2 vs t
```

### Statistical test for difference between 2 configurations

A t-statistic is used as an approximate test where we are assuming the differences are approximately normal. The average difference and standard deviation of the difference are required for this test. If

t = | √(N)/s_diff Avg_diff | > 2

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc5333.htm

## Statistics > 2.5 Uncertainty analysis > Bias with sparse data (part 2 of 2)

the difference between the two configurations is statistically significant.

The average and standard deviation computed from the N = 29 differences in each run from the table above are shown along with corresponding t-values which confirm that the differences are significant, but in opposite directions, for both runs.

```
Average differences between wiring configurations

 Run Probe    Average    Std dev    N    t

  1    2062      - 0.00383       0.00514     29    - 4.0

  2    2062      + 0.00489       0.00400     29    + 6.6 
```

### Run software macro for making t-test

The following Dataplot commands

```
let dff = n-1
let avgrun1 = average d1
let avgrun2 = average d2
let sdrun1 = standard deviation d1
let sdrun2 = standard deviation d2
let t1 = ((n-1)**.5)*avgrun1/sdrun1
let t2 = ((n-1)**.5)*avgrun2/sdrun2
print avgrun1 sdrun1 t1
print avgrun2 sdrun2 t2
let tcrit=tppf(.975,dff)
```

reproduce the statistical tests in the table.

```
 PARAMETERS AND CONSTANTS--

     AVGRUN1 -- -0.3834483E-02
     SDRUN1  --  0.5145197E-02
     T1      -- -0.4013319E+01

 PARAMETERS AND CONSTANTS--

     AVGRUN2 --  0.4886207E-02
     SDRUN2  --  0.4004259E-02
     T2      --  0.6571260E+01
```

### Case of inconsistent bias

The data reveal a significant wiring bias for both runs that changes direction between runs. Because of this inconsistency, a 'zero' correction is applied to the results, and the type A uncertainty is taken to be

s_correction = 1/√(3) MaxBias

For this study, the type A uncertainty for wiring bias is

s_correction = 1/√(3) 0.00489 ohm.cm = 0.0028 ohm.cm

### Case of consistent bias

Even if the bias is consistent over time, a 'zero' correction is applied to the results, and for a single run, the estimated standard deviation of the correction is

s_correction = 1/√(N) s_diff

For two runs (1 and 2), the estimated standard deviation of the correction is

s_correction = 1/√(2N) √(s_diff_1^2 + s_diff_2^2)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc5333.htm

## Statistics > 2.5 Uncertainty analysis > Type B evaluations

Type B evaluations

### Type B evaluations apply to both error and bias

Type B evaluations can apply to both random error and bias. The distinguishing feature is that the calculation of the uncertainty component is not based on a statistical analysis of data. The distinction to keep in mind with regard to random error and bias is that:

- random errors cannot be corrected

- biases can, theoretically at least, be corrected or eliminated from the result.

### Sources of type B evaluations

Some examples of sources of uncertainty that lead to type B evaluations are:

- Reference standards calibrated by another laboratory

- Physical constants used in the calculation of the reported value

- Environmental effects that cannot be sampled

- Possible configuration/geometry misalignment in the instrument

- Lack of resolution of the instrument

### Documented sources of uncertainty from other processes

Documented sources of uncertainty, such as calibration reports for reference standards or published reports of uncertainties for physical constants, pose no difficulties in the analysis. The uncertainty will usually be reported as an expanded uncertainty, U, which is converted to the standard uncertainty,

u = U/k

If the k factor is not known or documented, it is probably conservative to assume that k = 2.

### Sources of uncertainty that are local to the measurement process

Sources of uncertainty that are local to the measurement process but which cannot be adequately sampled to allow a statistical analysis require type B evaluations. One technique, which is widely used, is to estimate the worst-case effect, a, for the source of interest, from

- experience

- scientific judgment

- scant data

A standard deviation, assuming that the effect is two-sided, can then be computed based on a uniform, triangular, or normal distribution of possible effects.

Following the Guide to the Expression of Uncertainty of Measurement (GUM), the convention is to assign infinite degrees of freedom to standard deviations derived in this manner.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc54.htm

## Statistics > 2.5 Uncertainty analysis > Standard deviations from assumed distributions

Standard deviations from assumed distributions

### Difficulty of obtaining reliable uncertainty estimates

The methods described on this page attempt to avoid the difficulty of allowing for sources of error for which reliable estimates of uncertainty do not exist. The methods are based on assumptions that may, or may not, be valid and require the experimenter to consider the effect of the assumptions on the final uncertainty.

### Difficulty of obtaining reliable uncertainty estimates

The ISO guidelines do not allow worst-case estimates of bias to be added to the other components, but require they in some way be converted to equivalent standard deviations. The approach is to consider that any error or bias, for the situation at hand, is a random draw from a known statistical distribution. Then the standard deviation is calculated from known (or assumed) characteristics of the distribution. Distributions that can be considered are:

- Uniform

- Triangular

- Normal (Gaussian)

### Standard deviation for a uniform distribution

The uniform distribution leads to the most conservative estimate of uncertainty; i.e., it gives the largest standard deviation. The calculation of the standard deviation is based on the assumption that the end-points, ± a, of the distribution are known. It also embodies the assumption that all effects on the reported value, between -a and +a, are equally likely for the particular source of uncertainty.

s_source = 1/√(3) a

### Standard deviation for a triangular distribution

The triangular distribution leads to a less conservative estimate of uncertainty; i.e., it gives a smaller standard deviation than the uniform distribution. The calculation of the standard deviation is based on the assumption that the end-points, ± a, of the distribution are known and the mode of the triangular distribution occurs at zero.

s_source = 1/√(6) a

### Standard deviation for a normal distribution

The normal distribution leads to the least conservative estimate of uncertainty; i.e., it gives the smallest standard deviation. The calculation of the standard deviation is based on the assumption that the end-points, ± a, encompass 99.7 percent of the distribution.

s_source = 1/3 a

### Degrees of freedom

In the context of using the Welch-Saitterthwaite formula with the above distributions, the degrees of freedom is assumed to be infinite.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc541.htm

## Statistics > 2.5 Uncertainty analysis > Propagation of error considerations (part 1 of 2)

The approach to uncertainty analysis that has been followed up to this point in the discussion has been what is called a top-down approach. Uncertainty components are estimated from direct repetitions of the measurement result. To contrast this with a propagation of error approach, consider the simple example where we estimate the area of a rectangle from replicate measurements of length and width. The area

area = length · width

can be computed from each replicate. The standard deviation of the reported area is estimated directly from the replicates of area.

### Advantages of top-down approach

This approach has the following advantages:

- proper treatment of covariances between measurements of length and width

- proper treatment of unsuspected sources of error that would emerge if measurements covered a range of operating conditions and a sufficiently long time period

- independence from propagation of error model

### Propagation of error approach combines estimates from individual auxiliary measurements

The formal propagation of error approach is to compute:

- standard deviation from the length measurements

- standard deviation from the width measurements

and combine the two into a standard deviation for area using the approximation for products of two variables (ignoring a possible covariance between length and width),

s_area = √(width^2 · s_length^2 + length^2 · s_width^2)

### Exact formula

Goodman (1960) derived an exact formula for the variance between two products. Given two random variables, x and y (correspond to width and length in the above approximate formula), the exact formula for the variance is:

V(x̄ ȳ) = 1/n [ X^2 V(y) + Y^2 V(x) + 2XYE_11 + 2X E_12/n + 2Y E_21/n + (V(x) V(y))/n + (Cov((Δ x)^2, (Δ y)^2) - E_11^2)/(n^2) ]

with

- X = E(x) and Y = E(y) (corresponds to width and length, respectively, in the approximate formula)

- V(x) is the variance of x and V(y) is the variance y (corresponds to s^2 for width and length, respectively, in the approximate formula)

- E_ij = (Δ x)^i, (Δ y)^j where Δ x = x - X and Δ y = y - Y

- Cov((Δ x)^2, (Δ y)^2) = E_22 - V(x) V(y)

To obtain the standard deviation, simply take the square root of the above formula. Also, an estimate of the statistic is obtained by substituting sample estimates for the corresponding population values on the right hand side of the equation.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc55.htm

## Statistics > 2.5 Uncertainty analysis > Propagation of error considerations (part 2 of 2)

### Approximate formula assumes indpendence

The approximate formula assumes that length and width are independent. The exact formula assumes that length and width are not independent.

### Disadvantages of propagation of error approach

In the ideal case, the propagation of error estimate above will not differ from the estimate made directly from the area measurements. However, in complicated scenarios, they may differ because of:

- unsuspected covariances

- disturbances that affect the reported value and not the elementary measurements (usually a result of mis-specification of the model)

- mistakes in propagating the error through the defining formulas

### Propagation of error formula

Sometimes the measurement of interest cannot be replicated directly and it is necessary to estimate its uncertainty via propagation of error formulas (Ku). The propagation of error formula for

Y = f(X, Z,...)

a function of one or more variables with measurements, (X, Z,...) gives the following estimate for the standard deviation of Y:

s_y = √(((∂ Y)/(∂ X))^2 s_x^2 + ((∂ Y)/(∂ Z))^2 s_z^2 +... + ((∂ Y)/(∂ X)) ((∂ Y)/(∂ Z)) s_xz +...)

where

- s_x is the standard deviation of the X measurements

- s_z is the standard deviation of Z measurements

- s_y is the standard deviation of Y measurements

- ∂ Y / ∂ X is the partial derivative of the function Y with respect to X, etc.

- s_xz is the estimated covariance between the X,Z measurements

### Treatment of covariance terms

Covariance terms can be difficult to estimate if measurements are not made in pairs. Sometimes, these terms are omitted from the formula. Guidance on when this is acceptable practice is given below:

- If the measurements of X, Z are independent, the associated covariance term is zero.

- Generally, reported values of test items from calibration designs have non-zero covariances that must be taken into account if Y is a summation such as the mass of two weights, or the length of two gage blocks end-to-end, etc.

- Practically speaking, covariance terms should be included in the computation only if they have been estimated from sufficient data. See Ku (1966) for guidance on what constitutes sufficient data.

### Sensitivity coefficients

The partial derivatives are the sensitivity coefficients for the associated components.

### Examples of propagation of error analyses

Examples of propagation of error that are shown in this chapter are:

- Case study of propagation of error for resistivity measurements

- Comparison of check standard analysis and propagation of error for linear calibration

- Propagation of error for quadratic calibration showing effect of covariance terms

### Specific formulas

Formulas for specific functions can be found in the following sections:

- functions of a single variable

- functions of two variables

- functions of many variables

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc55.htm

## Statistics > 2.5 Uncertainty analysis > Formulas for functions of one variable

Formulas for functions of one variable

### Case: Y=f(X,Z)

Standard deviations of reported values that are functions of a single variable are reproduced from a paper by H. Ku (Ku).

The reported value, Y, is a function of the average of N measurements on a single variable.

Notes | Function Y of X̄ X̄ is an average of N measurements | Standard deviation of Y s_x = standard deviation of X

Y = X̄ | 1/√(N) s_x

Y = (X̄)/(1 + X̄) | s_x/(√(N) (1 + X̄)^2)

Y = (X̄)^2 | (2 X̄)/√(N) s_x

Y = √(X̄) | s_x/(2√(N X̄))

Y = ln X̄ | s_x/(X̄ √(N))

Approximation could be seriously in error if N is small | Y = e^(X̄) | (e^(X̄))/√(N) s_x

Not directly derived from the formulas | Y = 100/(X̄) s_x | Y/(√(2(N - 1))) Note: we need to assume that the original data follow an approximately normal distribution.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc551.htm

## Statistics > 2.5 Uncertainty analysis > Formulas for functions of two variables

Formulas for functions of two variables

### Case: Y=f(X,Z)

Standard deviations of reported values that are functions of measurements on two variables are reproduced from a paper by H. Ku (Ku).

The reported value, Y is a function of averages of N measurements on two variables.

Function Y of X̄ , Z̄ X̄ and Z̄ are averages of N measurements | Standard deviation of Y s_x = standard deviation of X s_z = standard deviation of Z s_xz = covariance of X,Z Note: Covariance term is to be included only if there is a reliable estimate

Y = A X̄ + B Z̄ | 1/√(N) √(A^2 s_x^2 + B^2 s_z^2 + 2AB s_xz)

Y = (X̄)/(Z̄) | 1/√(N) (X̄)/(Z̄) √((s_x^2)/((X̄)^2) + (s_z^2)/((Z̄)^2) - 2 s_xz/(X̄ Z̄))

Y = (X̄)/(X̄ + Z̄) | (Y/(X̄))^2 1/√(N) √((X̄)^2 s_z^2 + (Z̄)^2 s_x^2 - 2 X̄ Z̄ s_xz)

Y = X̄ Z̄ | (X̄ Z̄)/√(N) √((s_x^2)/(X̄^2) + (s_z^2)/(Z̄^2) + 2 s_xz/(X̄ Z̄))

Y = c(X̄)^a (Z̄)^b | Y/√(N) √(a^2 (s_x^2)/(X̄^2) + b^2 (s_z^2)/(Z̄^2) + 2ab s_xz/(X̄ Z̄)) Note: this is an approximation. The exact result could be obtained starting from the exact formula for the standard deviation of a product derived by Goodman (1960) .

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc552.htm

## Statistics > 2.5 Uncertainty analysis > Propagation of error for many variables

Propagation of error for many variables

### Example from fluid flow with a nonlinear function

Computing uncertainty for measurands based on more complicated functions can be done using basic propagation of errors principles. For example, suppose we want to compute the uncertainty of the discharge coefficient for fluid flow (Whetstone et al.). The measurement equation is

C_d = (ṁ √(1 - (d/D)^4))/(K d^2 F √(ρ) √(Δ P))

where

C_d = discharge coefficient; ṁ = mass flow rate; d = orifice diameter; D = pipe diameter; ρ = fluid density; Δ P = differential pressure; K = constant; F = thermal expansion factor (constant)

Assuming the variables in the equation are uncorrelated, the squared uncertainty of the discharge coefficient is

s^2_Cd = [ (∂ C_d)/(∂ ṁ) ]^2 s^2_(ṁ) + [ (∂ C_d)/(∂ d) ]^2 s^2_d + [ (∂ C_d)/(∂ D) ]^2 s^2_D + [ (∂ C_d)/(∂ ρ) ]^2 s^2_ρ + [ (∂ C_d)/(∂ Δ P) ]^2 s^2_(Δ P)

and the partial derivatives are the following.

(∂ C_d)/(∂ ṁ) = (√(1 - (d/D)^4))/(K d^2 F √(ρ) √(Δ P))

(∂ C_d)/(∂ d) = (-2ṁ d)/(K F D^4 √(ρ) √(Δ P) √(1 - (d/D)^4)) - (2 ṁ √(1 - (d/D)^4))/(K d^3 F √(ρ) √(Δ P))

(∂ C_d)/(∂ D) = (2 ṁ d^2)/(K F D^5 √(ρ) √(Δ P) √(1 - (d/D)^4))

(∂ C_d)/(∂ ρ) = (- ṁ √(1 - (d/D)^4))/(2 K d^2 F ρ^(3/2) √(Δ P))

(∂ C_d)/(∂ Δ P) = (- ṁ √(1 - (d/D)^4))/(2 K d^2 F √(ρ) (Δ P)^(3/2))

### Software can simplify propagation of error

Propagation of error for more complicated functions can be done reliably with software capable of symbolic computations or algebraic representations.

Symbolic computation software can also be used to combine the partial derivatives with the appropriate standard deviations, and then the standard deviation for the discharge coefficient can be evaluated and plotted for specific values of the secondary variables, as shown in the comparison of check standard analysis and propagation of error.

### Simplification for dealing with multiplicative variables

Propagation of error for several variables can be simplified considerably for the special case where:

- the function, Y, is a simple multiplicative function of secondary variables, and

- uncertainty is evaluated as a percentage.

For three variables, X, Z, W, the function

Y = X · Z · W

has a standard deviation in absolute units of

s_Y = √((ZW)^2 s_x^2 + (XW)^2 s_z^2 + (XZ)^2 s_w^2); = Y √((s_x^2)/(X^2) + (s_z^2)/(Z^2) + (s_w^2)/(W^2))

In percent units, the standard deviation can be written as

s_Y/Y = √((s_x^2)/(X^2) + (s_z^2)/(Z^2) + (s_w^2)/(W^2))

if all covariances are negligible. These formulas are easily extended to more than three variables.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc553.htm

## Statistics > 2.5 Uncertainty analysis > Uncertainty budgets and sensitivity coefficients (part 1 of 2)

Uncertainty budgets and sensitivity coefficients

Uncertainty components are listed in a table along with their corresponding sensitivity coefficients, standard deviations and degrees of freedom. A table of typical entries illustrates the concept.

```
Typical budget of type A and type B uncertainty components
```

Type A components | Sensitivity coefficient | Standard deviation | Degrees freedom

1. Time (repeatability) | a_1 | s_1 | ν_1

2. Time (reproducibility) | a_2 | s_2 | ν_2

3. Time (long-term) | a_3 | s_3 | ν_3

Type B components

4. Reference standard | (nominal test / nominal ref) | s_4 | ν_4

### Sensitivity coefficients show how components are related to result

The sensitivity coefficient shows the relationship of the individual uncertainty component to the standard deviation of the reported value for a test item. The sensitivity coefficient relates to the result that is being reported and not to the method of estimating uncertainty components where the uncertainty, u, is

u = √(Σ_(i = 1)^R a_i^2 s_i^2)

### Sensitivity coefficients for type A components of uncertainty

This section defines sensitivity coefficients that are appropriate for type A components estimated from repeated measurements. The pages on type A evaluations, particularly the pages related to estimation of repeatability and reproducibility components, should be reviewed before continuing on this page. The convention for the notation for sensitivity coefficients for this section is that:

- a_1 refers to the sensitivity coefficient for the repeatability standard deviation, s_1

- a_2 refers to the sensitivity coefficient for the reproducibility standard deviation, s_2

- a_3 refers to the sensitivity coefficient for the stability standard deviation, s_3

with some of the coefficients possibly equal to zero.

### Note on long-term errors

Even if no day-to-day nor run-to-run measurements were made in determining the reported value, the sensitivity coefficient is non-zero if that standard deviation proved to be significant in the analysis of data.

### Sensitivity coefficients for other type A components of random error

Procedures for estimating differences among instruments, operators, etc., which are treated as random components of uncertainty in the laboratory, show how to estimate the standard deviations so that the sensitivity coefficients = 1.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc56.htm

## Statistics > 2.5 Uncertainty analysis > Uncertainty budgets and sensitivity coefficients (part 2 of 2)

### Sensitivity coefficients for type A components for bias

This Handbook follows the ISO guidelines in that biases are corrected (correction may be zero), and the uncertainty component is the standard deviation of the correction. Procedures for dealing with biases show how to estimate the standard deviation of the correction so that the sensitivity coefficients are equal to one.

### Sensitivity coefficients for specific applications

The following pages outline methods for computing sensitivity coefficients where the components of uncertainty are derived in the following manner:

- From measurements on the test item itself

- From measurements on a check standard

- From measurements in a 2-level design

- From measurements in a 3-level design

and give an example of an uncertainty budget with sensitivity coefficients from a 3-level design.

### Sensitivity coefficients for type B evaluations

The majority of sensitivity coefficients for type B evaluations will be one with a few exceptions. The sensitivity coefficient for the uncertainty of a reference standard is the nominal value of the test item divided by the nominal value of the reference standard.

### Case study-sensitivity coefficients for propagation of error

If the uncertainty of the reported value is calculated from propagation of error, the sensitivity coefficients are the multipliers of the individual variance terms in the propagation of error formula. Formulas are given for selected functions of:

- functions of a single variable

- functions of two variables

- several variables

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc56.htm

## Statistics > 2.5 Uncertainty analysis > Sensitivity coefficients for measurements on the test item

Sensitivity coefficients for measurements on the test item

### From data on the test item itself

If the temporal component is estimated from N short-term readings on the test item itself

Y_1, Y_2,..., Y_N

and

s_1 = 1/√(N - 1) √(Σ_(i = 1)^N (Y_i - Ȳ)^2)

and the reported value is the average, the standard deviation of the reported value is

s_(reported value) = 1/√(N) s_1

with degrees of freedom ν_1 = N - 1.

### Sensitivity coefficients

The sensitivity coefficient is a_1 = √(1/N). The risk in using this method is that it may seriously underestimate the uncertainty.

### To improve the reliability of the uncertainty calculation

If possible, the measurements on the test item should be repeated over M days and averaged to estimate the reported value. The standard deviation for the reported value is computed from the daily averages, and the standard deviation for the temporal component is:

s_(reported value) = 1/√(M) √(1/(M - 1) Σ_(m = 1)^M (Ȳ_(m •) - Ȳ_(• •))^2)

with degrees of freedom ν_2 = M - 1 where Ȳ_(m •) are the daily averages and Ȳ_(• •) is the grand average.

The sensitivity coefficients are: a_1 = 0; a_2 = √(1/M).

### Note on long-term errors

Even if no day-to-day nor run-to-run measurements were made in determining the reported value, the sensitivity coefficient is non-zero if that standard deviation proved to be significant in the analysis of data.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc561.htm

## Statistics > 2.5 Uncertainty analysis > Sensitivity coefficients for measurements on a check standard

Sensitivity coefficients for measurements on a check standard

### From measurements on check standards

If the temporal component of the measurement process is evaluated from measurements on a check standard and there are M days (M = 1 is permissible) of measurements on the test item that are structured in the same manner as the measurements on the check standard, the standard deviation for the reported value is

s_(reported value) = 1/√(M) s_2

with degrees of freedom ν_2 = K - 1 from the K entries in the check standard database.

### Standard deviation from check standard measurements

The computation of the standard deviation from the check standard values and its relationship to components of instrument precision and day-to-day variability of the process are explained in the section on two-level nested designs using check standards.

### Sensitivity coefficients

The sensitivity coefficients are: a_1 = 0; a_2 = √(1/M).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc562.htm

## Statistics > 2.5 Uncertainty analysis > Sensitivity coefficients for measurements from a 2-level design

### Sensitivity coefficients from a 2-level design

If the temporal components are estimated from a 2-level nested design, and the reported value for a test item is an average over

- N short-term repetitions

- M (M = 1 is permissible) days

of measurements on the test item, the standard deviation for the reported value is:

s_(reported value) = √(1/M s_days^2 + 1/MN s_1^2)

See the relationships in the section on 2-level nested design for definitions of the standard deviations and their respective degrees of freedom.

### Problem with estimating degrees of freedom

If degrees of freedom are required for the uncertainty of the reported value, the formula above cannot be used directly and must be rewritten in terms of the standard deviations, s_1 and s_2.

s_(reported value) = √(1/M s_2^2 + (J - N)/MNJ s_1^2)

### Sensitivity coefficients

The sensitivity coefficients are: a_1 = √(((J - N))/MNJ); a_2 = √(1/M).

Specific sensitivity coefficients are shown in the table below for selections of N, M.

```
  Sensitivity coefficients for two components 
              of uncertainty
```

Number short-term N | Number day-to-day M | Short-term sensitivity coefficient a_1 | Day-to-day sensitivity coefficient a_2

1 | 1 | √((J - 1)/J) | 1

N | 1 | √((J - N)/(NJ)) | 1

N | M | √((J - N)/(MNJ)) | √(1/M)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc563.htm
