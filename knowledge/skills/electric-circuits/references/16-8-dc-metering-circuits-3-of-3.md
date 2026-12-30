<!-- membrick-skill-reference -->
# 8. DC metering circuits (3 of 3)

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Multimeters (part 2 of 5)

A close examination of this meter will reveal one "common" jack for the black test lead and three others for the red test lead. The jack into which the red lead is shown inserted is labeled for voltage and resistance measurement, while the other two jacks are labeled for current (A, mA, and µA) measurement. This is a wise design feature of the multimeter, requiring the user to move a test lead plug from one jack to another in order to switch from the voltage measurement to the current measurement function. It would be hazardous to have the meter set in current measurement mode while connected across a significant source of voltage because of the low input resistance, and making it necessary to move a test lead plug rather than just flip the selector switch to a different position helps ensure that the meter doesn't get set to measure current unintentionally.

Note that the selector switch still has different positions for voltage and current measurement, so in order for the user to switch between these two modes of measurement they must switch the position of the red test lead and move the selector switch to a different position.

Also note that neither the selector switch nor the jacks are labeled with measurement ranges. In other words, there are no "100 volt" or "10 volt" or "1 volt" ranges (or any equivalent range steps) on this meter. Rather, this meter is "autoranging," meaning that it automatically picks the appropriate range for the quantity being measured. Autoranging is a feature only found on digital meters, but not all digital meters.

No two models of multimeters are designed to operate exactly the same, even if they're manufactured by the same company. In order to fully understand the operation of any multimeter, the owner's manual must be consulted.

Here is a schematic for a simple analog volt/ammeter:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00417.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87707

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Multimeters (part 3 of 5)

In the switch's three lower (most counter-clockwise) positions, the meter movement is connected to the Common and V jacks through one of three different series range resistors (R_multiplier1 through R_multiplier3), and so acts as a voltmeter. In the fourth position, the meter movement is connected in parallel with the shunt resistor, and so acts as an ammeter for any current entering the common jack and exiting the A jack. In the last (furthest clockwise) position, the meter movement is disconnected from either red jack, but short-circuited through the switch. This short-circuiting creates a dampening effect on the needle, guarding against mechanical shock damage when the meter is handled and moved.

If an ohmmeter function is desired in this multimeter design, it may be substituted for one of the three voltage ranges as such:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00418.png]

With all three fundamental functions available, this multimeter may also be known as a volt-ohm-milliammeter.

Obtaining a reading from an analog multimeter when there is a multitude of ranges and only one meter movement may seem daunting to the new technician. On an analog multimeter, the meter movement is marked with several scales, each one useful for at least one range setting. Here is a close-up photograph of the scale from the Barnett multimeter shown earlier in this section:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/50035.jpg]

Note that there are three types of scales on this meter face: a green scale for resistance at the top, a set of black scales for DC voltage and current in the middle, and a set of blue scales for AC voltage and current at the bottom. Both the DC and AC scales have three sub-scales, one ranging 0 to 2.5, one ranging 0 to 5, and one ranging 0 to 10. The meter operator must choose whichever scale best matches the range switch and plug settings in order to properly interpret the meter's indication.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87707

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Multimeters (part 4 of 5)

This particular multimeter has several basic voltage measurement ranges: 2.5 volts, 10 volts, 50 volts, 250 volts, 500 volts, and 1000 volts. With the use of the voltage range extender unit at the top of the multimeter, voltages up to 5000 volts can be measured. Suppose the meter operator chose to switch the meter into the "volt" function and plug the red test lead into the 10 volt jack. To interpret the needle's position, he or she would have to read the scale ending with the number "10". If they moved the red test plug into the 250 volt jack, however, they would read the meter indication on the scale ending with "2.5", multiplying the direct indication by a factor of 100 in order to find what the measured voltage was.

If current is measured with this meter, another jack is chosen for the red plug to be inserted into and the range is selected via a rotary switch. This close-up photograph shows the switch set to the 2.5 mA position:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/50036.jpg]

