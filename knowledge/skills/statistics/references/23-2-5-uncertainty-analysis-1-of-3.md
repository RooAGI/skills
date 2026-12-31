<!-- membrick-skill-reference -->
# 2.5 Uncertainty analysis (1 of 3)

## Statistics > 2.5 Uncertainty analysis > Uncertainty analysis

Uncertainty analysis

### Uncertainty measures 'goodness' of a test result

This section discusses the uncertainty of measurement results. Uncertainty is a measure of the 'goodness' of a result. Without such a measure, it is impossible to judge the fitness of the value as a basis for making decisions relating to health, safety, commerce or scientific excellence.

### Contents

- What are the issues for uncertainty analysis?

- Approach to uncertainty analysis

- Steps

- Type A evaluations

- Type A evaluations of random error

- Time-dependent components

- Measurement configurations

- Type A evaluations of material inhomogeneities

- Data collection and analysis

- Type A evaluations of bias

- Treatment of inconsistent bias

- Treatment of consistent bias

- Treatment of bias with sparse data

- Type B evaluations

- Assumed distributions

- Propagation of error considerations

- Functions of a single variable

- Functions of two variables

- Functions of several variables

- Error budgets and sensitivity coefficients

- Sensitivity coefficients for measurements on the test item

- Sensitivity coefficients for measurements on a check standard

- Sensitivity coefficients for measurements with a 2-level design

- Sensitivity coefficients for measurements with a 3-level design

- Example of error budget

- Standard and expanded uncertainties

- Degrees of freedom

- Treatment of uncorrected bias

- Computation of revised uncertainty

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc5.htm

## Statistics > 2.5 Uncertainty analysis > Issues (part 1 of 2)

Issues

### Issues for uncertainty analysis

Evaluation of uncertainty is an ongoing process that can consume time and resources. It can also require the services of someone who is familiar with data analysis techniques, particularly statistical analysis. Therefore, it is important for laboratory personnel who are approaching uncertainty analysis for the first time to be aware of the resources required and to carefully lay out a plan for data collection and analysis.

### Problem areas

Some laboratories, such as test laboratories, may not have the resources to undertake detailed uncertainty analyses even though, increasingly, quality management standards such as the ISO 9000 series are requiring that all measurement results be accompanied by statements of uncertainty.

Other situations where uncertainty analyses are problematical are:

- One-of-a-kind measurements

- Dynamic measurements that depend strongly on the application for the measurement

### Directions being pursued

What can be done in these situations? There is no definitive answer at this time. Several organizations, such as the National Conference of Standards Laboratories (NCSL) and the International Standards Organization (ISO) are investigating methods for dealing with this problem, and there is a document in draft that will recommend a simplified approach to uncertainty analysis based on results of interlaboratory tests.

### Relationship to interlaboratory test results

Many laboratories or industries participate in interlaboratory studies where the test method itself is evaluated for:

- repeatability within laboratories

- reproducibility across laboratories

These evaluations do not lead to uncertainty statements because the purpose of the interlaboratory test is to evaluate, and then improve, the test method as it is applied across the industry. The purpose of uncertainty analysis is to evaluate the result of a particular measurement, in a particular laboratory, at a particular time. However, the two purposes are related.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc51.htm

## Statistics > 2.5 Uncertainty analysis > Issues (part 2 of 2)

### Default recommendation for test laboratories

If a test laboratory has been party to an interlaboratory test that follows the recommendations and analyses of an American Society for Testing Materials standard (ASTM E691) or an ISO standard (ISO 5725), the laboratory can, as a default, represent its standard uncertainty for a single measurement as the reproducibility standard deviation as defined in ASTM E691 and ISO 5725. This standard deviation includes components for within-laboratory repeatability common to all laboratories and between-laboratory variation.

### Drawbacks of this procedure

The standard deviation computed in this manner describes a future single measurement made at a laboratory randomly drawn from the group and leads to a prediction interval (Hahn & Meeker) rather than a confidence interval. It is not an ideal solution and may produce either an unrealistically small or unacceptably large uncertainty for a particular laboratory. The procedure can reward laboratories with poor performance or those that do not follow the test procedures to the letter and punish laboratories with good performance. Further, the procedure does not take into account sources of uncertainty other than those captured in the interlaboratory test. Because the interlaboratory test is a snapshot at one point in time, characteristics of the measurement process over time cannot be accurately evaluated. Therefore, it is a strategy to be used only where there is no possibility of conducting a realistic uncertainty investigation.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc51.htm

