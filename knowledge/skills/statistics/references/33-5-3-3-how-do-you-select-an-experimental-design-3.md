<!-- membrick-skill-reference -->
# 5.3.3 How do you select an experimental design? (3 of 4)

## Statistics > 5.3.3 How do you select an experimental design? > Response surface designs (part 1 of 4)

Response surface designs

Earlier, we described the response surface method (RSM) objective. Under some circumstances, a model involving only main effects and interactions may be appropriate to describe a response surface when

- Analysis of the results revealed no evidence of "pure quadratic" curvature in the response of interest (i.e., the response at the center approximately equals the average of the responses at the factorial runs).

- The design matrix originally used included the limits of the factor settings available to run the process.

### Equations for quadratic and cubic models

In other circumstances, a complete description of the process behavior might require a quadratic or cubic model:

Quadratic ŷ = β_0 + β_1 x_1 + β_2 x_2 + β_3 x_3 + β_12 x_1 x_2 + β_13 x_1 x_3 +; β_23 x_2 x_3 + β_11 x_1^2 + β_22 x_2^2 + β_33 x_3^2

Cubic ŷ = quadratic model + β_123 x_1 x_2 x_3 + β_112 x_1^2 x_2 + β_113 x_1^2 x_3 +; β_122 x_1 x_2^2 + β_133 x_1 x_3^2 + β_223 x_2^2 x_3 + β_233 x_2 x_3^2 +; β_111 x_1^3 + β_222 x_2^3 + β_333 x_3^3 +

These are the full models, with all possible terms, rarely would all of the terms be needed in an application.

### Quadratic models almost always sufficient for industrial applications

If the experimenter has defined factor limits appropriately and/or taken advantage of all the tools available in multiple regression analysis (transformations of responses and factors, for example), then finding an industrial process that requires a third-order model is highly unusual. Therefore, we will only focus on designs that are useful for fitting quadratic models. As we will see, these designs often provide lack of fit detection that will help determine when a higher-order model is needed.

### General quadratic surface types

Figures 3.9 to 3.12 identify the general quadratic surface types that an investigator might encounter

FIGURE 3.9 A Response Surface "Peak"

FIGURE 3.10 A Response Surface "Hillside"

FIGURE 3.11 A Response Surface "Rising Ridge"

FIGURE 3.12 A Response Surface "Saddle"

Factor Levels for Higher-Order Designs

### Possible behaviors of responses as functions of factor settings

Figures 3.13 through 3.15 illustrate possible behaviors of responses as functions of factor settings. In each case, assume the value of the response increases from the bottom of the figure to the top and that the factor settings increase from left to right.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri336.htm

## Statistics > 5.3.3 How do you select an experimental design? > Response surface designs (part 2 of 4)

FIGURE 3.13 Linear Function

FIGURE 3.14 Quadratic Function

FIGURE 3.15 Cubic Function

### A two-level experiment with center points can detect, but not fit, quadratic effects

If a response behaves as in Figure 3.13, the design matrix to quantify that behavior need only contain factors with two levels -- low and high. This model is a basic assumption of simple two-level factorial and fractional factorial designs. If a response behaves as in Figure 3.14, the minimum number of levels required for a factor to quantify that behavior is three. One might logically assume that adding center points to a two-level design would satisfy that requirement, but the arrangement of the treatments in such a matrix confounds all quadratic effects with each other. While a two-level design with center points cannot estimate individual pure quadratic effects, it can detect them effectively.

### Three-level factorial design

A solution to creating a design matrix that permits the estimation of simple curvature as shown in Figure 3.14 would be to use a three-level factorial design. Table 3.21 explores that possibility.

### Four-level factorial design

Finally, in more complex cases such as illustrated in Figure 3.15, the design matrix must contain at least four levels of each factor to characterize the behavior of the response adequately.

TABLE 3.21 Three-level Factorial Designs

Number of Factors | Treatment Combinations 3^k Factorial | Number of Coefficients Quadratic Empirical Model

2 | 9 | 6 | 3 | 27 | 10 | 4 | 81 | 15 | 5 | 243 | 21 | 6 | 729 | 28

### Fractional factorial designs created to avoid such a large number of runs

Two-level factorial designs quickly become too large for practical application as the number of factors investigated increases. This problem was the motivation for creating 'fractional factorial' designs. Table 3.21 shows that the number of runs required for a 3^k factorial becomes unacceptable even more quickly than for 2^k designs. The last column in Table 3.21 shows the number of terms present in a quadratic model for each case.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri336.htm

