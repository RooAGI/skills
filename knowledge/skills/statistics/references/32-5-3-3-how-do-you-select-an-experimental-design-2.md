<!-- membrick-skill-reference -->
# 5.3.3 How do you select an experimental design? (2 of 4)

## Statistics > 5.3.3 How do you select an experimental design? > Blocking of full factorial designs (part 1 of 2)

Blocking of full factorial designs

### Eliminate the influence of extraneous factors by "blocking"

We often need to eliminate the influence of extraneous factors when running an experiment. We do this by "blocking".

Previously, blocking was introduced when randomized block designs were discussed. There we were concerned with one factor in the presence of one of more nuisance factors. In this section we look at a general approach that enables us to divide 2-level factorial experiments into blocks.

For example, assume we anticipate predictable shifts will occur while an experiment is being run. This might happen when one has to change to a new batch of raw materials halfway through the experiment. The effect of the change in raw materials is well known, and we want to eliminate its influence on the subsequent data analysis.

### Blocking in a 2 3 factorial design

In this case, we need to divide our experiment into two halves (2 blocks), one with the first raw material batch and the other with the new batch. The division has to balance out the effect of the materials change in such a way as to eliminate its influence on the analysis, and we do this by blocking.

### Example

Example: An eight-run 2^3 full factorial has to be blocked into two groups of four runs each. Consider the design `box' for the 2^3 full factorial. Blocking can be achieved by assigning the first block to the dark-shaded corners and the second block to the open circle corners.

### Graphical representation of blocking scheme

FIGURE 3.3 Blocking Scheme for a 2^3 Using Alternate Corners

### Three-factor interaction confounded with the block effect

This works because we are in fact assigning the `estimation' of the (unwanted) blocking effect to the three-factor interaction, and because of the special property of two-level designs called orthogonality. That is, the three-factor interaction is "confounded" with the block effect as will be seen shortly.

### Orthogonality

Orthogonality guarantees that we can always estimate the effect of one factor or interaction clear of any influence due to any other factor or interaction. Orthogonality is a very desirable property in DOE and this is a major reason why two-level factorials are so popular and successful.

### Table showing blocking scheme

Formally, consider the 2^3 design table with the three-factor interaction column added.

TABLE 3.10 Two Blocks for a 2^3 Design

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3333.htm

## Statistics > 5.3.3 How do you select an experimental design? > Blocking of full factorial designs (part 2 of 2)

SPEED X_1 | FEED X_2 | DEPTH X_3 | X_1*X_2*X_3 | BLOCK

-1 | -1 | -1 | -1 | I | +1 | -1 | -1 | +1 | II | -1 | +1 | -1 | +1 | II | +1 | +1 | -1 | -1 | I | -1 | -1 | +1 | +1 | II | +1 | -1 | +1 | -1 | I | -1 | +1 | +1 | -1 | I | +1 | +1 | +1 | +1 | II

### Block by assigning the "Block effect" to a high-order interaction

Rows that have a `-1' in the three-factor interaction column are assigned to `Block I' (rows 1, 4, 6, 7), while the other rows are assigned to `Block II' (rows 2, 3, 5, 8). Note that the Block I rows are the open circle corners of the design `box' above; Block II are dark-shaded corners.

### Most DOE software will do blocking for you

The general rule for blocking is: use one or a combination of high-order interaction columns to construct blocks. This gives us a formal way of blocking complex designs. Apart from simple cases in which you can design your own blocks, your statistical/DOE software will do the blocking if asked, but you do need to understand the principle behind it.

### Block effects are confounded with higher- order interactions

The price you pay for blocking by using high-order interaction columns is that you can no longer distinguish the high-order interaction(s) from the blocking effect - they have been `confounded,' or `aliased.' In fact, the blocking effect is now the sum of the blocking effect and the high-order interaction effect. This is fine as long as our assumption about negligible high-order interactions holds true, which it usually does.

### Center points within a block

Within a block, center point runs are assigned as if the block were a separate experiment - which in a sense it is. Randomization takes place within a block as it would for any non-blocked DOE.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3333.htm

## Statistics > 5.3.3 How do you select an experimental design? > Fractional factorial designs

Fractional factorial designs

### Full factorial experiments can require many runs

