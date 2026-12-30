<!-- membrick-skill-reference -->
# 8. DC metering circuits (2 of 3)

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Ammeter design (part 1 of 5)

A meter designed to measure electrical current is popularly called an "ammeter" because the unit of measurement is "amps."

In ammeter designs, external resistors added to extend the usable range of the movement are connected in parallel with the movement rather than in series as is the case for voltmeters. This is because we want to divide the measured current, not the measured voltage, going to the movement, and because current divider circuits are always formed by parallel resistances.

Taking the same meter movement as the voltmeter example, we can see that it would make a very limited instrument by itself, full-scale deflection occurring at only 1 mA:

As is the case with extending a meter movement's voltage-measuring ability, we would have to correspondingly re-label the movement's scale so that it read differently for an extended current range. For example, if we wanted to design an ammeter to have a full-scale range of 5 amps using the same meter movement as before (having an intrinsic full-scale range of only 1 mA), we would have to re-label the movement's scale to read 0 A on the far left and 5 A on the far right, rather than 0 mA to 1 mA as before. Whatever extended range provided by the parallel-connected resistors, we would have to represent graphically on the meter movement face.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00150.png]

Using 5 amps as an extended range for our sample movement, let's determine the amount of parallel resistance necessary to "shunt," or bypass, the majority of current so that only 1 mA will go through the movement with a total current of 5 A:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00162.png]

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10157.png]

From our given values of movement current, movement resistance, and total circuit (measured) current, we can determine the voltage across the meter movement (Ohm's Law applied to the center column, E=IR):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10158.png]

Knowing that the circuit formed by the movement and the shunt is of a parallel configuration, we know that the voltage across the movement, shunt, and test leads (total) must be the same:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10159.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87703

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Ammeter design (part 2 of 5)

We also know that the current through the shunt must be the difference between the total current (5 amps) and the current through the movement (1 mA), because branch currents add in a parallel configuration:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10160.png]

Then, using Ohm's Law (R=E/I) in the right column, we can determine the necessary shunt resistance:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10161.png]

Of course, we could have calculated the same value of just over 100 milli-ohms (100 mΩ) for the shunt by calculating total resistance (R=E/I; 0.5 volts/5 amps = 100 mΩ exactly), then working the parallel resistance formula backwards, but the arithmetic would have been more challenging:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10162.png]

In real life, the shunt resistor of an ammeter will usually be encased within the protective metal housing of the meter unit, hidden from sight. Note the construction of the ammeter in the following photograph:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/50025.jpg]

This particular ammeter is an automotive unit manufactured by Stewart-Warner. Although the D'Arsonval meter movement itself probably has a full scale rating in the range of milliamps, the meter as a whole has a range of +/- 60 amps. The shunt resistor providing this high current range is enclosed within the metal housing of the meter. Note also with this particular meter that the needle centers at zero amps and can indicate either a "positive" current or a "negative" current. Connected to the battery charging circuit of an automobile, this meter is able to indicate a charging condition (electrons flowing from generator to battery) or a discharging condition (electrons flowing from battery to the rest of the car's loads).

As is the case with multiple-range voltmeters, ammeters can be given more than one usable range by incorporating several shunt resistors switched with a multi-pole switch:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00163.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87703

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Ammeter design (part 3 of 5)

Notice that the range resistors are connected through the switch so as to be in parallel with the meter movement, rather than in series as it was in the voltmeter design. The five-position switch makes contact with only one resistor at a time, of course. Each resistor is sized accordingly for a different full-scale range, based on the particular rating of the meter movement (1 mA, 500 Ω).

With such a meter design, each resistor value is determined by the same technique, using a known total current, movement full-scale deflection rating, and movement resistance. For an ammeter with ranges of 100 mA, 1 A, 10 A, and 100 A, the shunt resistances would be as such:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00164.png]

Notice that these shunt resistor values are very low! 5.00005 mΩ is 5.00005 milli-ohms, or 0.00500005 ohms! To achieve these low resistances, ammeter shunt resistors often have to be custom-made from relatively large-diameter wire or solid pieces of metal.

One thing to be aware of when sizing ammeter shunt resistors is the factor of power dissipation. Unlike the voltmeter, an ammeter's range resistors have to carry large amounts of current. If those shunt resistors are not sized accordingly, they may overheat and suffer damage, or at the very least lose accuracy due to overheating. For the example meter above, the power dissipations at full-scale indication are (the double-squiggly lines represent "approximately equal to" in mathematics):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10163.png]

