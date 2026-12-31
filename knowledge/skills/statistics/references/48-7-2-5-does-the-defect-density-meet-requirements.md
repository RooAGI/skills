<!-- membrick-skill-reference -->
# 7.2.5 Does the defect density meet requirements?

## Statistics > 7.2.5 Does the defect density meet requirements? > Does the defect density meet requirements? (part 1 of 2)

Does the defect density meet requirements?

### Testing defect densities is based on the Poisson distribution

The number of defects observed in an area of size A units is often assumed to have a Poisson distribution with parameter A × D, where D is the actual process defect density (D is defects per unit area). In other words:

P(Number of Defects = n) = ((AD)^n)/(n!) e^-AD.

The questions of primary interest for quality control are:

- Is the defect density within prescribed limits?

- Is the defect density less than a prescribed limit?

- Is the defect density greater than a prescribed limit?

### Normal approximation to the Poisson

We assume that AD is large enough so that the normal approximation to the Poisson applies (in other words, AD > 10 for a reasonable approximation and AD > 20 for a good one). That translates to

P(Number of Defects < n) = Φ ((n - AD)/√(AD)),

where Φ is the standard normal distribution function.

### Test statistic based on a normal approximation

If, for a sample of area A with a defect density target of D_0, a defect count of C is observed, then the test statistic,

Z = (C - AD_0)/√(AD_0),

can be used exactly as shown in the discussion of the test statistic for fraction defectives in the preceding section.

### Testing the hypothesis that the process defect density is less than or equal to D_0

For example, after choosing a sample size of area A (see below for sample size calculation) we can reject that the process defect density is less than or equal to the target D_0 if the number of defects C in the sample is greater than C_A, where

C_A = z_(1 - α) √(AD_0) + AD_0,

and z_(1 - α) is the 100(1 - α) percentile of the standard normal distribution. The test significance level is 100(1 - α). For a 90 % significance level use z_0.90 = 1.282 and for a 95 % test use z_0.95 = 1.645. α is the maximum risk that an acceptable process with a defect density at least as low as D_0 "fails" the test.

### Choice of sample size (or area) to examine for defects

In order to determine a suitable area A to examine for defects, you first need to choose an unacceptable defect density level. Call this unacceptable defect density D_1 = k D_0, where k > 1.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc25.htm

## Statistics > 7.2.5 Does the defect density meet requirements? > Does the defect density meet requirements? (part 2 of 2)

We want to have a probability of less than or equal to β is of "passing" the test (and not rejecting the hypothesis that the true level is D_0 or better) when, in fact, the true defect level is D_1 or worse. Typically β will be 0.2, 0.1 or 0.05. Then we need to count defects in a sample size of area A, where A is equal to

A = k/D_0 (((z_(1 - α))/() √(k) - z_β)/(k - 1))^2.

### Example

Suppose the target is D_0 = 4 defects per wafer and we want to verify a new process meets that target. We choose α = 0.1 to be the chance of failing the test if the new process is as good as D_0 (α = the Type I error probability or the "producer's risk") and we choose β = 0.1 for the chance of passing the test if the new process is as bad as 6 defects per wafer (β = the Type II error probability or the "consumer's risk"). That means z_(1 - α) = 1.282 and z_β = -1.282.

The sample size needed is A wafers, where

A = 1.5/4 ((1.282/√(1.5) - (-1.282))/(k - 1))^2 = 8.1,

which we round up to 9.

The test criteria is to "accept" that the new process meets target unless the number of defects in the sample of 9 wafers exceeds

C_A = z_(1 - α) √(AD_0) + AD_0 = 1.282 √(36) + 36 = 43.7.

In other words, the reject criteria for the test of the new process is 44 or more defects in the sample of 9 wafers.

Note: Technically, all we can say if we run this test and end up not rejecting is that we do not have statistically significant evidence that the new process exceeds target. However, the way we chose the sample size for this test assures us we most likely would have had statistically significant evidence for rejection if the process had been as bad as 1.5 times the target.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/prc/section2/prc25.htm
