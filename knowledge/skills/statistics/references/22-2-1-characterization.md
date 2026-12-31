<!-- membrick-skill-reference -->
# 2.1 Characterization

## Statistics > 2.1 Characterization > Characterization

Characterization

The primary goal of this section is to lay the groundwork for understanding the measurement process in terms of the errors that affect the process.

What are the issues for characterization?

- Purpose

- Reference base

- Bias and Accuracy

- Variability

What is a check standard?

- Assumptions

- Data collection

- Analysis

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section1/mpc1.htm

## Statistics > 2.1 Characterization > What are the issues for characterization?

What are the issues for characterization?

### 'Goodness' of measurements

A measurement process can be thought of as a well-run production process in which measurements are the output. The 'goodness' of measurements is the issue, and goodness is characterized in terms of the errors that affect the measurements.

### Bias, variability and uncertainty

The goodness of measurements is quantified in terms of

- Bias

- Short-term variability or instrument precision

- Day-to-day or long-term variability

- Uncertainty

### Requires ongoing statistical control program

The continuation of goodness is guaranteed by a statistical control program that controls both

- Short-term variability or instrument precision

- Long-term variability which controls bias and day-to-day variability of the process

### Scope is limited to ongoing processes

The techniques in this chapter are intended primarily for ongoing processes. One-time tests and special tests or destructive tests are difficult to characterize. Examples of ongoing processes are:

- Calibration where similar test items are measured on a regular basis

- Certification where materials are characterized on a regular basis

- Production where the metrology (tool) errors may be significant

- Special studies where data can be collected over the life of the study

### Application to production processes

The material in this chapter is pertinent to the study of production processes for which the size of the metrology (tool) error may be an important consideration. More specific guidance on assessing metrology errors can be found in the section on gauge studies.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section1/mpc11.htm

## Statistics > 2.1 Characterization > Purpose

Purpose

### Purpose is to understand and quantify the effect of error on reported values

The purpose of characterization is to develop an understanding of the sources of error in the measurement process and how they affect specific measurement results. This section provides the background for:

- identifying sources of error in the measurement process

- understanding and quantifying errors in the measurement process

- codifying the effects of these errors on a specific reported value in a statement of uncertainty

### Important concepts

Characterization relies upon the understanding of certain underlying concepts of measurement systems; namely,

- reference base (authority) for the measurement

- bias

- variability

- check standard

The reported value is the measurement result for a particular test item. It can be:

- a single measurement

- an average of several measurements

- a least-squares prediction from a model

- a combination of several measurement results that are related by a physical model

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section1/mpc111.htm

## Statistics > 2.1 Characterization > Reference base

Reference base

### Ultimate authority

The most critical element of any measurement process is the relationship between a single measurement and the reference base for the unit of measurement. The reference base is the ultimate source of authority for the measurement unit.

### For fundamental units

Reference bases for fundamental units of measurement (length, mass, temperature, voltage, and time) and some derived units (such as pressure, force, flow rate, etc.) are maintained by national and regional standards laboratories. Consensus values from interlaboratory tests or instrumentation/standards as maintained in specific environments may serve as reference bases for other units of measurement.

### For comparison purposes

A reference base, for comparison purposes, may be based on an agreement among participating laboratories or organizations and derived from

- measurements made with a standard test method

- measurements derived from an interlaboratory test

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section1/mpc112.htm

## Statistics > 2.1 Characterization > Bias and Accuracy

Bias and Accuracy

### Definition of Accuracy and Bias

Accuracy is a qualitative term referring to whether there is agreement between a measurement made on an object and its true (target or reference) value. Bias is a quantitative term describing the difference between the average of measurements made on the same object and its true value. In particular, for a measurement laboratory, bias is the difference (generally unknown) between a laboratory's average value (over time) for a test item and the average that would be achieved by the reference laboratory if it undertook the same measurements on the same test item.

### Depiction of bias and unbiased measurements

Unbiased measurements relative to the target

Biased measurements relative to the target

### Identification of bias

Bias in a measurement process can be identified by:

- Calibration of standards and/or instruments by a reference laboratory, where a value is assigned to the client's standard based on comparisons with the reference laboratory's standards.

- Check standards , where violations of the control limits on a control chart for the check standard suggest that re-calibration of standards or instruments is needed.

- Measurement assurance programs, where artifacts from a reference laboratory or other qualified agency are sent to a client and measured in the client's environment as a 'blind' sample.

- Interlaboratory comparisons, where reference standards or materials are circulated among several laboratories.

### Reduction of bias

Bias can be eliminated or reduced by calibration of standards and/or instruments. Because of costs and time constraints, the majority of calibrations are performed by secondary or tertiary laboratories and are related to the reference base via a chain of intercomparisons that start at the reference laboratory.