## Statistics > 2.5 Uncertainty analysis > Approach (part 1 of 3)

Approach

### Procedures in this chapter

The procedures in this chapter are intended for test laboratories, calibration laboratories, and scientific laboratories that report results of measurements from ongoing or well-documented processes.

### Pertinent sections

The following pages outline methods for estimating the individual uncertainty components, which are consistent with materials presented in other sections of this Handbook, and rules and equations for combining them into a final expanded uncertainty. The general framework is:

- ISO Approach

- Outline of steps to uncertainty analysis

- Methods for type A evaluations

- Methods for type B evaluations

- Propagation of error considerations

- Uncertainty budgets and sensitivity coefficients

- Standard and expanded uncertainties

- Treatment of uncorrected bias

### Specific situations are outlined in other places in this chapter

Methods for calculating uncertainties for specific results are explained in the following sections:

- Calibrated values of artifacts

- Calibrated values from calibration curves

- From propagation of error

- From check standard measurements

- Comparison of check standards and propagation of error

- Gauge R & R studies

- Type A components for resistivity measurements

- Type B components for resistivity measurements

### ISO definition of uncertainty

Uncertainty, as defined in the ISO Guide to the Expression of Uncertainty in Measurement (GUM) and the International Vocabulary of Basic and General Terms in Metrology (VIM), is a

"parameter, associated with the result of a measurement, that characterizes the dispersion of the values that could reasonably be attributed to the measurand."

### Consistent with historical view of uncertainty

This definition is consistent with the well-established concept that an uncertainty statement assigns credible limits to the accuracy of a reported value, stating to what extent that value may differ from its reference value (Eisenhart). In some cases, reference values will be traceable to a national standard, and in certain other cases, reference values will be consensus values based on measurements made according to a specific protocol by a group of laboratories.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc52.htm

## Statistics > 2.5 Uncertainty analysis > Approach (part 2 of 3)

### Accounts for both random error and bias

The estimation of a possible discrepancy takes into account both random error and bias in the measurement process. The distinction to keep in mind with regard to random error and bias is that random errors cannot be corrected, and biases can, theoretically at least, be corrected or eliminated from the measurement result.

### Relationship to precision and bias statements

Precision and bias are properties of a measurement method. Uncertainty is a property of a specific result for a single test item that depends on a specific measurement configuration (laboratory/instrument/operator, etc.). It depends on the repeatability of the instrument; the reproducibility of the result over time; the number of measurements in the test result; and all sources of random and systematic error that could contribute to disagreement between the result and its reference value.

### Handbook follows the ISO approach

This Handbook follows the ISO approach (GUM) to stating and combining components of uncertainty. To this basic structure, it adds a statistical framework for estimating individual components, particularly those that are classified as type A uncertainties.

### Basic ISO tenets

The ISO approach is based on the following rules:

- Each uncertainty component is quantified by a standard deviation.

- All biases are assumed to be corrected and any uncertainty is the uncertainty of the correction.

- Zero corrections are allowed if the bias cannot be corrected and an uncertainty is assessed.

- All uncertainty intervals are symmetric.

### ISO approach to classifying sources of error

Components are grouped into two major categories, depending on the source of the data and not on the type of error, and each component is quantified by a standard deviation. The categories are:

- Type A - components evaluated by statistical methods

- Type B - components evaluated by other means (or in other laboratories)

### Interpretation of this classification

One way of interpreting this classification is that it distinguishes between information that comes from sources local to the measurement process and information from other sources -- although this interpretation does not always hold. In the computation of the final uncertainty it makes no difference how the components are classified because the ISO guidelines treat type A and type B evaluations in the same manner.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc52.htm

## Statistics > 2.5 Uncertainty analysis > Approach (part 3 of 3)

### Rule of quadrature

All uncertainty components (standard deviations) are combined by root-sum-squares (quadrature) to arrive at a 'standard uncertainty', u, which is the standard deviation of the reported value, taking into account all sources of error, both random and systematic, that affect the measurement result.

### Expanded uncertainty for a high degree of confidence