Note how all current ranges are power-of-ten multiples of the three scale ranges shown on the meter face: 2.5, 5, and 10. In some range settings, such as the 2.5 mA for example, the meter indication may be read directly on the 0 to 2.5 scale. For other range settings (250 µA, 50 mA, 100 mA, and 500 mA), the meter indication must be read off the appropriate scale and then multiplied by either 10 or 100 to obtain the real figure. The highest current range available on this meter is obtained with the rotary switch in the 2.5/10 amp position. The distinction between 2.5 amps and 10 amps is made by the red test plug position: a special "10 amp" jack next to the regular current-measuring jack provides an alternative plug setting to select the higher range.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87707

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Multimeters (part 5 of 5)

Resistance in ohms, of course, is read by a nonlinear scale at the top of the meter face. It is "backward," just like all battery-operated analog ohmmeters, with zero at the right-hand side of the face and infinity at the left-hand side. There is only one jack provided on this particular multimeter for "ohms," so different resistance-measuring ranges must be selected by the rotary switch. Notice on the switch how five different "multiplier" settings are provided for measuring resistance: Rx1, Rx10, Rx100, Rx1000, and Rx10000. Just as you might suspect, the meter indication is given by multiplying whatever needle position is shown on the meter face by the power-of-ten multiplying factor set by the rotary switch.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87707

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Kelvin (4-wire) resistance measurement (part 1 of 5)

Suppose we wished to measure the resistance of some component located a significant distance away from our ohmmeter. Such a scenario would be problematic, because an ohmmeter measures all resistance in the circuit loop, which includes the resistance of the wires (R_wire) connecting the ohmmeter to the component being measured (R_subject):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00474.png]

Usually, wire resistance is very small (only a few ohms per hundreds of feet, depending primarily on the gauge (size) of the wire), but if the connecting wires are very long, and/or the component to be measured has a very low resistance anyway, the measurement error introduced by wire resistance will be substantial.

An ingenious method of measuring the subject resistance in a situation like this involves the use of both an ammeter and a voltmeter. We know from Ohm's Law that resistance is equal to voltage divided by current (R = E/I). Thus, we should be able to determine the resistance of the subject component if we measure the current going through it and the voltage dropped across it:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00475.png]

Current is the same at all points in the circuit, because it is a series loop. Because we're only measuring voltage dropped across the subject resistance (and not the wires' resistances), though, the calculated resistance is indicative of the subject component's resistance (R_subject) alone.

Our goal, though, was to measure this subject resistance from a distance, so our voltmeter must be located somewhere near the ammeter, connected across the subject resistance by another pair of wires containing resistance:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00476.png]

At first it appears that we have lost any advantage of measuring resistance this way, because the voltmeter now has to measure voltage through a long pair of (resistive) wires, introducing stray resistance back into the measuring circuit again. However, upon closer inspection it is seen that nothing is lost at all, because the voltmeter's wires carry miniscule current. Thus, those long lengths of wire connecting the voltmeter across the subject resistance will drop insignificant amounts of voltage, resulting in a voltmeter indication that is very nearly the same as if it were connected directly across the subject resistance:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00477.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87708

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Kelvin (4-wire) resistance measurement (part 2 of 5)

Any voltage dropped across the main current-carrying wires will not be measured by the voltmeter, and so do not factor into the resistance calculation at all. Measurement accuracy may be improved even further if the voltmeter's current is kept to a minimum, either by using a high-quality (low full-scale current) movement and/or a potentiometric (null-balance) system.

This method of measurement which avoids errors caused by wire resistance is called the Kelvin, or 4-wire method. Special connecting clips called Kelvin clips are made to facilitate this kind of connection across a subject resistance:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00478.png]

In regular, "alligator" style clips, both halves of the jaw are electrically common to each other, usually joined at the hinge point. In Kelvin clips, the jaw halves are insulated from each other at the hinge point, only contacting at the tips where they clasp the wire or terminal of the subject being measured. Thus, current through the "C" ("current") jaw halves does not go through the "P" ("potential," or voltage) jaw halves, and will not create any error-inducing voltage drop along their length:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00479.png]

The same principle of using different contact points for current conduction and voltage measurement is used in precision shunt resistors for measuring large amounts of current. As discussed previously, shunt resistors function as current measurement devices by dropping a precise amount of voltage for every amp of current through them, the voltage drop being measured by a voltmeter. In this sense, a precision shunt resistor "converts" a current value into a proportional voltage value. Thus, current may be accurately measured by measuring voltage dropped across the shunt:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00165.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87708

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Kelvin (4-wire) resistance measurement (part 3 of 5)

