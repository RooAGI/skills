<!-- membrick-skill-reference -->
# 5.3.3 How do you select an experimental design? (1 of 4)

## Statistics > 5.3.3 How do you select an experimental design? > How do you select an experimental design? (part 1 of 2)

How do you select an experimental design?

### A design is selected based on the experimental objective and the number of factors

The choice of an experimental design depends on the objectives of the experiment and the number of factors to be investigated.

Experimental Design Objectives

### Types of designs are listed here according to the experimental objective they meet

Types of designs are listed here according to the experimental objective they meet.

- Comparative objective: If you have one or several factors under investigation, but the primary goal of your experiment is to make a conclusion about one a-priori important factor, (in the presence of, and/or in spite of the existence of the other factors), and the question of interest is whether or not that factor is "significant", (i.e., whether or not there is a significant change in the response for different levels of that factor), then you have a comparative problem and you need a comparative design solution.

- Screening objective: The primary purpose of the experiment is to select or screen out the few important main effects from the many less important ones. These screening designs are also termed main effects designs.

- Response Surface (method) objective: The experiment is designed to allow us to estimate interaction and even quadratic effects, and therefore give us an idea of the (local) shape of the response surface we are investigating. For this reason, they are termed response surface method (RSM) designs. RSM designs are used to:

- Find improved or optimal process settings

- Troubleshoot process problems and weak points

- Make a product or process more robust against external and non-controllable influences. "Robust" means relatively insensitive to these influences.

- Optimizing responses when factors are proportions of a mixture objective: If you have factors that are proportions of a mixture and you want to know what the "best" proportions of the factors are so as to maximize (or minimize) a response, then you need a mixture design.

- Optimal fitting of a regression model objective: If you want to model a response as a mathematical function (either known or empirical) of a few continuous factors and you desire "good" model parameter estimates (i.e., unbiased and minimum variance), then you need a regression design.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri33.htm

## Statistics > 5.3.3 How do you select an experimental design? > How do you select an experimental design? (part 2 of 2)

### Mixture and regression designs

Mixture designs are discussed briefly in section 5 (Advanced Topics) and regression designs for a single factor are discussed in chapter 4. Selection of designs for the remaining 3 objectives is summarized in the following table.

Number of Factors | Comparative Objective | Screening Objective | Response Surface Objective

1 | 1-factor completely randomized design | _ | _

2 - 4 | Randomized block design | Full or fractional factorial | Central composite or Box-Behnken

5 or more | Randomized block design | Fractional factorial or Plackett-Burman | Screen first to reduce number of factors

### Resources and degree of control over wrong decisions

Choice of a design from within these various types depends on the amount of resources available and the degree of control over making wrong decisions (Type I and Type II errors for testing hypotheses) that the experimenter desires.

### Save some runs for center points and "redos" that might be needed

It is a good idea to choose a design that requires somewhat fewer runs than the budget permits, so that center point runs can be added to check for curvature in a 2-level screening design and backup resources are available to redo runs that have processing mishaps.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri33.htm

## Statistics > 5.3.3 How do you select an experimental design? > Completely randomized designs (part 1 of 2)

Completely randomized designs

Here we consider completely randomized designs that have one primary factor. The experiment compares the values of a response variable based on the different levels of that primary factor.

For completely randomized designs, the levels of the primary factor are randomly assigned to the experimental units. By randomization, we mean that the run sequence of the experimental units is determined randomly. For example, if there are 3 levels of the primary factor with each level to be run 2 times, then there are 6 factorial possible run sequences (or 6! ways to order the experimental trials). Because of the replication, the number of unique orderings is 90 (since 90 = 6!/(2!*2!*2!)). An example of an unrandomized design would be to always run 2 replications for the first level, then 2 for the second level, and finally 2 for the third level. To randomize the runs, one way would be to put 6 slips of paper in a box with 2 having level 1, 2 having level 2, and 2 having level 3. Before each run, one of the slips would be drawn blindly from the box and the level selected would be used for the next run of the experiment.

### Randomization typically performed by computer software

In practice, the randomization is typically performed by a computer program. However, the randomization can also be generated from random number tables or by some physical mechanism (e.g., drawing the slips of paper).

### Three key numbers

All completely randomized designs with one primary factor are defined by 3 numbers:

k = number of factors (= 1 for these designs) L = number of levels n = number of replications

and the total sample size (number of runs) is N = k x L x n.

### Balance

Balance dictates that the number of replications be the same at each level of the factor (this will maximize the sensitivity of subsequent statistical t (or F) tests).

### Typical example of a completely randomized design

A typical example of a completely randomized design is the following:

k = 1 factor (X1) L = 4 levels of that single factor (called "1", "2", "3", and "4") n = 3 replications per level N = 4 levels * 3 replications per level = 12 runs

### A sample randomized sequence of trials

The randomized sequence of trials might look like:

X1 | 3 | 1 | 4 | 2 | 2 | 1 | 3 | 4 | 1 | 2 | 4 | 3

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri331.htm

## Statistics > 5.3.3 How do you select an experimental design? > Completely randomized designs (part 2 of 2)

Note that in this example there are 12!/(3!*3!*3!*3!) = 369,600 ways to run the experiment, all equally likely to be picked by a randomization procedure.

### Model for a completely randomized design

The model for the response is

Y_ij = μ + T_i + random error

with

Y_i,j being any observation for which X_1 = i

(i and j denote the level of the factor and the replication within the level of the factor, respectively)

μ (or mu) is the general location parameter T_i is the effect of having treatment level i

Estimates and Statistical Tests

### Estimating and testing model factor levels

Estimate for μ:

Ȳ = the average of all the data

Estimate for T_i:

Ȳ_i - Ȳ

with Ȳ_i = average of all Y for which X_1 = i.

Statistical tests for levels of X1 are shown in the section on one-way ANOVA in Chapter 7.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri331.htm

## Statistics > 5.3.3 How do you select an experimental design? > Randomized block designs (part 1 of 3)

Randomized block designs

### Blocking to "remove" the effect of nuisance factors

For randomized block designs, there is one factor or variable that is of primary interest. However, there are also several other nuisance factors.

Nuisance factors are those that may affect the measured result, but are not of primary interest. For example, in applying a treatment, nuisance factors might be the specific operator who prepared the treatment, the time of day the experiment was run, and the room temperature. All experiments have nuisance factors. The experimenter will typically need to spend some time deciding which nuisance factors are important enough to keep track of or control, if possible, during the experiment.

### Blocking used for nuisance factors that can be controlled

When we can control nuisance factors, an important technique known as blocking can be used to reduce or eliminate the contribution to experimental error contributed by nuisance factors. The basic concept is to create homogeneous blocks in which the nuisance factors are held constant and the factor of interest is allowed to vary. Within blocks, it is possible to assess the effect of different levels of the factor of interest without having to worry about variations due to changes of the block factors, which are accounted for in the analysis.

### Definition of blocking factors

A nuisance factor is used as a blocking factor if every level of the primary factor occurs the same number of times with each level of the nuisance factor. The analysis of the experiment will focus on the effect of varying levels of the primary factor within each block of the experiment.

### Block for a few of the most important nuisance factors

The general rule is:

"Block what you can, randomize what you cannot."

Blocking is used to remove the effects of a few of the most important nuisance variables. Randomization is then used to reduce the contaminating effects of the remaining nuisance variables.

### Table of randomized block designs

One useful way to look at a randomized block experiment is to consider it as a collection of completely randomized experiments, each run within one of the blocks of the total experiment.

Randomized Block Designs (RBD)

Name of Design

Number of Factors k

Number of Runs n

2-factor RBD | 2 | L_1 * L_2 | 3-factor RBD | 3

L_1 * L_2 * L_3

4-factor RBD

4

L_1 * L_2 * L_3 * L_4

k-factor RBD

k

L_1 * L_2 * ... * L_k

with

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm

## Statistics > 5.3.3 How do you select an experimental design? > Randomized block designs (part 2 of 3)

L_1 = number of levels (settings) of factor 1 L_2 = number of levels (settings) of factor 2 L_3 = number of levels (settings) of factor 3 L_4 = number of levels (settings) of factor 4

L_k = number of levels (settings) of factor k

Example of a Randomized Block Design

### Example of a randomized block design

Suppose engineers at a semiconductor manufacturing facility want to test whether different wafer implant material dosages have a significant effect on resistivity measurements after a diffusion process taking place in a furnace. They have four different dosages they want to try and enough experimental wafers from the same lot to run three wafers at each of the dosages.