## Statistics > 5.3.3 How do you select an experimental design? > Response surface designs (part 3 of 4)

### Number of runs large even for modest number of factors

With only a modest number of factors, the number of runs is very large, even an order of magnitude greater than the number of parameters to be estimated when k isn't small. For example, the absolute minimum number of runs required to estimate all the terms present in a four-factor quadratic model is 15: the intercept term, 4 main effects, 6 two-factor interactions, and 4 quadratic terms.

The corresponding 3^k design for k = 4 requires 81 runs.

### Complex alias structure and lack of rotatability for 3-level fractional factorial designs

Considering a fractional factorial at three levels is a logical step, given the success of fractional designs when applied to two-level designs. Unfortunately, the alias structure for the three-level fractional factorial designs is considerably more complex and harder to define than in the two-level case.

Additionally, the three-level factorial designs suffer a major flaw in their lack of 'rotatability.'

Rotatability of Designs

### "Rotatability" is a desirable property not present in 3-level factorial designs

In a rotatable design, the variance of the predicted values of y is a function of the distance of a point from the center of the design and is not a function of the direction the point lies from the center. Before a study begins, little or no knowledge may exist about the region that contains the optimum response. Therefore, the experimental design matrix should not bias an investigation in any direction.

### Contours of variance of predicted values are concentric circles