Current measurement using a shunt resistor and voltmeter is particularly well-suited for applications involving particularly large magnitudes of current. In such applications, the shunt resistor's resistance will likely be in the order of milliohms or microohms, so that only a modest amount of voltage will be dropped at full current. Resistance this low is comparable to wire connection resistance, which means voltage measured across such a shunt must be done so in such a way as to avoid detecting voltage dropped across the current-carrying wire connections, lest huge measurement errors be induced. In order that the voltmeter measure only the voltage dropped by the shunt resistance itself, without any stray voltages originating from wire or connection resistance, shunts are usually equipped with four connection terminals:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00480.png]

In metrological (metrology = "the science of measurement") applications, where accuracy is of paramount importance, highly precise "standard" resistors are also equipped with four terminals: two for carrying the measured current, and two for conveying the resistor's voltage drop to the voltmeter. This way, the voltmeter only measures voltage dropped across the precision resistance itself, without any stray voltages dropped across current-carrying wires or wire-to-terminal connection resistances.

The following photograph shows a precision standard resistor of 1 Ω value immersed in a temperature-controlled oil bath with a few other standard resistors. Note the two large, outer terminals for current, and the two small connection terminals for voltage:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/50044.jpg]

Here is another, older (pre-World War II) standard resistor of German manufacture. This unit has a resistance of 0.001 Ω, and again the four terminal connection points can be seen as black knobs (metal pads underneath each knob for direct metal-to-metal connection with the wires), two large knobs for securing the current-carrying wires, and two smaller knobs for securing the voltmeter ("potential") wires:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/50045.jpg]

Appreciation is extended to the Fluke Corporation in Everett, Washington for allowing me to photograph these expensive and somewhat rare standard resistors in their primary standards laboratory.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87708

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Kelvin (4-wire) resistance measurement (part 4 of 5)

It should be noted that resistance measurement using both an ammeter and a voltmeter is subject to compound error. Because the accuracy of both instruments factors in to the final result, the overall measurement accuracy may be worse than either instrument considered alone. For instance, if the ammeter is accurate to +/- 1% and the voltmeter is also accurate to +/- 1%, any measurement dependent on the indications of both instruments may be inaccurate by as much as +/- 2%.

Greater accuracy may be obtained by replacing the ammeter with a standard resistor, used as a current-measuring shunt. There will still be compound error between the standard resistor and the voltmeter used to measure voltage drop, but this will be less than with a voltmeter + ammeter arrangement because typical standard resistor accuracy far exceeds typical ammeter accuracy. Using Kelvin clips to make connection with the subject resistance, the circuit looks something like this:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00481.png]

All current-carrying wires in the above circuit are shown in "bold," to easily distinguish them from wires connecting the voltmeter across both resistances (R_subject and R_standard). Ideally, a potentiometric voltmeter is used to ensure as little current through the "potential" wires as possible.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00502.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87708

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Kelvin (4-wire) resistance measurement (part 5 of 5)

The Kelvin measurement can be a practical tool for finding poor connections or unexpected resistance in an electrical circuit. Connect a DC power supply to the circuit and adjust the power supply so that it supplies a constant current to the circuit as shown in the diagram above (within the circuit's capabilities, of course). With a digital multimeter set to measure DC voltage, measure the voltage drop across various points in the circuit. If you know the wire size, you can estimate the voltage drop you should see and compare this to the voltage drop you measure. This can be a quick and effective method of finding poor connections in wiring exposed to the elements, such as in the lighting circuits of a trailer. It can also work well for unpowered AC conductors (make sure the AC power cannot be turned on). For example, you can measure the voltage drop across a light switch and determine if the wiring connections to the switch or the switch's contacts are suspect. To be most effective using this technique, you should also measure the same type of circuits after they are newly made so you have a feel for the "correct" values. If you use this technique on new circuits and put the results in a log book, you have valuable information for troubleshooting in the future.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87708

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Bridge circuits (part 1 of 4)

No text on electrical metering could be called complete without a section on bridge circuits. These ingenious circuits make use of a null-balance meter to compare two voltages, just like the laboratory balance scale compares two weights and indicates when they're equal. Unlike the "potentiometer" circuit used to simply measure an unknown voltage, bridge circuits can be used to measure all kinds of electrical values, not the least of which being resistance.

The standard bridge circuit, often called a Wheatstone bridge, looks something like this:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00179.png]