### Furnace run is a nuisance factor

The nuisance factor they are concerned with is "furnace run" since it is known that each furnace run differs from the last and impacts many process parameters.

### Ideal would be to eliminate nuisance furnace factor

An ideal way to run this experiment would be to run all the 4x3=12 wafers in the same furnace run. That would eliminate the nuisance furnace factor completely. However, regular production wafers have furnace priority, and only a few experimental wafers are allowed into any furnace run at the same time.

### Non-Blocked method

A non-blocked way to run this experiment would be to run each of the twelve experimental wafers, in random order, one per furnace run. That would increase the experimental error of each resistivity measurement by the run-to-run furnace variability and make it more difficult to study the effects of the different dosages. The blocked way to run this experiment, assuming you can convince manufacturing to let you put four experimental wafers in a furnace run, would be to put four wafers with different dosages in each of three furnace runs. The only randomization would be choosing which of the three wafers with dosage 1 would go into furnace run 1, and similarly for the wafers with dosages 2, 3 and 4.

### Description of the experiment

Let X_1 be dosage "level" and X_2 be the blocking factor furnace run. Then the experiment can be described as follows:

k = 2 factors (1 primary factor X_1 and 1 blocking factor X_2) L_1 = 4 levels of factor X_1 L_2 = 3 levels of factor X_2 n = 1 replication per cell N =L_1 * L_2 = 4 * 3 = 12 runs

### Design trial before randomization

Before randomization, the design trials look like:

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm

## Statistics > 5.3.3 How do you select an experimental design? > Randomized block designs (part 3 of 3)

X_1 | X_2 | 1 | 1 | 1 | 2 | 1 | 3 | 2 | 1 | 2 | 2 | 2 | 3 | 3 | 1 | 3 | 2 | 3 | 3 | 4 | 1 | 4 | 2 | 4 | 3

### Matrix representation

An alternate way of summarizing the design trials would be to use a 4 by 3 matrix whose 4 rows are the levels of the treatment X_1 and whose columns are the 3 levels of the blocking variable X_2. The cells in the matrix have indices that match the X_1, X_2 combinations above.

By extension, note that the trials for any K-factor randomized block design are simply the cell indices of a K dimensional matrix.

Model for a Randomized Block Design

### Model for a randomized block design

The model for a randomized block design with one nuisance variable is

Y_(i,j) = μ + T_i + B_j + random error

where

Y_i,j

is any observation for which X_1 = i and X_2 = j

X_1

is the primary factor

X_2

is the blocking factor

μ

is the general location parameter (i.e., the mean)

T_i

is the effect for being in treatment i (of factor X_1)

B_j

is the effect for being in block j (of factor X_2)

Estimates for a Randomized Block Design

### Estimating factor effects for a randomized block design

Estimate for μ:

Ȳ = the average of all the data

Estimate for T_i:

Ȳ_i - Ȳ

with Ȳ_i = average of all Y for which X_1 = i.

Estimate for B_j:

Ȳ_j - Ȳ

with Ȳ_j = average of all Y for which X_2 = j.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm

## Statistics > 5.3.3 How do you select an experimental design? > Latin square and related designs (part 1 of 3)

Latin square and related designs

Latin square designs, and the related Graeco-Latin square and Hyper-Graeco-Latin square designs, are a special type of comparative design.

There is a single factor of primary interest, typically called the treatment factor, and several nuisance factors. For Latin square designs there are 2 nuisance factors, for Graeco-Latin square designs there are 3 nuisance factors, and for Hyper-Graeco-Latin square designs there are 4 nuisance factors.

### Nuisance factors used as blocking variables

The nuisance factors are used as blocking variables.

- For Latin square designs, the 2 nuisance factors are divided into a tabular grid with the property that each row and each column receive each treatment exactly once.

- As with the Latin square design, a Graeco-Latin square design is a kxk tabular grid in which k is the number of levels of the treatment factor. However, it uses 3 blocking variables instead of the 2 used by the standard Latin square design.

- A Hyper-Graeco-Latin square design is also a kxk tabular grid with k denoting the number of levels of the treatment factor. However, it uses 4 blocking variables instead of the 2 used by the standard Latin square design.

