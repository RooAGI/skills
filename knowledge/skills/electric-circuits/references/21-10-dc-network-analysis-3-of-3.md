<!-- membrick-skill-reference -->
# 10. DC network analysis (3 of 3)

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Norton's Theorem (part 2 of 2)

Remember, the arrow notation for a current source points in the direction opposite that of electron flow. Again, apologies for the confusion. For better or for worse, this is standard electronic symbol notation. Blame Mr. Franklin again!

To calculate the Norton resistance (R_Norton), we do the exact same thing as we did for calculating Thevenin resistance (R_Thevenin): take the original circuit (with the load resistor still removed), remove the power sources (in the same style as we did with the Superposition Theorem: voltage sources replaced with wires and current sources replaced with breaks), and figure total resistance from one load connection point to the other:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00240.png]

Now our Norton equivalent circuit looks like this:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00245.png]

If we re-connect our original load resistance of 2 Ω, we can analyze the Norton circuit as a simple parallel arrangement:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10196.png]

As with the Thevenin equivalent circuit, the only useful information from this analysis is the voltage and current values for R_2; the rest of the information is irrelevant to the original circuit. However, the same advantages seen with Thevenin's Theorem apply to Norton's as well: if we wish to analyze load resistor voltage and current over several different values of load resistance, we can use the Norton equivalent circuit again and again, applying nothing more complex than simple parallel circuit analysis to determine what's happening with each trial load.

- REVIEW:

- Norton's Theorem is a way to reduce a network to an equivalent circuit composed of a single current source, parallel resistance, and parallel load.

- Steps to follow for Norton's Theorem:

- (1) Find the Norton source current by removing the load resistor from the original circuit and calculating current through a short (wire) jumping across the open connection points where the load resistor used to be.

- (2) Find the Norton resistance by removing all power sources in the original circuit (voltage sources shorted and current sources open) and calculating total resistance between the open connection points.

- (3) Draw the Norton equivalent circuit, with the Norton current source in parallel with the Norton resistance. The load resistor re-attaches between the two open points of the equivalent circuit.

- (4) Analyze voltage and current for the load resistor following the rules for parallel circuits.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid878810

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Thevenin-Norton equivalencies (part 1 of 2)

Since Thevenin's and Norton's Theorems are two equally valid methods of reducing a complex network down to something simpler to analyze, there must be some way to convert a Thevenin equivalent circuit to a Norton equivalent circuit, and vice versa (just what you were dying to know, right?). Well, the procedure is very simple.

You may have noticed that the procedure for calculating Thevenin resistance is identical to the procedure for calculating Norton resistance: remove all power sources and determine resistance between the open load connection points. As such, Thevenin and Norton resistances for the same original network must be equal. Using the example circuits from the last two sections, we can see that the two resistances are indeed equal:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00241.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00245.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10197.png]

Considering the fact that both Thevenin and Norton equivalent circuits are intended to behave the same as the original network in supplying voltage and current to the load resistor (as seen from the perspective of the load connection points), these two equivalent circuits, having been derived from the same original network should behave identically.

This means that both Thevenin and Norton equivalent circuits should produce the same voltage across the load terminals with no load resistor attached. With the Thevenin equivalent, the open-circuited voltage would be equal to the Thevenin source voltage (no circuit current present to drop voltage across the series resistor), which is 11.2 volts in this case. With the Norton equivalent circuit, all 14 amps from the Norton current source would have to flow through the 0.8 Ω Norton resistance, producing the exact same voltage, 11.2 volts (E=IR). Thus, we can say that the Thevenin voltage is equal to the Norton current times the Norton resistance:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10198.png]

So, if we wanted to convert a Norton equivalent circuit to a Thevenin equivalent circuit, we could use the same resistance and calculate the Thevenin voltage with Ohm's Law.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid878811

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Thevenin-Norton equivalencies (part 2 of 2)

Conversely, both Thevenin and Norton equivalent circuits should generate the same amount of current through a short circuit across the load terminals. With the Norton equivalent, the short-circuit current would be exactly equal to the Norton source current, which is 14 amps in this case. With the Thevenin equivalent, all 11.2 volts would be applied across the 0.8 Ω Thevenin resistance, producing the exact same current through the short, 14 amps (I=E/R). Thus, we can say that the Norton current is equal to the Thevenin voltage divided by the Thevenin resistance:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10199.png]

This equivalence between Thevenin and Norton circuits can be a useful tool in itself, as we shall see in the next section.

- REVIEW:

- Thevenin and Norton resistances are equal.

- Thevenin voltage is equal to Norton current times Norton resistance.

- Norton current is equal to Thevenin voltage divided by Thevenin resistance.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid878811

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Millman's Theorem revisited (part 1 of 2)

You may have wondered where we got that strange equation for the determination of “Millman Voltage” across parallel branches of a circuit where each branch contains a series resistance and voltage source:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10188.png]