An 1/8 watt resistor would work just fine for R_4, a 1/2 watt resistor would suffice for R_3 and a 5 watt for R_2 (although resistors tend to maintain their long-term accuracy better if not operated near their rated power dissipation, so you might want to over-rate resistors R_2 and R_3), but precision 50 watt resistors are rare and expensive components indeed. A custom resistor made from metal stock or thick wire may have to be constructed for R_1 to meet both the requirements of low resistance and high power rating.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87703

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Ammeter design (part 4 of 5)

Sometimes, shunt resistors are used in conjunction with voltmeters of high input resistance to measure current. In these cases, the current through the voltmeter movement is small enough to be considered negligible, and the shunt resistance can be sized according to how many volts or millivolts of drop will be produced per amp of current:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00165.png]

If, for example, the shunt resistor in the above circuit were sized at precisely 1 Ω, there would be 1 volt dropped across it for every amp of current through it. The voltmeter indication could then be taken as a direct indication of current through the shunt. For measuring very small currents, higher values of shunt resistance could be used to generate more voltage drop per given unit of current, thus extending the usable range of the (volt)meter down into lower amounts of current. The use of voltmeters in conjunction with low-value shunt resistances for the measurement of current is something commonly seen in industrial applications.

The use of a shunt resistor along with a voltmeter to measure current can be a useful trick for simplifying the task of frequent current measurements in a circuit. Normally, to measure current through a circuit with an ammeter, the circuit would have to be broken (interrupted) and the ammeter inserted between the separated wire ends, like this:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00166.png]

If we have a circuit where current needs to be measured often, or we would just like to make the process of current measurement more convenient, a shunt resistor could be placed between those points and left there permanently, current readings taken with a voltmeter as needed without interrupting continuity in the circuit:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00167.png]

Of course, care must be taken in sizing the shunt resistor low enough so that it doesn't adversely affect the circuit's normal operation, but this is generally not difficult to do. This technique might also be useful in computer circuit analysis, where we might want to have the computer display current through a circuit in terms of a voltage (with SPICE, this would allow us to avoid the idiosyncrasy of reading negative current values):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00168.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87703

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Ammeter design (part 5 of 5)

```
shunt resistor example circuit
v1 1 0  
rshunt 1 2 1    
rload 2 0 15k   
.dc v1 12 12 1  
.print dc v(1,2)
.end    
```

```
v1            v(1,2)          
1.200E+01     7.999E-04
```

We would interpret the voltage reading across the shunt resistor (between circuit nodes 1 and 2 in the SPICE simulation) directly as amps, with 7.999E-04 being 0.7999 mA, or 799.9 µA. Ideally, 12 volts applied directly across 15 kΩ would give us exactly 0.8 mA, but the resistance of the shunt lessens that current just a tiny bit (as it would in real life). However, such a tiny error is generally well within acceptable limits of accuracy for either a simulation or a real circuit, and so shunt resistors can be used in all but the most demanding applications for accurate current measurement.

- REVIEW:

- Ammeter ranges are created by adding parallel "shunt" resistors to the movement circuit, providing a precise current division.

- Shunt resistors may have high power dissipations, so be careful when choosing parts for such meters!

- Shunt resistors can be used in conjunction with high-resistance voltmeters as well as low-resistance ammeter movements, producing accurate voltage drops for given amounts of current. Shunt resistors should be selected for as low a resistance value as possible to minimize their impact upon the circuit under test.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87703

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Ammeter impact on measured circuit (part 1 of 3)

Just like voltmeters, ammeters tend to influence the amount of current in the circuits they're connected to. However, unlike the ideal voltmeter, the ideal ammeter has zero internal resistance, so as to drop as little voltage as possible as electrons flow through it. Note that this ideal resistance value is exactly opposite as that of a voltmeter. With voltmeters, we want as little current to be drawn as possible from the circuit under test. With ammeters, we want as little voltage to be dropped as possible while conducting current.

Here is an extreme example of an ammeter's effect upon a circuit:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00169.png]

With the ammeter disconnected from this circuit, the current through the 3 Ω resistor would be 666.7 mA, and the current through the 1.5 Ω resistor would be 1.33 amps. If the ammeter had an internal resistance of 1/2 Ω, and it were inserted into one of the branches of this circuit, though, its resistance would seriously affect the measured branch current:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00170.png]

Having effectively increased the left branch resistance from 3 Ω to 3.5 Ω, the ammeter will read 571.43 mA instead of 666.7 mA. Placing the same ammeter in the right branch would affect the current to an even greater extent:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00171.png]