### Advantages and disadvantages of Latin square designs

The advantages of Latin square designs are:

- They handle the case when we have several nuisance factors and we either cannot combine them into a single factor or we wish to keep them separate.

- They allow experiments with a relatively small number of runs.

The disadvantages are:

- The number of levels of each blocking variable must equal the number of levels of the treatment factor.

- The Latin square model assumes that there are no interactions between the blocking variables or between the treatment variable and the blocking variable.

Note that Latin square designs are equivalent to specific fractional factorial designs (e.g., the 4x4 Latin square design is equivalent to a 4^3-1fractional factorial design).

### Summary of designs

Several useful designs are described in the table below.

Some Useful Latin Square, Graeco-Latin Square and Hyper-Graeco-Latin Square Designs

Name of Design

Number of Factors k

Number of Runs N

3-by-3 Latin Square

3

9

4-by-4 Latin Square

3

16

5-by-5 Latin Square

3

25

3-by-3 Graeco-Latin Square

4

9

4-by-4 Graeco-Latin Square

4

16

5-by-5 Graeco-Latin Square

4

25

4-by-4 Hyper-Graeco-Latin Square

5

16

5-by-5 Hyper-Graeco-Latin Square

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3321.htm

## Statistics > 5.3.3 How do you select an experimental design? > Latin square and related designs (part 2 of 3)

5

25

Model for Latin Square and Related Designs

### Latin square design model and estimates for effect levels

The model for a response for a latin square design is

Y_ijk = μ + R_i + C_j + T_k + random error

with

Y_ijk

denoting any observation for which

X_1 = i, X_2 = j, X_3 = k X_1 and X_2 are blocking factors X_3 is the primary factor

μ

denoting the general location parameter

R_i

denoting the effect for block i

C_j

denoting the effect for block j

T_k

denoting the effect for treatment k

Models for Graeco-Latin and Hyper-Graeco-Latin squares are the obvious extensions of the Latin square model, with additional blocking variables added.

Estimates for Latin Square Designs

### Estimates

Estimate for μ:

Ȳ = the average of all the data

Estimate for R_i:

Ȳ_i - Ȳ

Ȳ_i = average of all Y for which X_1 = i

Estimate for C_j:

Ȳ_j - Ȳ

Ȳ_j = average of all Y for which X_2 = j

Estimate for T_k:

Ȳ_k - Ȳ

Ȳ_k = average of all Y for which X_3 = k

### Randomize as much as design allows

Designs for Latin squares with 3-, 4-, and 5-level factors are given next. These designs show what the treatment combinations should be for each run. When using any of these designs, be sure to randomize the treatment units and trial order, as much as the design allows.

For example, one recommendation is that a Latin square design be randomly selected from those available, then randomize the run order.

Latin Square Designs for 3-, 4-, and 5-Level Factors

### Designs for 3-level factors (and 2 nuisance or blocking factors)

3-Level Factors

X_1

X_2

X_3

row blocking factor

column blocking factor

treatment factor

1 | 1 | 1 | 1 | 2 | 2 | 1 | 3 | 3 | 2 | 1 | 3 | 2 | 2 | 1 | 2 | 3 | 2 | 3 | 1 | 2 | 3 | 2 | 3 | 3 | 3 | 1 | with

k = 3 factors (2 blocking factors and 1 primary factor) L_1 = 3 levels of factor X_1 (block) L_2 = 3 levels of factor X_2 (block) L_3 = 3 levels of factor X_3 (primary) N = L1 * L2 = 9 runs

This can alternatively be represented as

A | B | C | C | A | B | B | C | A

### Designs for 4-level factors (and 2 nuisance or blocking factors)

4-Level Factors

X_1

X_2

X_3

row blocking factor

column blocking factor

treatment factor

1 | 1 | 1 | 1 | 2 | 2 | 1 | 3 | 4 | 1 | 4 | 3 | 2 | 1 | 4 | 2 | 2 | 3 | 2 | 3 | 1 | 2 | 4 | 2 | 3 | 1 | 2 | 3 | 2 | 4 | 3 | 3 | 3 | 3 | 4 | 1 | 4 | 1 | 3 | 4 | 2 | 1 | 4 | 3 | 2 | 4 | 4 | 4 | with

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3321.htm