If the purpose of the uncertainty statement is to provide coverage with a high level of confidence, an expanded uncertainty is computed as

U = k u

where k is chosen to be the t_α/2,ν critical value from the t-table for v degrees of freedom.

For large degrees of freedom, it is suggested to use k = 2 to approximate 95% coverage. Details for these calculations are found under degrees of freedom.

### Type B evaluations

Type B evaluations apply to random errors and biases for which there is little or no data from the local process, and to random errors and biases from other measurement processes.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc52.htm

## Statistics > 2.5 Uncertainty analysis > Steps

Steps

### Steps in uncertainty analysis - define the result to be reported

The first step in the uncertainty evaluation is the definition of the result to be reported for the test item for which an uncertainty is required. The computation of the standard deviation depends on the number of repetitions on the test item and the range of environmental and operational conditions over which the repetitions were made, in addition to other sources of error, such as calibration uncertainties for reference standards, which influence the final result. If the value for the test item cannot be measured directly, but must be calculated from measurements on secondary quantities, the equation for combining the various quantities must be defined. The steps to be followed in an uncertainty analysis are outlined for two situations:

### Outline of steps to be followed in the evaluation of uncertainty for a single quantity

A. Reported value involves measurements on one quantity.

- Compute a type A standard deviation for random sources of error from:

- Replicated results for the test item.

- Measurements on a check standard.

- Measurements made according to a 2-level designed experiment

- Measurements made according to a 3-level designed experiment

- Make sure that the collected data and analysis cover all sources of random error such as:

- instrument imprecision

- day-to-day variation

- long-term variation

and bias such as:

- differences among instruments

- operator differences.

- Compute a standard deviation for each type B component of uncertainty.

- Combine type A and type B standard deviations into a standard uncertainty for the reported result using sensitivity factors.

- Compute an expanded uncertainty.

B. - Reported value involves more than one quantity.

- Write down the equation showing the relationship between the quantities.

- Write-out the propagation of error equation and do a preliminary evaluation, if possible, based on propagation of error.

- If the measurement result can be replicated directly, regardless of the number of secondary quantities in the individual repetitions, treat the uncertainty evaluation as in (A.1) to (A.5) above, being sure to evaluate all sources of random error in the process.

- If the measurement result cannot be replicated directly, treat each measurement quantity as in (A.1) and (A.2) and:

- Compute a standard deviation for each measurement quantity.

- Combine the standard deviations for the individual quantities into a standard deviation for the reported result via propagation of error.

- Compute a standard deviation for each type B component of uncertainty.

- Combine type A and type B standard deviations into a standard uncertainty for the reported result.

- Compute an expanded uncertainty.

- Compare the uncerainty derived by propagation of error with the uncertainty derived by data analysis techniques.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc521.htm

## Statistics > 2.5 Uncertainty analysis > Type A evaluations

Type A evaluations

### Type A evaluations apply to both error and bias

Type A evaluations can apply to both random error and bias. The only requirement is that the calculation of the uncertainty component be based on a statistical analysis of data. The distinction to keep in mind with regard to random error and bias is that:

- random errors cannot be corrected

- biases can, theoretically at least, be corrected or eliminated from the result.

### Caveat for biases

The ISO guidelines are based on the assumption that all biases are corrected and that the only uncertainty from this source is the uncertainty of the correction. The section on type A evaluations of bias gives guidance on how to assess, correct and calculate uncertainties related to bias.

### Random error and bias require different types of analyses

How the source of error affects the reported value and the context for the uncertainty determines whether an analysis of random error or bias is appropriate.

Consider a laboratory with several instruments that can reasonably be assumed to be representative of all similar instruments. Then the differences among these instruments can be considered to be a random effect if the uncertainty statement is intended to apply to the result of any instrument, selected at random, from this batch.

If, on the other hand, the uncertainty statement is intended to apply to one specific instrument, then the bias of this instrument relative to the group is the component of interest.

The following pages outline methods for type A evaluations of:

- Random errors

- Bias

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc53.htm

## Statistics > 2.5 Uncertainty analysis > Type A evaluations of random components (part 1 of 2)

Type A evaluations of random components

### Type A evaluations of random components

Type A sources of uncertainty fall into three main categories:

- Uncertainties that reveal themselves over time

- Uncertainties caused by specific conditions of measurement