Now the right branch current is 1 amp instead of 1.333 amps, due to the increase in resistance created by the addition of the ammeter into the current path.

When using standard ammeters that connect in series with the circuit being measured, it might not be practical or possible to redesign the meter for a lower input (lead-to-lead) resistance. However, if we were selecting a value of shunt resistor to place in the circuit for a current measurement based on voltage drop, and we had our choice of a wide range of resistances, it would be best to choose the lowest practical resistance for the application. Any more resistance than necessary and the shunt may impact the circuit adversely by adding excessive resistance in the current path.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87704

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Ammeter impact on measured circuit (part 2 of 3)

One ingenious way to reduce the impact that a current-measuring device has on a circuit is to use the circuit wire as part of the ammeter movement itself. All current-carrying wires produce a magnetic field, the strength of which is in direct proportion to the strength of the current. By building an instrument that measures the strength of that magnetic field, a no-contact ammeter can be produced. Such a meter is able to measure the current through a conductor without even having to make physical contact with the circuit, much less break continuity or insert additional resistance.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00172.png]

Ammeters of this design are made, and are called "clamp-on" meters because they have "jaws" which can be opened and then secured around a circuit wire. Clamp-on ammeters make for quick and safe current measurements, especially on high-power industrial circuits. Because the circuit under test has had no additional resistance inserted into it by a clamp-on meter, there is no error induced in taking a current measurement.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00173.png]

The actual movement mechanism of a clamp-on ammeter is much the same as for an iron-vane instrument, except that there is no internal wire coil to generate the magnetic field. More modern designs of clamp-on ammeters utilize a small magnetic field detector device called a Hall-effect sensor to accurately determine field strength. Some clamp-on meters contain electronic amplifier circuitry to generate a small voltage proportional to the current in the wire between the jaws, that small voltage connected to a voltmeter for convenient readout by a technician. Thus, a clamp-on unit can be an accessory device to a voltmeter, for current measurement.

A less accurate type of magnetic-field-sensing ammeter than the clamp-on style is shown in the following photograph:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/50024.jpg]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87704

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Ammeter impact on measured circuit (part 3 of 3)

The operating principle for this ammeter is identical to the clamp-on style of meter: the circular magnetic field surrounding a current-carrying conductor deflects the meter's needle, producing an indication on the scale. Note how there are two current scales on this particular meter: +/- 75 amps and +/- 400 amps. These two measurement scales correspond to the two sets of notches on the back of the meter. Depending on which set of notches the current-carrying conductor is laid in, a given strength of magnetic field will have a different amount of effect on the needle. In effect, the two different positions of the conductor relative to the movement act as two different range resistors in a direct-connection style of ammeter.

- REVIEW:

- An ideal ammeter has zero resistance.

- A "clamp-on" ammeter measures current through a wire by measuring the strength of the magnetic field around it rather than by becoming part of the circuit, making it an ideal ammeter.

- Clamp-on meters make for quick and safe current measurements, because there is no conductive contact between the meter and the circuit.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87704

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Ohmmeter design (part 1 of 3)

Though mechanical ohmmeter (resistance meter) designs are rarely used today, having largely been superseded by digital instruments, their operation is nonetheless intriguing and worthy of study.

The purpose of an ohmmeter, of course, is to measure the resistance placed between its leads. This resistance reading is indicated through a mechanical meter movement which operates on electric current. The ohmmeter must then have an internal source of voltage to create the necessary current to operate the movement, and also have appropriate ranging resistors to allow just the right amount of current through the movement at any given resistance.

Starting with a simple movement and battery circuit, let's see how it would function as an ohmmeter:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00174.png]

When there is infinite resistance (no continuity between test leads), there is zero current through the meter movement, and the needle points toward the far left of the scale. In this regard, the ohmmeter indication is "backwards" because maximum indication (infinity) is on the left of the scale, while voltage and current meters have zero at the left of their scales.

If the test leads of this ohmmeter are directly shorted together (measuring zero Ω), the meter movement will have a maximum amount of current through it, limited only by the battery voltage and the movement's internal resistance:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00175.png]

With 9 volts of battery potential and only 500 Ω of movement resistance, our circuit current will be 18 mA, which is far beyond the full-scale rating of the movement. Such an excess of current will likely damage the meter.

