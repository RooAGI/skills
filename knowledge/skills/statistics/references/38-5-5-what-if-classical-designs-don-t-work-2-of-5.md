<!-- membrick-skill-reference -->
# 5.5 What if classical designs don't work? (2 of 5)

## Statistics > 5.5 What if classical designs don't work? > Interaction effects matrix plot (part 5 of 8)

To be specific for case 2, if X_1*X_2 is important, with X_1*X_2 = "+" being the better setting, and if X_1 is important, with X_1 = "+" being the better setting, then this implies that the best setting for X_2 must be "+" (to assure that X_1*X2 (= +*+) will also be "+"). The reason for this is that since we are already locked into X_1 = "+", and since X_1*X_2 = "+" is better, then the only way we can obtain X_1*X_2 = "+" with X_1 = "+" is for X_2 to be "+" (if X_2 were "-", then X_1*X_2 with X_1 = "+" would yield X_1*X_2 = "-").

In general, if X_1 is important, X_1*X_2 is important, and X_2 is not important, then there are four distinct cases for deciding what the best setting is for X_2:

X_1

X_1*X_2

=> X_2

By similar reasoning, examining each factor and pair of factors, we thus arrive at a resulting vector of the k best settings:

(x1best, x2best, ..., xkbest)

This average-based k-vector should be compared with best settings k-vectors obtained from previous steps (in particular, from step 1 in which the best settings were drawn from the best data value).

When the average-based best settings and the data-based best settings agree, we benefit from the increased confidence given our conclusions.

When the average-based best settings and the data-based best settings disagree, then what settings should the analyst finally choose? Note that in general the average-based settings and the data-based settings will invariably be identical for all "important" factors. Factors that do differ are virtually always "unimportant". Given such disagreement, the analyst has three options:

- Use the average-based settings for minor factors. This has the advantage of a broader (average) base of support.

- Use the data-based settings for minor factors. This has the advantage of demonstrated local optimality.

- Use the cheaper or more convenient settings for the local factor. This has the advantage of practicality.

Thus the interaction effects matrix yields important information not only about the ranked list of factors, but also about the best settings for each of the k main factors. This matrix of subplots is one of the most important tools for the experimenter in the analysis of 2-level screening designs.

- Confounding Structure (for Fractional Factorial Designs)

- When the interaction effects matrix is used to analyze 2-level fractional (as opposed to full) factorial designs, important additional information can be extracted from the matrix regarding confounding structure.

- It is well-known that all fractional factorial designs have confounding, a property whereby every estimated main effect is confounded/contaminated/biased by some high-order interactions. The practical effect of this is that the analyst is unsure of how much of the estimated main effect is due to the main factor itself and how much is due to some confounding interaction. Such contamination is the price that is paid by examining k factors with a sample size n that is less than a full factorial n = 2^k runs.

- It is a "fundamental theorem" of the discipline of experimental design that for a given number of factors k and a given number of runs n, some fractional factorial designs are better than others. "Better" in this case means that the intrinsic confounding that must exist in all fractional factorial designs has been minimized by the choice of design. This minimization is done by constructing the design so that the main effect confounding is pushed to as high an order interaction as possible.

- The rationale behind this is that in physical science and engineering systems it has been found that the "likelihood" of high-order interactions being significant is small (compared to the likelihood of main effects and 2-factor interactions being significant). Given this, we would prefer that such inescapable main effect confounding be with the highest order interaction possible, and hence the bias to the estimated main effect be as small as possible.

- The worst designs are those in which the main effect confounding is with 2-factor interactions. This may be dangerous because in physical/engineering systems, it is quite common for Nature to have some real (and large) 2-factor interactions. In such a case, the 2-factor interaction effect will be inseparably entangled with some estimated main effect, and so the experiment will be flawed in that

- ambiguous estimated main effects and

- an ambiguous list of ranked factors

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri594.htm

## Statistics > 5.5 What if classical designs don't work? > Interaction effects matrix plot (part 6 of 8)

will result.

If the number of factors, k, is large and the number of runs, n, is constrained to be small, then confounding of main effects with 2-factor interactions is unavoidable. For example, if we have k = 7 factors and can afford only n = 8 runs, then the corresponding 2-level fractional factorial design is a 2^7-4 which necessarily will have main effects confounded with (3) 2-factor interactions. This cannot be avoided.

