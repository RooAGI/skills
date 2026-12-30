<!-- membrick-skill-reference -->
# 10. DC network analysis (1 of 3)

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > What is network analysis? (part 1 of 3)

Generally speaking, network analysis is any structured technique used to mathematically analyze a circuit (a “network” of interconnected components). Quite often the technician or engineer will encounter circuits containing multiple sources of power or component configurations which defy simplification by series/parallel analysis techniques. In those cases, he or she will be forced to use other means. This chapter presents a few techniques useful in analyzing such complex circuits.

To illustrate how even a simple circuit can defy analysis by breakdown into series and parallel portions, take start with this series-parallel circuit:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00206.png]

To analyze the above circuit, one would first find the equivalent of R_2 and R_3 in parallel, then add R_1 in series to arrive at a total resistance. Then, taking the voltage of battery B_1 with that total circuit resistance, the total current could be calculated through the use of Ohm's Law (I=E/R), then that current figure used to calculate voltage drops in the circuit. All in all, a fairly simple procedure.

However, the addition of just one more battery could change all of that:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00207.png]

Resistors R_2 and R_3 are no longer in parallel with each other, because B_2 has been inserted into R_3's branch of the circuit. Upon closer inspection, it appears there are no two resistors in this circuit directly in series or parallel with each other. This is the crux of our problem: in series-parallel analysis, we started off by identifying sets of resistors that were directly in series or parallel with each other, reducing them to single equivalent resistances. If there are no resistors in a simple series or parallel configuration with each other, then what can we do?

It should be clear that this seemingly simple circuit, with only three resistors, is impossible to reduce as a combination of simple series and simple parallel sections: it is something different altogether. However, this is not the only type of circuit defying series/parallel analysis:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00208.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87880

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > What is network analysis? (part 2 of 3)

Here we have a bridge circuit, and for the sake of example we will suppose that it is not balanced (ratio R_1/R_4 not equal to ratio R_2/R_5). If it were balanced, there would be zero current through R_3, and it could be approached as a series/parallel combination circuit (R_1--R_4 // R_2--R_5). However, any current through R_3 makes a series/parallel analysis impossible. R_1 is not in series with R_4 because there's another path for electrons to flow through R_3. Neither is R_2 in series with R_5 for the same reason. Likewise, R_1 is not in parallel with R_2 because R_3 is separating their bottom leads. Neither is R_4 in parallel with R_5. Aaarrggghhhh!

Although it might not be apparent at this point, the heart of the problem is the existence of multiple unknown quantities. At least in a series/parallel combination circuit, there was a way to find total resistance and total voltage, leaving total current as a single unknown value to calculate (and then that current was used to satisfy previously unknown variables in the reduction process until the entire circuit could be analyzed). With these problems, more than one parameter (variable) is unknown at the most basic level of circuit simplification.

With the two-battery circuit, there is no way to arrive at a value for “total resistance,” because there are two sources of power to provide voltage and current (we would need two “total” resistances in order to proceed with any Ohm's Law calculations). With the unbalanced bridge circuit, there is such a thing as total resistance across the one battery (paving the way for a calculation of total current), but that total current immediately splits up into unknown proportions at each end of the bridge, so no further Ohm's Law calculations for voltage (E=IR) can be carried out.

So what can we do when we're faced with multiple unknowns in a circuit? The answer is initially found in a mathematical process known as simultaneous equations or systems of equations, whereby multiple unknown variables are solved by relating them to each other in multiple equations. In a scenario with only one unknown (such as every Ohm's Law equation we've dealt with thus far), there only needs to be a single equation to solve for the single unknown:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10170.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87880

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > What is network analysis? (part 3 of 3)

However, when we're solving for multiple unknown values, we need to have the same number of equations as we have unknowns in order to reach a solution. There are several methods of solving simultaneous equations, all rather intimidating and all too complex for explanation in this chapter. However, many scientific and programmable calculators are able to solve for simultaneous unknowns, so it is recommended to use such a calculator when first learning how to analyze these circuits.

This is not as scary as it may seem at first. Trust me!

Later on we'll see that some clever people have found tricks to avoid having to use simultaneous equations on these types of circuits. We call these tricks network theorems, and we will explore a few later in this chapter.

- REVIEW:

- Some circuit configurations (“networks”) cannot be solved by reduction according to series/parallel circuit rules, due to multiple unknown values.

- Mathematical techniques to solve for multiple unknowns (called “simultaneous equations” or “systems”) can be applied to basic Laws of circuits to solve networks.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87880

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Branch current method (part 1 of 5)

The first and most straightforward network analysis technique is called the Branch Current Method. In this method, we assume directions of currents in a network, then write equations describing their relationships to each other through Kirchhoff's and Ohm's Laws. Once we have one equation for every unknown current, we can solve the simultaneous equations and determine all currents, and therefore all voltage drops in the network.

Let's use this circuit to illustrate the method:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00209.png]

The first step is to choose a node (junction of wires) in the circuit to use as a point of reference for our unknown currents. I'll choose the node joining the right of R_1, the top of R_2, and the left of R_3.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00210.png]

At this node, guess which directions the three wires' currents take, labeling the three currents as I_1, I_2, and I_3, respectively. Bear in mind that these directions of current are speculative at this point. Fortunately, if it turns out that any of our guesses were wrong, we will know when we mathematically solve for the currents (any “wrong” current directions will show up as negative numbers in our solution).

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00211.png]

Kirchhoff's Current Law (KCL) tells us that the algebraic sum of currents entering and exiting a node must equal zero, so we can relate these three currents (I_1, I_2, and I_3) to each other in a single equation. For the sake of convention, I'll denote any current entering the node as positive in sign, and any current exiting the node as negative in sign:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10171.png]

