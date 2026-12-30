<!-- membrick-skill-reference -->
# 5. Series and parallel circuits (1 of 2)

## Lessons in Electric Circuits, Volume I (DC) > 5. Series and parallel circuits > What are "series" and "parallel" circuits? (part 1 of 2)

Circuits consisting of just one battery and one load resistance are very simple to analyze, but they are not often found in practical applications. Usually, we find circuits where more than two components are connected together.

There are two basic ways in which to connect more than two circuit components: series and parallel. First, an example of a series circuit:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00082.png]

Here, we have three resistors (labeled R_1, R_2, and R_3), connected in a long chain from one terminal of the battery to the other. (It should be noted that the subscript labeling -- those little numbers to the lower-right of the letter "R" -- are unrelated to the resistor values in ohms. They serve only to identify one resistor from another.) The defining characteristic of a series circuit is that there is only one path for electrons to flow. In this circuit the electrons flow in a counter-clockwise direction, from point 4 to point 3 to point 2 to point 1 and back around to 4.

Now, let's look at the other type of circuit, a parallel configuration:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00083.png]

Again, we have three resistors, but this time they form more than one continuous path for electrons to flow. There's one path from 8 to 7 to 2 to 1 and back to 8 again. There's another from 8 to 7 to 6 to 3 to 2 to 1 and back to 8 again. And then there's a third path from 8 to 7 to 6 to 5 to 4 to 3 to 2 to 1 and back to 8 again. Each individual path (through R_1, R_2, and R_3) is called a branch.

The defining characteristic of a parallel circuit is that all components are connected between the same set of electrically common points. Looking at the schematic diagram, we see that points 1, 2, 3, and 4 are all electrically common. So are points 8, 7, 6, and 5. Note that all resistors as well as the battery are connected between these two sets of points.

And, of course, the complexity doesn't stop at simple series and parallel either! We can have circuits that are a combination of series and parallel, too:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00084.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_5.html#xtocid87430

## Lessons in Electric Circuits, Volume I (DC) > 5. Series and parallel circuits > What are "series" and "parallel" circuits? (part 2 of 2)

In this circuit, we have two loops for electrons to flow through: one from 6 to 5 to 2 to 1 and back to 6 again, and another from 6 to 5 to 4 to 3 to 2 to 1 and back to 6 again. Notice how both current paths go through R_1 (from point 2 to point 1). In this configuration, we'd say that R_2 and R_3 are in parallel with each other, while R_1 is in series with the parallel combination of R_2 and R_3.

This is just a preview of things to come. Don't worry! We'll explore all these circuit configurations in detail, one at a time!

The basic idea of a "series" connection is that components are connected end-to-end in a line to form a single path for electrons to flow:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00085.png]

The basic idea of a "parallel" connection, on the other hand, is that all components are connected across each other's leads. In a purely parallel circuit, there are never more than two sets of electrically common points, no matter how many components are connected. There are many paths for electrons to flow, but only one voltage across all components:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00086.png]

Series and parallel resistor configurations have very different electrical properties. We'll explore the properties of each configuration in the sections to come.

- REVIEW:

- In a series circuit, all components are connected end-to-end, forming a single path for electrons to flow.

- In a parallel circuit, all components are connected across each other, forming exactly two sets of electrically common points.

- A "branch" in a parallel circuit is a path for electric current formed by one of the load components (such as a resistor).

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_5.html#xtocid87430

## Lessons in Electric Circuits, Volume I (DC) > 5. Series and parallel circuits > Simple series circuits (part 1 of 5)

Let's start with a series circuit consisting of three resistors and a single battery:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00087.png]

The first principle to understand about series circuits is that the amount of current is the same through any component in the circuit. This is because there is only one path for electrons to flow in a series circuit, and because free electrons flow through conductors like marbles in a tube, the rate of flow (marble speed) at any point in the circuit (tube) at any specific point in time must be equal.

