<!-- membrick-skill-reference -->
# 5.3.3 How do you select an experimental design? (4 of 4)

## Statistics > 5.3.3 How do you select an experimental design? > Mirror-Image foldover designs (part 3 of 3)

From these we obtain, by multiplication, the defining relation:

I = 124 = 135 = 236 = 347 = 257 = 167 = 456 = 1237 = 2345 = 1346 = 1256 = 1457 = 2467 = 3567 = 1234567.

### Computing alias structure for complete design

Using this defining relation, we can easily compute the alias structure for the complete design, as shown previously in the link to the fractional design Table given earlier. For example, to figure out which effects are aliased (confounded) with factor X_1 we multiply the defining relation by 1 to obtain:

1 = 24 = 35 = 1236 = 1347 = 1257 = 67 = 1456 = 237 = 12345 = 346 = 256 = 457 = 12467 = 13567 = 234567

In order to simplify matters, let us ignore all interactions with 3 or more factors; we then have the following 2-factor alias pattern for X_1: 1 = 24 = 35 = 67 or, using the full notation, X_1 = X_2*X_4 = X_3*X_5 = X_6*X_7.

The same procedure can be used to obtain all the other aliases for each of the main effects, generating the following list:

1 = 24 = 35 = 67 2 = 14 = 36 = 57 3 = 15 = 26 = 47 4 = 12 = 37 = 56 5 = 13 = 27 = 46 6 = 17 = 23 = 45 7 = 16 = 25 = 34

### Signs in every column of original design matrix reversed for mirror-image foldover design

The chosen design used a set of generators with all positive signs. The mirror-image foldover design uses generators with negative signs for terms with an even number of factors or, 4 = -12, 5 = -13, 6 = -23 and 7 = 123. This generates a design matrix that is equal to the original design matrix with every sign in every column reversed.

If we augment the initial 8 runs with the 8 mirror-image foldover design runs (with all column signs reversed), we can de-alias all the main effect estimates from the 2-way interactions. The additional runs are:

### Design matrix for mirror-image foldover runs

Design Matrix for the Mirror-Image Foldover Runs of the 2^7-3 Fractional Factorial

### Alias structure for augmented runs

Following the same steps as before and making the same assumptions about the omission of higher-order interactions in the alias structure, we arrive at:

1 = -24 = -35 = -67 2 = -14 = -36 =- 57 3 = -15 = -26 = -47 4 = -12 = -37 = -56 5 = -13 = -27 = -46 6 = -17 = -23 = -45 7 = -16 = -25 = -34

With both sets of runs, we can now estimate all the main effects free from two factor interactions.

### Build a resolution IV design from a resolution III design

Note: In general, a mirror-image foldover design is a method to build a resolution IV design from a resolution III design. It is never used to follow-up a resolution IV design.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3381.htm

## Statistics > 5.3.3 How do you select an experimental design? > Alternative foldover designs (part 1 of 2)

Alternative foldover designs

The mirror-image foldover (in which signs in all columns are reversed) is only one of the possible follow-up fractions that can be run to augment a fractional factorial design. It is the most common choice when the original fraction is resolution III. However, alternative foldover designs with fewer runs can often be utilized to break up selected alias patterns. We illustrate this by looking at what happens when the signs of a single factor column are reversed.

### Example of de-aliasing a single factor

Previously, we described how we de-alias all the factors of a 2^7-4 experiment. Suppose that we only want to de-alias the X_4 factor. This can be accomplished by only changing the sign of X_4 = X_1X_2 to X_4 = -X_1X_2. The resulting design is:

### Table showing design matrix of a reverse X4 foldover design

TABLE 3.36: A "Reverse X_4" Foldover Design

run | X_1 | X_2 | X_3 | X_4 = -X_1X_2 | X_5 = -X_1X_3 | X_6 = X_2X_3 | X_7 = X_1X_2X_3

### Alias patterns and effects that can be estimated in the example design

The two-factor alias patterns for X_4 are:

- Original experiment: X_4 = X_1X_2 = X_3X_7 = X_5X_6;

- "Reverse X_4" foldover experiment: X_4 = -X_1X_2 = -X_3X_7 = -X_5X_6.

The following effects can be estimated by combining the original 2_III^(7 - 4) with the "Reverse X_4" foldover fraction:

X_1 + X_3X_5 + X_6X_7 X_2 + X_3X_6 + X_5X_7 X_3 + X_1X_5 + X_2X_6 X_4 X_5 + X_1X_3 + X_2X_7 X_6 + X_2X_3 + X_1X_7 X_7 + X_2X_5 + X_1X_6 X_1X_4 X_2X_4 X_3X_4 X_4X_5 X_4X_6 X_4X_7 X_1X_2 + X_3X_7 + X_5X_6

Note: The 16 runs allow estimating the above 14 effects, with one degree of freedom left over for a possible block effect.

### Advantage and disadvantage of this example design

The advantage of this follow-up design is that it permits estimation of the X_4 effect and each of the six two-factor interaction terms involving X_4.

The disadvantage is that the combined fractions still yield a resolution III design, with all main effects other than X_4 aliased with two-factor interactions.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3382.htm

## Statistics > 5.3.3 How do you select an experimental design? > Alternative foldover designs (part 2 of 2)

### Case when purpose is simply to estimate all two-factor interactions of a single factor

Reversing a single factor column to obtain de-aliased two-factor interactions for that one factor works for any resolution III or IV design. When used to follow-up a resolution IV design, there are relatively few new effects to be estimated (as compared to 2_III^(k - p) designs). When the original resolution IV fraction provides sufficient precision, and the purpose of the follow-up runs is simply to estimate all two-factor interactions for one factor, the semifolding option should be considered.

Semifolding

### Number of runs can be reduced for resolution IV designs

For resolution IV fractions, it is possible to economize on the number of runs that are needed to break the alias chains for all two-factor interactions of a single factor. In the above case we needed 8 additional runs, which is the same number of runs that were used in the original experiment. This can be improved upon.

### Additional information on John's 3/4 designs

