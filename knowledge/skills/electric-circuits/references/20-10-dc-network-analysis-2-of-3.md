<!-- membrick-skill-reference -->
# 10. DC network analysis (2 of 3)

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Mesh current method (part 9 of 10)

```
  +(sum of R's loop 1)I_1 - (common R loop 1-2)I_2 - (common R loop 1-3)I_3   = E_1
  -(common R loop 1-2)I_1 + (sum of R's loop 2)I_2 - (common R loop 2-3)I_3   = E_2
  -(common R loop 1-3)I_1 - (common R loop 2-3)I_2 + (sum of R's loop 3)I_3   = E_3
```

- The right hand side of the equations is equal to any electron current flow voltage source. A voltage rise with respect to the counterclockwise assumed current is positive, and 0 for no voltage source.

- Solve equations for mesh currents:I_1, I_2, and I_3 . Solve for currents through individual resistors with KCL. Solve for voltages with Ohms Law and KVL.

While the above rules are specific for a three mesh circuit, the rules may be extended to smaller or larger meshes. The figure below illustrates the application of the rules. The three currents are all drawn in the same direction, counterclockwise. One KVL equation is written for each of the three loops. Note that there is no polarity drawn on the resistors. We do not need it to determine the signs of the coefficients. Though we do need to pay attention to the polarity of the voltage source with respect to current direction. The I_3counterclockwise current traverses the 24V source from (+) to (-). This is a voltage rise for electron current flow. Therefore, the third equation right hand side is +24V.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00495.png]

In Octave, enter the coefficients into the A matrix with column elements comma separated, and rows semicolon separated. Enter the voltages into the column vector b. Solve for the unknown currents: I_1, I_2, and I_3 with the command: x=A\b. These currents are contained within the x column vector. The positive values indicate that the three mesh currents all flow in the assumed counterclockwise direction.

```
           octave:2> A=[300,-100,-150;-100,650,-300;-150,-300,450]
           A =
             300  -100  -150
             -100  650  -300
             -150  -300  450

           octave:3> b=[0;0;24]
           b =
              0
              0
             24

           octave:4> x=A\b
           x =
             0.093793
             0.077241
             0.136092
```

The mesh currents match the previous solution by a different mesh current method.. The calculation of resistor voltages and currents will be identical to the previous solution. No need to repeat here.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87882

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Mesh current method (part 10 of 10)

Note that electrical engineering texts are based on conventional current flow. The loop-current, mesh-current method in those text will run the assumed mesh currents clockwise.[aef] The conventional current flows out the (+) terminal of the battery through the circuit, returning to the (-) terminal. A conventional current voltage rise corresponds to tracing the assumed current from (-) to (+) through any voltage sources.

One more example of a previous circuit follows. The resistance around loop 1 is 6 Ω, around loop 2: 3 Ω. The resistance common to both loops is 2 Ω. Note the coefficients of I_1 and I_2 in the pair of equations. Tracing the assumed counterclockwise loop 1 current through B_1 from (+) to (-) corresponds to an electron current flow voltage rise. Thus, the sign of the 28 V is positive. The loop 2 counter clockwise assumed current traces (-) to (+) through B_2, a voltage drop. Thus, the sign of B_2 is negative, -7 in the 2nd mesh equation. Once again, there are no polarity markings on the resistors. Nor do they figure into the equations.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00496.png]

The currents I_1 = 5 A, and I_2 = 1 A are both positive. They both flow in the direction of the counterclockwise loops. This compares with previous results.

- Summary:

- The modified mesh-current method avoids having to determine the signs of the equation coefficients by drawing all mesh currents counterclockwise for electron current flow.

- However, we do need to determine the sign of any voltage sources in the loop. The voltage source is positive if the assumed ccw current flows with the battery (source). The sign is negative if the assumed ccw current flows against the battery.

- See rules above for details.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87882

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Node voltage method (part 1 of 4)