From the way that the 9 volt battery is arranged, we can tell that the electrons in this circuit will flow in a counter-clockwise direction, from point 4 to 3 to 2 to 1 and back to 4. However, we have one source of voltage and three resistances. How do we use Ohm's Law here?

An important caveat to Ohm's Law is that all quantities (voltage, current, resistance, and power) must relate to each other in terms of the same two points in a circuit. For instance, with a single-battery, single-resistor circuit, we could easily calculate any quantity because they all applied to the same two points in the circuit:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00088.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10056.png]

Since points 1 and 2 are connected together with wire of negligible resistance, as are points 3 and 4, we can say that point 1 is electrically common to point 2, and that point 3 is electrically common to point 4. Since we know we have 9 volts of electromotive force between points 1 and 4 (directly across the battery), and since point 2 is common to point 1 and point 3 common to point 4, we must also have 9 volts between points 2 and 3 (directly across the resistor). Therefore, we can apply Ohm's Law (I = E/R) to the current through the resistor, because we know the voltage (E) across the resistor and the resistance (R) of that resistor. All terms (E, I, R) apply to the same two points in the circuit, to that same resistor, so we can use the Ohm's Law formula with no reservation.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_5.html#xtocid87431

## Lessons in Electric Circuits, Volume I (DC) > 5. Series and parallel circuits > Simple series circuits (part 2 of 5)

However, in circuits containing more than one resistor, we must be careful in how we apply Ohm's Law. In the three-resistor example circuit below, we know that we have 9 volts between points 1 and 4, which is the amount of electromotive force trying to push electrons through the series combination of R_1, R_2, and R_3. However, we cannot take the value of 9 volts and divide it by 3k, 10k or 5k Ω to try to find a current value, because we don't know how much voltage is across any one of those resistors, individually.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00087.png]

The figure of 9 volts is a total quantity for the whole circuit, whereas the figures of 3k, 10k, and 5k Ω are individual quantities for individual resistors. If we were to plug a figure for total voltage into an Ohm's Law equation with a figure for individual resistance, the result would not relate accurately to any quantity in the real circuit.

For R_1, Ohm's Law will relate the amount of voltage across R_1 with the current through R_1, given R_1's resistance, 3kΩ:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10057.png]

But, since we don't know the voltage across R_1 (only the total voltage supplied by the battery across the three-resistor series combination) and we don't know the current through R_1, we can't do any calculations with either formula. The same goes for R_2 and R_3: we can apply the Ohm's Law equations if and only if all terms are representative of their respective quantities between the same two points in the circuit.

So what can we do? We know the voltage of the source (9 volts) applied across the series combination of R_1, R_2, and R_3, and we know the resistances of each resistor, but since those quantities aren't in the same context, we can't use Ohm's Law to determine the circuit current. If only we knew what the total resistance was for the circuit: then we could calculate total current with our figure for total voltage (I=E/R).

This brings us to the second principle of series circuits: the total resistance of any series circuit is equal to the sum of the individual resistances. This should make intuitive sense: the more resistors in series that the electrons must flow through, the more difficult it will be for those electrons to flow. In the example problem, we had a 3 kΩ, 10 kΩ, and 5 kΩ resistor in series, giving us a total resistance of 18 kΩ:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10058.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_5.html#xtocid87431

## Lessons in Electric Circuits, Volume I (DC) > 5. Series and parallel circuits > Simple series circuits (part 3 of 5)

In essence, we've calculated the equivalent resistance of R_1, R_2, and R_3 combined. Knowing this, we could re-draw the circuit with a single equivalent resistor representing the series combination of R_1, R_2, and R_3:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00089.png]

Now we have all the necessary information to calculate circuit current, because we have the voltage between points 1 and 4 (9 volts) and the resistance between points 1 and 4 (18 kΩ):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10059.png]

Knowing that current is equal through all components of a series circuit (and we just determined the current through the battery), we can go back to our original circuit schematic and note the current through each component:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00090.png]