Parts of this equation seem familiar to equations we've seen before. For instance, the denominator of the large fraction looks conspicuously like the denominator of our parallel resistance equation. And, of course, the E/R terms in the numerator of the large fraction should give figures for current, Ohm's Law being what it is (I=E/R).

Now that we've covered Thevenin and Norton source equivalencies, we have the tools necessary to understand Millman's equation. What Millman's equation is actually doing is treating each branch (with its series voltage source and resistance) as a Thevenin equivalent circuit and then converting each one into equivalent Norton circuits.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00223.png]

Thus, in the circuit above, battery B_1 and resistor R_1 are seen as a Thevenin source to be converted into a Norton source of 7 amps (28 volts / 4 Ω) in parallel with a 4 Ω resistor. The rightmost branch will be converted into a 7 amp current source (7 volts / 1 Ω) and 1 Ω resistor in parallel. The center branch, containing no voltage source at all, will be converted into a Norton source of 0 amps in parallel with a 2 Ω resistor:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00246.png]

Since current sources directly add their respective currents in parallel, the total circuit current will be 7 + 0 + 7, or 14 amps. This addition of Norton source currents is what's being represented in the numerator of the Millman equation:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10200.png]

All the Norton resistances are in parallel with each other as well in the equivalent circuit, so they diminish to create a total resistance. This diminishing of source resistances is what's being represented in the denominator of the Millman's equation:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10201.png]

In this case, the resistance total will be equal to 571.43 milliohms (571.43 mΩ). We can re-draw our equivalent circuit now as one with a single Norton current source and Norton resistance:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00247.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid878812

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Millman's Theorem revisited (part 2 of 2)

Ohm's Law can tell us the voltage across these two components now (E=IR):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10202.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00248.png]

Let's summarize what we know about the circuit thus far. We know that the total current in this circuit is given by the sum of all the branch voltages divided by their respective resistances. We also know that the total resistance is found by taking the reciprocal of all the branch resistance reciprocals. Furthermore, we should be well aware of the fact that total voltage across all the branches can be found by multiplying total current by total resistance (E=IR). All we need to do is put together the two equations we had earlier for total circuit current and total resistance, multiplying them to find total voltage:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10203.png]

The Millman's equation is nothing more than a Thevenin-to-Norton conversion matched together with the parallel resistance formula to find total voltage across all the branches of the circuit. So, hopefully some of the mystery is gone now!

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid878812

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Maximum Power Transfer Theorem (part 1 of 2)

The Maximum Power Transfer Theorem is not so much a means of analysis as it is an aid to system design. Simply stated, the maximum amount of power will be dissipated by a load resistance when that load resistance is equal to the Thevenin/Norton resistance of the network supplying the power. If the load resistance is lower or higher than the Thevenin/Norton resistance of the source network, its dissipated power will be less than maximum.

This is essentially what is aimed for in radio transmitter design , where the antenna or transmission line “impedance” is matched to final power amplifier “impedance” for maximum radio frequency power output. Impedance, the overall opposition to AC and DC current, is very similar to resistance, and must be equal between source and load for the greatest amount of power to be transferred to the load. A load impedance that is too high will result in low power output. A load impedance that is too low will not only result in low power output, but possibly overheating of the amplifier due to the power dissipated in its internal (Thevenin or Norton) impedance.

Taking our Thevenin equivalent example circuit, the Maximum Power Transfer Theorem tells us that the load resistance resulting in greatest power dissipation is equal in value to the Thevenin resistance (in this case, 0.8 Ω):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00249.png]

With this value of load resistance, the dissipated power will be 39.2 watts:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10204.png]

If we were to try a lower value for the load resistance (0.5 Ω instead of 0.8 Ω, for example), our power dissipated by the load resistance would decrease:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10205.png]

Power dissipation increased for both the Thevenin resistance and the total circuit, but it decreased for the load resistor. Likewise, if we increase the load resistance (1.1 Ω instead of 0.8 Ω, for example), power dissipation will also be less than it was at 0.8 Ω exactly:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10206.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid878813

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Maximum Power Transfer Theorem (part 2 of 2)

If you were designing a circuit for maximum power dissipation at the load resistance, this theorem would be very useful. Having reduced a network down to a Thevenin voltage and resistance (or Norton current and resistance), you simply set the load resistance equal to that Thevenin or Norton equivalent (or vice versa) to ensure maximum power dissipation at the load. Practical applications of this might include radio transmitter final amplifier stage design (seeking to maximize power delivered to the antenna or transmission line), a grid tied inverter loading a solar array, or electric vehicle design (seeking to maximize power delivered to drive motor).

The Maximum Power Transfer Theorem is not: Maximum power transfer does not coincide with maximum efficiency. Application of The Maximum Power Transfer theorem to AC power distribution will not result in maximum or even high efficiency. The goal of high efficiency is more important for AC power distribution, which dictates a relatively low generator impedance compared to load impedance.