Not only that, but having such a condition limits the usefulness of the device. If full left-of-scale on the meter face represents an infinite amount of resistance, then full right-of-scale should represent zero. Currently, our design "pegs" the meter movement hard to the right when zero resistance is attached between the leads. We need a way to make it so that the movement just registers full-scale when the test leads are shorted together. This is accomplished by adding a series resistance to the meter's circuit:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00176.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87705

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Ohmmeter design (part 2 of 3)

To determine the proper value for R, we calculate the total circuit resistance needed to limit current to 1 mA (full-scale deflection on the movement) with 9 volts of potential from the battery, then subtract the movement's internal resistance from that figure:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10164.png]

Now that the right value for R has been calculated, we're still left with a problem of meter range. On the left side of the scale we have "infinity" and on the right side we have zero. Besides being "backwards" from the scales of voltmeters and ammeters, this scale is strange because it goes from nothing to everything, rather than from nothing to a finite value (such as 10 volts, 1 amp, etc.). One might pause to wonder, "what does middle-of-scale represent? What figure lies exactly between zero and infinity?" Infinity is more than just a very big amount: it is an incalculable quantity, larger than any definite number ever could be. If half-scale indication on any other type of meter represents 1/2 of the full-scale range value, then what is half of infinity on an ohmmeter scale?

The answer to this paradox is a nonlinear scale. Simply put, the scale of an ohmmeter does not smoothly progress from zero to infinity as the needle sweeps from right to left. Rather, the scale starts out "expanded" at the right-hand side, with the successive resistance values growing closer and closer to each other toward the left side of the scale:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00177.png]

Infinity cannot be approached in a linear (even) fashion, because the scale would never get there! With a nonlinear scale, the amount of resistance spanned for any given distance on the scale increases as the scale progresses toward infinity, making infinity an attainable goal.

We still have a question of range for our ohmmeter, though. What value of resistance between the test leads will cause exactly 1/2 scale deflection of the needle? If we know that the movement has a full-scale rating of 1 mA, then 0.5 mA (500 µA) must be the value needed for half-scale deflection. Following our design with the 9 volt battery as a source we get:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10165.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87705

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Ohmmeter design (part 3 of 3)

With an internal movement resistance of 500 Ω and a series range resistor of 8.5 kΩ, this leaves 9 kΩ for an external (lead-to-lead) test resistance at 1/2 scale. In other words, the test resistance giving 1/2 scale deflection in an ohmmeter is equal in value to the (internal) series total resistance of the meter circuit.

Using Ohm's Law a few more times, we can determine the test resistance value for 1/4 and 3/4 scale deflection as well:

1/4 scale deflection (0.25 mA of meter current):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10166.png]

3/4 scale deflection (0.75 mA of meter current):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10167.png]

So, the scale for this ohmmeter looks something like this:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00178.png]

One major problem with this design is its reliance upon a stable battery voltage for accurate resistance reading. If the battery voltage decreases (as all chemical batteries do with age and use), the ohmmeter scale will lose accuracy. With the series range resistor at a constant value of 8.5 kΩ and the battery voltage decreasing, the meter will no longer deflect full-scale to the right when the test leads are shorted together (0 Ω). Likewise, a test resistance of 9 kΩ will fail to deflect the needle to exactly 1/2 scale with a lesser battery voltage.

There are design techniques used to compensate for varying battery voltage, but they do not completely take care of the problem and are to be considered approximations at best. For this reason, and for the fact of the nonlinear scale, this type of ohmmeter is never considered to be a precision instrument.

One final caveat needs to be mentioned with regard to ohmmeters: they only function correctly when measuring resistance that is not being powered by a voltage or current source. In other words, you cannot measure resistance with an ohmmeter on a "live" circuit! The reason for this is simple: the ohmmeter's accurate indication depends on the only source of voltage being its internal battery. The presence of any voltage across the component to be measured will interfere with the ohmmeter's operation. If the voltage is large enough, it may even damage the ohmmeter.

- REVIEW:

- Ohmmeters contain internal sources of voltage to supply power in taking resistance measurements.

- An analog ohmmeter scale is "backwards" from that of a voltmeter or ammeter, the movement needle reading zero resistance at full-scale and infinite resistance at rest.

- Analog ohmmeters also have nonlinear scales, "expanded" at the low end of the scale and "compressed" at the high end to be able to span from zero to infinite resistance.

- Analog ohmmeters are not precision instruments.

- Ohmmeters should never be connected to an energized circuit (that is, a circuit with its own source of voltage). Any voltage applied to the test leads of an ohmmeter will invalidate its reading.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87705

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > High voltage ohmmeters (part 1 of 4)