- Uncertainties caused by material inhomogeneities

### Time-dependent changes are a primary source of random errors

One of the most important indicators of random error is time, with the root cause perhaps being environmental changes over time. Three levels of time-dependent effects are discussed in this section.

### Many possible configurations may exist in a laboratory for making measurements

Other sources of uncertainty are related to measurement configurations within the laboratory. Measurements on test items are usually made on a single day, with a single operator, on a single instrument, etc. If the intent of the uncertainty is to characterize all measurements made in the laboratory, the uncertainty should account for any differences due to:

- instruments

- operators

- geometries

- other

### Examples of causes of differences within a laboratory

Examples of causes of differences within a well-maintained laboratory are:

- Differences among instruments for measurements of derived units, such as sheet resistance of silicon, where the instruments cannot be directly calibrated to a reference base

- Differences among operators for optical measurements that are not automated and depend strongly on operator sightings

- Differences among geometrical or electrical configurations of the instrumentation

### Calibrated instruments do not fall in this class

Calibrated instruments do not normally fall in this class because uncertainties associated with the instrument's calibration are reported as type B evaluations, and the instruments in the laboratory should agree within the calibration uncertainties. Instruments whose responses are not directly calibrated to the defined unit are candidates for type A evaluations. This covers situations in which the measurement is defined by a test procedure or standard practice using a specific instrument type.

### Evaluation depends on the context for the uncertainty

How these differences are treated depends primarily on the context for the uncertainty statement. The differences, depending on the context, will be treated either as random differences, or as bias differences.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc531.htm

## Statistics > 2.5 Uncertainty analysis > Type A evaluations of random components (part 2 of 2)

### Uncertainties due to inhomogeneities

Artifacts, electrical devices, and chemical substances, etc. can be inhomogeneous relative to the quantity that is being characterized by the measurement process. If this fact is known beforehand, it may be possible to measure the artifact very carefully at a specific site and then direct the user to also measure at this site. In this case, there is no contribution to measurement uncertainty from inhomogeneity.

However, this is not always possible, and measurements may be destructive. As an example, compositions of chemical compounds may vary from bottle to bottle. If the reported value for the lot is established from measurements on a few bottles drawn at random from the lot, this variability must be taken into account in the uncertainty statement.

Methods for testing for inhomogeneity and assessing the appropriate uncertainty are discussed on another page.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc531.htm

## Statistics > 2.5 Uncertainty analysis > Type A evaluations of time-dependent effects (part 1 of 2)

Type A evaluations of time-dependent effects

### Time-dependent changes are a primary source of random errors

One of the most important indicators of random error is time. Effects not specifically studied, such as environmental changes, exhibit themselves over time. Three levels of time-dependent errors are discussed in this section. These can be usefully characterized as:

- Level-1 or short-term errors (repeatability, imprecision)

- Level-2 or day-to-day errors (reproducibility)

- Level-3 or long-term errors (stability - which may not be a concern for all processes)

### Day-to-day errors can be the dominant source of uncertainty

With instrumentation that is exceedingly precise in the short run, changes over time, often caused by small environmental effects, are frequently the dominant source of uncertainty in the measurement process. The uncertainty statement is not 'true' to its purpose if it describes a situation that cannot be reproduced over time. The customer for the uncertainty is entitled to know the range of possible results for the measurement result, independent of the day or time of year when the measurement was made.

### Two levels may be sufficient

Two levels of time-dependent errors are probably sufficient for describing the majority of measurement processes. Three levels may be needed for new measurement processes or processes whose characteristics are not well understood.

Repeated measurements on the test item generally do not cover a sufficient time period to capture day-to-day changes in the measurement process. The standard deviation of these measurements is quoted as the estimate of uncertainty only if no other data are available for the assessment. For J short-term measurements, this standard deviation has v = J - 1 degrees of freedom.

### A check standard is the best device for capturing all sources of random error

The best approach for capturing information on time-dependent sources of uncertainties is to intersperse the workload with measurements on a check standard taken at set intervals over the life of the process. The standard deviation of the check standard measurements estimates the overall temporal component of uncertainty directly -- thereby obviating the estimation of individual components.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc5311.htm

## Statistics > 2.5 Uncertainty analysis > Type A evaluations of time-dependent effects (part 2 of 2)