## Statistics > 5.3.3 How do you select an experimental design? > Latin square and related designs (part 3 of 3)

k = 3 factors (2 blocking factors and 1 primary factor) L_1 = 4 levels of factor X_1 (block) L_2 = 4 levels of factor X_2 (block) L_3 = 4 levels of factor X_3 (primary) N = L1 * L2 = 16 runs

A | B | D | C | D | C | A | B | B | D | C | A | C | A | B | D

### Designs for 5-level factors (and 2 nuisance or blocking factors)

5-Level Factors

X_1

X_2

X_3

row blocking factor

column blocking factor

treatment factor

k = 3 factors (2 blocking factors and 1 primary factor) L_1 = 5 levels of factor X_1 (block) L_2 = 5 levels of factor X_2 (block) L_3 = 5 levels of factor X_3 (primary) N = L1 * L2 = 25 runs

A | B | C | D | E | C | D | E | A | B | E | A | B | C | D | B | C | D | E | A | D | E | A | B | C

### Further information

More details on Latin square designs can be found in Box, Hunter, and Hunter (1978).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3321.htm

## Statistics > 5.3.3 How do you select an experimental design? > Graeco-Latin square designs (part 1 of 2)

Graeco-Latin square designs

### These designs handle 3 nuisance factors

Graeco-Latin squares, as described on the previous page, are efficient designs to study the effect of one treatment factor in the presence of 3 nuisance factors. They are restricted, however, to the case in which all the factors have the same number of levels.

### Randomize as much as design allows

Designs for 3-, 4-, and 5-level factors are given on this page. These designs show what the treatment combinations would be for each run. When using any of these designs, be sure to randomize the treatment units and trial order, as much as the design allows.

For example, one recommendation is that a Graeco-Latin square design be randomly selected from those available, then randomize the run order.

Graeco-Latin Square Designs for 3-, 4-, and 5-Level Factors

### Designs for 3-level factors

3-Level Factors

X_1 | X_2 | X_3 | X_4

row blocking factor

column blocking factor

blocking factor

treatment factor

1 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 1 | 3 | 3 | 3 | 2 | 1 | 2 | 3 | 2 | 2 | 3 | 1 | 2 | 3 | 1 | 2 | 3 | 1 | 3 | 2 | 3 | 2 | 1 | 3 | 3 | 3 | 2 | 1 | with

k = 4 factors (3 blocking factors and 1 primary factor) L_1 = 3 levels of factor X_1 (block) L_2 = 3 levels of factor X_2 (block) L_3 = 3 levels of factor X_3 (primary) L_4 = 3 levels of factor X_4 (primary) N = L1 * L2 = 9 runs

This can alternatively be represented as (A, B, and C represent the treatment factor and 1, 2, and 3 represent the blocking factor):

A1 | B2 | C3 | C2 | A3 | B1 | B3 | C1 | A2

### Designs for 4-level factors

4-Level Factors

X_1 | X_2 | X_3 | X_4

row blocking factor

column blocking factor

blocking factor

treatment factor

k = 4 factors (3 blocking factors and 1 primary factor) L_1 = 3 levels of factor X_1 (block) L_2 = 3 levels of factor X_2 (block) L_3 = 3 levels of factor X_3 (primary) L_4 = 3 levels of factor X_4 (primary) N = L1 * L2 = 16 runs

This can alternatively be represented as (A, B, C, and D represent the treatment factor and 1, 2, 3, and 4 represent the blocking factor):

A1 | B2 | C3 | D4 | D2 | C1 | B4 | A3 | B3 | A4 | D1 | C2 | C4 | D3 | A2 | B1

### Designs for 5-level factors

5-Level Factors

X_1 | X_2 | X_3 | X_4

row blocking factor

column blocking factor

blocking factor

treatment factor

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3322.htm

## Statistics > 5.3.3 How do you select an experimental design? > Graeco-Latin square designs (part 2 of 2)

k = 4 factors (3 blocking factors and 1 primary factor) L_1 = 3 levels of factor X_1 (block) L_2 = 3 levels of factor X_2 (block) L_3 = 3 levels of factor X_3 (primary) L_4 = 3 levels of factor X_4 (primary) N = L1 * L2 = 25 runs