The next step is to label all voltage drop polarities across resistors according to the assumed directions of the currents. Remember that the “upstream” end of a resistor will always be negative, and the “downstream” end of a resistor positive with respect to each other, since electrons are negatively charged:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00212.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87881

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Branch current method (part 2 of 5)

The battery polarities, of course, remain as they were according to their symbology (short end negative, long end positive). It is OK if the polarity of a resistor's voltage drop doesn't match with the polarity of the nearest battery, so long as the resistor voltage polarity is correctly based on the assumed direction of current through it. In some cases we may discover that current will be forced backwards through a battery, causing this very effect. The important thing to remember here is to base all your resistor polarities and subsequent calculations on the directions of current(s) initially assumed. As stated earlier, if your assumption happens to be incorrect, it will be apparent once the equations have been solved (by means of a negative solution). The magnitude of the solution, however, will still be correct.

Kirchhoff's Voltage Law (KVL) tells us that the algebraic sum of all voltages in a loop must equal zero, so we can create more equations with current terms (I_1, I_2, and I_3) for our simultaneous equations. To obtain a KVL equation, we must tally voltage drops in a loop of the circuit, as though we were measuring with a real voltmeter. I'll choose to trace the left loop of this circuit first, starting from the upper-left corner and moving counter-clockwise (the choice of starting points and directions is arbitrary). The result will look like this:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00384.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00385.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00386.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00387.png]

Having completed our trace of the left loop, we add these voltage indications together for a sum of zero:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10172.png]

Of course, we don't yet know what the voltage is across R_1 or R_2, so we can't insert those values into the equation as numerical figures at this point. However, we do know that all three voltages must algebraically add to zero, so the equation is true. We can go a step further and express the unknown voltages as the product of the corresponding unknown currents (I_1 and I_2) and their respective resistors, following Ohm's Law (E=IR), as well as eliminate the 0 term:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10173.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87881

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Branch current method (part 3 of 5)

Since we know what the values of all the resistors are in ohms, we can just substitute those figures into the equation to simplify things a bit:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10174.png]