Bias can also be reduced by corrections to in-house measurements based on comparisons with artifacts or instruments circulated for that purpose (reference materials).

### Caution

Errors that contribute to bias can be present even where all equipment and standards are properly calibrated and under control. Temperature probably has the most potential for introducing this type of bias into the measurements. For example, a constant heat source will introduce serious errors in dimensional measurements of metal objects. Temperature affects chemical and electrical measurements as well.

Generally speaking, errors of this type can be identified only by those who are thoroughly familiar with the measurement technology. The reader is advised to consult the technical literature and experts in the field for guidance.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section1/mpc113.htm

## Statistics > 2.1 Characterization > Variability (part 1 of 2)

Variability

### Sources of time-dependent variability

Variability is the tendency of the measurement process to produce slightly different measurements on the same test item, where conditions of measurement are either stable or vary over time, temperature, operators, etc. In this chapter we consider two sources of time-dependent variability:

- Short-term variability ascribed to the precision of the instrument

- Long-term variability related to changes in environment and handling techniques

```
              Process 1                Process 2
Large between-day variability  Small between-day variability
```

Distributions of short-term measurements over 6 days where distances from the centerlines illustrate between-day variability

### Short-term variability

Short-term errors affect the precision of the instrument. Even very precise instruments exhibit small changes caused by random errors. It is useful to think in terms of measurements performed with a single instrument over minutes or hours; this is to be understood, normally, as the time that it takes to complete a measurement sequence.

### Terminology

Four terms are in common usage to describe short-term phenomena. They are interchangeable.

- precision

- repeatability

- within-time variability

- short-term variability

### Precision is quantified by a standard deviation

The measure of precision is a standard deviation. Good precision implies a small standard deviation. This standard deviation is called the short-term standard deviation of the process or the repeatability standard deviation.

### Caution -- long-term variability may be dominant

With very precise instrumentation, it is not unusual to find that the variability exhibited by the measurement process from day-to-day often exceeds the precision of the instrument because of small changes in environmental conditions and handling techniques which cannot be controlled or corrected in the measurement process. The measurement process is not completely characterized until this source of variability is quantified.

### Terminology

Three terms are in common usage to describe long-term phenomena. They are interchangeable.

- day-to-day variability

- long-term variability

- reproducibility

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section1/mpc114.htm

## Statistics > 2.1 Characterization > Variability (part 2 of 2)

### Caution -- regarding term 'reproducibility'

The term 'reproducibility' is given very specific definitions in some national and international standards. However, the definitions are not always in agreement. Therefore, it is used here only in a generic sense to indicate variability across days.

### Definitions in this Handbook

We adopt precise definitions and provide data collection and analysis techniques in the sections on check standards and measurement control for estimating:

- Level-1 standard deviation for short-term variability

- Level-2 standard deviation for day-to-day variability

In the section on gauge studies, the concept of variability is extended to include very long-term measurement variability:

- Level-1 standard deviation for short-term variability

- Level-2 standard deviation for day-to-day variability

- Level-3 standard deviation for very long-term variability

We refer to the standard deviations associated with these three kinds of uncertainty as "Level 1, 2, and 3 standard deviations", respectively.

### Long-term variability is quantified by a standard deviation

The measure of long-term variability is the standard deviation of measurements taken over several days, weeks or months.

The simplest method for doing this assessment is by analysis of a check standard database. The measurements on the check standards are structured to cover a long time interval and to capture all sources of variation in the measurement process.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section1/mpc114.htm

## Statistics > 2.1 Characterization > What is a check standard?

What is a check standard?

### A check standard is useful for gathering data on the process

Check standard methodology is a tool for collecting data on the measurement process to expose errors that afflict the process over time. Time-dependent sources of error are evaluated and quantified from the database of check standard measurements. It is a device for controlling the bias and long-term variability of the process once a baseline for these quantities has been established from historical data on the check standard.

### Think in terms of data A check standard can be an artifact or defined quantity

The check standard should be thought of in terms of a database of measurements. It can be defined as an artifact or as a characteristic of the measurement process whose value can be replicated from measurements taken over the life of the process. Examples are:

- measurements on a stable artifact

- differences between values of two reference standards as estimated from a calibration experiment

- values of a process characteristic, such as a bias term, which is estimated from measurements on reference standards and/or test items.

An artifact check standard must be close in material content and geometry to the test items that are measured in the workload. If possible, it should be one of the test items from the workload. Obviously, it should be a stable artifact and should be available to the measurement process at all times.

### Solves the difficulty of sampling the process