This can alternatively be represented as (A, B, C, D, and E represent the treatment factor and 1, 2, 3, 4, and 5 represent the blocking factor):

A1 | B2 | C3 | D4 | E5 | C2 | D3 | E4 | A5 | B1 | E3 | A4 | B5 | C1 | D2 | B4 | C5 | D1 | E2 | A3 | D5 | E1 | A2 | B3 | C4

### Further information

More designs are given in Box, Hunter, and Hunter (1978).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3322.htm

## Statistics > 5.3.3 How do you select an experimental design? > Hyper-Graeco-Latin square designs

Hyper-Graeco-Latin square designs

### These designs handle 4 nuisance factors

Hyper-Graeco-Latin squares, as described earlier, are efficient designs to study the effect of one treatment factor in the presence of 4 nuisance factors. They are restricted, however, to the case in which all the factors have the same number of levels.

### Randomize as much as design allows

Designs for 4- and 5-level factors are given on this page. These designs show what the treatment combinations should be for each run. When using any of these designs, be sure to randomize the treatment units and trial order, as much as the design allows.

For example, one recommendation is that a hyper-Graeco-Latin square design be randomly selected from those available, then randomize the run order.

Hyper-Graeco-Latin Square Designs for 4- and 5-Level Factors

4-Level Factors

X_1 | X_2 | X_3 | X_4 | X_5

row blocking factor

column blocking factor

blocking factor

blocking factor

treatment factor

k = 5 factors (4 blocking factors and 1 primary factor) L_1 = 4 levels of factor X_1 (block) L_2 = 4 levels of factor X_2 (block) L_3 = 4 levels of factor X_3 (primary) L_4 = 4 levels of factor X_4 (primary) L_5 = 4 levels of factor X_5 (primary) N = L1 * L2 = 16 runs

This can alternatively be represented as (A, B, C, and D represent the treatment factor and 1, 2, 3, and 4 represent the blocking factors):

A11 | B22 | C33 | D44 | C42 | D31 | A24 | B13 | D23 | C14 | B41 | A32 | B34 | A43 | D12 | C21

### Designs for 5-level factors

5-Level Factors

X_1 | X_2 | X_3 | X_4 | X_5

row blocking factor

column blocking factor

blocking factor

blocking factor

treatment factor

k = 5 factors (4 blocking factors and 1 primary factor) L_1 = 5 levels of factor X_1 (block) L_2 = 5 levels of factor X_2 (block) L_3 = 5 levels of factor X_3 (primary) L_4 = 5 levels of factor X_4 (primary) L_5 = 5 levels of factor X_5 (primary) N = L1 * L2 = 25 runs

This can alternatively be represented as (A, B, C, D, and E represent the treatment factor and 1, 2, 3, 4, and 5 represent the blocking factors):

A11 | B22 | C33 | D44 | E55 | D23 | E34 | A45 | B51 | C12 | B35 | C41 | D52 | E13 | A24 | E42 | A53 | B14 | C25 | D31 | C54 | D15 | E21 | A32 | B43

### Further information

More designs are given in Box, Hunter, and Hunter (1978).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3323.htm

## Statistics > 5.3.3 How do you select an experimental design? > Full factorial designs

Full factorial designs

Full factorial designs in two levels

A common experimental design is one with all input factors set at two levels each. These levels are called `high' and `low' or `+1' and `-1', respectively. A design with all possible high/low combinations of all the input factors is called a full factorial design in two levels.

If there are k factors, each at 2 levels, a full factorial design has 2^k runs.

Number of Factors | Number of Runs

2 | 4 | 3 | 8 | 4 | 16 | 5 | 32 | 6 | 64 | 7 | 128

### Full factorial designs not recommended for 5 or more factors

As shown by the above table, when the number of factors is 5 or greater, a full factorial design requires a large number of runs and is not very efficient. As recommended in the Design Guideline Table, a fractional factorial design or a Plackett-Burman design is a better choice for 5 or more factors.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri333.htm

## Statistics > 5.3.3 How do you select an experimental design? > Two-level full factorial designs (part 1 of 2)

Two-level full factorial designs

Description

### Graphical representation of a two-level design with 3 factors

Consider the two-level, full factorial design for three factors, namely the 2^3 design. This implies eight runs (not counting replications or center point runs). Graphically, we can represent the 2^3 design by the cube shown in Figure 3.1. The arrows show the direction of increase of the factors. The numbers `1' through `8' at the corners of the design box reference the `Standard Order' of runs (see Figure 3.1).

FIGURE 3.1 A 2^3 two-level, full factorial design; factors X_1, X_2, X_3

### The design matrix

In tabular form, this design is given by:

TABLE 3.3 A 2^3 two-level, full factorial design table showing runs in `Standard Order'