You might be wondering why we went through all the trouble of manipulating this equation from its initial form (-28 + E_R2 + E_R1). After all, the last two terms are still unknown, so what advantage is there to expressing them in terms of unknown voltages or as unknown currents (multiplied by resistances)? The purpose in doing this is to get the KVL equation expressed using the same unknown variables as the KCL equation, for this is a necessary requirement for any simultaneous equation solution method. To solve for three unknown currents (I_1, I_2, and I_3), we must have three equations relating these three currents (not voltages!) together.

Applying the same steps to the right loop of the circuit (starting at the chosen node and moving counter-clockwise), we get another KVL equation:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00388.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00389.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00390.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00391.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10175.png]

Knowing now that the voltage across each resistor can be and should be expressed as the product of the corresponding current and the (known) resistance of each resistor, we can re-write the equation as such:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10176.png]

Now we have a mathematical system of three equations (one KCL equation and two KVL equations) and three unknowns:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10177.png]

For some methods of solution (especially any method involving a calculator), it is helpful to express each unknown term in each equation, with any constant value to the right of the equal sign, and with any “unity” terms expressed with an explicit coefficient of 1. Re-writing the equations again, we have:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10178.png]

Using whatever solution techniques are available to us, we should arrive at a solution for the three unknown current values:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10179.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87881

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Branch current method (part 4 of 5)

So, I_1 is 5 amps, I_2 is 4 amps, and I_3 is a negative 1 amp. But what does “negative” current mean? In this case, it means that our assumed direction for I_3 was opposite of its real direction. Going back to our original circuit, we can re-draw the current arrow for I_3 (and re-draw the polarity of R_3's voltage drop to match):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00213.png]

Notice how current is being pushed backwards through battery 2 (electrons flowing “up”) due to the higher voltage of battery 1 (whose current is pointed “down” as it normally would)! Despite the fact that battery B_2's polarity is trying to push electrons down in that branch of the circuit, electrons are being forced backwards through it due to the superior voltage of battery B_1. Does this mean that the stronger battery will always “win” and the weaker battery always get current forced through it backwards? No! It actually depends on both the batteries' relative voltages and the resistor values in the circuit. The only sure way to determine what's going on is to take the time to mathematically analyze the network.

Now that we know the magnitude of all currents in this circuit, we can calculate voltage drops across all resistors with Ohm's Law (E=IR):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10180.png]

Let us now analyze this network using SPICE to verify our voltage figures.[spi] We could analyze current as well with SPICE, but since that requires the insertion of extra components into the circuit, and because we know that if the voltages are all the same and all the resistances are the same, the currents must all be the same, I'll opt for the less complex analysis. Here's a re-drawing of our circuit, complete with node numbers for SPICE to reference:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00214.png]

```
network analysis example   
v1 1 0  
v2 3 0 dc 7    
r1 1 2 4      
r2 2 0 2
r3 2 3 1
.dc v1 28 28 1  
.print dc v(1,2) v(2,0) v(2,3)  
.end    
```

```
v1            v(1,2)      v(2)        v(2,3)          
2.800E+01     2.000E+01   8.000E+00   1.000E+00
```

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87881

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Branch current method (part 5 of 5)

Sure enough, the voltage figures all turn out to be the same: 20 volts across R_1 (nodes 1 and 2), 8 volts across R_2 (nodes 2 and 0), and 1 volt across R_3 (nodes 2 and 3). Take note of the signs of all these voltage figures: they're all positive values! SPICE bases its polarities on the order in which nodes are listed, the first node being positive and the second node negative. For example, a figure of positive (+) 20 volts between nodes 1 and 2 means that node 1 is positive with respect to node 2. If the figure had come out negative in the SPICE analysis, we would have known that our actual polarity was “backwards” (node 1 negative with respect to node 2). Checking the node orders in the SPICE listing, we can see that the polarities all match what we determined through the Branch Current method of analysis.

- REVIEW:

- Steps to follow for the “Branch Current” method of analysis:

- (1) Choose a node and assume directions of currents.

- (2) Write a KCL equation relating currents at the node.

- (3) Label resistor voltage drop polarities based on assumed currents.

- (4) Write KVL equations for each loop of the circuit, substituting the product IR for E in each resistor term of the equations.

- (5) Solve for unknown branch currents (simultaneous equations).

- (6) If any solution is negative, then the assumed direction of current for that solution is wrong!

- (7) Solve for voltage drops across all resistors (E=IR).

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87881

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Mesh current method (part 1 of 10)

The Mesh Current Method, also known as the Loop Current Method, is quite similar to the Branch Current method in that it uses simultaneous equations, Kirchhoff's Voltage Law, and Ohm's Law to determine unknown currents in a network. It differs from the Branch Current method in that it does not use Kirchhoff's Current Law, and it is usually able to solve a circuit with less unknown variables and less simultaneous equations, which is especially nice if you're forced to solve without a calculator.

### Mesh Current, conventional method

Let's see how this method works on the same example problem:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00209.png]

The first step in the Mesh Current method is to identify “loops” within the circuit encompassing all components. In our example circuit, the loop formed by B_1, R_1, and R_2 will be the first while the loop formed by B_2, R_2, and R_3 will be the second. The strangest part of the Mesh Current method is envisioning circulating currents in each of the loops. In fact, this method gets its name from the idea of these currents meshing together between loops like sets of spinning gears:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00215.png]

The choice of each current's direction is entirely arbitrary, just as in the Branch Current method, but the resulting equations are easier to solve if the currents are going the same direction through intersecting components (note how currents I_1 and I_2 are both going “up” through resistor R_2, where they “mesh,” or intersect). If the assumed direction of a mesh current is wrong, the answer for that current will have a negative value.

The next step is to label all voltage drop polarities across resistors according to the assumed directions of the mesh currents. Remember that the “upstream” end of a resistor will always be negative, and the “downstream” end of a resistor positive with respect to each other, since electrons are negatively charged. The battery polarities, of course, are dictated by their symbol orientations in the diagram, and may or may not “agree” with the resistor polarities (assumed current directions):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00216.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87882

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Mesh current method (part 2 of 10)

Using Kirchhoff's Voltage Law, we can now step around each of these loops, generating equations representative of the component voltage drops and polarities. As with the Branch Current method, we will denote a resistor's voltage drop as the product of the resistance (in ohms) and its respective mesh current (that quantity being unknown at this point). Where two currents mesh together, we will write that term in the equation with resistor current being the sum of the two meshing currents.

Tracing the left loop of the circuit, starting from the upper-left corner and moving counter-clockwise (the choice of starting points and directions is ultimately irrelevant), counting polarity as if we had a voltmeter in hand, red lead on the point ahead and black lead on the point behind, we get this equation:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10181.png]

Notice that the middle term of the equation uses the sum of mesh currents I_1 and I_2 as the current through resistor R_2. This is because mesh currents I_1 and I_2 are going the same direction through R_2, and thus complement each other. Distributing the coefficient of 2 to the I_1 and I_2 terms, and then combining I_1 terms in the equation, we can simplify as such:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10182.png]

At this time we have one equation with two unknowns. To be able to solve for two unknown mesh currents, we must have two equations. If we trace the other loop of the circuit, we can obtain another KVL equation and have enough data to solve for the two currents. Creature of habit that I am, I'll start at the upper-left hand corner of the right loop and trace counter-clockwise:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10183.png]

Simplifying the equation as before, we end up with:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10184.png]

Now, with two equations, we can use one of several methods to mathematically solve for the unknown currents I_1 and I_2:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10185.png]

Knowing that these solutions are values for mesh currents, not branch currents, we must go back to our diagram to see how they fit together to give currents through all components:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00217.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87882

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Mesh current method (part 3 of 10)