The ASQC (1983) Glossary & Tables for Statistical Quality Control defines fractional factorial design in the following way: "A factorial experiment in which only an adequately chosen fraction of the treatment combinations required for the complete factorial experiment is selected to be run."

### A carefully chosen fraction of the runs may be all that is necessary

Even if the number of factors, k, in a design is small, the 2^k runs specified for a full factorial can quickly become very large. For example, 2^6 = 64 runs is for a two-level, full factorial design with six factors. To this design we need to add a good number of centerpoint runs and we can thus quickly run up a very large resource requirement for runs with only a modest number of factors.

The solution to this problem is to use only a fraction of the runs specified by the full factorial design. Which runs to make and which to leave out is the subject of interest here. In general, we pick a fraction such as ½, ¼, etc. of the runs called for by the full factorial. We use various strategies that ensure an appropriate choice of runs. The following sections will show you how to choose an appropriate fraction of a full factorial design to suit your purpose at hand. Properly chosen fractional factorial designs for 2-level experiments have the desirable properties of being both balanced and orthogonal.

### 2-Level fractional factorial designs emphasized

Note: We will be emphasizing fractions of two-level designs only. This is because two-level fractional designs are, in engineering at least, by far the most popular fractional designs. Fractional factorials where some factors have three levels will be covered briefly in Section 5.3.3.10.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri334.htm

## Statistics > 5.3.3 How do you select an experimental design? > A 2 3-1 design (half of a 2 3 ) (part 1 of 2)

A 2^3-1 design (half of a 2^3)

Consider the two-level, full factorial design for three factors, namely the 2^3 design. This implies eight runs (not counting replications or center points). Graphically, as shown earlier, we can represent the 2^3 design by the following cube:

FIGURE 3.4: A 2^3 Full Factorial Design; Factors X_1, X_2, X_3. (The arrows show the direction of increase of the factors. Numbers `1' through '8' at the corners of the design cube reference the 'Standard Order' of runs)

### Tabular representation of the design

In tabular form, this design (also showing eight observations 'y_j' (j = 1,...,8) is given by

X 1 | X 2 | X 3 | Y

1 | -1 | -1 | -1 | y 1 = 33

2 | +1 | -1 | -1 | y 2 = 63

3 | -1 | +1 | -1 | y 3 = 41

4 | +1 | +1 | -1 | Y 4 = 57

5 | -1 | -1 | +1 | y 5 = 57

6 | +1 | -1 | +1 | y 6 = 51

7 | -1 | +1 | +1 | y 7 = 59

8 | +1 | +1 | +1 | y 8 = 53

### Responses in standard order

The right-most column of the table lists 'y_1' through 'y_8' to indicate the responses measured for the experimental runs when listed in standard order. For example, `y_1' is the response (i.e., output) observed when the three factors were all run at their 'low' setting. The numbers entered in the 'y' column will be used to illustrate calculations of effects.

### Computing X 1 main effect

From the entries in the table we are able to compute all 'effects' such as main effects, first-order 'interaction' effects, etc. For example, to compute the main effect estimate 'c_1' of factor X_1, we compute the average response at all runs with X_1 at the 'high' setting, namely (1/4)(y_2 + y_4 + y_6 + y_8), minus the average response of all runs with X_1 set at 'low,' namely (1/4)(y_1 + y_3 + y_5 + y_7). That is,

c_1

(1/4) (y_2 + y_4 + y_6 + y_8) - (1/4) (y_1 + y_3 + y_5 + y_7)

(1/4) (63+57+51+53 ) - (1/4) (33+41+57+59)

8.5

### Can we estimate X1 main effect with four runs?

Suppose, however, that we only have enough resources to do four runs. Is it still possible to estimate the main effect for X_1? Or any other main effect? The answer is yes, and there are even different choices of the four runs that will accomplish this.

### Example of computing the main effects using only four runs

For example, suppose we select only the four light (unshaded) corners of the design cube. Using these four runs (1, 4, 6 and 7), we can still compute c_1 as follows:

c_1

(1/2) (y_4 + y_6) - (1/2) (y_1 + y_7)

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3341.htm

## Statistics > 5.3.3 How do you select an experimental design? > A 2 3-1 design (half of a 2 3 ) (part 2 of 2)

(1/2) (57+51) - (1/2) (33+59)

8

Simarly, we would compute c_2, the effect due to X_2, as

c_2

(1/2) (y_4 + y_7) - (1/2) (y_1 + y_6)

(1/2) (57+59) - (1/2) (33+51)

16

Finally, the computation of c_3 for the effect due to X_3 would be

c_3

(1/2) (y_6 + y_7) - (1/2) (y_1 + y_4)

(1/2) (51+59) - (1/2) (33+57)

10

### Alternative runs for computing main effects

We could also have used the four dark (shaded) corners of the design cube for our runs and obtained similiar, but slightly different, estimates for the main effects. In either case, we would have used half the number of runs that the full factorial requires. The half fraction we used is a new design written as 2^3-1. Note that 2^3-1 = 2^3/2 = 2^2 = 4, which is the number of runs in this half-fraction design. In the next section, a general method for choosing fractions that "work" will be discussed.

### Example of how fractional factorial experiments often arise in industry

Example: An engineering experiment calls for running three factors, namely Pressure, Table speed, and Down force, each at a 'high' and a 'low' setting, on a production tool to determine which has the greatest effect on product uniformity. Interaction effects are considered negligible, but uniformity measurement error requires that at least two separate runs (replications) be made at each process setting. In addition, several 'standard setting' runs (centerpoint runs) need to be made at regular intervals during the experiment to monitor for process drift. As experimental time and material are limited, no more than 15 runs can be planned.

A full factorial 2^3 design, replicated twice, calls for 8x2 = 16 runs, even without centerpoint runs, so this is not an option. However a 2^3-1 design replicated twice requires only 4x2 = 8 runs, and then we would have 15-8 = 7 spare runs: 3 to 5 of these spare runs can be used for centerpoint runs and the rest saved for backup in case something goes wrong with any run. As long as we are confident that the interactions are negligbly small (compared to the main effects), and as long as complete replication is required, then the above replicated 2^3-1 fractional factorial design (with center points) is a very reasonable choice.

On the other hand, if interactions are potentially large (and if the replication required could be set aside), then the usual 2^3 full factorial design (with center points) would serve as a good design.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3341.htm

## Statistics > 5.3.3 How do you select an experimental design? > Constructing the 2 3-1 half-fraction design (part 1 of 2)

Constructing the 2^3-1 half-fraction design

### Construction of a 2 3-1 half fraction design by staring with a 2 2 full factorial design

First note that, mathematically, 2^3-1 = 2^2. This gives us the first step, which is to start with a regular 2^2 full factorial design. That is, we start with the following design table.

TABLE 3.12: A Standard Order 2^2 Full Factorial Design Table

X_1 | X_2 | 1 | -1 | -1 | 2 | +1 | -1 | 3 | -1 | +1 | 4 | +1 | +1

### Assign the third factor to the interaction column of a 2 2 design

This design has four runs, the right number for a half-fraction of a 2^3, but there is no column for factor X_3. We need to add a third column to take care of this, and we do it by adding the X_1*X_2 interaction column. This column is, as you will recall from full factorial designs, constructed by multiplying the row entry for X_1 with that of X_2 to obtain the row entry for X_1*X_2.

TABLE 3.13: A 2^2 Design Table Augmented with the X_1*X_2 Interaction Column 'X_1*X_2'

X_1 | X_2 | X1*X_2

1 | -1 | -1 | +1 | 2 | +1 | -1 | -1 | 3 | -1 | +1 | -1 | 4 | +1 | +1 | +1

### Design table with X 3 set to X 1 *X 2

We may now substitute 'X_3' in place of 'X_1*X_2' in this table.

TABLE 3.14: A 2^3-1 Design Table with Column X_3 set to X_1*X_2

X_1 | X_2 | X_3

1 | -1 | -1 | +1 | 2 | +1 | -1 | -1 | 3 | -1 | +1 | -1 | 4 | +1 | +1 | +1

### Design table with X 3 set to -X 1 *X 2

Note that the rows of Table 3.14 give the dark-shaded corners of the design in Figure 3.4. If we had set X_3 = -X_1*X_2 as the rule for generating the third column of our 2^3-1 design, we would have obtained:

TABLE 3.15: A 2^3-1 Design Table with Column X_3 set to -X_1*X_2

X_1 | X_2 | X_3

1 | -1 | -1 | -1 | 2 | +1 | -1 | +1 | 3 | -1 | +1 | +1 | 4 | +1 | +1 | -1

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3342.htm

## Statistics > 5.3.3 How do you select an experimental design? > Constructing the 2 3-1 half-fraction design (part 2 of 2)

### Main effect estimates from fractional factorial not as good as full factorial

This design gives the light-shaded corners of the box of Figure 3.4. Both 2^3-1 designs that we have generated are equally good, and both save half the number of runs over the original 2^3 full factorial design. If c_1, c_2, and c_3 are our estimates of the main effects for the factors X_1, X_2, X_3 (i.e., the difference in the response due to going from "low" to "high" for an effect), then the precision of the estimates c_1, c_2, and c_3 are not quite as good as for the full 8-run factorial because we only have four observations to construct the averages instead of eight; this is one price we have to pay for using fewer runs.

### Example

Example: For the 'Pressure (P), Table speed (T), and Down force (D)' design situation of the previous example, here's a replicated 2^3-1 in randomized run order, with five centerpoint runs ('000') interspersed among the runs. This design table was constructed using the technique discussed above, with D = P*T.

### Design table for the example

TABLE 3.16: A 2^3-1 Design Replicated Twice, with Five Centerpoint Runs Added

Pattern | P | T | D | Center Point

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3342.htm

## Statistics > 5.3.3 How do you select an experimental design? > Confounding (also called aliasing) (part 1 of 2)

Confounding (also called aliasing)

### Confounding means we have lost the ability to estimate some effects and/or interactions

One price we pay for using the design table column X_1*X_2 to obtain column X_3 in Table 3.14 is, clearly, our inability to obtain an estimate of the interaction effect for X_1*X_2 (i.e., c_12) that is separate from an estimate of the main effect for X_3. In other words, we have confounded the main effect estimate for factor X_3 (i.e., c_3) with the estimate of the interaction effect for X_1 and X_2 (i.e., with c_12). The whole issue of confounding is fundamental to the construction of fractional factorial designs, and we will spend time discussing it below.

### Sparsity of effects assumption

In using the 2^3-1 design, we also assume that c_12 is small compared to c_3; this is called a 'sparsity of effects' assumption. Our computation of c_3 is in fact a computation of c_3 + c_12. If the desired effects are only confounded with non-significant interactions, then we are OK.

A Notation and Method for Generating Confounding or Aliasing

### A short way of writing factor column multiplication

A short way of writing 'X_3 = X_1*X_2' (understanding that we are talking about multiplying columns of the design table together) is: '3 = 12' (similarly 3 = -12 refers to X_3 = -X_1*X_2). Note that '12' refers to column multiplication of the kind we are using to construct the fractional design and any column multiplied by itself gives the identity column of all 1's.

Next we multiply both sides of 3=12 by 3 and obtain 33=123, or I=123 since 33=I (or a column of all 1's). Playing around with this "algebra", we see that 2I=2123, or 2=2123, or 2=1223, or 2=13 (since 2I=2, 22=I, and 1I3=13). Similarly, 1=23.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3343.htm

## Statistics > 5.3.3 How do you select an experimental design? > Confounding (also called aliasing) (part 2 of 2)

### Definition of "design generator" or "generating relation" and "defining relation"

I=123 is called a design generator or a generating relation for this 2^3-1design (the dark-shaded corners of Figure 3.4). Since there is only one design generator for this design, it is also the defining relation for the design. Equally, I=-123 is the design generator (and defining relation) for the light-shaded corners of Figure 3.4. We call I=123 the defining relation for the 2^3-1 design because with it we can generate (by "multiplication") the complete confounding pattern for the design. That is, given I=123, we can generate the set of {1=23, 2=13, 3=12, I=123}, which is the complete set of aliases, as they are called, for this 2^3-1 fractional factorial design. With I=123, we can easily generate all the columns of the half-fraction design 2^3-1.

### Principal fraction

Note: We can replace any design generator by its negative counterpart and have an equivalent, but different fractional design. The fraction generated by positive design generators is sometimes called the principal fraction.

### All main effects of 2 3-1 design confounded with two-factor interactions

The confounding pattern described by 1=23, 2=13, and 3=12 tells us that all the main effects of the 2^3-1 design are confounded with two-factor interactions. That is the price we pay for using this fractional design. Other fractional designs have different confounding patterns; for example, in the typical quarter-fraction of a 2^6 design, i.e., in a 2^6-2 design, main effects are confounded with three-factor interactions (e.g., 5=123) and so on. In the case of 5=123, we can also readily see that 15=23 (etc.), which alerts us to the fact that certain two-factor interactions of a 2^6-2 are confounded with other two-factor interactions.

### A useful summary diagram for a fractional factorial design

Summary: A convenient summary diagram of the discussion so far about the 2^3-1 design is as follows:

FIGURE 3.5: Essential Elements of a 2^3-1 Design The next section will add one more item to the above box, and then we will be able to select the right two-level fractional factorial design for a wide range of experimental tasks.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3343.htm

## Statistics > 5.3.3 How do you select an experimental design? > Fractional factorial design specifications and design resolution (part 1 of 4)

Fractional factorial design specifications and design resolution

### Generating relation and diagram for the 2 8-3 fractional factorial design

We considered the 2^3-1 design in the previous section and saw that its generator written in "I = ... " form is {I = +123}. Next we look at a one-eighth fraction of a 2^8 design, namely the 2^8-3 fractional factorial design. Using a diagram similar to Figure 3.5, we have the following:

FIGURE 3.6: Specifications for a 2^8-3 Design

### 2 8-3 design has 32 runs

Figure 3.6 tells us that a 2^8-3 design has 32 runs, not including centerpoint runs, and eight factors. There are three generators since this is a 1/8 = 2^-3 fraction (in general, a 2^k-p fractional factorial needs p generators which define the settings for p additional factor columns to be added to the 2^k-p full factorial design columns - see the following detailed description for the 2^8-3 design).

How to Construct a Fractional Factorial Design From the Specification

### Rule for constructing a fractional factorial design

In order to construct the design, we do the following:

- Write down a full factorial design in standard order for k-p factors (8-3 = 5 factors for the example above). In the specification above we start with a 2^5 full factorial design. Such a design has 2^5 = 32 rows.

- Add a sixth column to the design table for factor 6, using 6 = 345 (or 6 = -345) to manufacture it (i.e., create the new column by multiplying the indicated old columns together).

- Do likewise for factor 7 and for factor 8, using the appropriate design generators given in Figure 3.6.

- The resultant design matrix gives the 32 trial runs for an 8-factor fractional factorial design. (When actually running the experiment, we would of course randomize the run order.

### Design generators

We note further that the design generators, written in `I = ...' form, for the principal 2^8-3 fractional factorial design are:

{ I = + 3456; I = + 12457; I = +12358 }.

These design generators result from multiplying the "6 = 345" generator by "6" to obtain "I = 3456" and so on for the other two generators.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3344.htm

## Statistics > 5.3.3 How do you select an experimental design? > Fractional factorial design specifications and design resolution (part 2 of 4)

### "Defining relation" for a fractional factorial design

The total collection of design generators for a factorial design, including all new generators that can be formed as products of these generators, is called a defining relation. There are seven "words", or strings of numbers, in the defining relation for the 2^8-3 design, starting with the original three generators and adding all the new "words" that can be formed by multiplying together any two or three of these original three words. These seven turn out to be I = 3456 = 12457 = 12358 = 12367 = 12468 = 3478 = 5678. In general, there will be (2^p -1) words in the defining relation for a 2^k-p fractional factorial.

### Definition of "Resolution"

The length of the shortest word in the defining relation is called the resolution of the design. Resolution describes the degree to which estimated main effects are aliased (or confounded) with estimated 2-level interactions, 3-level interactions, etc.

### Notation for resolution (Roman numerals)

The length of the shortest word in the defining relation for the 2^8-3 design is four. This is written in Roman numeral script, and subscripted as 2_IV^(8 - 3). Note that the 2^3-1 design has only one word, "I = 123" (or "I = -123"), in its defining relation since there is only one design generator, and so this fractional factorial design has resolution three; that is, we may write 2_III^(3 - 1).

### Diagram for a 2 8-3 design showing resolution

Now Figure 3.6 may be completed by writing it as:

FIGURE 3.7: Specifications for a 2^8-3, Showing Resolution IV

### Resolution and confounding

The design resolution tells us how badly the design is confounded. Previously, in the 2^3-1 design, we saw that the main effects were confounded with two-factor interactions. However, main effects were not confounded with other main effects. So, at worst, we have 3=12, or 2=13, etc., but we do not have 1=2, etc. In fact, a resolution II design would be pretty useless for any purpose whatsoever!

Similarly, in a resolution IV design, main effects are confounded with at worst three-factor interactions. We can see, in Figure 3.7, that 6=345. We also see that 36=45, 34=56, etc. (i.e., some two-factor interactions are confounded with certain other two-factor interactions) etc.; but we never see anything like 2=13, or 5=34, (i.e., main effects confounded with two-factor interactions).

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3344.htm

## Statistics > 5.3.3 How do you select an experimental design? > Fractional factorial design specifications and design resolution (part 3 of 4)

### The complete first-order interaction confounding for the given 2 8-3 design

The complete confounding pattern, for confounding of up to two-factor interactions, arising from the design given in Figure 3.7 is

34 = 56 = 78 35 = 46 36 = 45 37 = 48 38 = 47 57 = 68 58 = 67

All of these relations can be easily verified by multiplying the indicated two-factor interactions by the generators. For example, to verify that 38= 47, multiply both sides of 8=1235 by 3 to get 38=125. Then, multiply 7=1245 by 4 to get 47=125. From that it follows that 38=47.

For this 2_IV^(8 - 3) fractional factorial design, 15 two-factor interactions are aliased (confounded) in pairs or in a group of three. The remaining 28 - 15 = 13 two-factor interactions are only aliased with higher-order interactions (which are generally assumed to be negligible). This is verified by noting that factors "1" and "2" never appear in a length-4 word in the defining relation. So, all 13 interactions involving "1" and "2" are clear of aliasing with any other two factor interaction.

If one or two factors are suspected of possibly having significant first-order interactions, they can be assigned in such a way as to avoid having them aliased.

Higher resoulution designs have less severe confounding, but require more runs

A resolution IV design is "better" than a resolution III design because we have less-severe confounding pattern in the 'IV' than in the 'III' situation; higher-order interactions are less likely to be significant than low-order interactions.

A higher-resolution design for the same number of factors will, however, require more runs and so it is 'worse' than a lower order design in that sense.

### Resolution V designs for 8 factors

Similarly, with a resolution V design, main effects would be confounded with four-factor (and possibly higher-order) interactions, and two-factor interactions would be confounded with certain three-factor interactions. To obtain a resolution V design for 8 factors requires more runs than the 2^8-3 design. One option, if estimating all main effects and two-factor interactions is a requirement, is a 2_V^(8 - 3) design. However, a 48-run alternative (John's 3/4 fractional factorial) is also available.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3344.htm

## Statistics > 5.3.3 How do you select an experimental design? > Fractional factorial design specifications and design resolution (part 4 of 4)

Note: There are other 2_V^(8 - 3) fractional designs that can be derived starting with different choices of design generators for the "6", "7" and "8" factor columns. However, they are either equivalent (in terms of the number of words of length of length of four) to the fraction with generators 6 = 345, 7 = 1245, 8 = 1235 (obtained by relabeling the factors), or they are inferior to the fraction given because their defining relation contains more words of length four (and therefore more confounded two-factor interactions). For example, the 2_V^(8 - 3) design with generators 6 = 12345, 7 = 135, and 8 = 245 has five length-four words in the defining relation (the defining relation is I = 123456 = 1357 = 2458 = 2467 = 1368 = 123478 = 5678). As a result, this design would confound more two factor-interactions (23 out of 28 possible two-factor interactions are confounded, leaving only "12", "14", "23", "27" and "34" as estimable two-factor interactions).

### Diagram of an alternative way for generating the 2 8-3 design

As an example of an equivalent "best" 2_V^(8 - 3) fractional factorial design, obtained by "relabeling", consider the design specified in Figure 3.8.

FIGURE 3.8: Another Way of Generating the 2^8-3 Design

This design is equivalent to the design specified in Figure 3.7 after relabeling the factors as follows: 1 becomes 5, 2 becomes 8, 3 becomes 1, 4 becomes 2, 5 becomes 3, 6 remains 6, 7 becomes 4 and 8 becomes 7.

### Minimum aberration

A table given later in this chapter gives a collection of useful fractional factorial designs that, for a given k and p, maximize the possible resolution and minimize the number of short words in the defining relation (which minimizes two-factor aliasing). The term for this is "minimum aberration".

Design Resolution Summary

### Commonly used design Resolutions

The meaning of the most prevalent resolution levels is as follows:

Resolution III Designs

Main effects are confounded (aliased) with two-factor interactions.

Resolution IV Designs

No main effects are aliased with two-factor interactions, but two-factor interactions are aliased with each other.

Resolution V Designs

No main effect or two-factor interaction is aliased with any other main effect or two-factor interaction, but two-factor interactions are aliased with three-factor interactions.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3344.htm

## Statistics > 5.3.3 How do you select an experimental design? > Use of fractional factorial designs

Use of fractional factorial designs

The basic purpose of a fractional factorial design is to economically investigate cause-and-effect relationships of significance in a given experimental setting. This does not differ in essence from the purpose of any experimental design. However, because we are able to choose fractions of a full design, and hence be more economical, we also have to be aware that different factorial designs serve different purposes.

Broadly speaking, with designs of resolution three, and sometimes four, we seek to screen out the few important main effects from the many less important others. For this reason, these designs are often termed main effects designs, or screening designs.

On the other hand, designs of resolution five, and higher, are used for focusing on more than just main effects in an experimental situation. These designs allow us to estimate interaction effects and such designs are easily augmented to complete a second-order design - a design that permits estimation of a full second-order (quadratic) model.

### Different purposes for screening/RSM designs

Within the screening/RSM strategy of design, there are a number of functional purposes for which designs are used. For example, an experiment might be designed to determine how to make a product better or a process more robust against the influence of external and non-controllable influences such as the weather. Experiments might be designed to troubleshoot a process, to determine bottlenecks, or to specify which component(s) of a product are most in need of improvement. Experiments might also be designed to optimize yield, or to minimize defect levels, or to move a process away from an unstable operating zone. All these aims and purposes can be achieved using fractional factorial designs and their appropriate design enhancements.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3345.htm

## Statistics > 5.3.3 How do you select an experimental design? > Screening designs

Screening designs

### Use screening designs when you have many factors to consider

Even when the experimental goal is to eventually fit a response surface model (an RSM analysis), the first experiment should be a screening design when there are many factors to consider.

### Screening designs are usually resolution III or IV

Screening designs are typically of resolution III. The reason is that resolution III designs permit one to explore the effects of many factors with an efficient number of runs.

Sometimes designs of resolution IV are also used for screening designs. In these designs, main effects are confounded with, at worst, three-factor interactions. This is better from the confounding viewpoint, but the designs require more runs than a resolution III design.

### Plackett-Burman designs

Another common family of screening designs is the Plackett-Burman set of designs, so named after its inventors. These designs are of resolution III and will be described later.

### Economical plans for determing significant main effects

In short, screening designs are economical experimental plans that focus on determining the relative significance of many main effects.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3346.htm

## Statistics > 5.3.3 How do you select an experimental design? > Summary tables of useful fractional factorial designs

Summary tables of useful fractional factorial designs

### Useful fractional factorial designs for up to 10 factors are summarized here

There are very useful summaries of two-level fractional factorial designs for up to 11 factors, originally published in the book Statistics for Experimenters by G.E.P. Box, W.G. Hunter, and J.S. Hunter (New York, John Wiley & Sons, 1978) and also given in the book Design and Analysis of Experiments, 5th edition by Douglas C. Montgomery (New York, John Wiley & Sons, 2000).

### Generator column notation can use either numbers or letters for the factor columns

They differ in the notation for the design generators. Box, Hunter, and Hunter use numbers (as we did in our earlier discussion) and Montgomery uses capital letters according to the following scheme: Notice the absence of the letter I. This is usually reserved for the intercept column that is identically 1. As an example of the letter notation, note that the design generator "6 = 12345" is equivalent to "F = ABCDE".

TABLE 3.17 catalogs these useful fractional factorial designs using the notation previously described in FIGURE 3.7.

Clicking on the 2_R^(k - p) specification for a given design provides details (courtesy of Dataplot files) of the design generators, the defining relation, the confounding structure (as far as main effects and two-level interactions are concerned), and the design matrix. The notation used follows our previous labeling of factors with numbers, not letters.

TABLE 3.17: Summary of Useful Fractional Factorial Designs

Number of Factors, k | Design Specification | Number of Runs N

3 | 2 III 3-1 | 4

4 | 2 IV 4-1 | 8

5 | 2 V 5-1 | 16

5 | 2 III 5-2 | 8

6 | 2 VI 6-1 | 32

6 | 2 IV 6-2 | 16

6 | 2 III 6-3 | 8

7 | 2 VII 7-1 | 64

7 | 2 IV 7-2 | 32

7 | 2 IV 7-3 | 16

7 | 2 III 7-4 | 8

8 | 2 VIII 8-1 | 128

8 | 2 V 8-2 | 64

8 | 2 IV 8-3 | 32

8 | 2 IV 8-4 | 16

9 | 2 VI 9-2 | 128

9 | 2 IV 9-3 | 64

9 | 2 IV 9-4 | 32

9 | 2 III 9-5 | 16

10 | 2 V 10-3 | 128

10 | 2 IV 10-4 | 64

10 | 2 IV 10-5 | 32

10 | 2 III 10-6 | 16

11 | 2 V 11-4 | 128

11 | 2 IV 11-5 | 64

11 | 2 IV 11-6 | 32

11 | 2 III 11-7 | 16

15 | 2 III 15-11 | 16

31 | 2 III 31-26 | 32

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri3347.htm

## Statistics > 5.3.3 How do you select an experimental design? > Plackett-Burman designs

Plackett-Burman designs

### Plackett- Burman designs

In 1946, R.L. Plackett and J.P. Burman published their now famous paper "The Design of Optimal Multifactorial Experiments" in Biometrika (vol. 33). This paper described the construction of very economical designs with the run number a multiple of four (rather than a power of 2). Plackett-Burman designs are very efficient screening designs when only main effects are of interest.

### These designs have run numbers that are a multiple of 4

Plackett-Burman (PB) designs are used for screening experiments because, in a PB design, main effects are, in general, heavily confounded with two-factor interactions. The PB design in 12 runs, for example, may be used for an experiment containing up to 11 factors.

### 12-Run Plackett- Burnam design

TABLE 3.18: Plackett-Burman Design in 12 Runs for up to 11 Factors

Pattern | X_1 | X_2 | X_3 | X_4 | X_5 | X_6 | X_7 | X_8 | X_9 | X_10 | X_11

### Saturated Main Effect designs

PB designs also exist for 20-run, 24-run, and 28-run (and higher) designs. With a 20-run design you can run a screening experiment for up to 19 factors, up to 23 factors in a 24-run design, and up to 27 factors in a 28-run design. These Resolution III designs are known as Saturated Main Effect designs because all degrees of freedom are utilized to estimate main effects. The designs for 20 and 24 runs are shown below.

### 20-Run Plackett- Burnam design

TABLE 3.19: A 20-Run Plackett-Burman Design

X_1 | X_2 | X_3 | X_4 | X_5 | X_6 | X_7 | X_8 | X_9 | X_10 | X_11 | X_12 | X_13 | X_14 | X_15 | X_16 | X_17 | X_18 | X_19

### 24-Run Plackett- Burnam design

TABLE 3.20: A 24-Run Plackett-Burman Design

### No defining relation

These designs do not have a defining relation since interactions are not identically equal to main effects. With the 2_III^(k = p) designs, a main effect column X_i is either orthogonal to X_iX_j or identical to plus or minus X_iX_j. For Plackett-Burman designs, the two-factor interaction column X_iX_j is correlated with every X_k (for k not equal to i or j).

### Economical for detecting large main effects

However, these designs are very useful for economically detecting large main effects, assuming all interactions are negligible when compared with the few important main effects.

Source: NIST/SEMATECH e-Handbook of Statistical Methods. https://www.itl.nist.gov/div898/handbook/pri/section3/pri335.htm