On the other hand, situations arise in which 2-factor interaction confounding with main effects results not from constraints on k or n, but on poor design construction. For example, if we have k = 7 factors and can afford n = 16 runs, a poorly constructed design might have main effects counfounded with 2-factor interactions, but a well-constructed design with the same k = 7, n = 16 would have main effects confounded with 3-factor interactions but no 2-factor interactions. Clearly, this latter design is preferable in terms of minimizing main effect confounding/contamination/bias.

For those cases in which we do have main effects confounded with 2-factor interactions, an important question arises:

For a particular main effect of interest, how do we know which 2-factor interaction(s) confound/contaminate that main effect?

The usual answer to this question is by means of generator theory, confounding tables, or alias charts. An alternate complementary approach is given by the interaction effects matrix. In particular, if we are examining a 2-level fractional factorial design and

- if we are not sure that the design has main effects confounded with 2-factor interactions, or

- if we are sure that we have such 2-factor interaction confounding but are not sure what effects are confounded,

then how can the interaction effects matrix be of assistance? The answer to this question is that the confounding structure can be read directly from the interaction effects matrix.

For example, for a 7-factor experiment, if, say, the factor X_3 is confounded with the 2-factor interaction X_2*X_5, then

- the appearance of the factor X_3 subplot and the appearance of the 2-factor interaction X_2*X_5 subplot will necessarily be identical, and

- the value of the estimated main effect for X_3 (as given in the legend of the main effect subplot) and the value of the estimated 2-factor interaction effect for X_2*X_5 (as given in the legend of the 2-factor interaction subplot) will also necessarily be identical.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri594.htm

## Statistics > 5.5 What if classical designs don't work? > Interaction effects matrix plot (part 7 of 8)

The above conditions are necessary, but not sufficient for the effects to be confounded.

Hence, in the abscence of tabular descriptions (from your statistical software program) of the confounding structure, the interaction effect matrix offers the following graphical alternative for deducing confounding structure in fractional factorial designs:

- scan the main factors along the diagonal subplots and choose the subset of factors that are "important".

- For each of the "important" factors, scan all of the 2-factor interactions and compare the main factor subplot and estimated effect with each 2-factor interaction subplot and estimated effect.

- If there is no match, this implies that the main effect is not confounded with any 2-factor interaction.

- If there is a match, this implies that the main effect may be confounded with that 2-factor interaction.

- If none of the main effects are confounded with any 2-factor interactions, we can have high confidence in the integrity (non-contamination) of our estimated main effects.

- In practice, for highly-fractionated designs, each main effect may be confounded with several 2-factor interactions. For example, for a 2^7-4 fractional factorial design, each main effect will be confounded with three 2-factor interactions. These 1 + 3 = 4 identical subplots will be blatantly obvious in the interaction effects matrix.

Finally, what happens in the case in which the design the main effects are not confounded with 2-factor interactions (no diagonal subplot matches any off-diagonal subplot). In such a case, does the interaction effects matrix offer any useful further insight and information?

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri594.htm

## Statistics > 5.5 What if classical designs don't work? > Interaction effects matrix plot (part 8 of 8)

The answer to this question is yes because even though such designs have main effects unconfounded with 2-factor interactions, it is fairly common for such designs to have 2-factor interactions confounded with one another, and on occasion it may be of interest to the analyst to understand that confounding. A specific example of such a design is a 2^4-1 design formed with X_4 settings = X_1*X_2*X_3. In this case, the 2-factor-interaction confounding structure may be deduced by comparing all of the 2-factor interaction subplots (and effect estimates) with one another. Identical subplots and effect estimates hint strongly that the two 2-factor interactions are confounded. As before, such comparisons provide necessary (but not sufficient) conditions for confounding. Most statistical software for analyzing fractional factorial experiments will explicitly list the confounding structure.

### Conclusions for the defective springs data

The application of the interaction effects matrix plot to the defective springs data set results in the following conclusions:

- Ranked list of factors (including 2-factor interactions):

- X_1 (estimated effect = 23.0)

- X_1*X_3 (estimated effect = 10.0)

- X_2 (estimated effect = -5.0)

- X_3 (estimated effect = 1.5)

- X_1*X_2 (estimated effect = 1.5)

- X_2*X_3 (estimated effect = 0.0)

Factor 1 definitely looks important. The X_1*X_3 interaction looks important. Factor 2 is of lesser importance. All other factors and 2-factor interactions appear to be unimportant.