The node voltage method of analysis solves for unknown voltages at circuit nodes in terms of a system of KCL equations. This analysis looks strange because it involves replacing voltage sources with equivalent current sources. Also, resistor values in ohms are replaced by equivalent conductances in siemens, G = 1/R. The siemens (S) is the unit of conductance, having replaced the mho unit. In any event S = Ω^-1. And S = mho (obsolete).

We start with a circuit having conventional voltage sources. A common node E_0 is chosen as a reference point. The node voltages E_1 and E_2 are calculated with respect to this point.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00497.png]

A voltage source in series with a resistance must be replaced by an equivalent current source in parallel with the resistance. We will write KCL equations for each node. The right hand side of the equation is the value of the current source feeding the node.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00498.png]

Replacing voltage sources and associated series resistors with equivalent current sources and parallel resistors yields the modified circuit. Substitute resistor conductances in siemens for resistance in ohms.

```
           I_1 = E_1/R_1 = 10/2 = 5 A
           I_2 = E_2/R_5 = 4/1  = 4 A
           G_1 = 1/R_1 = 1/2 Ω   = 0.5 S
           G_2 = 1/R_2 = 1/4 Ω   = 0.25 S
           G_3 = 1/R_3 = 1/2.5 Ω = 0.4 S
           G_4 = 1/R_4 = 1/5 Ω   = 0.2 S
           G_5 = 1/R_5 = 1/1 Ω   = 1.0 S
```

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00499.png]

The Parallel conductances (resistors) may be combined by addition of the conductances. Though, we will not redraw the circuit. The circuit is ready for application of the node voltage method.

```
           G_A = G_1 + G_2 = 0.5 S + 0.25 S = 0.75 S
           G_B = G_4 + G_5 = 0.2 S + 1 S = 1.2 S 
```

Deriving a general node voltage method, we write a pair of KCL equations in terms of unknown node voltages V_1 and V_2 this one time. We do this to illustrate a pattern for writing equations by inspection.

```
           G_AE_1 + G_3(E_1 - E_2) = I_1             (1)
           G_BE_2 - G_3(E_1 - E_2) = I_2             (2)


           (G_A + G_3 )E_1         -G_3E_2 = I_1     (1)
                  -G_3E_1 + (G_B + G_3)E_2 = I_2     (2)
```

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87885

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Node voltage method (part 2 of 4)

The coefficients of the last pair of equations above have been rearranged to show a pattern. The sum of conductances connected to the first node is the positive coefficient of the first voltage in equation (1). The sum of conductances connected to the second node is the positive coefficient of the second voltage in equation (2). The other coefficients are negative, representing conductances between nodes. For both equations, the right hand side is equal to the respective current source connected to the node. This pattern allows us to quickly write the equations by inspection. This leads to a set of rules for the node voltage method of analysis.

- Node voltage rules:

- Convert voltage sources in series with a resistor to an equivalent current source with the resistor in parallel.

- Change resistor values to conductances.

- Select a reference node(E_0)

- Assign unknown voltages (E_1)(E_2) ... (E_N)to remaining nodes.

- Write a KCL equation for each node 1,2, ... N. The positive coefficient of the first voltage in the first equation is the sum of conductances connected to the node. The coefficient for the second voltage in the second equation is the sum of conductances connected to that node. Repeat for coefficient of third voltage, third equation, and other equations. These coefficients fall on a diagonal.

- All other coefficients for all equations are negative, representing conductances between nodes. The first equation, second coefficient is the conductance from node 1 to node 2, the third coefficient is the conductance from node 1 to node 3. Fill in negative coefficients for other equations.

- The right hand side of the equations is the current source connected to the respective nodes.

- Solve system of equations for unknown node voltages.

Example: Set up the equations and solve for the node voltages using the numerical values in the above figure.

Solution:

```
           (0.5+0.25+0.4)E_1 -(0.4)E_2=  5 
          -(0.4)E_1 +(0.4+0.2+1.0)E_2 = -4
           (1.15)E_1 -(0.4)E_2=  5 
          -(0.4)E_1 +(1.6)E_2   = -4
           E_1 =  3.8095
           E_2 = -1.5476
```

The solution of two equations can be performed with a calculator, or with octave (not shown).[octav] The solution is verified with SPICE based on the original schematic diagram with voltage sources. [spi] Though, the circuit with the current sources could have been simulated.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87885

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Node voltage method (part 3 of 4)

```
           V1 11 0 DC 10
           V2 22 0 DC -4
           r1 11 1 2
           r2 1 0 4
           r3 1 2 2.5
           r4 2 0 5
           r5 2 22 1
           .DC V1 10 10 1 V2 -4 -4 1 
           .print DC V(1) V(2)
           .end

                v(1)            v(2)
            3.809524e+00    -1.547619e+00
```

One more example. This one has three nodes. We do not list the conductances on the schematic diagram. However, G_1 = 1/R_1, etc.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00500.png]

There are three nodes to write equations for by inspection. Note that the coefficients are positive for equation (1) E_1, equation (2) E_2, and equation (3) E_3. These are the sums of all conductances connected to the nodes. All other coefficients are negative, representing a conductance between nodes. The right hand side of the equations is the associated current source, 0.136092 A for the only current source at node 1. The other equations are zero on the right hand side for lack of current sources. We are too lazy to calculate the conductances for the resistors on the diagram. Thus, the subscripted G's are the coefficients.

```
           (G_1 + G_2)E_1              -G_1E_2             -G_2E_3      = 0.136092
                 -G_1E_1  +(G_1 + G_3 + G_4)E_2             -G_3E_3      = 0
                 -G_2E_1              -G_3E_2 +(G_2 + G_3 + G_5)E_3      = 0
```

We are so lazy that we enter reciprocal resistances and sums of reciprocal resistances into the octave “A” matrix, letting octave compute the matrix of conductances after “A=”.[octav] The initial entry line was so long that it was split into three rows. This is different than previous examples. The entered “A” matrix is delineated by starting and ending square brackets. Column elements are space separated. Rows are “new line” separated. Commas and semicolons are not need as separators. Though, the current vector at “b” is semicolon separated to yield a column vector of currents.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87885

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Node voltage method (part 4 of 4)

```
           octave:12> A = [1/150+1/50 -1/150 -1/50
           > -1/150 1/150+1/100+1/300 -1/100
           > -1/50 -1/100 1/50+1/100+1/250]
           A =
              0.0266667  -0.0066667  -0.0200000
             -0.0066667   0.0200000  -0.0100000
             -0.0200000  -0.0100000   0.0340000

           octave:13> b = [0.136092;0;0]
           b =
              0.13609
              0.00000
              0.00000

           octave:14> x=A\b
           x =
              24.000
              17.655
              19.310
```

Note that the “A” matrix diagonal coefficients are positive, That all other coefficients are negative.

The solution as a voltage vector is at “x”. E_1 = 24.000 V, E_2 = 17.655 V, E_3 = 19.310 V. These three voltages compare to the previous mesh current and SPICE solutions to the unbalanced bridge problem. This is no coincidence, for the 0.13609 A current source was purposely chosen to yield the 24 V used as a voltage source in that problem.

- Summary

- Given a network of conductances and current sources, the node voltage method of circuit analysis solves for unknown node voltages from KCL equations.

- See rules above for details in writing the equations by inspection.

- The unit of conductance G is the siemens S. Conductance is the reciprocal of resistance: G = 1/R

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87885

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Introduction to network theorems