The solution of -1 amp for I_2 means that our initially assumed direction of current was incorrect. In actuality, I_2 is flowing in a counter-clockwise direction at a value of (positive) 1 amp:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00218.png]

This change of current direction from what was first assumed will alter the polarity of the voltage drops across R_2 and R_3 due to current I_2. From here, we can say that the current through R_1 is 5 amps, with the voltage drop across R_1 being the product of current and resistance (E=IR), 20 volts (positive on the left and negative on the right). Also, we can safely say that the current through R_3 is 1 amp, with a voltage drop of 1 volt (E=IR), positive on the left and negative on the right. But what is happening at R_2?

Mesh current I_1 is going “up” through R_2, while mesh current I_2 is going “down” through R_2. To determine the actual current through R_2, we must see how mesh currents I_1 and I_2 interact (in this case they're in opposition), and algebraically add them to arrive at a final value. Since I_1 is going “up” at 5 amps, and I_2 is going “down” at 1 amp, the real current through R_2 must be a value of 4 amps, going “up:”

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00219.png]

A current of 4 amps through R_2's resistance of 2 Ω gives us a voltage drop of 8 volts (E=IR), positive on the top and negative on the bottom.

The primary advantage of Mesh Current analysis is that it generally allows for the solution of a large network with fewer unknown values and fewer simultaneous equations. Our example problem took three equations to solve the Branch Current method and only two equations using the Mesh Current method. This advantage is much greater as networks increase in complexity:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00220.png]

To solve this network using Branch Currents, we'd have to establish five variables to account for each and every unique current in the circuit (I_1 through I_5). This would require five equations for solution, in the form of two KCL equations and three KVL equations (two equations for KCL at the nodes, and three equations for KVL in each loop):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00221.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10186.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87882

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Mesh current method (part 4 of 10)

I suppose if you have nothing better to do with your time than to solve for five unknown variables with five equations, you might not mind using the Branch Current method of analysis for this circuit. For those of us who have better things to do with our time, the Mesh Current method is a whole lot easier, requiring only three unknowns and three equations to solve:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00222.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10187.png]

Less equations to work with is a decided advantage, especially when performing simultaneous equation solution by hand (without a calculator).

Another type of circuit that lends itself well to Mesh Current is the unbalanced Wheatstone Bridge. Take this circuit, for example:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00485.png]

Since the ratios of R_1/R_4 and R_2/R_5 are unequal, we know that there will be voltage across resistor R_3, and some amount of current through it. As discussed at the beginning of this chapter, this type of circuit is irreducible by normal series-parallel analysis, and may only be analyzed by some other method.

We could apply the Branch Current method to this circuit, but it would require six currents (I_1 through I_6), leading to a very large set of simultaneous equations to solve. Using the Mesh Current method, though, we may solve for all currents and voltages with much fewer variables.

The first step in the Mesh Current method is to draw just enough mesh currents to account for all components in the circuit. Looking at our bridge circuit, it should be obvious where to place two of these currents:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00486.png]

The directions of these mesh currents, of course, is arbitrary. However, two mesh currents is not enough in this circuit, because neither I_1 nor I_2 goes through the battery. So, we must add a third mesh current, I_3:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00487.png]

Here, I have chosen I_3 to loop from the bottom side of the battery, through R_4, through R_1, and back to the top side of the battery. This is not the only path I could have chosen for I_3, but it seems the simplest.

Now, we must label the resistor voltage drop polarities, following each of the assumed currents' directions:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00488.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87882

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Mesh current method (part 5 of 10)

Notice something very important here: at resistor R_4, the polarities for the respective mesh currents do not agree. This is because those mesh currents (I_2 and I_3) are going through R_4 in different directions. This does not preclude the use of the Mesh Current method of analysis, but it does complicate it a bit. Though later, we will show how to avoid the R_4 current clash. (See Example below)

Generating a KVL equation for the top loop of the bridge, starting from the top node and tracing in a clockwise direction:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10272.png]