- Best Settings (on the average):

(X_1, X_2, X_3) = (+, -, +) = (+1, -1, +1)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri594.htm

## Statistics > 5.5 What if classical designs don't work? > Block plot (part 1 of 5)

Block plot

### Purpose

The block plot answers the following two general questions:

- What are the important factors (including interactions)?

- What are the best settings for these important factors?

The basic (single) block plot is a multifactor EDA technique to determine if a factor is important and to ascertain if that importance is unconditional (robust) over all settings of all other factors in the system. In an experimental design context, the block plot is actually a sequence of block plots with one plot for each of the k factors.

Due to the ability of the block plot to determine whether a factor is important over all settings of all other factors, the block plot is also referred to as a DOE robustness plot.

### Output

The block plot provides specific information on

- Important factors (of the k factors and the (k; 2) 2-factor interactions); and

- Best settings of the important factors.

### Definition

The block plot is a series of k basic block plots with each basic block plot for a main effect. Each basic block plot asks the question as to whether that particular factor is important:

- The first block plot asks the question: "Is factor X_1 important?

- The second block plot asks the question: "Is factor X_2 important?

- Continue for the remaining factors.

The i-th basic block plot, which targets factor i and asks whether factor X_i is important, is formed by:

- Vertical Axis: Response

- Horizontal Axis: All 2^k-1 possible combinations of the (k-1) non-target factors (that is, "robustness" factors). For example, for the block plot focusing on factor X_1 from a 2^3 full factorial experiment, the horizontal axis will consist of all 2^3-1 = 4 distinct combinations of factors X_2 and X_3. We create this robustness factors axis because we are interested in determining if X_1 is important robustly. That is, we are interested in whether X_1 is important not only in a general/summary kind of way, but also whether the importance of X is universally and consistently valid over each of the 2^3-1 = 4 combinations of factors X_2 and X_3. These four combinations are (X_2, X_3) = (+, +), (+, -), (-, +), and (-, -). The robustness factors on the horizontal axis change from one block plot to the next. For example, for the k = 3 factor case:

- the block plot targeting X_1 will have robustness factors X_2 and X_3;

- the block plot targeting X_2 will have robustness factors X_1 and X_3;

- the block plot targeting X_3 will have robustness factors X_1 and X_2.

- Plot Character: The setting (- or +) for the target factor X_i. Each point in a block plot has an associated setting for the target factor X_i. If X_i = "-", the corresponding plot point will be "-"; if X_i = "+", the corresponding plot point will be "+".

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri595.htm

## Statistics > 5.5 What if classical designs don't work? > Block plot (part 2 of 5)

For a particular combination of robustness factor settings (horizontally), there will be two points plotted above it (vertically):

- one plot point for X_i = "-"; and

- the other plot point for X_i = "+".

In a block plot, these two plot points are surrounded by a box (a block) to focus the eye on the internal within-block differences as opposed to the distraction of the external block-to-block differences. Internal block differences reflect on the importance of the target factor (as desired). External block-to-block differences reflect on the importance of various robustness factors, which is not of primary interest.

Large within-block differences (that is, tall blocks) indicate a large local effect on the response which, since all robustness factors are fixed for a given block, can only be attributed to the target factor. This identifies an "important" target factor. Small within-block differences (small blocks) indicate that the target factor X_i is unimportant.

For a given block plot, the specific question of interest is thus

Is the target factor X_i important? That is, as we move within a block from the target factor setting of "-" to the target factor setting of "+", does the response variable value change by a large amount?

The height of the block reflects the "local" (that is, for that particular combination of robustness factor settings) effect on the response due to a change in the target factor settings. The "localized" estimate for the target factor effect for X_i is in fact identical to the difference in the response between the target factor X_i at the "+" setting and at the "-" setting. Each block height of a robustness plot is thus a localized estimate of the target factor effect.

In summary, important factors will have both

- consistently large block heights; and

- consistent +/- sign arrangements

where the "consistency" is over all settings of robustness factors. Less important factors will have only one of these two properties. Unimportant factors will have neither property.

### Plot for defective springs data

Applying the ordered response plot to the defective springs data set yields the following plot.

### How to interpret

From the block plot, we are looking for the following:

- Important factors (including 2-factor interactions);

- Best settings for these factors.

We will discuss each of these in turn.