When the voltage between point 1 and the negative side of the battery is equal to the voltage between point 2 and the negative side of the battery, the null detector will indicate zero and the bridge is said to be "balanced." The bridge's state of balance is solely dependent on the ratios of R_a/R_b and R_1/R_2, and is quite independent of the supply voltage (battery). To measure resistance with a Wheatstone bridge, an unknown resistance is connected in the place of R_a or R_b, while the other three resistors are precision devices of known value. Either of the other three resistors can be replaced or adjusted until the bridge is balanced, and when balance has been reached the unknown resistor value can be determined from the ratios of the known resistances.

A requirement for this to be a measurement system is to have a set of variable resistors available whose resistances are precisely known, to serve as reference standards. For example, if we connect a bridge circuit to measure an unknown resistance R_x, we will have to know the exact values of the other three resistors at balance to determine the value of R_x:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00180.png]

Each of the four resistances in a bridge circuit are referred to as arms. The resistor in series with the unknown resistance R_x (this would be R_a in the above schematic) is commonly called the rheostat of the bridge, while the other two resistors are called the ratio arms of the bridge.

Accurate and stable resistance standards, thankfully, are not that difficult to construct. In fact, they were some of the first electrical "standard" devices made for scientific purposes. Here is a photograph of an antique resistance standard unit:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/50002.jpg]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87709

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Bridge circuits (part 2 of 4)

This resistance standard shown here is variable in discrete steps: the amount of resistance between the connection terminals could be varied with the number and pattern of removable copper plugs inserted into sockets.

Wheatstone bridges are considered a superior means of resistance measurement to the series battery-movement-resistor meter circuit discussed in the last section. Unlike that circuit, with all its nonlinearities (nonlinear scale) and associated inaccuracies, the bridge circuit is linear (the mathematics describing its operation are based on simple ratios and proportions) and quite accurate.

Given standard resistances of sufficient precision and a null detector device of sufficient sensitivity, resistance measurement accuracies of at least +/- 0.05% are attainable with a Wheatstone bridge. It is the preferred method of resistance measurement in calibration laboratories due to its high accuracy.

There are many variations of the basic Wheatstone bridge circuit. Most DC bridges are used to measure resistance, while bridges powered by alternating current (AC) may be used to measure different electrical quantities like inductance, capacitance, and frequency.

An interesting variation of the Wheatstone bridge is the Kelvin Double bridge, used for measuring very low resistances (typically less than 1/10 of an ohm). Its schematic diagram is as such:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00419.png]

The low-value resistors are represented by thick-line symbols, and the wires connecting them to the voltage source (carrying high current) are likewise drawn thickly in the schematic. This oddly-configured bridge is perhaps best understood by beginning with a standard Wheatstone bridge set up for measuring low resistance, and evolving it step-by-step into its final form in an effort to overcome certain problems encountered in the standard Wheatstone configuration.

If we were to use a standard Wheatstone bridge to measure low resistance, it would look something like this:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00420.png]

When the null detector indicates zero voltage, we know that the bridge is balanced and that the ratios R_a/R_x and R_M/R_N are mathematically equal to each other. Knowing the values of R_a, R_M, and R_N therefore provides us with the necessary data to solve for R_x . . . almost.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87709

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Bridge circuits (part 3 of 4)

We have a problem, in that the connections and connecting wires between R_a and R_x possess resistance as well, and this stray resistance may be substantial compared to the low resistances of R_a and R_x. These stray resistances will drop substantial voltage, given the high current through them, and thus will affect the null detector's indication and thus the balance of the bridge:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00421.png]

Since we don't want to measure these stray wire and connection resistances, but only measure R_x, we must find some way to connect the null detector so that it won't be influenced by voltage dropped across them. If we connect the null detector and R_M/R_N ratio arms directly across the ends of R_a and R_x, this gets us closer to a practical solution:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00422.png]

