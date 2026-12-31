<!-- membrick-skill-reference -->
# 2.5 Uncertainty analysis (3 of 3)

## Statistics > 2.5 Uncertainty analysis > Sensitivity coefficients for measurements from a 3-level design

Sensitivity coefficients for measurements from a 3-level design

If the temporal components are estimated from a 3-level nested design and the reported value is an average over

- N short-term repetitions

- M days

- P runs

of measurements on the test item, the standard deviation for the reported value is:

s_(reported value) = √(1/P s_runs^2 + 1/PM s_days^2 + 1/PMN s_1^2)

See the section on analysis of variability for definitions and relationships among the standard deviations shown in the equation above.

### Problem with estimating degrees of freedom

If degrees of freedom are required for the uncertainty, the formula above cannot be used directly and must be rewritten in terms of the standard deviations s_1, s_2, and s_3.

s_(reported value) = √(1/P s_3^2 + (K - M)/PMK s_2^2 + (J - N)/PMNJ s_1^2)

### Sensitivity coefficients

The sensitivity coefficients are:

a_1 = √(((J - N))/PMNJ); a_2 = √(((K - M))/PMK); a_3 = √(1/P)

Specific sensitivity coefficients are shown in the table below for selections of N, M, P. In addition, the following constraints must be observed:

J must be ≥ N and K must be ≤ M

```
     Sensitivity coefficients for three components of uncertainty
```

Number short-term N | Number day-to-day M | Number run-to-run P | Short-term sensitivity coefficient a_1 | Day-to-day sensitivity coefficient a_2 | Run-to-run sensitivity coefficient a_3

1 | 1 | 1 | √((J - 1)/J) | √((K - 1)/K) | 1

N | 1 | 1 | √((J - N)/(NJ)) | √((K - 1)/K) | 1

N | M | 1 | √((J - N)/(MNJ)) | √((K - M)/(MK)) | 1

N | M | P | √((J - N)/(PMNJ)) | √((K - M)/(MPK)) | √(1/P)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc564.htm

## Statistics > 2.5 Uncertainty analysis > Example of uncertainty budget

Example of uncertainty budget

### Example of uncertainty budget for three components of temporal uncertainty

An uncertainty budget that illustrates several principles of uncertainty analysis is shown below. The reported value for a test item is the average of N short-term measurements where the temporal components of uncertainty were estimated from a 3-level nested design with J short-term repetitions over K days.

The number of measurements made on the test item is the same as the number of short-term measurements in the design; i.e., N = J. Because there were no repetitions over days or runs on the test item, M = 1; P = 1. The sensitivity coefficients for this design are shown on the foregoing page.

### Example of instrument bias

This example also illustrates the case where the measuring instrument is biased relative to the other instruments in the laboratory, with a bias correction applied accordingly. The sensitivity coefficient, given that the bias correction is based on measurements on Q artifacts, is defined as a_4 = 1, and the standard deviation, s_4, is the standard deviation of the correction.

```
Example of error budget for type A and type B uncertainties
```

Type A components | Sensitivity coefficient | Standard deviation | Degrees freedom

1. Repeatability | a_1 = 0 | s_1 | J - 1

2. Reproducibility | a_2 = √((K - 1)/K) | s_2 | K - 1

3. Stability | a_3 = 1 | s_3 | L - 1

4. Instrument bias | a_4 = 1 | s_4 | Q - 1

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc565.htm

## Statistics > 2.5 Uncertainty analysis > Standard and expanded uncertainties

Standard and expanded uncertainties

### Definition of standard uncertainty

The sensitivity coefficients and standard deviations are combined by root sum of squares to obtain a 'standard uncertainty'. Given R components, the standard uncertainty is:

u = √(Σ_(i = 1)^R a_i^2 s_i^2)

### Expanded uncertainty assures a high level of confidence

If the purpose of the uncertainty statement is to provide coverage with a high level of confidence, an expanded uncertainty is computed as

U = k · u

where k is chosen to be the t_(1 - α/2, ν) critical value from the t-table with ν degrees of freedom. For large degrees of freedom, k = 2 approximates 95 % coverage.

### Interpretation of uncertainty statement

The expanded uncertainty defined above is assumed to provide a high level of coverage for the unknown true value of the measurement of interest so that for any measurement result, Y,

Y - U ≤ True Value ≤ Y + U

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc57.htm

## Statistics > 2.5 Uncertainty analysis > Degrees of freedom

Degrees of freedom

### Degrees of freedom for individual components of uncertainty