Important factors (including 2-factor interactions):

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri595.htm

## Statistics > 5.5 What if classical designs don't work? > Block plot (part 3 of 5)

Look at each of the k block plots. Within a given block plot,

Are the corresponding block heights consistently large as we scan across the within-plot robustness factor settings--yes/no; and are the within-block sign patterns (+ above -, or - above +) consistent across all robustness factors settings--yes/no?

To facilitate intercomparisons, all block plots have the same vertical axis scale. Across such block plots,

- Which plot has the consistently largest block heights, along with consistent arrangement of within-block +'s and -'s? This defines the "most important factor".

- Which plot has the consistently next-largest block heights, along with consistent arrangement of within-block +'s and -'s? This defines the "second most important factor".

- Continue for the remaining factors.

This scanning and comparing of the k block plots easily leads to the identification of the most important factors. This identification has the additional virtue over previous steps in that it is robust. For a given important factor, the consistency of block heights and sign arrangement across robustness factors gives additional credence to the robust importance of that factor. The factor is important (the change in the response will be large) irrespective of what settings the robustness factors have. Having such information is both important and comforting.

Important Special Case; Large but Inconsistent:

What happens if the block heights are large but not consistent? Suppose, for example, a 2^3 factorial experiment is being analyzed and the block plot focusing on factor X_1 is being examined and interpreted so as to address the usual question of whether factor X_1 is important.

Let us consider in some detail how such a block plot might appear. This X_1 block plot will have 2^3-1 = 4 combinations of the robustness factors X_2 and X_3 along the horizontal axis in the following order:

(X_2, X_3) = (+, +); (X_2, X_3) = (+, -); (X_2, X_3) = (-, +); (X_2, X_3) = (-, -).

If the block heights are consistently large (with "+" above "-" in each block) over the four combinations of settings for X_2 and X_3, as in

(X_2, X_3)

block height (= local X_1 effect)

30 | 29 | 29 | 31

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri595.htm

## Statistics > 5.5 What if classical designs don't work? > Block plot (part 4 of 5)

then from binomial considerations there is one chance in 2^4-1 = 1/8 ≈ 12.5 % of the the four local X_1 effects having the same sign (i.e., all positive or all negative). The usual statistical cutoff of 5 % has not been achieved here, but the 12.5 % is suggestive. Further, the consistency of the four X_1 effects (all near 30) is evidence of a robustness of the X effect over the settings of the other two factors. In summary, the above suggests:

- Factor 1 is probably important (the issue of how large the effect has to be in order to be considered important will be discussed in more detail in a later section); and

- The estimated factor 1 effect is about 30 units.

On the other hand, suppose the 4 block heights for factor 1 vary in the following cyclic way:

(X_2, X_3)

block height (= local X_1 effect)

30 | 20 | 30 | 20

then how is this to be interpreted?

The key here to such interpretation is that the block plot is telling us that the estimated X_1 effect is in fact at least 20 units, but not consistent. The effect is changing, but it is changing in a structured way. The "trick" is to scan the X_2 and X_3 settings and deduce what that substructure is. Doing so from the above table, we see that the estimated X_1 effect is 30

- for point 1 (X_2, X_3) = (+, +) and

- for point 3 (X_2, X_3) = (-, +)

and then the estimated X_1 effect drops 10 units to 20

- for point 2 (X_2, X_3) = (+, -) and

- for point 4 (X_2, X_3) = (-, -)

We thus deduce that the estimated X_1 effect is

- 30 whenever X_3 = "+"

- 20 whenever X_3 = "-"

When the factor X_1 effect is not consistent, but in fact changes depending on the setting of factor X_3, then definitionally that is said to be an "X_1*X_3 interaction". That is precisely the case here, and so our conclusions would be:

- factor X_1 is probably important;

- the estimated factor X_1 effect is 25 (the average of 30, 20, 30, and 20);

- the X_1*X_3 interaction is probably important;

- the estimated X_1*X_3 interaction is about 10 (the change in the factor X_1 effect as X_3 changes = 30 - 20 = 10);

- hence the X_1*X_3 interaction is less important than the X_1 effect.

Note that we are using the term important in a qualitative sense here. More precise determinations of importance in terms of statistical or engineering significance are discussed in later sections.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri595.htm

## Statistics > 5.5 What if classical designs don't work? > Block plot (part 5 of 5)