run | X_1 | X_2 | X_3 | 1 | -1 | -1 | -1 | 2 | 1 | -1 | -1 | 3 | -1 | 1 | -1 | 4 | 1 | 1 | -1 | 5 | -1 | -1 | 1 | 6 | 1 | -1 | 1 | 7 | -1 | 1 | 1 | 8 | 1 | 1 | 1

The left-most column of Table 3.3, numbers 1 through 8, specifies a (non-randomized) run order called the `Standard Order.' These numbers are also shown in Figure 3.1. For example, run 1 is made at the `low' setting of all three factors.

Standard Order for a 2^k Level Factorial Design

### Rule for writing a 2 k full factorial in "standard order"

We can readily generalize the 2^3 standard order matrix to a 2-level full factorial with k factors. The first (X_1) column starts with -1 and alternates in sign for all 2^k runs. The second (X_2) column starts with -1 repeated twice, then alternates with 2 in a row of the opposite sign until all 2^k places are filled. The third (X_3) column starts with -1 repeated 4 times, then 4 repeats of +1's and so on. In general, the i-th column (X_i) starts with 2^i-1 repeats of -1 folowed by 2^i-1 repeats of +1.

Example of a 2^3 Experiment

### Analysis matrix for the 3-factor complete factorial

An engineering experiment called for running three factors; namely, Pressure (factor X_1), Table speed (factor X_2) and Down force (factor X_3), each at a `high' and `low' setting, on a production tool to determine which had the greatest effect on product uniformity. Two replications were run at each setting. A (full factorial) 2^3 design with 2 replications calls for 8*2=16 runs.

TABLE 3.4 Model or Analysis Matrix for a 2^3 Experiment

Model Matrix | Response Variables

I | X_1 | X_2 | X_1*X_2 | X_3 | X_1*X_3 | X_2*X_3 | X_1*X_2*X_3 | Rep 1 | Rep 2

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3331.htm

## Statistics > 5.3.3 How do you select an experimental design? > Two-level full factorial designs (part 2 of 2)

### 0

The block with the 1's and -1's is called the Model Matrix or the Analysis Matrix. The table formed by the columns X_1, X_2 and X_3 is called the Design Table or Design Matrix.

Orthogonality Properties of Analysis Matrices for 2-Factor Experiments

### Eliminate correlation between estimates of main effects and interactions

When all factors have been coded so that the high value is "1" and the low value is "-1", the design matrix for any full (or suitably chosen fractional) factorial experiment has columns that are all pairwise orthogonal and all the columns (except the "I" column) sum to 0.

The orthogonality property is important because it eliminates correlation between the estimates of the main effects and interactions.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3331.htm

## Statistics > 5.3.3 How do you select an experimental design? > Full factorial example (part 1 of 3)

Full factorial example

A Full Factorial Design Example

### An example of a full factorial design with 3 factors

The following is an example of a full factorial design with 3 factors that also illustrates replication, randomization, and added center points.

Suppose that we wish to improve the yield of a polishing operation. The three inputs (factors) that are considered important to the operation are Speed (X_1), Feed (X_2), and Depth (X_3). We want to ascertain the relative importance of each of these factors on Yield (Y).

Speed, Feed and Depth can all be varied continuously along their respective scales, from a low to a high setting. Yield is observed to vary smoothly when progressive changes are made to the inputs. This leads us to believe that the ultimate response surface for Y will be smooth.

### Table of factor level settings

TABLE 3.5 High (+1), Low (-1), and Standard (0) Settings for a Polishing Operation

Low (-1) | Standard (0) | High (+1) | Units

Speed | 16 | 20 | 24 | rpm | Feed | 0.001 | 0.003 | 0.005 | cm/sec | Depth | 0.01 | 0.015 | 0.02 | cm/sec

Factor Combinations

### Graphical representation of the factor level settings