Similar to AC power distribution, high fidelity audio amplifiers are designed for a relatively low output impedance and a relatively high speaker load impedance. As a ratio, "output impdance" : "load impedance" is known as damping factor, typically in the range of 100 to 1000. [rar] [dfd]

Maximum power transfer does not coincide with the goal of lowest noise. For example, the low-level radio frequency amplifier between the antenna and a radio receiver is often designed for lowest possible noise. This often requires a mismatch of the amplifier input impedance to the antenna as compared with that dictated by the maximum power transfer theorem.

- REVIEW:

- The Maximum Power Transfer Theorem states that the maximum amount of power will be dissipated by a load resistance if it is equal to the Thevenin or Norton resistance of the network supplying power.

- The Maximum Power Transfer Theorem does not satisfy the goal of maximum efficiency.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid878813

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Δ-Y and Y-Δ conversions (part 1 of 2)

In many circuit applications, we encounter components connected together in one of two ways to form a three-terminal network: the “Delta,” or Δ (also known as the “Pi,” or π) configuration, and the “Y” (also known as the “T”) configuration.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00250.png]

It is possible to calculate the proper values of resistors necessary to form one kind of network (Δ or Y) that behaves identically to the other kind, as analyzed from the terminal connections alone. That is, if we had two separate resistor networks, one Δ and one Y, each with its resistors hidden from view, with nothing but the three terminals (A, B, and C) exposed for testing, the resistors could be sized for the two networks so that there would be no way to electrically determine one network apart from the other. In other words, equivalent Δ and Y networks behave identically.

There are several equations used to convert one network to the other:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10207.png]

Δ and Y networks are seen frequently in 3-phase AC power systems (a topic covered in volume II of this book series), but even then they're usually balanced networks (all resistors equal in value) and conversion from one to the other need not involve such complex calculations. When would the average technician ever need to use these equations?

A prime application for Δ-Y conversion is in the solution of unbalanced bridge circuits, such as the one below:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00251.png]

Solution of this circuit with Branch Current or Mesh Current analysis is fairly involved, and neither the Millman nor Superposition Theorems are of any help, since there's only one source of power. We could use Thevenin's or Norton's Theorem, treating R_3 as our load, but what fun would that be?

If we were to treat resistors R_1, R_2, and R_3 as being connected in a Δ configuration (R_ab, R_ac, and R_bc, respectively) and generate an equivalent Y network to replace them, we could turn this bridge circuit into a (simpler) series/parallel combination circuit:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00252.png]

After the Δ-Y conversion . . .

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00253.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid878814

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Δ-Y and Y-Δ conversions (part 2 of 2)

If we perform our calculations correctly, the voltages between points A, B, and C will be the same in the converted circuit as in the original circuit, and we can transfer those values back to the original bridge configuration.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10208.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00254.png]

Resistors R_4 and R_5, of course, remain the same at 18 Ω and 12 Ω, respectively. Analyzing the circuit now as a series/parallel combination, we arrive at the following figures:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10209.png]

We must use the voltage drops figures from the table above to determine the voltages between points A, B, and C, seeing how the add up (or subtract, as is the case with voltage between points B and C):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00255.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10210.png]

Now that we know these voltages, we can transfer them to the same points A, B, and C in the original bridge circuit:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00256.png]

Voltage drops across R_4 and R_5, of course, are exactly the same as they were in the converted circuit.

At this point, we could take these voltages and determine resistor currents through the repeated use of Ohm's Law (I=E/R):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10211.png]

A quick simulation with SPICE will serve to verify our work:[spi]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00392.png]

```
unbalanced bridge circuit   
v1 1 0  
r1 1 2 12       
r2 1 3 18       
r3 2 3 6
r4 2 0 18       
r5 3 0 12       
.dc v1 10 10 1  
.print dc v(1,2) v(1,3) v(2,3) v(2,0) v(3,0)    
.end    
```

```
v1            v(1,2)      v(1,3)      v(2,3)      v(2)        v(3)            
1.000E+01     4.706E+00   5.294E+00   5.882E-01   5.294E+00   4.706E+00
```

The voltage figures, as read from left to right, represent voltage drops across the five respective resistors, R_1 through R_5. I could have shown currents as well, but since that would have required insertion of “dummy” voltage sources in the SPICE netlist, and since we're primarily interested in validating the Δ-Y conversion equations and not Ohm's Law, this will suffice.

- REVIEW:

- “Delta” (Δ) networks are also known as “Pi” (π) networks.

- “Y” networks are also known as “T” networks.

- Δ and Y networks can be converted to their equivalent counterparts with the proper resistance equations. By “equivalent,” I mean that the two networks will be electrically identical as measured from the three terminals (A, B, and C).

- A bridge circuit can be simplified to a series/parallel circuit by converting half of it from a Δ to a Y network. After voltage drops between the original three connection points (A, B, and C) have been solved for, those voltages can be transferred back to the original bridge circuit, across those same equivalent points.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid878814