Anyone who's studied geometry should be familiar with the concept of a theorem: a relatively simple rule used to solve a problem, derived from a more intensive analysis using fundamental rules of mathematics. At least hypothetically, any problem in math can be solved just by using the simple rules of arithmetic (in fact, this is how modern digital computers carry out the most complex mathematical calculations: by repeating many cycles of additions and subtractions!), but human beings aren't as consistent or as fast as a digital computer. We need “shortcut” methods in order to avoid procedural errors.

In electric network analysis, the fundamental rules are Ohm's Law and Kirchhoff's Laws. While these humble laws may be applied to analyze just about any circuit configuration (even if we have to resort to complex algebra to handle multiple unknowns), there are some “shortcut” methods of analysis to make the math easier for the average human.

As with any theorem of geometry or algebra, these network theorems are derived from fundamental rules. In this chapter, I'm not going to delve into the formal proofs of any of these theorems. If you doubt their validity, you can always empirically test them by setting up example circuits and calculating values using the “old” (simultaneous equation) methods versus the “new” theorems, to see if the answers coincide. They always should!

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87886

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Millman's Theorem (part 1 of 2)

In Millman's Theorem, the circuit is re-drawn as a parallel network of branches, each branch containing a resistor or series battery/resistor combination. Millman's Theorem is applicable only to those circuits which can be re-drawn accordingly. Here again is our example circuit used for the last two analysis methods:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00209.png]

And here is that same circuit, re-drawn for the sake of applying Millman's Theorem:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00223.png]

By considering the supply voltage within each branch and the resistance within each branch, Millman's Theorem will tell us the voltage across all branches. Please note that I've labeled the battery in the rightmost branch as “B_3” to clearly denote it as being in the third branch, even though there is no “B_2” in the circuit!

Millman's Theorem is nothing more than a long equation, applied to any circuit drawn as a set of parallel-connected branches, each branch with its own voltage source and series resistance:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10188.png]

Substituting actual voltage and resistance figures from our example circuit for the variable terms of this equation, we get the following expression:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10189.png]

The final answer of 8 volts is the voltage seen across all parallel branches, like this:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00224.png]

The polarity of all voltages in Millman's Theorem are referenced to the same point. In the example circuit above, I used the bottom wire of the parallel circuit as my reference point, and so the voltages within each branch (28 for the R_1 branch, 0 for the R_2 branch, and 7 for the R_3 branch) were inserted into the equation as positive numbers. Likewise, when the answer came out to 8 volts (positive), this meant that the top wire of the circuit was positive with respect to the bottom wire (the original point of reference). If both batteries had been connected backwards (negative ends up and positive ends down), the voltage for branch 1 would have been entered into the equation as a -28 volts, the voltage for branch 3 as -7 volts, and the resulting answer of -8 volts would have told us that the top wire was negative with respect to the bottom wire (our initial point of reference).

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87887

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Millman's Theorem (part 2 of 2)

To solve for resistor voltage drops, the Millman voltage (across the parallel network) must be compared against the voltage source within each branch, using the principle of voltages adding in series to determine the magnitude and polarity of voltage across each resistor:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10190.png]

To solve for branch currents, each resistor voltage drop can be divided by its respective resistance (I=E/R):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10191.png]

The direction of current through each resistor is determined by the polarity across each resistor, not by the polarity across each battery, as current can be forced backwards through a battery, as is the case with B_3 in the example circuit. This is important to keep in mind, since Millman's Theorem doesn't provide as direct an indication of “wrong” current direction as does the Branch Current or Mesh Current methods. You must pay close attention to the polarities of resistor voltage drops as given by Kirchhoff's Voltage Law, determining direction of currents from that.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00226.png]

Millman's Theorem is very convenient for determining the voltage across a set of parallel branches, where there are enough voltage sources present to preclude solution via regular series-parallel reduction method. It also is easy in the sense that it doesn't require the use of simultaneous equations. However, it is limited in that it only applied to circuits which can be re-drawn to fit this form. It cannot be used, for example, to solve an unbalanced bridge circuit. And, even in cases where Millman's Theorem can be applied, the solution of individual resistor voltage drops can be a bit daunting to some, the Millman's Theorem equation only providing a single figure for branch voltage.