Now that we know the amount of current through each resistor, we can use Ohm's Law to determine the voltage drop across each one (applying Ohm's Law in its proper context):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10060.png]

Notice the voltage drops across each resistor, and how the sum of the voltage drops (1.5 + 5 + 2.5) is equal to the battery (supply) voltage: 9 volts. This is the third principle of series circuits: that the supply voltage is equal to the sum of the individual voltage drops.

However, the method we just used to analyze this simple series circuit can be streamlined for better understanding. By using a table to list all voltages, currents, and resistances in the circuit, it becomes very easy to see which of those quantities can be properly related in any Ohm's Law equation:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10061.png]

The rule with such a table is to apply Ohm's Law only to the values within each vertical column. For instance, E_R1 only with I_R1 and R_1; E_R2 only with I_R2 and R_2; etc. You begin your analysis by filling in those elements of the table that are given to you from the beginning:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10062.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_5.html#xtocid87431

## Lessons in Electric Circuits, Volume I (DC) > 5. Series and parallel circuits > Simple series circuits (part 4 of 5)

As you can see from the arrangement of the data, we can't apply the 9 volts of E_T (total voltage) to any of the resistances (R_1, R_2, or R_3) in any Ohm's Law formula because they're in different columns. The 9 volts of battery voltage is not applied directly across R_1, R_2, or R_3. However, we can use our "rules" of series circuits to fill in blank spots on a horizontal row. In this case, we can use the series rule of resistances to determine a total resistance from the sum of individual resistances:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10063.png]

Now, with a value for total resistance inserted into the rightmost ("Total") column, we can apply Ohm's Law of I=E/R to total voltage and total resistance to arrive at a total current of 500 µA:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10064.png]

Then, knowing that the current is shared equally by all components of a series circuit (another "rule" of series circuits), we can fill in the currents for each resistor from the current figure just calculated:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10065.png]

Finally, we can use Ohm's Law to determine the voltage drop across each resistor, one column at a time:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10066.png]

Just for fun, we can use a computer to analyze this very same circuit automatically. It will be a good way to verify our calculations and also become more familiar with computer analysis. First, we have to describe the circuit to the computer in a format recognizable by the software. The SPICE program we'll be using requires that all electrically unique points in a circuit be numbered, and component placement is understood by which of those numbered points, or "nodes," they share. For clarity, I numbered the four corners of our example circuit 1 through 4. SPICE, however, demands that there be a node zero somewhere in the circuit, so I'll re-draw the circuit, changing the numbering scheme slightly:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00091.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_5.html#xtocid87431

## Lessons in Electric Circuits, Volume I (DC) > 5. Series and parallel circuits > Simple series circuits (part 5 of 5)

All I've done here is re-numbered the lower-left corner of the circuit 0 instead of 4. Now, I can enter several lines of text into a computer file describing the circuit in terms SPICE will understand, complete with a couple of extra lines of code directing the program to display voltage and current data for our viewing pleasure. This computer file is known as the netlist in SPICE terminology:

```
series circuit
v1 1 0
r1 1 2 3k
r2 2 3 10k
r3 3 0 5k
.dc v1 9 9 1
.print dc v(1,2) v(2,3) v(3,0)
.end
```

Now, all I have to do is run the SPICE program to process the netlist and output the results:

```
v1            v(1,2)      v(2,3)      v(3)        i(v1)       
9.000E+00     1.500E+00   5.000E+00   2.500E+00  -5.000E-04
```

This printout is telling us the battery voltage is 9 volts, and the voltage drops across R_1, R_2, and R_3 are 1.5 volts, 5 volts, and 2.5 volts, respectively. Voltage drops across any component in SPICE are referenced by the node numbers the component lies between, so v(1,2) is referencing the voltage between nodes 1 and 2 in the circuit, which are the points between which R_1 is located. The order of node numbers is important: when SPICE outputs a figure for v(1,2), it regards the polarity the same way as if we were holding a voltmeter with the red test lead on node 1 and the black test lead on node 2.