A less-efficient method for estimating time-dependent sources of uncertainty is a designed experiment. Measurements can be made specifically for estimating two or three levels of errors. There are many ways to do this, but the easiest method is a nested design where J short-term measurements are replicated on K days and the entire operation is then replicated over L runs (months, etc.). The analysis of these data leads to:

- s_1 = standard deviation with (J -1) degrees of freedom for short-term errors

- s_2 = standard deviation with (K -1) degrees of freedom for day-to-day errors

- s_3 = standard deviation with (L -1) degrees of freedom for very long-term errors

### Approaches given in this chapter

The computation of the uncertainty of the reported value for a test item is outlined for situations where temporal sources of uncertainty are estimated from:

- measurements on the test item itself

- measurements on a check standard

- measurements from a 2-level nested design (gauge study)

- measurements from a 3-level nested design (gauge study)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc5311.htm

## Statistics > 2.5 Uncertainty analysis > Measurement configuration within the laboratory (part 1 of 2)

Measurement configuration within the laboratory

### Purpose of this page

The purpose of this page is to outline options for estimating uncertainties related to the specific measurement configuration under which the test item is measured, given other possible measurement configurations. Some of these may be controllable and some of them may not, such as:

- instrument

- operator

- temperature

- humidity

The effect of uncontrollable environmental conditions in the laboratory can often be estimated from check standard data taken over a period of time, and methods for calculating components of uncertainty are discussed on other pages. Uncertainties resulting from controllable factors, such as operators or instruments chosen for a specific measurement, are discussed on this page.

### First, decide on context for uncertainty

The approach depends primarily on the context for the uncertainty statement. For example, if instrument effect is the question, one approach is to regard, say, the instruments in the laboratory as a random sample of instruments of the same type and to compute an uncertainty that applies to all results regardless of the particular instrument on which the measurements are made. The other approach is to compute an uncertainty that applies to results using a specific instrument.

### Next, evaluate whether or not there are differences

To treat instruments as a random source of uncertainty requires that we first determine if differences due to instruments are significant. The same can be said for operators, etc.

### Plan for collecting data

To evaluate the measurement process for instruments, select a random sample of I (I > 4) instruments from those available. Make measurements on Q (Q >2) artifacts with each instrument.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc5312.htm

## Statistics > 2.5 Uncertainty analysis > Measurement configuration within the laboratory (part 2 of 2)

### Graph showing differences among instruments

For a graphical analysis, differences from the average for each artifact can be plotted versus artifact, with instruments individually identified by a special plotting symbol. The plot is examined to determine if some instruments always read high or low relative to the other instruments and if this behavior is consistent across artifacts. If there are systematic and significant differences among instruments, a type A uncertainty for instruments is computed. Notice that in the graph for resistivity probes, there are differences among the probes with probes #4 and #5, for example, consistently reading low relative to the other probes. A standard deviation that describes the differences among the probes is included as a component of the uncertainty.

### Standard deviation for instruments

Given the measurements,

Y_11, Y_12,..., Y_1I,..., Y_Q1, Y_Q2,..., Y_QI

for each of Q artifacts and I instruments, the pooled standard deviation that describes the differences among instruments is:

s_inst = √(1/Q (1/(I - 1)) Σ_(q = 1)^Q Σ_(i = 1)^I (Y_qi - Ȳ_(q •))^2)

where

Ȳ_(q •) = 1/I Σ_(i = 1)^I Y_qi.

### Example of resistivity measurements on silicon wafers

A two-way table of resistivity measurements (ohm.cm) with 5 probes on 5 wafers (identified as: 138, 139, 140, 141, 142) is shown below. Standard deviations for probes with 4 degrees of freedom each are shown for each wafer. The pooled standard deviation over all wafers, with 20 degrees of freedom, is the type A standard deviation for instruments.

```
                             Wafers

 Probe       138      139      140       141      142

-------------------------------------------------------

     1     95.1548  99.3118  96.1018  101.1248  94.2593
   281     95.1408  99.3548  96.0805  101.0747  94.2907
   283     95.1493  99.3211  96.0417  101.1100  94.2487
  2062     95.1125  99.2831  96.0492  101.0574  94.2520
  2362     95.0928  99.3060  96.0357  101.0602  94.2148


Std dev    0.02643  0.02612  0.02826   0.03038  0.02711
DF               4        4        4         4        4  


Pooled standard deviation  =  0.02770      DF = 20
```

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc5312.htm