As you will see, each network analysis method has its own advantages and disadvantages. Each method is a tool, and there is no tool that is perfect for all jobs. The skilled technician, however, carries these methods in his or her mind like a mechanic carries a set of tools in his or her tool box. The more tools you have equipped yourself with, the better prepared you will be for any eventuality.

- REVIEW:

- Millman's Theorem treats circuits as a parallel set of series-component branches.

- All voltages entered and solved for in Millman's Theorem are polarity-referenced at the same point in the circuit (typically the bottom wire of the parallel network).

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87887

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Superposition Theorem (part 1 of 3)

Superposition theorem is one of those strokes of genius that takes a complex subject and simplifies it in a way that makes perfect sense. A theorem like Millman's certainly works well, but it is not quite obvious why it works so well. Superposition, on the other hand, is obvious.

The strategy used in the Superposition Theorem is to eliminate all but one source of power within a network at a time, using series/parallel analysis to determine voltage drops (and/or currents) within the modified network for each power source separately. Then, once voltage drops and/or currents have been determined for each power source working separately, the values are all “superimposed” on top of each other (added algebraically) to find the actual voltage drops/currents with all sources active. Let's look at our example circuit again and apply Superposition Theorem to it:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00209.png]

Since we have two sources of power in this circuit, we will have to calculate two sets of values for voltage drops and/or currents, one for the circuit with only the 28 volt battery in effect. . .

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00227.png]

. . . and one for the circuit with only the 7 volt battery in effect:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00228.png]

When re-drawing the circuit for series/parallel analysis with one source, all other voltage sources are replaced by wires (shorts), and all current sources with open circuits (breaks). Since we only have voltage sources (batteries) in our example circuit, we will replace every inactive source during analysis with a wire.

Analyzing the circuit with only the 28 volt battery, we obtain the following values for voltage and current:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10192.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00229.png]

Analyzing the circuit with only the 7 volt battery, we obtain another set of values for voltage and current:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10193.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00230.png]

When superimposing these values of voltage and current, we have to be very careful to consider polarity (voltage drop) and direction (electron flow), as the values have to be added algebraically.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00231.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87888

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Superposition Theorem (part 2 of 3)

Applying these superimposed voltage figures to the circuit, the end result looks something like this:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00232.png]

Currents add up algebraically as well, and can either be superimposed as done with the resistor voltage drops, or simply calculated from the final voltage drops and respective resistances (I=E/R). Either way, the answers will be the same. Here I will show the superposition method applied to current:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00233.png]

Once again applying these superimposed figures to our circuit:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00234.png]

Quite simple and elegant, don't you think? It must be noted, though, that the Superposition Theorem works only for circuits that are reducible to series/parallel combinations for each of the power sources at a time (thus, this theorem is useless for analyzing an unbalanced bridge circuit), and it only works where the underlying equations are linear (no mathematical powers or roots). The requisite of linearity means that Superposition Theorem is only applicable for determining voltage and current, not power!!! Power dissipations, being nonlinear functions, do not algebraically add to an accurate total when only one source is considered at a time. The need for linearity also means this Theorem cannot be applied in circuits where the resistance of a component changes with voltage or current. Hence, networks containing components like lamps (incandescent or gas-discharge) or varistors could not be analyzed.

Another prerequisite for Superposition Theorem is that all components must be “bilateral,” meaning that they behave the same with electrons flowing either direction through them. Resistors have no polarity-specific behavior, and so the circuits we've been studying so far all meet this criterion.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87888

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Superposition Theorem (part 3 of 3)