We also have a display showing current (albeit with a negative value) at 0.5 milliamps, or 500 microamps. So our mathematical analysis has been vindicated by the computer. This figure appears as a negative number in the SPICE analysis, due to a quirk in the way SPICE handles current calculations.

In summary, a series circuit is defined as having only one path for electrons to flow. From this definition, three rules of series circuits follow: all components share the same current; resistances add to equal a larger, total resistance; and voltage drops add to equal a larger, total voltage. All of these rules find root in the definition of a series circuit. If you understand that definition fully, then the rules are nothing more than footnotes to the definition.

- REVIEW:

- Components in a series circuit share the same current: I_Total = I_1 = I_2 = . . . I_n

- Total resistance in a series circuit is equal to the sum of the individual resistances: R_Total = R_1 + R_2 + . . . R_n

- Total voltage in a series circuit is equal to the sum of the individual voltage drops: E_Total = E_1 + E_2 + . . . E_n

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_5.html#xtocid87431

## Lessons in Electric Circuits, Volume I (DC) > 5. Series and parallel circuits > Simple parallel circuits (part 1 of 4)

Let's start with a parallel circuit consisting of three resistors and a single battery:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00092.png]

The first principle to understand about parallel circuits is that the voltage is equal across all components in the circuit. This is because there are only two sets of electrically common points in a parallel circuit, and voltage measured between sets of common points must always be the same at any given time. Therefore, in the above circuit, the voltage across R_1 is equal to the voltage across R_2 which is equal to the voltage across R_3 which is equal to the voltage across the battery. This equality of voltages can be represented in another table for our starting values:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10070.png]

Just as in the case of series circuits, the same caveat for Ohm's Law applies: values for voltage, current, and resistance must be in the same context in order for the calculations to work correctly. However, in the above example circuit, we can immediately apply Ohm's Law to each resistor to find its current because we know the voltage across each resistor (9 volts) and the resistance of each resistor:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10071.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10072.png]

At this point we still don't know what the total current or total resistance for this parallel circuit is, so we can't apply Ohm's Law to the rightmost ("Total") column. However, if we think carefully about what is happening it should become apparent that the total current must equal the sum of all individual resistor ("branch") currents:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00093.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_5.html#xtocid87432

## Lessons in Electric Circuits, Volume I (DC) > 5. Series and parallel circuits > Simple parallel circuits (part 2 of 4)

As the total current exits the negative (-) battery terminal at point 8 and travels through the circuit, some of the flow splits off at point 7 to go up through R_1, some more splits off at point 6 to go up through R_2, and the remainder goes up through R_3. Like a river branching into several smaller streams, the combined flow rates of all streams must equal the flow rate of the whole river. The same thing is encountered where the currents through R_1, R_2, and R_3 join to flow back to the positive terminal of the battery (+) toward point 1: the flow of electrons from point 2 to point 1 must equal the sum of the (branch) currents through R_1, R_2, and R_3.

This is the second principle of parallel circuits: the total circuit current is equal to the sum of the individual branch currents. Using this principle, we can fill in the I_T spot on our table with the sum of I_R1, I_R2, and I_R3:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10073.png]

Finally, applying Ohm's Law to the rightmost ("Total") column, we can calculate the total circuit resistance:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10074.png]

Please note something very important here. The total circuit resistance is only 625 Ω: less than any one of the individual resistors. In the series circuit, where the total resistance was the sum of the individual resistances, the total was bound to be greater than any one of the resistors individually. Here in the parallel circuit, however, the opposite is true: we say that the individual resistances diminish rather than add to make the total. This principle completes our triad of "rules" for parallel circuits, just as series circuits were found to have three rules for voltage, current, and resistance. Mathematically, the relationship between total resistance and individual resistances in a parallel circuit looks like this:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10075.png]