We can repeat only the points that were set at the high levels of the factor of choice and then run them at their low settings in the next experiment. For the given example, this means an additional 4 runs instead 8. We mention this technique only in passing, more details may be found in the references (or see John's 3/4 designs).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3382.htm

## Statistics > 5.3.3 How do you select an experimental design? > Three-level full factorial designs (part 1 of 2)

Three-level full factorial designs

### Three-level designs are useful for investigating quadratic effects

The three-level design is written as a 3^k factorial design. It means that k factors are considered, each at 3 levels. These are (usually) referred to as low, intermediate and high levels. These levels are numerically expressed as 0, 1, and 2. One could have considered the digits -1, 0, and +1, but this may be confusing with respect to the 2-level designs since 0 is reserved for center points. Therefore, we will use the 0, 1, 2 scheme. The reason that the three-level designs were proposed is to model possible curvature in the response function and to handle the case of nominal factors at 3 levels. A third level for a continuous factor facilitates investigation of a quadratic relationship between the response and each of the factors.

### Three-level design may require prohibitive number of runs

Unfortunately, the three-level design is prohibitive in terms of the number of runs, and thus in terms of cost and effort. For example a two-level design with center points is much less expensive while it still is a very good (and simple) way to establish the presence or absence of curvature.

The 3^2 design

### The simplest 3-level design - with only 2 factors

This is the simplest three-level design. It has two factors, each at three levels. The 9 treatment combinations for this type of design can be shown pictorially as follows:

FIGURE 3.23: A 3^2 Design Schematic

A notation such as "20" means that factor A is at its high level (2) and factor B is at its low level (0).

The 3^3 design

### The model and treatment runs for a 3 factor, 3-level design

This is a design that consists of three factors, each at three levels. It can be expressed as a 3 x 3 x 3 = 3^3 design. The model for such an experiment is

Y_ijk = μ + A_i + B_j + AB_ij + C_k + AC_ik +; BC_jk + ABC_ijk + ε_ijk

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri339.htm

## Statistics > 5.3.3 How do you select an experimental design? > Three-level full factorial designs (part 2 of 2)

where each factor is included as a nominal factor rather than as a continuous variable. In such cases, main effects have 2 degrees of freedom, two-factor interactions have 2^2 = 4 degrees of freedom and k-factor interactions have 2^k degrees of freedom. The model contains 2 + 2 + 2 + 4 + 4 + 4 + 8 = 26 degrees of freedom. Note that if there is no replication, the fit is exact and there is no error term (the epsilon term) in the model. In this no replication case, if one assumes that there are no three-factor interactions, then one can use these 8 degrees of freedom for error estimation.

In this model we see that i = 1, 2, 3, and similarly for j and k, making 27 treatments.

### Table of treatments for the 3 3 design

These treatments may be displayed as follows:

TABLE 3.37: The 3^3 Design

Factor A

Factor B | Factor C | 0 | 1 | 2

0 | 0 | 000 | 100 | 200 | 0 | 1 | 001 | 101 | 201 | 0 | 2 | 002 | 102 | 202 | 1 | 0 | 010 | 110 | 210 | 1 | 1 | 011 | 111 | 211 | 1 | 2 | 012 | 112 | 212 | 2 | 0 | 020 | 120 | 220 | 2 | 1 | 021 | 121 | 221 | 2 | 2 | 022 | 122 | 222

### Pictorial representation of the 3 3 design

The design can be represented pictorially by

FIGURE 3.24 A 3^3 Design Schematic

### Two types of 3 k designs

Two types of fractions of 3^k designs are employed:

- Box-Behnken designs whose purpose is to estimate a second-order model for quantitative factors (discussed earlier in section 5.3.3.6.2)

- 3^k-p orthogonal arrays.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri339.htm

## Statistics > 5.3.3 How do you select an experimental design? > Three-level, mixed-level and fractional factorial designs (part 1 of 3)

Three-level, mixed-level and fractional factorial designs

The 2^k and 3^k experiments are special cases of factorial designs. In a factorial design, one obtains data at every combination of the levels. The importance of factorial designs, especially 2-level factorial designs, was stated by Montgomery (1991): It is our belief that the two-level factorial and fractional factorial designs should be the cornerstone of industrial experimentation for product and process development and improvement. He went on to say: There are, however, some situations in which it is necessary to include a factor (or a few factors) that have more than two levels.

This section will look at how to add three-level factors starting with two-level designs, obtaining what is called a mixed-level design. We will also look at how to add a four-level factor to a two-level design. The section will conclude with a listing of some useful orthogonal three-level and mixed-level designs (a few of the so-called Taguchi "L" orthogonal array designs), and a brief discussion of their benefits and disadvantages.

Generating a Mixed Three-Level and Two-Level Design

### Montgomery scheme for generating a mixed design

Montgomery (1991) suggests how to derive a variable at three levels from a 2^3 design, using a rather ingenious scheme. The objective is to generate a design for one variable, A, at 2 levels and another, X, at three levels. This will be formed by combining the -1 and 1 patterns for the B and C factors to form the levels of the three-level factor X:

TABLE 3.38: Generating a Mixed Design

Two-Level | Three-Level

B | C | X | -1 | -1 | x_1 | +1 | -1 | x_2 | -1 | +1 | x_2 | +1 | +1 | x_3

Similar to the 3^k case, we observe that X has 2 degrees of freedom, which can be broken out into a linear and a quadratic component. To illustrate how the 2^3 design leads to the design with one factor at two levels and one factor at three levels, consider the following table, with particular attention focused on the column labels.

A | X_L | X_L | AX_L | AX_L | X_Q | AX_Q | TRT | MNT

Run | A | B | C | AB | AC | BC | ABC | A | X

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri33a.htm

## Statistics > 5.3.3 How do you select an experimental design? > Three-level, mixed-level and fractional factorial designs (part 2 of 3)

### If quadratic effect negligble, we may include a second two-level factor

If we believe that the quadratic effect is negligible, we may include a second two-level factor, D, with D = ABC. In fact, we can convert the design to exclusively a main effect (resolution III) situation consisting of four two-level factors and one three-level factor. This is accomplished by equating the second two-level factor to AB, the third to AC and the fourth to ABC. Column BC cannot be used in this manner because it contains the quadratic effect of the three-level factor X.

More than one three-level factor

### 3-Level factors from 2 4 and 2 5 designs

We have seen that in order to create one three-level factor, the starting design can be a 2^3 factorial. Without proof we state that a 2^4 can split off 1, 2 or 3 three-level factors; a 2^5 is able to generate 3 three-level factors and still maintain a full factorial structure. For more on this, see Montgomery (1991).

Generating a Two- and Four-Level Mixed Design

### Constructing a design with one 4-level factor and two 2-level factors

We may use the same principles as for the three-level factor example in creating a four-level factor. We will assume that the goal is to construct a design with one four-level and two two-level factors.

Initially we wish to estimate all main effects and interactions. It has been shown (see Montgomery, 1991) that this can be accomplished via a 2^4 (16 runs) design, with columns A and B used to create the four level factor X.

### Table showing design with 4-level, two 2-level factors in 16 runs

TABLE 3.39: A Single Four-level Factor and Two Two-level Factors in 16 runs

Run | (A | B) | = X | C | D

Some Useful (Taguchi) Orthogonal "L" Array Designs

### L 9 design

L_9 - A 3^4-2 Fractional Factorial Design 4 Factors at Three Levels (9 runs)

Run | X_1 | X_2 | X_3 | X_4

1 | 1 | 1 | 1 | 1 | 2 | 1 | 2 | 2 | 2 | 3 | 1 | 3 | 3 | 3 | 4 | 2 | 1 | 2 | 3 | 5 | 2 | 2 | 3 | 1 | 6 | 2 | 3 | 1 | 2 | 7 | 3 | 1 | 3 | 2 | 8 | 3 | 2 | 1 | 3 | 9 | 3 | 3 | 2 | 1

### L 18 design

L_18 - A 2 x 3^7-5 Fractional Factorial (Mixed-Level) Design 1 Factor at Two Levels and Seven Factors at 3 Levels (18 Runs)

### L 27 design

L_27 - A 3^13-10 Fractional Factorial Design Thirteen Factors at Three Levels (27 Runs)

### L 36 design

L36 - A Fractional Factorial (Mixed-Level) Design Eleven Factors at Two Levels and Twelve Factors at 3 Levels (36 Runs)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri33a.htm

## Statistics > 5.3.3 How do you select an experimental design? > Three-level, mixed-level and fractional factorial designs (part 3 of 3)

Run | X_1 | X_2 | X_3 | X_4 | X_5 | X_6 | X_7 | X_8 | X_9 | X_10 | X_11 | X_12 | X_13 | X_14 | X_15 | X_16 | X_17 | X_18 | X_19 | X_20 | X_21 | X_22 | X_23

Advantages and Disadvantages of Three-Level and Mixed-Level "L" Designs

### Advantages and disadvantages of three-level mixed-level designs

The good features of these designs are:

- They are orthogonal arrays. Some analysts believe this simplifies the analysis and interpretation of results while other analysts believe it does not.

- They obtain a lot of information about the main effects in a relatively few number of runs.

- You can test whether non-linear terms are needed in the model, at least as far as the three-level factors are concerned.

On the other hand, there are several undesirable features of these designs to consider:

- They provide limited information about interactions.

- They require more runs than a comparable 2^k-pdesign, and a two-level design will often suffice when the factors are continuous and monotonic (many three-level designs are used when two-level designs would have been adequate).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri33a.htm