The block plot gives us the structure and the detail to allow such conclusions to be drawn and to be understood. It is a valuable adjunct to the previous analysis steps.

Best settings:

After identifying important factors, it is also of use to determine the best settings for these factors. As usual, best settings are determined for main effects only (since main effects are all that the engineer can control). Best settings for interactions are not done because the engineer has no direct way of controlling them.

In the block plot context, this determination of best factor settings is done simply by noting which factor setting (+ or -) within each block is closest to that which the engineer is ultimately trying to achieve. In the defective springs case, since the response variable is percent acceptable springs, we are clearly trying to maximize (as opposed to minimize, or hit a target) the response and the ideal optimum point is 100 %. Given this, we would look at the block plot of a given important factor and note within each block which factor setting (+ or -) yields a data value closest to 100 % and then select that setting as the best for that factor.

From the defective springs block plots, we would thus conclude that

- the best setting for factor 1 is +;

- the best setting for factor 2 is -;

- the best setting for factor 3 cannot be easily determined.

### Conclusions for the defective springs data

In summary, applying the block plot to the defective springs data set results in the following conclusions:

- Unranked list of important factors (including interactions):

- X_1 is important;

- X_2 is important;

- X_1*X_3 is important.

- Best Settings:

(X_1, X_2, X_3) = (+, -, ?) = (+1, -1, ?)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri595.htm

## Statistics > 5.5 What if classical designs don't work? > DOE Youden plot (part 1 of 3)

DOE Youden plot

### Purpose

The DOE (design of experiments) Youden plot answers the following question:

What are the important factors (including interactions)?

In its original interlab rendition, the Youden plot was a graphical technique developed in the 1960's by Jack Youden of NIST for assessing between-lab biases and within-lab variation problems in the context of interlab experimentation. In particular, it was appropriate for the analysis of round-robin data when exactly two materials, batches, etc. were used in the design.

In a design of experiments context, we borrow this duality emphasis and apply it to 2-level designs. The 2-component emphasis of the Youden plot makes it a natural to be applied to such designs.

### Output

The DOE Youden plot provides specific information on

- Ranked list of factors (including interactions); and

- Separation of factors into two categories: important and unimportant.

The primary output from a DOE Youden plot is the ranked list of factors (out of the k factors and interactions). For full factorial designs, interactions include the full complement of interactions at all orders; for fractional factorial designs, interactions include only some, and occasionally none, of the actual interactions. Further, the DOE Youden plot yields information identifying which factors/interactions are important and which are unimportant.

### Definition

The DOE Youden plot consists of the following:

- Vertical Axis: Mean response at the "+" setting for each factor and each interaction. For a given factor or interaction, n/2 response values will go into computing the "+" mean.

- Horizontal Axis: Mean response at the "-" setting for each factor and each interaction. For a given factor or interaction, n/2 response values will go into computing the "-" mean.

- Plot Character: Factor/interaction identification for which

1 indicates factor X_1; 2 indicates factor X_2; ... 12 indicates the 2-factor X_1*X_2 interaction 123 indicates the 3-factor X_1*X_2*X_3 interaction etc.

In essence, the DOE Youden plot is a scatter plot of the "+" average responses versus the "-" average responses. The plot will consist of n - 1 points with one point for each factor and one point for each (available) interaction. Each point on the plot is annotated to identify which factor or interaction is being represented.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri596.htm

## Statistics > 5.5 What if classical designs don't work? > DOE Youden plot (part 2 of 3)

### Motivation

Definitionally, if a factor is unimportant, the "+" average will be approximately the same as the "-" average, and if a factor is important, the "+" average will be considerably different from the "-" average. Hence a plot that compares the "+" averages with the "-" averages directly seems potentially informative.

From the definition above, the DOE Youden plot is a scatter plot with the "+" averages on the vertical axis and the "-" averages on the horizontal axis. Thus, unimportant factors will tend to cluster in the middle of the plot and important factors will tend to be far removed from the middle.

Because of an arithmetic identity which requires that the average of any corresponding "+" and "-" means must equal the grand mean, all points on a DOE Youden plot will lie on a -45 degree diagonal line. Or to put it another way, for each factor

average (+) + average (-) = constant (with constant = grand mean)

So

average (+) = constant - average (-)

Therefore, the slope of the line is -1 and all points lie on the line. Important factors will plot well-removed from the center because average (+) = average (-) at the center.