Most ohmmeters of the design shown in the previous section utilize a battery of relatively low voltage, usually nine volts or less. This is perfectly adequate for measuring resistances under several mega-ohms (MΩ), but when extremely high resistances need to be measured, a 9 volt battery is insufficient for generating enough current to actuate an electromechanical meter movement.

Also, as discussed in an earlier chapter, resistance is not always a stable (linear) quantity. This is especially true of non-metals. Recall the graph of current over voltage for a small air gap (less than an inch):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00048.png]

While this is an extreme example of nonlinear conduction, other substances exhibit similar insulating/conducting properties when exposed to high voltages. Obviously, an ohmmeter using a low-voltage battery as a source of power cannot measure resistance at the ionization potential of a gas, or at the breakdown voltage of an insulator. If such resistance values need to be measured, nothing but a high-voltage ohmmeter will suffice.

The most direct method of high-voltage resistance measurement involves simply substituting a higher voltage battery in the same basic design of ohmmeter investigated earlier:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00371.png]

Knowing, however, that the resistance of some materials tends to change with applied voltage, it would be advantageous to be able to adjust the voltage of this ohmmeter to obtain resistance measurements under different conditions:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00372.png]

Unfortunately, this would create a calibration problem for the meter. If the meter movement deflects full-scale with a certain amount of current through it, the full-scale range of the meter in ohms would change as the source voltage changed. Imagine connecting a stable resistance across the test leads of this ohmmeter while varying the source voltage: as the voltage is increased, there will be more current through the meter movement, hence a greater amount of deflection. What we really need is a meter movement that will produce a consistent, stable deflection for any stable resistance value measured, regardless of the applied voltage.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87706

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > High voltage ohmmeters (part 2 of 4)

Accomplishing this design goal requires a special meter movement, one that is peculiar to megohmmeters, or meggers, as these instruments are known.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00373.png]

The numbered, rectangular blocks in the above illustration are cross-sectional representations of wire coils. These three coils all move with the needle mechanism. There is no spring mechanism to return the needle to a set position. When the movement is unpowered, the needle will randomly "float." The coils are electrically connected like this:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00374.png]

With infinite resistance between the test leads (open circuit), there will be no current through coil 1, only through coils 2 and 3. When energized, these coils try to center themselves in the gap between the two magnet poles, driving the needle fully to the right of the scale where it points to "infinity."

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00381.png]

Any current through coil 1 (through a measured resistance connected between the test leads) tends to drive the needle to the left of scale, back to zero. The internal resistor values of the meter movement are calibrated so that when the test leads are shorted together, the needle deflects exactly to the 0 Ω position.

Because any variations in battery voltage will affect the torque generated by both sets of coils (coils 2 and 3, which drive the needle to the right, and coil 1, which drives the needle to the left), those variations will have no effect of the calibration of the movement. In other words, the accuracy of this ohmmeter movement is unaffected by battery voltage: a given amount of measured resistance will produce a certain needle deflection, no matter how much or little battery voltage is present.

The only effect that a variation in voltage will have on meter indication is the degree to which the measured resistance changes with applied voltage. So, if we were to use a megger to measure the resistance of a gas-discharge lamp, it would read very high resistance (needle to the far right of the scale) for low voltages and low resistance (needle moves to the left of the scale) for high voltages. This is precisely what we expect from a good high-voltage ohmmeter: to provide accurate indication of subject resistance under different circumstances.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87706

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > High voltage ohmmeters (part 3 of 4)

For maximum safety, most meggers are equipped with hand-crank generators for producing the high DC voltage (up to 1000 volts). If the operator of the meter receives a shock from the high voltage, the condition will be self-correcting, as he or she will naturally stop cranking the generator! Sometimes a "slip clutch" is used to stabilize generator speed under different cranking conditions, so as to provide a fairly stable voltage whether it is cranked fast or slow. Multiple voltage output levels from the generator are available by the setting of a selector switch.

A simple hand-crank megger is shown in this photograph:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/50043.jpg]

Some meggers are battery-powered to provide greater precision in output voltage. For safety reasons these meggers are activated by a momentary-contact pushbutton switch, so the switch cannot be left in the "on" position and pose a significant shock hazard to the meter operator.

Real meggers are equipped with three connection terminals, labeled Line, Earth, and Guard. The schematic is quite similar to the simplified version shown earlier:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00375.png]