The same basic form of equation works for any number of resistors connected together in parallel, just add as many 1/R terms on the denominator of the fraction as needed to accommodate all parallel resistors in the circuit.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_5.html#xtocid87432

## Lessons in Electric Circuits, Volume I (DC) > 5. Series and parallel circuits > Simple parallel circuits (part 3 of 4)

Just as with the series circuit, we can use computer analysis to double-check our calculations. First, of course, we have to describe our example circuit to the computer in terms it can understand. I'll start by re-drawing the circuit:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00092.png]

Once again we find that the original numbering scheme used to identify points in the circuit will have to be altered for the benefit of SPICE. In SPICE, all electrically common points must share identical node numbers. This is how SPICE knows what's connected to what, and how. In a simple parallel circuit, all points are electrically common in one of two sets of points. For our example circuit, the wire connecting the tops of all the components will have one node number and the wire connecting the bottoms of the components will have the other. Staying true to the convention of including zero as a node number, I choose the numbers 0 and 1:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00094.png]

An example like this makes the rationale of node numbers in SPICE fairly clear to understand. By having all components share common sets of numbers, the computer "knows" they're all connected in parallel with each other.

In order to display branch currents in SPICE, we need to insert zero-voltage sources in line (in series) with each resistor, and then reference our current measurements to those sources. For whatever reason, the creators of the SPICE program made it so that current could only be calculated through a voltage source. This is a somewhat annoying demand of the SPICE simulation program. With each of these "dummy" voltage sources added, some new node numbers must be created to connect them to their respective branch resistors:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00095.png]

The dummy voltage sources are all set at 0 volts so as to have no impact on the operation of the circuit. The circuit description file, or netlist, looks like this:

```
Parallel circuit
v1 1 0 
r1 2 0 10k
r2 3 0 2k
r3 4 0 1k
vr1 1 2 dc 0
vr2 1 3 dc 0
vr3 1 4 dc 0
.dc v1 9 9 1
.print dc v(2,0) v(3,0) v(4,0)
.print dc i(vr1) i(vr2) i(vr3)
.end
```

Running the computer analysis, we get these results (I've annotated the printout with descriptive labels):

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_5.html#xtocid87432

## Lessons in Electric Circuits, Volume I (DC) > 5. Series and parallel circuits > Simple parallel circuits (part 4 of 4)

```
v1            v(2)        v(3)        v(4)            
9.000E+00     9.000E+00   9.000E+00   9.000E+00
battery       R1 voltage  R2 voltage  R3 voltage
voltage       
```

```
v1            i(vr1)      i(vr2)      i(vr3)          
9.000E+00     9.000E-04   4.500E-03   9.000E-03
battery       R1 current  R2 current  R3 current
voltage
```

These values do indeed match those calculated through Ohm's Law earlier: 0.9 mA for I_R1, 4.5 mA for I_R2, and 9 mA for I_R3. Being connected in parallel, of course, all resistors have the same voltage dropped across them (9 volts, same as the battery).

In summary, a parallel circuit is defined as one where all components are connected between the same set of electrically common points. Another way of saying this is that all components are connected across each other's terminals. From this definition, three rules of parallel circuits follow: all components share the same voltage; resistances diminish to equal a smaller, total resistance; and branch currents add to equal a larger, total current. Just as in the case of series circuits, all of these rules find root in the definition of a parallel circuit. If you understand that definition fully, then the rules are nothing more than footnotes to the definition.

- REVIEW:

- Components in a parallel circuit share the same voltage: E_Total = E_1 = E_2 = . . . E_n

- Total resistance in a parallel circuit is less than any of the individual resistances: R_Total = 1 / (1/R_1 + 1/R_2 + . . . 1/R_n)

- Total current in a parallel circuit is equal to the sum of the individual branch currents: I_Total = I_1 + I_2 + . . . I_n.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_5.html#xtocid87432

## Lessons in Electric Circuits, Volume I (DC) > 5. Series and parallel circuits > Conductance (part 1 of 3)

When students first see the parallel resistance equation, the natural question to ask is, "Where did that thing come from?" It is truly an odd piece of arithmetic, and its origin deserves a good explanation.

Resistance, by definition, is the measure of friction a component presents to the flow of electrons through it. Resistance is symbolized by the capital letter "R" and is measured in the unit of "ohm." However, we can also think of this electrical property in terms of its inverse: how easy it is for electrons to flow through a component, rather than how difficult. If resistance is the word we use to symbolize the measure of how difficult it is for electrons to flow, then a good word to express how easy it is for electrons to flow would be conductance.

Mathematically, conductance is the reciprocal, or inverse, of resistance:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10079.png]