### Plot for defective springs data

Applying the DOE Youden plot for the defective springs data set yields the following plot.

### How to interpret

In the DOE Youden plot, we look for the following:

- A ranked list of factors (including interactions). The intersecting dotted lines at the center of the plot are the value of the grand mean on both the vertical and horizontal axes. Scan the points along the negative-slope diagonal line and note as to whether such points are clustered around the grand mean or are displaced up or down the diagonal line.

- Which point is farthest away from the center? This defines the "most important" factor.

- Which point is next farthest away from the center? This defines the "second most important" factor.

- Continue in a similar manner for the remaining points. The points closest to the center define the "least important" factors.

- Separation of factors into important/unimportant categories. Interpretationally, if a factor is unimportant, the "+" average will be about the same as the "-" average, so the plot of "+" vertically and "-" horizontally will be near the grand mean of all n - 1 data points.

- Conversely, if a factor is important, the "+" average will differ greatly from the "-" average, and so the plot of "+" vertically and "-" horizontally will be considerably displaced up into the top left quadrant or down into the bottom right quadrant.

- The separation of factors into important/unimportant categories is thus done by answering the question:

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri596.htm

## Statistics > 5.5 What if classical designs don't work? > DOE Youden plot (part 3 of 3)

Which points visually form a cluster around the center? (these define the "unimportant factors"--all remaining factors are "important").

This ranked list of important factors derived from the DOE Youden plot is to be compared with the ranked lists obtained from previous steps. Invariably, there will be a large degree of consistency exhibited across all/most of the techniques.

### Conclusions for the defective springs data

The application of the DOE Youden plot to the defective springs data set results in the following conclusions:

- Ranked list of factors (including interactions):

- X_1 (most important)

- X_1*X_3 (next most important)

- X_2

- other factors are of lesser importance

- Separation of factors into important/unimportant categories:

- "Important": X_1, X_1*X_3, and X_2

- "Unimportant": the remainder

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri596.htm

## Statistics > 5.5 What if classical designs don't work? > |Effects| plot (part 1 of 4)

Effects| plot

### Purpose

The |effects| plot answers the question:

What are the important factors (including interactions)?

Quantitatively, the question as to what is the estimated effect of a given factor or interaction and what is its rank relative to other factors and interactions is answered via the least squares estimation criterion (that is, forming effect estimates that minimize the sum of the squared differences between the raw data and the fitted values from such estimates). Based on such an estimation criterion, one could then construct a tabular list of the factors and interactions ordered by the effect magnitude.

The |effects| plot provides a graphical representation of these ordered estimates, Pareto-style from largest to smallest.

The |effects| plot, as presented here, yields both of the above: the plot itself, and the ranked list table. Further, the plot also presents auxiliary confounding information, which is necessary in forming valid conclusions for fractional factorial designs.

### Output

The output of the |effects| plot is:

- Primary: A ranked list of important effects (and interactions). For full factorial designs, interactions include the full complement of interactions at all orders; for fractional factorial designs, interactions include only some, and occasionally none, of the actual interactions.

- Secondary: Grouping of factors (and interactions) into two categories: important and unimportant.

### Definition

The |effects| plot is formed by:

- Vertical Axis: Ordered (largest to smallest) absolute value of the estimated effects for the main factors and for (available) interactions. For n data points (no replication), typically (n-1) effects will be estimated and the (n-1) |effects| will be plotted.

- Horizontal Axis : Factor/interaction identification:

1 indicates factor X_1; 2 indicates factor X_2; ... 12 indicates the 2-factor X_1*X_2 interaction 123 indicates the 3-factor X_1*X_2*X_3 interaction, etc.

- Far right margin : Factor/interaction identification (built-in redundancy):

If the design is a fractional factorial,the confounding structure is provided for main factors and 2-factor interactions.

- Upper right table: Ranked (largest to smallest by magnitude) list of the least squares estimates for the main effects and for (available) interactions.

- As before, if the design is a fractional factorial, the confounding structure is provided for main factors and 2-factor interactions.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri597.htm

## Statistics > 5.5 What if classical designs don't work? > |Effects| plot (part 2 of 4)

The estimated effects that form the basis for the vertical axis are optimal in the least squares sense. No other estimators exist that will yield a smaller sum of squared deviations between the raw data and the fitted values based on these estimates.