Now the top two E_wire voltage drops are of no effect to the null detector, and do not influence the accuracy of R_x's resistance measurement. However, the two remaining E_wire voltage drops will cause problems, as the wire connecting the lower end of R_a with the top end of R_x is now shunting across those two voltage drops, and will conduct substantial current, introducing stray voltage drops along its own length as well.

Knowing that the left side of the null detector must connect to the two near ends of R_a and R_x in order to avoid introducing those E_wire voltage drops into the null detector's loop, and that any direct wire connecting those ends of R_a and R_x will itself carry substantial current and create more stray voltage drops, the only way out of this predicament is to make the connecting path between the lower end of R_a and the upper end of R_x substantially resistive:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00423.png]

We can manage the stray voltage drops between R_a and R_x by sizing the two new resistors so that their ratio from upper to lower is the same ratio as the two ratio arms on the other side of the null detector. This is why these resistors were labeled R_m and R_n in the original Kelvin Double bridge schematic: to signify their proportionality with R_M and R_N:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00419.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87709

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Bridge circuits (part 4 of 4)

With ratio R_m/R_n set equal to ratio R_M/R_N, rheostat arm resistor R_a is adjusted until the null detector indicates balance, and then we can say that R_a/R_x is equal to R_M/R_N, or simply find R_x by the following equation:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10270.png]

The actual balance equation of the Kelvin Double bridge is as follows (R_wire is the resistance of the thick, connecting wire between the low-resistance standard R_a and the test resistance R_x):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10271.png]

So long as the ratio between R_M and R_N is equal to the ratio between R_m and R_n, the balance equation is no more complex than that of a regular Wheatstone bridge, with R_x/R_a equal to R_N/R_M, because the last term in the equation will be zero, canceling the effects of all resistances except R_x, R_a, R_M, and R_N.

In many Kelvin Double bridge circuits, R_M=R_m and R_N=R_n. However, the lower the resistances of R_m and R_n, the more sensitive the null detector will be, because there is less resistance in series with it. Increased detector sensitivity is good, because it allows smaller imbalances to be detected, and thus a finer degree of bridge balance to be attained. Therefore, some high-precision Kelvin Double bridges use R_m and R_n values as low as 1/100 of their ratio arm counterparts (R_M and R_N, respectively). Unfortunately, though, the lower the values of R_m and R_n, the more current they will carry, which will increase the effect of any junction resistances present where R_m and R_n connect to the ends of R_a and R_x. As you can see, high instrument accuracy demands that all error-producing factors be taken into account, and often the best that can be achieved is a compromise minimizing two or more different kinds of errors.

- REVIEW:

- Bridge circuits rely on sensitive null-voltage meters to compare two voltages for equality.

- A Wheatstone bridge can be used to measure resistance by comparing the unknown resistor against precision resistors of known value, much like a laboratory scale measures an unknown weight by comparing it against known standard weights.

- A Kelvin Double bridge is a variant of the Wheatstone bridge used for measuring very low resistances. Its additional complexity over the basic Wheatstone design is necessary for avoiding errors otherwise incurred by stray resistances along the current path between the low-resistance standard and the resistance being measured.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87709

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Wattmeter design

Power in an electric circuit is the product (multiplication) of voltage and current, so any meter designed to measure power must account for both of these variables.

A special meter movement designed especially for power measurement is called the dynamometer movement, and is similar to a D'Arsonval or Weston movement in that a lightweight coil of wire is attached to the pointer mechanism. However, unlike the D'Arsonval or Weston movement, another (stationary) coil is used instead of a permanent magnet to provide the magnetic field for the moving coil to react against. The moving coil is generally energized by the voltage in the circuit, while the stationary coil is generally energized by the current in the circuit. A dynamometer movement connected in a circuit looks something like this:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00181.png]

The top (horizontal) coil of wire measures load current while the bottom (vertical) coil measures load voltage. Just like the lightweight moving coils of voltmeter movements, the (moving) voltage coil of a dynamometer is typically connected in series with a range resistor so that full load voltage is not applied to it. Likewise, the (stationary) current coil of a dynamometer may have precision shunt resistors to divide the load current around it. With custom-built dynamometer movements, shunt resistors are less likely to be needed because the stationary coil can be constructed with as heavy of wire as needed without impacting meter response, unlike the moving coil which must be constructed of lightweight wire for minimum inertia.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00182.png]