Measurement processes are similar to production processes in that they are continual and are expected to produce identical results (within acceptable limits) over time, instruments, operators, and environmental conditions. However, it is difficult to sample the output of the measurement process because, normally, test items change with each measurement sequence.

### Surrogate for unseen measurements

Measurements on the check standard, spaced over time at regular intervals, act as surrogates for measurements that could be made on test items if sufficient time and resources were available.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section1/mpc12.htm

## Statistics > 2.1 Characterization > Assumptions

Assumptions

Before applying the quality control procedures recommended in this chapter to check standard data, basic assumptions should be examined. The basic assumptions underlying the quality control procedures are:

- The data come from a single statistical distribution.

- The distribution is a normal distribution.

- The errors are uncorrelated over time.

An easy method for checking the assumption of a single normal distribution is to construct a histogram of the check standard data. The histogram should follow a bell-shaped pattern with a single hump. Types of anomalies that indicate a problem with the measurement system are:

- a double hump indicating that errors are being drawn from two or more distributions;

- long tails indicating outliers in the process;

- flat pattern or one with humps at either end indicating that the measurement process in not in control or not properly specified.

Another graphical method for testing the normality assumption is a probability plot. The points are expected to fall approximately on a straight line if the data come from a normal distribution. Outliers, or data from other distributions, will produce an S-shaped curve.

A graphical method for testing for correlation among measurements is a time-lag plot. Correlation will frequently not be a problem if measurements are properly structured over time. Correlation problems generally occur when measurements are taken so close together in time that the instrument cannot properly recover from one measurement to the next. Correlations over time are usually present but are often negligible.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section1/mpc121.htm

## Statistics > 2.1 Characterization > Data collection

Data collection

### Schedule for making measurements

A schedule for making check standard measurements over time (once a day, twice a week, or whatever is appropriate for sampling all conditions of measurement) should be set up and adhered to. The check standard measurements should be structured in the same way as values reported on the test items. For example, if the reported values are averages of two repetitions made within 5 minutes of each other, the check standard values should be averages of the two measurements made in the same manner.

### Exception

One exception to this rule is that there should be at least J = 2 repetitions per day. Without this redundancy, there is no way to check on the short-term precision of the measurement system.

K days - 4 repetitions

2-level design for measurement process

### Case study: Resistivity check standard for measurements on silicon wafers

The values for the check standard should be recorded along with pertinent environmental readings and identifications for all other significant factors. The best way to record this information is in one file with one line or row (on a spreadsheet) of information in fixed fields for each check standard measurement. A list of typical entries follows.

- Identification for check standard

- Date

- Identification for the measurement design (if applicable)

- Identification for the instrument

- Check standard value

- Short-term standard deviation from J repetitions

- Degrees of freedom

- Operator identification

- Environmental readings (if pertinent)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section1/mpc122.htm

## Statistics > 2.1 Characterization > Analysis

Analysis

### Short-term or level-1 standard deviations from J repetitions

An analysis of the check standard data is the basis for quantifying random errors in the measurement process -- particularly time-dependent errors.

Given that we have a database of check standard measurements as described in data collection where

Y_kj(k = 1,..., K, j = 1,..., J)

represents the jth repetition on the kth day, the mean for the kth day is

Ȳ_(k •) = 1/J Σ_(j = 1)^J Y_kj

and the short-term (level-1) standard deviation with v = J - 1 degrees of freedom is

s_k = √(1/(J - 1) Σ_(j = 1)^J (Y_kj - Ȳ_(k •))^2).

### Drawback of short-term standard deviations

An individual short-term standard deviation will not be a reliable estimate of precision if the degrees of freedom is less than ten, but the individual estimates can be pooled over the K days to obtain a more reliable estimate. The pooled level-1 standard deviation estimate with v = K(J - 1) degrees of freedom is

s_1 = √(1/K Σ_(k = 1)^K s_k^2).

This standard deviation can be interpreted as quantifying the basic precision of the instrumentation used in the measurement process.

### Process (level-2) standard deviation

The level-2 standard deviation of the check standard is appropriate for representing the process variability. It is computed with v = K - 1 degrees of freedom as:

s_chkstd = s_2 = √(1/(K - 1) Σ_(k = 1)^K (Ȳ_(k •) - Ȳ_(• •))^2)

where

Ȳ_(• •) = 1/K Σ_(k = 1)^K Ȳ_(k •)

is the grand mean of the KJ check standard measurements.

### Use in quality control

The check standard data and standard deviations that are described in this section are used for controlling two aspects of a measurement process:

- Control of short-term variability

- Control of bias and long-term variability

For an example, see the case study for resistivity where several check standards were measured J = 6 times per day over several days.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/mpc/section1/mpc123.htm