We want to try various combinations of these settings so as to establish the best way to run the polisher. There are eight different ways of combining high and low settings of Speed, Feed, and Depth. These eight are shown at the corners of the following diagram.

FIGURE 3.2 A 2^3 Two-level, Full Factorial Design; Factors X_1, X_2, X_3. (The arrows show the direction of increase of the factors.)

### 2 3 implies 8 runs

Note that if we have k factors, each run at two levels, there will be 2^k different combinations of the levels. In the present case, k = 3 and 2^3 = 8.

### Full Model

Running the full complement of all possible factor combinations means that we can estimate all the main and interaction effects. There are three main effects, three two-factor interactions, and a three-factor interaction, all of which appear in the full model as follows:

Y = β_0 + β_1 X_1 + β_2 X_2 + β_3 X_3 +; β_12 X_1 X_2 + β_13 X_1 X_3 + β_23 X_2 X_3 +; β_123 X_1 X_2 X_3 + ε

A full factorial design allows us to estimate all eight `beta' coefficients {β_0,..., β_123 }.

Standard order

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3332.htm

## Statistics > 5.3.3 How do you select an experimental design? > Full factorial example (part 2 of 3)

### Coded variables in standard order

The numbering of the corners of the box in the last figure refers to a standard way of writing down the settings of an experiment called `standard order'. We see standard order displayed in the following tabular representation of the eight-cornered box. Note that the factor settings have been coded, replacing the low setting by -1 and the high setting by 1.

### Factor settings in tabular form

TABLE 3.6 A 2^3 Two-level, Full Factorial Design Table Showing Runs in `Standard Order'

X_1 | X_2 | X_3

1 | -1 | -1 | -1 | 2 | +1 | -1 | -1 | 3 | -1 | +1 | -1 | 4 | +1 | +1 | -1 | 5 | -1 | -1 | +1 | 6 | +1 | -1 | +1 | 7 | -1 | +1 | +1 | 8 | +1 | +1 | +1 | Replication

### Replication provides information on variability

Running the entire design more than once makes for easier data analysis because, for each run (i.e., `corner of the design box') we obtain an average value of the response as well as some idea about the dispersion (variability, consistency) of the response at that setting.

### Homogeneity of variance

One of the usual analysis assumptions is that the response dispersion is uniform across the experimental space. The technical term is `homogeneity of variance'. Replication allows us to check this assumption and possibly find the setting combinations that give inconsistent yields, allowing us to avoid that area of the factor space.

### Factor settings in standard order with replication

We now have constructed a design table for a two-level full factorial in three factors, replicated twice.

TABLE 3.7 The 2^3 Full Factorial Replicated Twice and Presented in Standard Order

Speed, X_1 | Feed, X_2 | Depth, X_3

### No randomization and no center points

If we now ran the design as is, in the order shown, we would have two deficiencies, namely:

- no randomization, and

- no center points.

### Randomization provides protection against extraneous factors affecting the results

The more freely one can randomize experimental runs, the more insurance one has against extraneous factors possibly affecting the results, and hence perhaps wasting our experimental time and effort. For example, consider the `Depth' column: the settings of Depth, in standard order, follow a `four low, four high, four low, four high' pattern.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3332.htm

## Statistics > 5.3.3 How do you select an experimental design? > Full factorial example (part 3 of 3)

Suppose now that four settings are run in the day and four at night, and that (unknown to the experimenter) ambient temperature in the polishing shop affects Yield. We would run the experiment over two days and two nights and conclude that Depth influenced Yield, when in fact ambient temperature was the significant influence. So the moral is: Randomize experimental runs as much as possible.

### Table of factor settings in randomized order

Here's the design matrix again with the rows randomized. The old standard order column is also shown for comparison and for re-sorting, if desired, after the runs are in.

TABLE 3.8 The 2^3 Full Factorial Replicated Twice with Random Run Order Indicated

Random Order | Standard Order | X_1 | X_2 | X_3

### Table showing design matrix with randomization and center points

This design would be improved by adding at least 3 centerpoint runs placed at the beginning, middle and end of the experiment. The final design matrix is shown below:

TABLE 3.9 The 2^3 Full Factorial Replicated Twice with Random Run Order Indicated and Center Point Runs Added

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3332.htm