The Superposition Theorem finds use in the study of alternating current (AC) circuits, and semiconductor (amplifier) circuits, where sometimes AC is often mixed (superimposed) with DC. Because AC voltage and current equations (Ohm's Law) are linear just like DC, we can use Superposition to analyze the circuit with just the DC power source, then just the AC power source, combining the results to tell what will happen with both AC and DC sources in effect. For now, though, Superposition will suffice as a break from having to do simultaneous equations to analyze a circuit.

- REVIEW:

- The Superposition Theorem states that a circuit can be analyzed with only one source of power at a time, the corresponding component voltages and currents algebraically added to find out what they'll do with all power sources in effect.

- To negate all but one power source for analysis, replace any source of voltage (batteries) with a wire; replace any current source with an open (break).

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87888

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Thevenin's Theorem (part 1 of 3)

Thevenin's Theorem states that it is possible to simplify any linear circuit, no matter how complex, to an equivalent circuit with just a single voltage source and series resistance connected to a load. The qualification of “linear” is identical to that found in the Superposition Theorem, where all the underlying equations must be linear (no exponents or roots). If we're dealing with passive components (such as resistors, and later, inductors and capacitors), this is true. However, there are some components (especially certain gas-discharge and semiconductor components) which are nonlinear: that is, their opposition to current changes with voltage and/or current. As such, we would call circuits containing these types of components, nonlinear circuits.

Thevenin's Theorem is especially useful in analyzing power systems and other circuits where one particular resistor in the circuit (called the “load” resistor) is subject to change, and re-calculation of the circuit is necessary with each trial value of load resistance, to determine voltage across it and current through it. Let's take another look at our example circuit:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00209.png]

Let's suppose that we decide to designate R_2 as the “load” resistor in this circuit. We already have four methods of analysis at our disposal (Branch Current, Mesh Current, Millman's Theorem, and Superposition Theorem) to use in determining voltage across R_2 and current through R_2, but each of these methods are time-consuming. Imagine repeating any of these methods over and over again to find what would happen if the load resistance changed (changing load resistance is very common in power systems, as multiple loads get switched on and off as needed. the total resistance of their parallel connections changing depending on how many are connected at a time). This could potentially involve a lot of work!

Thevenin's Theorem makes this easy by temporarily removing the load resistance from the original circuit and reducing what's left to an equivalent circuit composed of a single voltage source and series resistance. The load resistance can then be re-connected to this “Thevenin equivalent circuit” and calculations carried out as if the whole network were nothing but a simple series circuit:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00235.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87889

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Thevenin's Theorem (part 2 of 3)

. . . after Thevenin conversion . . .

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00236.png]

The “Thevenin Equivalent Circuit” is the electrical equivalent of B_1, R_1, R_3, and B_2 as seen from the two points where our load resistor (R_2) connects.

The Thevenin equivalent circuit, if correctly derived, will behave exactly the same as the original circuit formed by B_1, R_1, R_3, and B_2. In other words, the load resistor (R_2) voltage and current should be exactly the same for the same value of load resistance in the two circuits. The load resistor R_2 cannot “tell the difference” between the original network of B_1, R_1, R_3, and B_2, and the Thevenin equivalent circuit of E_Thevenin, and R_Thevenin, provided that the values for E_Thevenin and R_Thevenin have been calculated correctly.

The advantage in performing the “Thevenin conversion” to the simpler circuit, of course, is that it makes load voltage and load current so much easier to solve than in the original network. Calculating the equivalent Thevenin source voltage and series resistance is actually quite easy. First, the chosen load resistor is removed from the original circuit, replaced with a break (open circuit):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00237.png]

Next, the voltage between the two points where the load resistor used to be attached is determined. Use whatever analysis methods are at your disposal to do this. In this case, the original circuit with the load resistor removed is nothing more than a simple series circuit with opposing batteries, and so we can determine the voltage across the open load terminals by applying the rules of series circuits, Ohm's Law, and Kirchhoff's Voltage Law:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10194.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00238.png]