## Statistics > 2.5 Uncertainty analysis > Material inhomogeneity (part 1 of 2)

Material inhomogeneity

### Purpose of this page

The purpose of this page is to outline methods for assessing uncertainties related to material inhomogeneities. Artifacts, electrical devices, and chemical substances, etc. can be inhomogeneous relative to the quantity that is being characterized by the measurement process.

### Effect of inhomogeneity on the uncertainty

Inhomogeneity can be a factor in the uncertainty analysis where

- an artifact is characterized by a single value and the artifact is inhomogeneous over its surface, etc.

- a lot of items is assigned a single value from a few samples from the lot and the lot is inhomogeneous from sample to sample.

An unfortunate aspect of this situation is that the uncertainty from inhomogeneity may dominate the uncertainty. If the measurement process itself is very precise and in statistical control, the total uncertainty may still be unacceptable for practical purposes because of material inhomogeneities.

### Targeted measurements can eliminate the effect of inhomogeneity

It may be possible to measure an artifact very carefully at a specific site and direct the user to also measure at this site. In this case there is no contribution to measurement uncertainty from inhomogeneity.

### Example

Silicon wafers are doped with boron to produce desired levels of resistivity (ohm.cm). Manufacturing processes for semiconductors are not yet capable (at least at the time this was originally written) of producing 2" diameter wafers with constant resistivity over the surfaces. However, because measurements made at the center of a wafer by a certification laboratory can be reproduced in the industrial setting, the inhomogeneity is not a factor in the uncertainty analysis -- as long as only the center-point of the wafer is used for future measurements.

### Random inhomogeneities

Random inhomogeneities are assessed using statistical methods for quantifying random errors. An example of inhomogeneity is a chemical compound which cannot be sufficiently homogenized with respect to isotopes of interest. Isotopic ratio determinations, which are destructive, must be determined from measurements on a few bottles drawn at random from the lot.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc532.htm

## Statistics > 2.5 Uncertainty analysis > Material inhomogeneity (part 2 of 2)

### Best strategy

The best strategy is to draw a sample of bottles from the lot for the purpose of identifying and quantifying between-bottle variability. These measurements can be made with a method that lacks the accuracy required to certify isotopic ratios, but is precise enough to allow between-bottle comparisons. A second sample is drawn from the lot and measured with an accurate method for determining isotopic ratios, and the reported value for the lot is taken to be the average of these determinations. There are therefore two components of uncertainty assessed:

- component that quantifies the imprecision of the average

- component that quantifies how much an individual bottle can deviate from the average.

### Systematic inhomogeneities

Systematic inhomogeneities require a somewhat different approach. Roughness can vary systematically over the surface of a 2" square metal piece lathed to have a specific roughness profile. The certification laboratory can measure the piece at several sites, but unless it is possible to characterize roughness as a mathematical function of position on the piece, inhomogeneity must be assessed as a source of uncertainty.

### Best strategy

In this situation, the best strategy is to compute the reported value as the average of measurements made over the surface of the piece and assess an uncertainty for departures from the average. The component of uncertainty can be assessed by one of several methods for evaluating bias -- depending on the type of inhomogeneity.

### Standard method

The simplest approach to the computation of uncertainty for systematic inhomogeneity is to compute the maximum deviation from the reported value and, assuming a uniform, normal or triangular distribution for the distribution of inhomogeneity, compute the appropriate standard deviation. Sometimes the approximate shape of the distribution can be inferred from the inhomogeneity measurements. The standard deviation for inhomogeneity assuming a uniform distribution is:

s_inh = 1/√(3) MaxDeviation

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc532.htm

## Statistics > 2.5 Uncertainty analysis > Data collection and analysis

### Purpose of this page

The purpose of this page is to outline methods for:

- collecting data

- testing for inhomogeneity

- quantifying the component of uncertainty

### Balanced measurements at 2-levels

The simplest scheme for identifying and quantifying the effect of inhomogeneity of a measurement result is a balanced (equal number of measurements per cell) 2-level nested design. For example, K bottles of a chemical compound are drawn at random from a lot and J (J > 1) measurements are made per bottle. The measurements are denoted by