Resistance is measured between the Line and Earth terminals, where current will travel through coil 1. The "Guard" terminal is provided for special testing situations where one resistance must be isolated from another. Take for instance this scenario where the insulation resistance is to be tested in a two-wire cable:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00376.png]

To measure insulation resistance from a conductor to the outside of the cable, we need to connect the "Line" lead of the megger to one of the conductors and connect the "Earth" lead of the megger to a wire wrapped around the sheath of the cable:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00377.png]

In this configuration the megger should read the resistance between one conductor and the outside sheath. Or will it? If we draw a schematic diagram showing all insulation resistances as resistor symbols, what we have looks like this:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00378.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87706

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > High voltage ohmmeters (part 4 of 4)

Rather than just measure the resistance of the second conductor to the sheath (R_c2-s), what we'll actually measure is that resistance in parallel with the series combination of conductor-to-conductor resistance (R_c1-c2) and the first conductor to the sheath (R_c1-s). If we don't care about this fact, we can proceed with the test as configured. If we desire to measure only the resistance between the second conductor and the sheath (R_c2-s), then we need to use the megger's "Guard" terminal:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00379.png]

Now the circuit schematic looks like this:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00380.png]

Connecting the "Guard" terminal to the first conductor places the two conductors at almost equal potential. With little or no voltage between them, the insulation resistance is nearly infinite, and thus there will be no current between the two conductors. Consequently, the megger's resistance indication will be based exclusively on the current through the second conductor's insulation, through the cable sheath, and to the wire wrapped around, not the current leaking through the first conductor's insulation.

Meggers are field instruments: that is, they are designed to be portable and operated by a technician on the job site with as much ease as a regular ohmmeter. They are very useful for checking high-resistance "short" failures between wires caused by wet or degraded insulation. Because they utilize such high voltages, they are not as affected by stray voltages (voltages less than 1 volt produced by electrochemical reactions between conductors, or "induced" by neighboring magnetic fields) as ordinary ohmmeters.

For a more thorough test of wire insulation, another high-voltage ohmmeter commonly called a hi-pot tester is used. These specialized instruments produce voltages in excess of 1 kV, and may be used for testing the insulating effectiveness of oil, ceramic insulators, and even the integrity of other high-voltage instruments. Because they are capable of producing such high voltages, they must be operated with the utmost care, and only by trained personnel.

It should be noted that hi-pot testers and even meggers (in certain conditions) are capable of damaging wire insulation if incorrectly used. Once an insulating material has been subjected to breakdown by the application of an excessive voltage, its ability to electrically insulate will be compromised. Again, these instruments are to be used only by trained personnel.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87706

## Lessons in Electric Circuits, Volume I (DC) > 8. DC metering circuits > Multimeters (part 1 of 5)

Seeing as how a common meter movement can be made to function as a voltmeter, ammeter, or ohmmeter simply by connecting it to different external resistor networks, it should make sense that a multi-purpose meter ("multimeter") could be designed in one unit with the appropriate switch(es) and resistors.

For general purpose electronics work, the multimeter reigns supreme as the instrument of choice. No other device is able to do so much with so little an investment in parts and elegant simplicity of operation. As with most things in the world of electronics, the advent of solid-state components like transistors has revolutionized the way things are done, and multimeter design is no exception to this rule. However, in keeping with this chapter's emphasis on analog ("old-fashioned") meter technology, I'll show you a few pre-transistor meters.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/50020.jpg]

The unit shown above is typical of a handheld analog multimeter, with ranges for voltage, current, and resistance measurement. Note the many scales on the face of the meter movement for the different ranges and functions selectable by the rotary switch. The wires for connecting this instrument to a circuit (the "test leads") are plugged into the two copper jacks (socket holes) at the bottom-center of the meter face marked "- TEST +", black and red.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/50021.jpg]

This multimeter (Barnett brand) takes a slightly different design approach than the previous unit. Note how the rotary selector switch has fewer positions than the previous meter, but also how there are many more jacks into which the test leads may be plugged into. Each one of those jacks is labeled with a number indicating the respective full-scale range of the meter.

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/50022.jpg]

Lastly, here is a picture of a digital multimeter. Note that the familiar meter movement has been replaced by a blank, gray-colored display screen. When powered, numerical digits appear in that screen area, depicting the amount of voltage, current, or resistance being measured. This particular brand and model of digital meter has a rotary selector switch and four jacks into which test leads can be plugged. Two leads -- one red and one black -- are shown plugged into the meter.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html#xtocid87707