For both the 2^k full factorial designs and 2^k-p fractional factorial designs, the form for the least squares estimate of the factor i effect, the 2-factor interaction effect, and the multi-factor interaction effect has the following simple form:

factor i effect = Ȳ(+) - Ȳ(-) 2-factor interaction effect = Ȳ(+) - Ȳ(-) multi-factor interaction effect = Ȳ(+) - Ȳ(-)

with Ȳ (+) denoting the average of all response values for which factor i (or the 2-factor or multi-factor interaction) takes on a "+" value, and Ȳ(-) denoting the average of all response values for which factor i (or the 2-factor or multi-factor interaction) takes on a "-" value.

The essence of the above simplification is that the 2-level full and fractional factorial designs are all orthogonal in nature, and so all off-diagonal terms in the least squares X'X matrix vanish.

### Motivation

Because of the difference-of-means definition of the least squares estimates, and because of the fact that all factors (and interactions) are standardized by taking on values of -1 and +1 (simplified to - and +), the resulting estimates are all on the same scale. Therefore, comparing and ranking the estimates based on magnitude makes eminently good sense.

Moreover, since the sign of each estimate is completely arbitrary and will reverse depending on how the initial assignments were made (e.g., we could assign "-" to treatment A and "+" to treatment B or just as easily assign "+" to treatment A and "-" to treatment B), forming a ranking based on magnitudes (as opposed to signed effects) is preferred.

Given that, the ultimate and definitive ranking of factor and interaction effects will be made based on the ranked (magnitude) list of such least squares estimates. Such rankings are given graphically, Pareto-style, within the plot; the rankings are given quantitatively by the tableau in the upper right region of the plot. For the case when we have fractional (versus full) factorial designs, the upper right tableau also gives the confounding structure for whatever design was used.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri597.htm

## Statistics > 5.5 What if classical designs don't work? > |Effects| plot (part 3 of 4)

If a factor is important, the "+" average will be considerably different from the "-" average, and so the absolute value of the difference will be large. Conversely, unimportant factors have small differences in the averages, and so the absolute value will be small.

We choose to form a Pareto chart of such |effects|. In the Pareto chart, the largest effects (most important factors) will be presented first (to the left) and then progress down to the smallest effects (least important) factors to the right.

### Plot for defective springs data

Applying the |effects| plot to the defective springs data yields the following plot.

### How to interpret

From the |effects| plot, we look for the following:

- The ranked list of factors (including interactions) is given by the left-to-right order of the spikes. These spikes should be of decreasing height as we move from left to right. Note the factor identifier associated with each of these bars.

- Identify the important factors. Forming the ranked list of factors is important, but is only half of the analysis. The second part of the analysis is to take the ranking and "draw the (horizontal) line" in the list and on the graph so that factors above the line are deemed "important while factors below the line are deemed unimportant.

- Since factor effects are frequently a continuum ranging from the very large through the moderate and down to the very small, the separation of all such factors into two groups (important and unimportant) may seem arbitrary and severe. However, in practice, from both a research funding and a modeling point of view, such a bifurcation is both common and necessary.

- From an engineering research-funding point of view, one must frequently focus on a subset of factors for future research, attention, and money, and thereby necessarily set aside other factors from any further consideration. From a model-building point of view, a final model either has a term in it or it does not--there is no middle ground. Parsimonious models require in-or-out decisions. It goes without saying that as soon as we have identified the important factors, these are the factors that will comprise our (parsimonious) good model, and those that are declared as unimportant will not be in the model.

- Given that, where does such a bifurcation line go?

- There are four ways, each discussed in turn, to draw such a line:

- Statistical significance;

- Engineering significance;

- Numerical significance; and

- Pattern significance.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri597.htm

## Statistics > 5.5 What if classical designs don't work? > |Effects| plot (part 4 of 4)

The ranked list and segregation of factors derived from the |effects| plot are to be compared with the ranked list of factors obtained in previous steps. Invariably, there will be a considerable degree of consistency exhibited across all of the techniques.

### Conclusions for the defective springs data

The application of the |effects| plot to the defective springs data set results in the following conclusions:

- Ranked list of factors (including interactions):

- X_1 (most important)

- X_1*X_3 (next most important)

- X_2

- other factors are of lesser importance

- Separation of factors into important/unimportant categories:

- Important: X_1, X_1*X_3, and X_2

- Unimportant: the remainder

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section5/pri597.htm