The voltage between the two load connection points can be figured from the one of the battery's voltage and one of the resistor's voltage drops, and comes out to 11.2 volts. This is our “Thevenin voltage” (E_Thevenin) in the equivalent circuit:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00239.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87889

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Thevenin's Theorem (part 3 of 3)

To find the Thevenin series resistance for our equivalent circuit, we need to take the original circuit (with the load resistor still removed), remove the power sources (in the same style as we did with the Superposition Theorem: voltage sources replaced with wires and current sources replaced with breaks), and figure the resistance from one load terminal to the other:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00240.png]

With the removal of the two batteries, the total resistance measured at this location is equal to R_1 and R_3 in parallel: 0.8 Ω. This is our “Thevenin resistance” (R_Thevenin) for the equivalent circuit:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00241.png]

With the load resistor (2 Ω) attached between the connection points, we can determine voltage across it and current through it as though the whole network were nothing more than a simple series circuit:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10195.png]

Notice that the voltage and current figures for R_2 (8 volts, 4 amps) are identical to those found using other methods of analysis. Also notice that the voltage and current figures for the Thevenin series resistance and the Thevenin source (total) do not apply to any component in the original, complex circuit. Thevenin's Theorem is only useful for determining what happens to a single resistor in a network: the load.

The advantage, of course, is that you can quickly determine what would happen to that single resistor if it were of a value other than 2 Ω without having to go through a lot of analysis again. Just plug in that other value for the load resistor into the Thevenin equivalent circuit and a little bit of series circuit calculation will give you the result.

- REVIEW:

- Thevenin's Theorem is a way to reduce a network to an equivalent circuit composed of a single voltage source, series resistance, and series load.

- Steps to follow for Thevenin's Theorem:

- (1) Find the Thevenin source voltage by removing the load resistor from the original circuit and calculating voltage across the open connection points where the load resistor used to be.

- (2) Find the Thevenin resistance by removing all power sources in the original circuit (voltage sources shorted and current sources open) and calculating total resistance between the open connection points.

- (3) Draw the Thevenin equivalent circuit, with the Thevenin voltage source in series with the Thevenin resistance. The load resistor re-attaches between the two open points of the equivalent circuit.

- (4) Analyze voltage and current for the load resistor following the rules for series circuits.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87889

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Norton's Theorem (part 1 of 2)

Norton's Theorem states that it is possible to simplify any linear circuit, no matter how complex, to an equivalent circuit with just a single current source and parallel resistance connected to a load. Just as with Thevenin's Theorem, the qualification of “linear” is identical to that found in the Superposition Theorem: all underlying equations must be linear (no exponents or roots).

Contrasting our original example circuit against the Norton equivalent: it looks something like this:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00235.png]

. . . after Norton conversion . . .

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00242.png]

Remember that a current source is a component whose job is to provide a constant amount of current, outputting as much or as little voltage necessary to maintain that constant current.

As with Thevenin's Theorem, everything in the original circuit except the load resistance has been reduced to an equivalent circuit that is simpler to analyze. Also similar to Thevenin's Theorem are the steps used in Norton's Theorem to calculate the Norton source current (I_Norton) and Norton resistance (R_Norton).

As before, the first step is to identify the load resistance and remove it from the original circuit:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00237.png]

Then, to find the Norton current (for the current source in the Norton equivalent circuit), place a direct wire (short) connection between the load points and determine the resultant current. Note that this step is exactly opposite the respective step in Thevenin's Theorem, where we replaced the load resistor with a break (open circuit):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00243.png]

With zero voltage dropped between the load resistor connection points, the current through R_1 is strictly a function of B_1's voltage and R_1's resistance: 7 amps (I=E/R). Likewise, the current through R_3 is now strictly a function of B_2's voltage and R_3's resistance: 7 amps (I=E/R). The total current through the short between the load connection points is the sum of these two currents: 7 amps + 7 amps = 14 amps. This figure of 14 amps becomes the Norton source current (I_Norton) in our equivalent circuit:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00244.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid878810