Y_11, Y_12,..., Y_1j; ...; Y_k1, Y_k2,..., Y_kj

where the k index runs over bottles and the j index runs over repetitions within a bottle.

### Analysis of measurements

The between (bottle) variance is calculated using an analysis of variance technique that is repeated here for convenience.

s_inh^2 = 1/(K - 1) Σ_(k = 1)^K (Ȳ_(k •) - Ȳ_(• •))^2 - 1/(KJ(J - 1)) Σ_(k = 1)^K Σ_(j = 1)^J (Y_kj - Ȳ_(k •))^2

where

Ȳ_(k •) = 1/J Σ_(j = 1)^J Y_kj

and

Ȳ_(• •) = 1/K Σ_(k = 1)^K Ȳ_(k •).

### Between bottle variance may be negative

If this variance is negative, there is no contribution to uncertainty, and the bottles are equivalent with regard to their chemical compositions. Even if the variance is positive, inhomogeneity still may not be statistically significant, in which case it is not required to be included as a component of the uncertainty.

If the between-bottle variance is statistically significantly (i.e., judged to be greater than zero), then inhomogeneity contributes to the uncertainty of the reported value.

### Certification, reported value and associated uncertainty

The purpose of assessing inhomogeneity is to be able to assign a value to the entire batch based on the average of a few bottles, and the determination of inhomogeneity is usually made by a less accurate method than the certification method. The reported value for the batch would be the average of N repetitions on Q bottles using the certification method.

The uncertainty calculation is summarized below for the case where the only contribution to uncertainty from the measurement method itself is the repeatability standard deviation, s_1 associated with the certification method. For more complicated scenarios, see the pages on uncertainty budgets.

If s_inh^2 ≤ 0 ⇒ s_(reported value) = 1/√(QN) s_1

If s_inh^2 > 0 , we need to distinguish two cases and their interpretations:

- The standard deviation

- s_(reported value) = √((Q + 1)/Q s_inh^2 + 1/QN s_1^2)

- leads to an interval that covers the difference between the reported value and the average for a bottle selected at random from the batch.

- The standard deviation

- s_(reported value) = √((Q + 1)/Q s_inh^2 + (QN + 1)/QN s_1^2)

- allows one to test the instrument using a single measurement. The prediction interval for the difference between the reported value and a single measurement, made with the same precision as the certification measurements, on a bottle selected at random from the batch. This is appropriate when the instrument under test is similar to the certification instrument. If the difference is not within the interval, the user's instrument is in need of calibration.

### Relationship to prediction intervals

When the standard deviation for inhomogeneity is included in the calculation, as in the last two cases above, the uncertainty interval becomes a prediction interval ( Hahn & Meeker) and is interpreted as characterizing a future measurement on a bottle drawn at random from the lot.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc5321.htm

## Statistics > 2.5 Uncertainty analysis > Type A evaluations of bias (part 1 of 2)

Type A evaluations of bias

### Sources of bias relate to the specific measurement environment

The sources of bias discussed on this page cover specific measurement configurations. Measurements on test items are usually made on a single day, with a single operator, with a single instrument, etc. Even if the intent of the uncertainty is to characterize only those measurements made in one specific configuration, the uncertainty must account for any significant differences due to:

- instruments

- operators

- geometries

- other

### Calibrated instruments do not fall in this class

Calibrated instruments do not normally fall in this class because uncertainties associated with the instrument's calibration are reported as type B evaluations, and the instruments in the laboratory should agree within the calibration uncertainties. Instruments whose responses are not directly calibrated to the defined unit are candidates for type A evaluations. This covers situations where the measurement is defined by a test procedure or standard practice using a specific instrument type.

### The best strategy is to correct for bias and compute the uncertainty of the correction

This problem was treated on the foregoing page as an analysis of random error for the case where the uncertainty was intended to apply to all measurements for all configurations. If measurements for only one configuration are of interest, such as measurements made with a specific instrument, or if a smaller uncertainty is required, the differences among, say, instruments are treated as biases. The best strategy in this situation is to correct all measurements made with a specific instrument to the average for the instruments in the laboratory and compute a type A uncertainty for the correction. This strategy, of course, relies on the assumption that the instruments in the laboratory represent a random sample of all instruments of a specific type.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc533.htm