In this equation, we represent the common directions of currents by their sums through common resistors. For example, resistor R_3, with a value of 100 Ω, has its voltage drop represented in the above KVL equation by the expression 100(I_1 + I_2), since both currents I_1 and I_2 go through R_3 from right to left. The same may be said for resistor R_1, with its voltage drop expression shown as 150(I_1 + I_3), since both I_1 and I_3 go from bottom to top through that resistor, and thus work together to generate its voltage drop.

Generating a KVL equation for the bottom loop of the bridge will not be so easy, since we have two currents going against each other through resistor R_4. Here is how I do it (starting at the right-hand node, and tracing counter-clockwise):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10273.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87882

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Mesh current method (part 6 of 10)

Note how the second term in the equation's original form has resistor R_4's value of 300 Ω multiplied by the difference between I_2 and I_3 (I_2 - I_3). This is how we represent the combined effect of two mesh currents going in opposite directions through the same component. Choosing the appropriate mathematical signs is very important here: 300(I_2 - I_3) does not mean the same thing as 300(I_3 - I_2). I chose to write 300(I_2 - I_3) because I was thinking first of I_2's effect (creating a positive voltage drop, measuring with an imaginary voltmeter across R_4, red lead on the bottom and black lead on the top), and secondarily of I_3's effect (creating a negative voltage drop, red lead on the bottom and black lead on the top). If I had thought in terms of I_3's effect first and I_2's effect secondarily, holding my imaginary voltmeter leads in the same positions (red on bottom and black on top), the expression would have been -300(I_3 - I_2). Note that this expression is mathematically equivalent to the first one: +300(I_2 - I_3).

Well, that takes care of two equations, but I still need a third equation to complete my simultaneous equation set of three variables, three equations. This third equation must also include the battery's voltage, which up to this point does not appear in either two of the previous KVL equations. To generate this equation, I will trace a loop again with my imaginary voltmeter starting from the battery's bottom (negative) terminal, stepping clockwise (again, the direction in which I step is arbitrary, and does not need to be the same as the direction of the mesh current in that loop):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10274.png]

Solving for I_1, I_2, and I_3 using whatever simultaneous equation method we prefer:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10275.png]

Example:

Use Octave to find the solution for I_1, I_2, and I_3 from the above simplified form of equations. [octav]

Solution:

In Octave, an open source Matlab® clone, enter the coefficients into the A matrix between square brackets with column elements comma separated, and rows semicolon separated.[octav] Enter the voltages into the column vector: b. The unknown currents: I_1, I_2, and I_3 are calculated by the command: x=A\b. These are contained within the x column vector.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87882

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Mesh current method (part 7 of 10)

```
 
        octave:1>A = [300,100,150;100,650,-300;-150,300,-450]
        A =
          300  100  150
          100  650  -300
          -150 300  -450
 
        octave:2> b = [0;0;-24]
        b =
          0
          0
          -24
               
        octave:3> x = A\b
        x =
          -0.093793
           0.077241
           0.136092
```

The negative value arrived at for I_1 tells us that the assumed direction for that mesh current was incorrect. Thus, the actual current values through each resistor is as such:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00489.png]

Calculating voltage drops across each resistor:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00490.png]

A SPICE simulation confirms the accuracy of our voltage calculations:[spi]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00491.png]

```
unbalanced wheatstone bridge   
v1 1 0  
r1 1 2 150      
r2 1 3 50       
r3 2 3 100      
r4 2 0 300      
r5 3 0 250      
.dc v1 24 24 1  
.print dc v(1,2) v(1,3) v(3,2) v(2,0) v(3,0)    
.end    
```

```
v1            v(1,2)      v(1,3)      v(3,2)      v(2)        v(3)            
2.400E+01     6.345E+00   4.690E+00   1.655E+00   1.766E+01   1.931E+01
```

Example:

(a) Find a new path for current I_3 that does not produce a conflicting polarity on any resistor compared to I_1 or I_2. R_4 was the offending component. (b) Find values for I_1, I_2, and I_3. (c) Find the five resistor currents and compare to the previous values.

Solution: [dvn]

(a) Route I_3 through R_5, R_3 and R_1 as shown:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00494.png]

Note that the conflicting polarity on R_4 has been removed. Moreover, none of the other resistors have conflicting polarities.

(b) Octave, an open source (free) matlab clone, yields a mesh current vector at “x”:[octav]

```
        octave:1> A = [300,100,250;100,650,350;-250,-350,-500]
        A =
          300  100  250
          100  650  350
          -250  -350  -500
      
        octave:2> b = [0;0;-24]
        b =
          0
          0
        -24
              
        octave:3> x = A\b
        x =
          -0.093793
          -0.058851
           0.136092
```

Not all currents I_1, I_2, and I_3 are the same (I_2) as the previous bridge because of different loop paths However, the resistor currents compare to the previous values:

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87882

## Lessons in Electric Circuits, Volume I (DC) > 10. DC network analysis > Mesh current method (part 8 of 10)

```
        I_R1 = I_1 + I_3 = -93.793 ma + 136.092 ma = 42.299 ma
        I_R2 = I_1 = -93.793 ma
        I_R3 = I_1 + I_2 + I_3 = -93.793 ma -58.851 ma  + 136.092 ma =  -16.552 ma
        I_R4 = I_2 = -58.851 ma
        I_R5 = I_2 + I_3 = -58.851 ma  + 136.092 ma = 77.241 ma
```

Since the resistor currents are the same as the previous values, the resistor voltages will be identical and need not be calculated again.

- REVIEW:

- Steps to follow for the “Mesh Current” method of analysis:

- (1) Draw mesh currents in loops of circuit, enough to account for all components.

- (2) Label resistor voltage drop polarities based on assumed directions of mesh currents.

- (3) Write KVL equations for each loop of the circuit, substituting the product IR for E in each resistor term of the equation. Where two mesh currents intersect through a component, express the current as the algebraic sum of those two mesh currents (i.e. I_1 + I_2) if the currents go in the same direction through that component. If not, express the current as the difference (i.e. I_1 - I_2).

- (4) Solve for unknown mesh currents (simultaneous equations).

- (5) If any solution is negative, then the assumed current direction is wrong!

- (6) Algebraically add mesh currents to find current in components sharing multiple mesh currents.

- (7) Solve for voltage drops across all resistors (E=IR).

### Mesh current by inspection

We take a second look at the “mesh current method” with all the currents running counterclockwise (ccw). The motivation is to simplify the writing of mesh equations by ignoring the resistor voltage drop polarity. Though, we must pay attention to the polarity of voltage sources with respect to assumed current direction. The sign of the resistor voltage drops will follow a fixed pattern.

If we write a set of conventional mesh current equations for the circuit below, where we do pay attention to the signs of the voltage drop across the resistors, we may rearrange the coefficients into a fixed pattern:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00501.png]

Once rearranged, we may write equations by inspection. The signs of the coefficients follow a fixed pattern in the pair above, or the set of three in the rules below.

- Mesh current rules:

- This method assumes electron flow (not conventional current flow) voltage sources. Replace any current source in parallel with a resistor with an equivalent voltage source in series with an equivalent resistance.

- Ignoring current direction or voltage polarity on resistors, draw counterclockwise current loops traversing all components. Avoid nested loops.

- Write voltage-law equations in terms of unknown currents currents: I_1, I_2, and I_3. Equation 1 coefficient 1, equation 2, coefficient 2, and equation 3 coefficient 3 are the positive sums of resistors around the respective loops.

- All other coefficients are negative, representative of the resistance common to a pair of loops. Equation 1 coefficient 2 is the resistor common to loops 1 and 2, coefficient 3 the resistor common to loops 1 an 3. Repeat for other equations and coefficients.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_10.html#xtocid87882