The greater the resistance, the less the conductance, and vice versa. This should make intuitive sense, resistance and conductance being opposite ways to denote the same essential electrical property. If two components' resistances are compared and it is found that component "A" has one-half the resistance of component "B," then we could alternatively express this relationship by saying that component "A" is twice as conductive as component "B." If component "A" has but one-third the resistance of component "B," then we could say it is three times more conductive than component "B," and so on.

Carrying this idea further, a symbol and unit were created to represent conductance. The symbol is the capital letter "G" and the unit is the mho, which is "ohm" spelled backwards (and you didn't think electronics engineers had any sense of humor!). Despite its appropriateness, the unit of the mho was replaced in later years by the unit of siemens (abbreviated by the capital letter "S"). This decision to change unit names is reminiscent of the change from the temperature unit of degrees Centigrade to degrees Celsius, or the change from the unit of frequency c.p.s. (cycles per second) to Hertz. If you're looking for a pattern here, Siemens, Celsius, and Hertz are all surnames of famous scientists, the names of which, sadly, tell us less about the nature of the units than the units' original designations.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_5.html#xtocid87433

## Lessons in Electric Circuits, Volume I (DC) > 5. Series and parallel circuits > Conductance (part 2 of 3)

As a footnote, the unit of siemens is never expressed without the last letter "s." In other words, there is no such thing as a unit of "siemen" as there is in the case of the "ohm" or the "mho." The reason for this is the proper spelling of the respective scientists' surnames. The unit for electrical resistance was named after someone named "Ohm," whereas the unit for electrical conductance was named after someone named "Siemens," therefore it would be improper to "singularize" the latter unit as its final "s" does not denote plurality.

Back to our parallel circuit example, we should be able to see that multiple paths (branches) for current reduces total resistance for the whole circuit, as electrons are able to flow easier through the whole network of multiple branches than through any one of those branch resistances alone. In terms of resistance, additional branches result in a lesser total (current meets with less opposition). In terms of conductance, however, additional branches results in a greater total (electrons flow with greater conductance):

Total parallel resistance is less than any one of the individual branch resistances because parallel resistors resist less together than they would separately:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00096.png]

Total parallel conductance is greater than any of the individual branch conductances because parallel resistors conduct better together than they would separately:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00097.png]

To be more precise, the total conductance in a parallel circuit is equal to the sum of the individual conductances:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10080.png]

If we know that conductance is nothing more than the mathematical reciprocal (1/x) of resistance, we can translate each term of the above formula into resistance by substituting the reciprocal of each respective conductance:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10081.png]

Solving the above equation for total resistance (instead of the reciprocal of total resistance), we can invert (reciprocate) both sides of the equation:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10082.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_5.html#xtocid87433

## Lessons in Electric Circuits, Volume I (DC) > 5. Series and parallel circuits > Conductance (part 3 of 3)

So, we arrive at our cryptic resistance formula at last! Conductance (G) is seldom used as a practical measurement, and so the above formula is a common one to see in the analysis of parallel circuits.

- REVIEW:

- Conductance is the opposite of resistance: the measure of how easy it is for electrons to flow through something.

- Conductance is symbolized with the letter "G" and is measured in units of mhos or Siemens.

- Mathematically, conductance equals the reciprocal of resistance: G = 1/R

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_5.html#xtocid87433

## Lessons in Electric Circuits, Volume I (DC) > 5. Series and parallel circuits > Power calculations

When calculating the power dissipation of resistive components, use any one of the three power equations to derive the answer from values of voltage, current, and/or resistance pertaining to each component:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10021.png]

This is easily managed by adding another row to our familiar table of voltages, currents, and resistances:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10084.png]

Power for any particular table column can be found by the appropriate Ohm's Law equation (appropriate based on what figures are present for E, I, and R in that column).

An interesting rule for total power versus individual power is that it is additive for any configuration of circuit: series, parallel, series/parallel, or otherwise. Power is a measure of rate of work, and since power dissipated must equal the total power applied by the source(s) (as per the Law of Conservation of Energy in physics), circuit configuration has no effect on the mathematics.

- REVIEW:

- Power is additive in any configuration of resistive circuit: P_Total = P_1 + P_2 + . . . P_n

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_5.html#xtocid87434

## Lessons in Electric Circuits, Volume I (DC) > 5. Series and parallel circuits > Correct use of Ohm's Law (part 1 of 2)

One of the most common mistakes made by beginning electronics students in their application of Ohm's Laws is mixing the contexts of voltage, current, and resistance. In other words, a student might mistakenly use a value for I through one resistor and the value for E across a set of interconnected resistors, thinking that they'll arrive at the resistance of that one resistor. Not so! Remember this important rule: The variables used in Ohm's Law equations must be common to the same two points in the circuit under consideration. I cannot overemphasize this rule. This is especially important in series-parallel combination circuits where nearby components may have different values for both voltage drop and current.

When using Ohm's Law to calculate a variable pertaining to a single component, be sure the voltage you're referencing is solely across that single component and the current you're referencing is solely through that single component and the resistance you're referencing is solely for that single component. Likewise, when calculating a variable pertaining to a set of components in a circuit, be sure that the voltage, current, and resistance values are specific to that complete set of components only! A good way to remember this is to pay close attention to the two points terminating the component or set of components being analyzed, making sure that the voltage in question is across those two points, that the current in question is the electron flow from one of those points all the way to the other point, that the resistance in question is the equivalent of a single resistor between those two points, and that the power in question is the total power dissipated by all components between those two points.

The "table" method presented for both series and parallel circuits in this chapter is a good way to keep the context of Ohm's Law correct for any kind of circuit configuration. In a table like the one shown below, you are only allowed to apply an Ohm's Law equation for the values of a single vertical column at a time:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10086.png]

Deriving values horizontally across columns is allowable as per the principles of series and parallel circuits:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10087.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10088.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_5.html#xtocid87435

## Lessons in Electric Circuits, Volume I (DC) > 5. Series and parallel circuits > Correct use of Ohm's Law (part 2 of 2)

Not only does the "table" method simplify the management of all relevant quantities, it also facilitates cross-checking of answers by making it easy to solve for the original unknown variables through other methods, or by working backwards to solve for the initially given values from your solutions. For example, if you have just solved for all unknown voltages, currents, and resistances in a circuit, you can check your work by adding a row at the bottom for power calculations on each resistor, seeing whether or not all the individual power values add up to the total power. If not, then you must have made a mistake somewhere! While this technique of "cross-checking" your work is nothing new, using the table to arrange all the data for the cross-check(s) results in a minimum of confusion.

- REVIEW:

- Apply Ohm's Law to vertical columns in the table.

- Apply rules of series/parallel to horizontal rows in the table.

- Check your calculations by working "backwards" to try to arrive at originally given values (from your first calculated answers), or by solving for a quantity using more than one method (from different given values).

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_5.html#xtocid87435