In a rotatable design, the contours associated with the variance of the predicted values are concentric circles. Figures 3.16 and 3.17 (adapted from Box and Draper, `Empirical Model Building and Response Surfaces,' page 485) illustrate a three-dimensional plot and contour plot, respectively, of the `information function' associated with a 3^2 design.

### Information function

The information function is: 1/(V(ŷ))

with V denoting the variance (of the predicted value ŷ.

Each figure clearly shows that the information content of the design is not only a function of the distance from the center of the design space, but also a function of direction.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri336.htm

## Statistics > 5.3.3 How do you select an experimental design? > Response surface designs (part 4 of 4)

### Graphs of the information function for a rotatable quadratic design

Figures 3.18 and 3.19 are the corresponding graphs of the information function for a rotatable quadratic design. In each of these figures, the value of the information function depends only on the distance of a point from the center of the space.

FIGURE 3.16 Three-Dimensional Illustration for the Information Function of a 3^2 Design

FIGURE 3.17 Contour Map of the Information Function for a 3^2 Design

FIGURE 3.18 Three-Dimensional Illustration of the Information Function for a Rotatable Quadratic Design for Two Factors

FIGURE 3.19 Contour Map of the Information Function for a Rotatable Quadratic Design for Two Factors

Classical Quadratic Designs

### Central composite and Box-Behnken designs

Introduced during the 1950's, classical quadratic designs fall into two broad categories: Box-Wilson central composite designs and Box-Behnken designs. The next sections describe these design classes and their properties.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri336.htm

## Statistics > 5.3.3 How do you select an experimental design? > Central Composite Designs (CCD) (part 1 of 3)

Central Composite Designs (CCD)

Box-Wilson Central Composite Designs

A Box-Wilson Central Composite Design, commonly called 'a central composite design,' contains an imbedded factorial or fractional factorial design with center points that is augmented with a group of 'star points' that allow estimation of curvature. If the distance from the center of the design space to a factorial point is ±1 unit for each factor, the distance from the center of the design space to a star point is |α| > 1. The precise value of α depends on certain properties desired for the design and on the number of factors involved.

Similarly, the number of centerpoint runs the design is to contain also depends on certain properties required for the design.

### Diagram of central composite design generation for two factors

FIGURE 3.20: Generation of a Central Composite Design for Two Factors

### A CCD design with k factors has 2k star points

A central composite design always contains twice as many star points as there are factors in the design. The star points represent new extreme values (low and high) for each factor in the design. Table 3.22 summarizes the properties of the three varieties of central composite designs. Figure 3.21 illustrates the relationships among these varieties.

### Description of 3 types of CCD designs, which depend on where the star points are placed

TABLE 3.22: Central Composite Designs

Central Composite Design Type

Terminology | Comments | Circumscribed | CCC

CCC designs are the original form of the central composite design. The star points are at some distance from the center based on the properties desired for the design and the number of factors in the design. The star points establish new extremes for the low and high settings for all factors. Figure 5 illustrates a CCC design. These designs have circular, spherical, or hyperspherical symmetry and require 5 levels for each factor. Augmenting an existing factorial or resolution V fractional factorial design with star points can produce this design.

Inscribed

CCI

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3361.htm

## Statistics > 5.3.3 How do you select an experimental design? > Central Composite Designs (CCD) (part 2 of 3)

For those situations in which the limits specified for factor settings are truly limits, the CCI design uses the factor settings as the star points and creates a factorial or fractional factorial design within those limits (in other words, a CCI design is a scaled down CCC design with each factor level of the CCC design divided by α to generate the CCI design). This design also requires 5 levels of each factor.

Face Centered

CCF

In this design the star points are at the center of each face of the factorial space, so α = ± 1. This variety requires 3 levels of each factor. Augmenting an existing factorial or resolution V design with appropriate star points can also produce this design.

FIGURE 3.21: Comparison of the Three Types of Central Composite Designs

### Comparison of the 3 central composite designs

The diagrams in Figure 3.21 illustrate the three types of central composite designs for two factors. Note that the CCC explores the largest process space and the CCI explores the smallest process space. Both the CCC and CCI are rotatable designs, but the CCF is not. In the CCC design, the design points describe a circle circumscribed about the factorial square. For three factors, the CCC design points describe a sphere around the factorial cube.

Determining α in Central Composite Designs

### The value of α is chosen to maintain rotatability

To maintain rotatability, the value of α depends on the number of experimental runs in the factorial portion of the central composite design:

α = [ number of factorial runs ]^(1/4)

If the factorial is a full factorial, then

α = [ 2^k ]^(1/4)

However, the factorial portion can also be a fractional factorial design of resolution V.

Table 3.23 illustrates some typical values of α as a function of the number of factors.

TABLE 3.23: Determining α for Rotatability

Number of Factors | Factorial Portion | Scaled Value for α Relative to ±1

2 | 2^2 | 2^2/4 = 1.414 | 3 | 2^3 | 2^3/4 = 1.682 | 4 | 2^4 | 2^4/4 = 2.000 | 5 | 2^5-1 | 2^4/4 = 2.000 | 5 | 2^5 | 2^5/4 = 2.378 | 6 | 2^6-1 | 2^5/4 = 2.378 | 6 | 2^6 | 2^6/4 = 2.828

### Orthogonal blocking

The value of α also depends on whether or not the design is orthogonally blocked. That is, the question is whether or not the design is divided into blocks such that the block effects do not affect the estimates of the coefficients in the second order model.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3361.htm

## Statistics > 5.3.3 How do you select an experimental design? > Central Composite Designs (CCD) (part 3 of 3)

### Example of both rotatability and orthogonal blocking for two factors

Under some circumstances, the value of α allows simultaneous rotatability and orthogonality. One such example for k = 2 is shown below:

BLOCK | X 1 | X 2

1 | -1 | -1 | 1 | 1 | -1 | 1 | -1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 0 | 2 | -1.414 | 0 | 2 | 1.414 | 0 | 2 | 0 | -1.414 | 2 | 0 | 1.414 | 2 | 0 | 0 | 2 | 0 | 0

### Additional central composite designs

Examples of other central composite designs will be given after Box-Behnken designs are described.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3361.htm

## Statistics > 5.3.3 How do you select an experimental design? > Box-Behnken designs

Box-Behnken designs

The Box-Behnken design is an independent quadratic design in that it does not contain an embedded factorial or fractional factorial design. In this design the treatment combinations are at the midpoints of edges of the process space and at the center. These designs are rotatable (or near rotatable) and require 3 levels of each factor. The designs have limited capability for orthogonal blocking compared to the central composite designs.

Figure 3.22 illustrates a Box-Behnken design for three factors.

### Box-Behnken design for 3 factors

FIGURE 3.22 A Box-Behnken Design for Three Factors

### Geometry of the design

The geometry of this design suggests a sphere within the process space such that the surface of the sphere protrudes through each face with the surface of the sphere tangential to the midpoint of each edge of the space.

Examples of Box-Behnken designs are given on the next page.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3362.htm

## Statistics > 5.3.3 How do you select an experimental design? > Comparisons of response surface designs (part 1 of 3)

Comparisons of response surface designs

Choosing a Response Surface Design

### Various CCD designs and Box-Behnken designs are compared and their properties discussed

Table 3.24 contrasts the structures of four common quadratic designs one might use when investigating three factors. The table combines CCC and CCI designs because they are structurally identical.

For three factors, the Box-Behnken design offers some advantage in requiring a fewer number of runs. For 4 or more factors, this advantage disappears.

### Structural comparisons of CCC (CCI), CCF, and Box-Behnken designs for three factors

TABLE 3.24: Structural Comparisons of CCC (CCI), CCF, and Box-Behnken Designs for Three Factors

CCC (CCI) | CCF | Box-Behnken

Rep | X_1_ | X_2 | X_3 | Rep | X_1 | X_2 | X_3 | Rep | X_1 | X_2 | X_3

Total Runs = 20 | Total Runs = 20 | Total Runs = 15

### Factor settings for CCC and CCI three factor designs

Table 3.25 illustrates the factor settings required for a central composite circumscribed (CCC) design and for a central composite inscribed (CCI) design (standard order), assuming three factors, each with low and high settings of 10 and 20, respectively. Because the CCC design generates new extremes for all factors, the investigator must inspect any worksheet generated for such a design to make certain that the factor settings called for are reasonable.

In Table 3.25, treatments 1 to 8 in each case are the factorial points in the design; treatments 9 to 14 are the star points; and 15 to 20 are the system-recommended center points. Notice in the CCC design how the low and high values of each factor have been extended to create the star points. In the CCI design, the specified low and high values become the star points, and the system computes appropriate settings for the factorial part of the design inside those boundaries.

TABLE 3.25: Factor Settings for CCC and CCI Designs for Three Factors

Central Composite Circumscribed CCC | | Central Composite Inscribed CCI

Sequence Number | X_1 | X_2 | X_3 | | Sequence Number | X_1 | X_2 | X_3

* are star points

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3363.htm

## Statistics > 5.3.3 How do you select an experimental design? > Comparisons of response surface designs (part 2 of 3)

### Factor settings for CCF and Box-Behnken three factor designs

Table 3.26 illustrates the factor settings for the corresponding central composite face-centered (CCF) and Box-Behnken designs. Note that each of these designs provides three levels for each factor and that the Box-Behnken design requires fewer runs in the three-factor case.

TABLE 3.26: Factor Settings for CCF and Box-Behnken Designs for Three Factors

Central Composite Face-Centered CCC | | Box-Behnken

* are star points for the CCC

### Properties of classical response surface designs

Table 3.27 summarizes properties of the classical quadratic designs. Use this table for broad guidelines when attempting to choose from among available designs.

TABLE 3.27: Summary of Properties of Classical Response Surface Designs

Design Type

Comment

CCC

CCC designs provide high quality predictions over the entire design space, but require factor settings outside the range of the factors in the factorial part. Note: When the possibility of running a CCC design is recognized before starting a factorial experiment, factor spacings can be reduced to ensure that ± for each coded factor corresponds to feasible (reasonable) levels.

Requires 5 levels for each factor.

CCI

CCI designs use only points within the factor ranges originally specified, but do not provide the same high quality prediction over the entire space compared to the CCC.

Requires 5 levels of each factor.

CCF

CCF designs provide relatively high quality predictions over the entire design space and do not require using points outside the original factor range. However, they give poor precision for estimating pure quadratic coefficients.

Requires 3 levels for each factor.

Box-Behnken

These designs require fewer treatment combinations than a central composite design in cases involving 3 or 4 factors.

The Box-Behnken design is rotatable (or nearly so) but it contains regions of poor prediction quality like the CCI. Its "missing corners" may be useful when the experimenter should avoid combined factor extremes. This property prevents a potential loss of data in those cases.

Requires 3 levels for each factor.

### Number of runs required by central composite and Box-Behnken designs

Table 3.28 compares the number of runs required for a given number of factors for various Central Composite and Box-Behnken designs.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3363.htm

## Statistics > 5.3.3 How do you select an experimental design? > Comparisons of response surface designs (part 3 of 3)

TABLE 3.28 Number of Runs Required by Central Composite and Box-Behnken Designs

Number of Factors | Central Composite | Box-Behnken

2

13 (5 center points)

3

20 (6 centerpoint runs)

15

4

30 (6 centerpoint runs)

27

5

33 (fractional factorial) or 52 (full factorial)

46

6

54 (fractional factorial) or 91 (full factorial)

54

Desirable Features for Response Surface Designs

### A summary of desirable properties for response surface designs

G. E. P. Box and N. R. Draper in "Empirical Model Building and Response Surfaces," John Wiley and Sons, New York, 1987, page 477, identify desirable properties for a response surface design:

- Satisfactory distribution of information across the experimental region.

- rotatability

- Fitted values are as close as possible to observed values.

- minimize residuals or error of prediction

- Good lack of fit detection.

- Internal estimate of error.

- Constant variance check.

- Transformations can be estimated.

- Suitability for blocking.

- Sequential construction of higher order designs from simpler designs

- Minimum number of treatment combinations.

- Good graphical analysis through simple data patterns.

- Good behavior when errors in settings of input variables occur.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3363.htm

## Statistics > 5.3.3 How do you select an experimental design? > Blocking a response surface design (part 1 of 3)

Blocking a response surface design

How can we block a response surface design?

If an investigator has run either a 2^k full factorial or a 2^k-p fractional factorial design of at least resolution V, augmentation of that design to a central composite design (either CCC of CCF) is easily accomplished by adding an additional set (block) of star and centerpoint runs. If the factorial experiment indicated (via the t test) curvature, this composite augmentation is the best follow-up option (follow-up options for other situations will be discussed later).

### An orthogonal blocked response surface design has advantages

An important point to take into account when choosing a response surface design is the possibility of running the design in blocks. Blocked designs are better designs if the design allows the estimation of individual and interaction factor effects independently of the block effects. This condition is called orthogonal blocking. Blocks are assumed to have no impact on the nature and shape of the response surface.

### CCF designs cannot be orthogonally blocked

The CCF design does not allow orthogonal blocking and the Box-Behnken designs offer blocking only in limited circumstances, whereas the CCC does permit orthogonal blocking.

### Axial and factorial blocks

In general, when two blocks are required there should be an axial block and a factorial block. For three blocks, the factorial block is divided into two blocks and the axial block is not split. The blocking of the factorial design points should result in orthogonality between blocks and individual factors and between blocks and the two factor interactions.

The following Central Composite design in two factors is broken into two blocks.

### Table of CCD design with 2 factors and 2 blocks

TABLE 3.29: CCD: 2 Factors, 2 Blocks

Pattern | Block | X_1 | X_2 | Comment

1 | -1 | -1 | Full Factorial | 1 | -1 | +1 | Full Factorial | 1 | +1 | -1 | Full Factorial | 1 | +1 | +1 | Full Factorial | 00 | 1 | 0 | 0

Center-Full Factorial

00 | 1 | 0 | 0

Center-Full Factorial

00 | 1 | 0 | 0

Center-Full Factorial

-0 | 2 | -1.414214 | 0 | Axial | +0 | 2 | +1.414214 | 0 | Axial | 0- | 2 | 0 | -1.414214 | Axial | 0+ | 2 | 0 | +1.414214 | Axial | 00 | 2 | 0 | 0 | Center-Axial | 00 | 2 | 0 | 0 | Center-Axial | 00 | 2 | 0 | 0 | Center-Axial

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3364.htm

## Statistics > 5.3.3 How do you select an experimental design? > Blocking a response surface design (part 2 of 3)

Note that the first block includes the full factorial points and three centerpoint replicates. The second block includes the axial points and another three centerpoint replicates. Naturally these two blocks should be run as two separate random sequences.

### Table of CCD design with 3 factors and 3 blocks

The following three examples show blocking structure for various designs.

TABLE 3.30: CCD: 3 Factors 3 Blocks, Sorted by Block

Pattern | Block | X_1 | X_2 | X_3 | Comment

1 | -1 | -1 | -1 | Full Factorial | 1 | -1 | +1 | +1 | Full Factorial | 1 | +1 | -1 | +1 | Full Factorial | 1 | +1 | +1 | -1 | Full Factorial | 000 | 1 | 0 | 0 | 0

Center-Full Factorial

000 | 1 | 0 | 0 | 0

Center-Full Factorial

2 | -1 | -1 | +1 | Full Factorial | 2 | -1 | +1 | -1 | Full Factorial | 2 | +1 | -1 | -1 | Full Factorial | 2 | +1 | +1 | +1 | Full Factorial | 000 | 2 | 0 | 0 | 0

Center-Full Factorial

000 | 2 | 0 | 0 | 0

Center-Full Factorial

-00 | 3 | -1.63299 | 0 | 0 | Axial | +00 | 3 | +1.63299 | 0 | 0 | Axial | 0-0 | 3 | 0 | -1.63299 | 0 | Axial | 0+0 | 3 | 0 | +1.63299 | 0 | Axial | 00- | 3 | 0 | 0 | -1.63299 | Axial | 00+ | 3 | 0 | 0 | +1.63299 | Axial | 000 | 3 | 0 | 0 | 0 | Axial | 000 | 3 | 0 | 0 | 0 | Axial

### Table of CCD design with 4 factors and 3 blocks

TABLE 3.31 CCD: 4 Factors, 3 Blocks

Pattern | Block | X1 | X2 | X3 | X4 | Comment

1 | -1 | -1 | -1 | +1 | Full Factorial | 1 | -1 | -1 | +1 | -1 | Full Factorial | 1 | -1 | +1 | -1 | -1 | Full Factorial | 1 | -1 | +1 | +1 | +1 | Full Factorial | 1 | +1 | -1 | -1 | -1 | Full Factorial | 1 | +1 | -1 | +1 | +1 | Full Factorial | 1 | +1 | +1 | -1 | +1 | Full Factorial | 1 | +1 | +1 | +1 | -1 | Full Factorial | 0000 | 1 | 0 | 0 | 0 | 0

Center-Full Factorial

0000 | 1 | 0 | 0 | 0 | 0

Center-Full Factorial

2 | -1 | -1 | -1 | -1 | Full Factorial | 2 | -1 | -1 | +1 | +1 | Full Factorial | 2 | -1 | +1 | -1 | +1 | Full Factorial | 2 | -1 | +1 | +1 | -1 | Full Factorial | 2 | +1 | -1 | -1 | +1 | Full Factorial | 2 | +1 | -1 | +1 | -1 | Full Factorial | 2 | +1 | +1 | -1 | -1 | Full Factorial | 2 | +1 | +1 | +1 | +1 | Full Factorial | 0000 | 2 | 0 | 0 | 0 | 0

Center-Full Factorial

0000 | 2 | 0 | 0 | 0 | 0

Center-Full Factorial

### Table of CCD design with 5 factors and 2 blocks

TABLE 3.32 CCD: 5 Factors, 2 Blocks

Pattern | Block | X1 | X2 | X3 | X4 | X5 | Comment

1 | -1 | -1 | -1 | -1 | +1

Fractional Factorial

1 | -1 | -1 | -1 | +1 | -1

Fractional Factorial

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3364.htm

## Statistics > 5.3.3 How do you select an experimental design? > Blocking a response surface design (part 3 of 3)

1 | -1 | -1 | +1 | -1 | -1

Fractional Factorial

1 | -1 | -1 | +1 | +1 | +1

Fractional Factorial

1 | -1 | +1 | -1 | -1 | -1

Fractional Factorial

1 | -1 | +1 | -1 | +1 | +1

Fractional Factorial

1 | -1 | +1 | +1 | -1 | +1

Fractional Factorial

1 | -1 | +1 | +1 | +1 | -1

Fractional Factorial

1 | +1 | -1 | -1 | -1 | -1

Fractional Factorial

1 | +1 | -1 | -1 | +1 | +1

Fractional Factorial

1 | +1 | -1 | +1 | -1 | +1

Fractional Factorial

1 | +1 | -1 | +1 | +1 | -1

Fractional Factorial

1 | +1 | +1 | -1 | -1 | +1

Fractional Factorial

1 | +1 | +1 | -1 | +1 | -1

Fractional Factorial

1 | +1 | +1 | +1 | -1 | -1

Fractional Factorial

1 | +1 | +1 | +1 | +1 | +1

Fractional Factorial

00000 | 1 | 0 | 0 | 0 | 0 | 0

Center-Fractional Factorial

00000 | 1 | 0 | 0 | 0 | 0 | 0

Center-Fractional Factorial

00000 | 1 | 0 | 0 | 0 | 0 | 0

Center-Fractional Factorial

00000 | 1 | 0 | 0 | 0 | 0 | 0

Center-Fractional Factorial

00000 | 1 | 0 | 0 | 0 | 0 | 0

Center-Fractional Factorial

00000 | 1 | 0 | 0 | 0 | 0 | 0

Center-Fractional Factorial

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3364.htm

## Statistics > 5.3.3 How do you select an experimental design? > Adding centerpoints (part 1 of 2)

Adding centerpoints

Center point, or 'Control' Runs

### Centerpoint runs provide a check for both process stability and possible curvature

As mentioned earlier in this section, we add centerpoint runs interspersed among the experimental setting runs for two purposes:

- To provide a measure of process stability and inherent variability

- To check for curvature.

### Centerpoint runs are not randomized

Centerpoint runs should begin and end the experiment, and should be dispersed as evenly as possible throughout the design matrix. The centerpoint runs are not randomized! There would be no reason to randomize them as they are there as guardians against process instability and the best way to find instability is to sample the process on a regular basis.

### Rough rule of thumb is to add 3 to 5 center point runs to your design

With this in mind, we have to decide on how many centerpoint runs to do. This is a tradeoff between the resources we have, the need for enough runs to see if there is process instability, and the desire to get the experiment over with as quickly as possible. As a rough guide, you should generally add approximately 3 to 5 centerpoint runs to a full or fractional factorial design.

### Table of randomized, replicated 2 3 full factorial design with centerpoints

In the following Table we have added three centerpoint runs to the otherwise randomized design matrix, making a total of nineteen runs.

TABLE 3.32: Randomized, Replicated 2^3 Full Factorial Design Matrix with Centerpoint Control Runs Added

Random Order | Standard Order | SPEED | FEED | DEPTH

### Preparing a worksheet for operator of experiment

To prepare a worksheet for an operator to use when running the experiment, delete the columns 'RandOrd' and 'Standard Order.' Add an additional column for the output (Yield) on the right, and change all '-1', '0', and '1' to original factor levels as follows.

### Operator worksheet

TABLE 3.33: DOE Worksheet Ready to Run

Sequence Number | Speed | Feed | Depth | Yield

Note that the control (centerpoint) runs appear at rows 1, 10, and 19.

This worksheet can be given to the person who is going to do the runs/measurements and asked to proceed through it from first row to last in that order, filling in the Yield values as they are obtained.

Pseudo Center points

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri337.htm

## Statistics > 5.3.3 How do you select an experimental design? > Adding centerpoints (part 2 of 2)

### Center points for discrete factors

One often runs experiments in which some factors are nominal. For example, Catalyst "A" might be the (-1) setting, catalyst "B" might be coded (+1). The choice of which is "high" and which is "low" is arbitrary, but one must have some way of deciding which catalyst setting is the "standard" one.

These standard settings for the discrete input factors together with center points for the continuous input factors, will be regarded as the "center points" for purposes of design.

Center Points in Response Surface Designs

### Uniform precision

In an unblocked response surface design, the number of center points controls other properties of the design matrix. The number of center points can make the design orthogonal or have "uniform precision." We will only focus on uniform precision here as classical quadratic designs were set up to have this property.

### Variance of prediction

Uniform precision ensures that the variance of prediction is the same at the center of the experimental space as it is at a unit distance away from the center.

### Protection against bias

In a response surface context, to contrast the virtue of uniform precision designs over replicated center-point orthogonal designs one should also consider the following guidance from Montgomery ("Design and Analysis of Experiments," Wiley, 1991, page 547), "A uniform precision design offers more protection against bias in the regression coefficients than does an orthogonal design because of the presence of third-order and higher terms in the true surface.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri337.htm

## Statistics > 5.3.3 How do you select an experimental design? > Improving fractional factorial design resolution

Improving fractional factorial design resolution

### Foldover designs increase resolution

Earlier we saw how fractional factorial designs resulted in an alias structure that confounded main effects with certain interactions. Often it is useful to know how to run a few additional treatment combinations to remove alias structures that might be masking significant effects or interactions.

### Partial foldover designs break up specific alias patterns

Two methods will be described for selecting these additional treatment combinations:

- Mirror-image foldover designs (to build a resolution IV design from a resolution III design)

- Alternative foldover designs (to break up specific alias patterns).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri338.htm

## Statistics > 5.3.3 How do you select an experimental design? > Mirror-Image foldover designs (part 1 of 3)

Mirror-Image foldover designs

A mirror-image fold-over (or foldover, without the hyphen) design is used to augment fractional factorial designs to increase the resolution of 2_III^(3 - 1) and Plackett-Burman designs. It is obtained by reversing the signs of all the columns of the original design matrix. The original design runs are combined with the mirror-image fold-over design runs, and this combination can then be used to estimate all main effects clear of any two-factor interaction. This is referred to as: breaking the alias link between main effects and two-factor interactions.

Before we illustrate this concept with an example, we briefly review the basic concepts involved.

Review of Fractional 2^k-p Designs

### A resolution III design, combined with its mirror-image foldover, becomes resolution IV

In general, a design type that uses a specified fraction of the runs from a full factorial and is balanced and orthogonal is called a fractional factorial.

A 2-level fractional factorial is constructed as follows: Let the number of runs be 2^k-p. Start by constructing the full factorial for the k-p variables. Next associate the extra factors with higher-order interaction columns. The Table shown previously details how to do this to achieve a minimal amount of confounding.

For example, consider the 2^5-2 design (a resolution III design). The full factorial for k = 5 requires 2^5 = 32 runs. The fractional factorial can be achieved in 2^5-2 = 8 runs, called a quarter (1/4) fractional design, by setting X_4 = X_1*X_2 and X_5 = X_1*X_3.

### Design matrix for a 2 5-2 fractional factorial

The design matrix for a 2^5-2 fractional factorial looks like:

TABLE 3.34: Design Matrix for a 2^5-2 Fractional Factorial

run | X_1 | X_2 | X_3 | X_4 = X_1X_2 | X_5 = X_1X_3

1 | -1 | -1 | -1 | +1 | +1 | 2 | +1 | -1 | -1 | -1 | -1 | 3 | -1 | +1 | -1 | -1 | +1 | 4 | +1 | +1 | -1 | +1 | -1 | 5 | -1 | -1 | +1 | +1 | -1 | 6 | +1 | -1 | +1 | -1 | +1 | 7 | -1 | +1 | +1 | -1 | -1 | 8 | +1 | +1 | +1 | +1 | +1

Design Generators, Defining Relation and the Mirror-Image Foldover

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3381.htm

## Statistics > 5.3.3 How do you select an experimental design? > Mirror-Image foldover designs (part 2 of 3)

### Increase to resolution IV design by augmenting design matrix

In this design the X_1X_2 column was used to generate the X4 main effect and the X_1X_3 column was used to generate the X_5 main effect. The design generators are: 4 = 12 and 5 = 13 and the defining relation is I = 124 = 135 = 2345. Every main effect is confounded (aliased) with at least one first-order interaction (see the confounding structure for this design).

We can increase the resolution of this design to IV if we augment the 8 original runs, adding on the 8 runs from the mirror-image fold-over design. These runs make up another 1/4 fraction design with design generators 4 = -12 and 5 = -13 and defining relation I = -124 = -135 = 2345. The augmented runs are:

### Augmented runs for the design matrix

run | X_1 | X_2 | X_3 | X_4 = -X_1X_2 | X_5 = -X_1X_3

9 | +1 | +1 | +1 | -1 | -1 | 10 | -1 | +1 | +1 | +1 | +1 | 11 | +1 | -1 | +1 | +1 | -1 | 12 | -1 | -1 | +1 | -1 | +1 | 13 | +1 | +1 | -1 | -1 | +1 | 14 | -1 | +1 | -1 | +1 | -1 | 15 | +1 | -1 | -1 | +1 | +1 | 16 | -1 | -1 | -1 | -1 | -1

### Mirror-image foldover design reverses all signs in original design matrix

A mirror-image foldover design is the original design with all signs reversed. It breaks the alias chains between every main factor and two-factor interactionof a resolution III design. That is, we can estimate all the main effects clear of any two-factor interaction.

A 1/16 Design Generator Example

### 2 7-3 example

Now we consider a more complex example.

We would like to study the effects of 7 variables. A full 2-level factorial, 2^7, would require 128 runs.

Assume economic reasons restrict us to 8 runs. We will build a 2^7-4 = 2^3 full factorial and assign certain products of columns to the X4, X5, X6 and X7 variables. This will generate a resolution III design in which all of the main effects are aliased with first-order and higher interaction terms. The design matrix (see the previous Table for a complete description of this fractional factorial design) is:

### Design matrix for 2 7-3 fractional factorial

Design Matrix for a 2^7-3 Fractional Factorial

run | X_1 | X_2 | X_3 | X_4 = X_1X_2 | X_5 = X_1X_3 | X_6 = X_2X_3 | X_7 = X_1X_2X_3

### Design generators and defining relation for this example

The design generators for this 1/16 fractional factorial design are:

4 = 12, 5 = 13, 6 = 23 and 7 = 123

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3381.htm