Degrees of freedom for type A uncertainties are the degrees of freedom for the respective standard deviations. Degrees of freedom for Type B evaluations may be available from published reports or calibration certificates. Special cases where the standard deviation must be estimated from fragmentary data or scientific judgment are assumed to have infinite degrees of freedom; for example,

- Worst-case estimate based on a robustness study or other evidence

- Estimate based on an assumed distribution of possible errors

- Type B uncertainty component for which degrees of freedom are not documented

### Degrees of freedom for the standard uncertainty

Degrees of freedom for the standard uncertainty, u, which may be a combination of many standard deviations, is not generally known. This is particularly troublesome if there are large components of uncertainty with small degrees of freedom. In this case, the degrees of freedom is approximated by the Welch-Satterthwaite formula (Brownlee).

ν = (u^4)/(Σ_(i = 1)^R (a_i^4 s_i^4)/ν_i)

### Case study: Uncertainty and degrees of freedom

A case study of type A uncertainty analysis shows the computations of temporal components of uncertainty; instrument bias; geometrical bias; standard uncertainty; degrees of freedom; and expanded uncertainty.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc571.htm

## Statistics > 2.5 Uncertainty analysis > Treatment of uncorrected bias

Treatment of uncorrected bias

### Background

The ISO Guide ( ISO) for expressing measurement uncertainties assumes that all biases are corrected and that the uncertainty applies to the corrected result. For measurements at the factory floor level, this approach has several disadvantages. It may not be practical, may be expensive and may not be economically sound to correct for biases that do not impact the commercial value of the product (Turgel and Vecchia).

### Reasons for not correcting for bias

Corrections may be expensive to implement if they require modifications to existing software and "paper and pencil" corrections can be both time consuming and prone to error. In the scientific or metrology laboratory, biases may be documented in certain situations, but the mechanism that causes the bias may not be fully understood, or repeatable, which makes it difficult to argue for correction. In these cases, the best course of action is to report the measurement as taken and adjust the uncertainty to account for the "bias".

### The question is how to adjust the uncertainty

A method needs to be developed which assures that the resulting uncertainty has the following properties (Phillips and Eberhardt):

- The final uncertainty must be greater than or equal to the uncertainty that would be quoted if the bias were corrected.

- The final uncertainty must reduce to the same uncertainty given that the bias correction is applied.

- The level of coverage that is achieved by the final uncertainty statement should be at least the level obtained for the case of corrected bias.

- The method should be transferable so that both the uncertainty and the bias can be used as components of uncertainty in another uncertainty statement.

- The method should be easy to implement.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc58.htm

## Statistics > 2.5 Uncertainty analysis > Computation of revised uncertainty

Computation of revised uncertainty

### Definition of the bias and corrected measurement

If the bias is δ and the corrected measurement is defined by

Y_cor = Y - δ,

the corrected value of Y has the usual expanded uncertainty interval which is symmetric around the unknown true value for the measurement process and is of the following type:

Y_cor - U ≤ True Value ≤ Y_cor + U

### Definition of asymmetric uncertainty interval to account for uncorrected measurement

If no correction is made for the bias, the uncertainty interval is contaminated by the effect of the bias term as follows:

Y - (U + δ) ≤ True Value ≤ Y + (U - δ)

and can be rewritten in terms of upper and lower endpoints that are asymmetric around the true value; namely,

Y - U_(-) ≤ True Value ≤ Y + U_(+)

### Conditions on the relationship between the bias and U

The definition above can lead to a negative uncertainty limit; e.g., if the bias is positive and greater than U, the upper endpoint becomes negative. The requirement that the uncertainty limits be greater than or equal to zero for all values of the bias guarantees non-negative uncertainty limits and is accepted at the cost of somewhat wider uncertainty intervals. This leads to the following set of restrictions on the uncertainty limits:

U_(-) = { U + δ if U + δ > 0; 0 if U + δ ≤ 0; .

U_(+) = { U - δ if U - δ > 0; 0 if U - δ ≤ 0.

### Situation where bias is not known exactly but must be estimated

If the bias is not known exactly, its magnitude is estimated from repeated measurements, from sparse data or from theoretical considerations, and the standard deviation is estimated from repeated measurements or from an assumed distribution. The standard deviation of the bias becomes a component in the uncertainty analysis with the standard uncertainty restructured to be:

u_c = √(u^2 + u_bias^2)

and the expanded uncertainty limits become:

Limits = { U_(-) = k · u_c + δ; U_(+) = k · u_c - δ.

### Interpretation

The uncertainty intervals described above have the desirable properties outlined on a previous page. For more information on theory and industrial examples, the reader should consult the paper by the authors of this technique (Phillips and Eberhardt).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc581.htm