- REVIEW:

- Wattmeters are often designed around dynamometer meter movements, which employ both voltage and current coils to move a needle.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid877010

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Creating custom calibration resistances (part 1 of 3)

Often in the course of designing and building electrical meter circuits, it is necessary to have precise resistances to obtain the desired range(s). More often than not, the resistance values required cannot be found in any manufactured resistor unit and therefore must be built by you.

One solution to this dilemma is to make your own resistor out of a length of special high-resistance wire. Usually, a small "bobbin" is used as a form for the resulting wire coil, and the coil is wound in such a way as to eliminate any electromagnetic effects: the desired wire length is folded in half, and the looped wire wound around the bobbin so that current through the wire winds clockwise around the bobbin for half the wire's length, then counter-clockwise for the other half. This is known as a bifilar winding. Any magnetic fields generated by the current are thus canceled, and external magnetic fields cannot induce any voltage in the resistance wire coil:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00413.png]

As you might imagine, this can be a labor-intensive process, especially if more than one resistor must be built! Another, easier solution to the dilemma of a custom resistance is to connect multiple fixed-value resistors together in series-parallel fashion to obtain the desired value of resistance. This solution, although potentially time-intensive in choosing the best resistor values for making the first resistance, can be duplicated much faster for creating multiple custom resistances of the same value:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00414.png]

A disadvantage of either technique, though, is the fact that both result in a fixed resistance value. In a perfect world where meter movements never lose magnetic strength of their permanent magnets, where temperature and time have no effect on component resistances, and where wire connections maintain zero resistance forever, fixed-value resistors work quite well for establishing the ranges of precision instruments. However, in the real world, it is advantageous to have the ability to calibrate, or adjust, the instrument in the future.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid877011

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Creating custom calibration resistances (part 2 of 3)

It makes sense, then, to use potentiometers (connected as rheostats, usually) as variable resistances for range resistors. The potentiometer may be mounted inside the instrument case so that only a service technician has access to change its value, and the shaft may be locked in place with thread-fastening compound (ordinary nail polish works well for this!) so that it will not move if subjected to vibration.

However, most potentiometers provide too large a resistance span over their mechanically-short movement range to allow for precise adjustment. Suppose you desired a resistance of 8.335 kΩ +/- 1 Ω, and wanted to use a 10 kΩ potentiometer (rheostat) to obtain it. A precision of 1 Ω out of a span of 10 kΩ is 1 part in 10,000, or 1/100 of a percent! Even with a 10-turn potentiometer, it will be very difficult to adjust it to any value this finely. Such a feat would be nearly impossible using a standard 3/4 turn potentiometer. So how can we get the resistance value we need and still have room for adjustment?

The solution to this problem is to use a potentiometer as part of a larger resistance network which will create a limited adjustment range. Observe the following example:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00415.png]

Here, the 1 kΩ potentiometer, connected as a rheostat, provides by itself a 1 kΩ span (a range of 0 Ω to 1 kΩ). Connected in series with an 8 kΩ resistor, this offsets the total resistance by 8,000 Ω, giving an adjustable range of 8 kΩ to 9 kΩ. Now, a precision of +/- 1 Ω represents 1 part in 1000, or 1/10 of a percent of potentiometer shaft motion. This is ten times better, in terms of adjustment sensitivity, than what we had using a 10 kΩ potentiometer.

If we desire to make our adjustment capability even more precise -- so we can set the resistance at 8.335 kΩ with even greater precision -- we may reduce the span of the potentiometer by connecting a fixed-value resistor in parallel with it:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00416.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid877011

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Creating custom calibration resistances (part 3 of 3)

Now, the calibration span of the resistor network is only 500 Ω, from 8 kΩ to 8.5 kΩ. This makes a precision of +/- 1 Ω equal to 1 part in 500, or 0.2 percent. The adjustment is now half as sensitive as it was before the addition of the parallel resistor, facilitating much easier calibration to the target value. The adjustment will not be linear, unfortunately (halfway on the potentiometer's shaft position will not result in 8.25 kΩ total resistance, but rather 8.333 kΩ). Still, it is an improvement in terms of sensitivity, and it is a practical solution to our problem of building an adjustable resistance for a precision instrument!

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid877011
