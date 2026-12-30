<!-- membrick-skill-reference -->
# 12. Physics of conductors and insulators (2 of 2)

## Lessons in Electric Circuits, Volume I (DC) > 12. Physics of conductors and insulators > Specific resistance (part 1 of 3)

Conductor ampacity rating is a crude assessment of resistance based on the potential for current to create a fire hazard. However, we may come across situations where the voltage drop created by wire resistance in a circuit poses concerns other than fire avoidance. For instance, we may be designing a circuit where voltage across a component is critical, and must not fall below a certain limit. If this is the case, the voltage drops resulting from wire resistance may cause an engineering problem while being well within safe (fire) limits of ampacity:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00287.png]

If the load in the above circuit will not tolerate less than 220 volts, given a source voltage of 230 volts, then we'd better be sure that the wiring doesn't drop more than 10 volts along the way. Counting both the supply and return conductors of this circuit, this leaves a maximum tolerable drop of 5 volts along the length of each wire. Using Ohm's Law (R=E/I), we can determine the maximum allowable resistance for each piece of wire:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10220.png]

We know that the wire length is 2300 feet for each piece of wire, but how do we determine the amount of resistance for a specific size and length of wire? To do that, we need another formula:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10221.png]

This formula relates the resistance of a conductor with its specific resistance (the Greek letter "rho" (ρ), which looks similar to a lower-case letter "p"), its length ("l"), and its cross-sectional area ("A"). Notice that with the length variable on the top of the fraction, the resistance value increases as the length increases (analogy: it is more difficult to force liquid through a long pipe than a short one), and decreases as cross-sectional area increases (analogy: liquid flows easier through a fat pipe than through a skinny one). Specific resistance is a constant for the type of conductor material being calculated.

The specific resistances of several conductive materials can be found in the following table. We find copper near the bottom of the table, second only to silver in having low specific resistance (good conductivity):

Specific resistance table: below

Specific resistance at 20^o C:

Material | Element/Alloy | (ohm-cmil/ft) | (ohm-cm·10^-6)

Nichrome | Alloy | 675 | 112.2

Nichrome V | Alloy | 650 | 108.1

Manganin | Alloy | 290 | 48.21

Constantan | Alloy | 272.97 | 45.38

Steel* | Alloy | 100 | 16.62

Platinum | Element | 63.16 | 10.5

Iron | Element | 57.81 | 9.61

Nickel | Element | 41.69 | 6.93

Zinc | Element | 35.49 | 5.90

Molybdenum | Element | 32.12 | 5.34

Tungsten | Element | 31.76 | 5.28

Aluminum | Element | 15.94 | 2.650

Gold | Element | 13.32 | 2.214

Copper | Element | 10.09 | 1.678

Silver | Element | 9.546 | 1.587

* = Steel alloy at 99.5% iron, 0.5% carbon

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_12.html#xtocid88064

## Lessons in Electric Circuits, Volume I (DC) > 12. Physics of conductors and insulators > Specific resistance (part 2 of 3)

Notice that the figures for specific resistance in the above table are given in the very strange unit of "ohms-cmil/ft" (Ω-cmil/ft), This unit indicates what units we are expected to use in the resistance formula (R=ρl/A). In this case, these figures for specific resistance are intended to be used when length is measured in feet and cross-sectional area is measured in circular mils.

The metric unit for specific resistance is the ohm-meter (Ω-m), or ohm-centimeter (Ω-cm), with 1.66243 x 10^-9 Ω-meters per Ω-cmil/ft (1.66243 x 10^-7 Ω-cm per Ω-cmil/ft). In the Ω-cm column of the table, the figures are actually scaled as µΩ-cm due to their very small magnitudes. For example, iron is listed as 9.61 µΩ-cm, which could be represented as 9.61 x 10^-6 Ω-cm.

When using the unit of Ω-meter for specific resistance in the R=ρl/A formula, the length needs to be in meters and the area in square meters. When using the unit of Ω-centimeter (Ω-cm) in the same formula, the length needs to be in centimeters and the area in square centimeters.

All these units for specific resistance are valid for any material (Ω-cmil/ft, Ω-m, or Ω-cm). One might prefer to use Ω-cmil/ft, however, when dealing with round wire where the cross-sectional area is already known in circular mils. Conversely, when dealing with odd-shaped busbar or custom busbar cut out of metal stock, where only the linear dimensions of length, width, and height are known, the specific resistance units of Ω-meter or Ω-cm may be more appropriate.

Going back to our example circuit, we were looking for wire that had 0.2 Ω or less of resistance over a length of 2300 feet. Assuming that we're going to use copper wire (the most common type of electrical wire manufactured), we can set up our formula as such:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10222.png]

Algebraically solving for A, we get a value of 116,035 circular mils. Referencing our solid wire size table, we find that "double-ought" (2/0) wire with 133,100 cmils is adequate, whereas the next lower size, "single-ought" (1/0), at 105,500 cmils is too small. Bear in mind that our circuit current is a modest 25 amps. According to our ampacity table for copper wire in free air, 14 gauge wire would have sufficed (as far as not starting a fire is concerned). However, from the standpoint of voltage drop, 14 gauge wire would have been very unacceptable.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_12.html#xtocid88064

## Lessons in Electric Circuits, Volume I (DC) > 12. Physics of conductors and insulators > Specific resistance (part 3 of 3)

Just for fun, let's see what 14 gauge wire would have done to our power circuit's performance. Looking at our wire size table, we find that 14 gauge wire has a cross-sectional area of 4,107 circular mils. If we're still using copper as a wire material (a good choice, unless we're really rich and can afford 4600 feet of 14 gauge silver wire!), then our specific resistance will still be 10.09 Ω-cmil/ft:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10223.png]

Remember that this is 5.651 Ω per 2300 feet of 14-gauge copper wire, and that we have two runs of 2300 feet in the entire circuit, so each wire piece in the circuit has 5.651 Ω of resistance:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00288.png]

Our total circuit wire resistance is 2 times 5.651, or 11.301 Ω. Unfortunately, this is far too much resistance to allow 25 amps of current with a source voltage of 230 volts. Even if our load resistance was 0 Ω, our wiring resistance of 11.301 Ω would restrict the circuit current to a mere 20.352 amps! As you can see, a "small" amount of wire resistance can make a big difference in circuit performance, especially in power circuits where the currents are much higher than typically encountered in electronic circuits.

Let's do an example resistance problem for a piece of custom-cut busbar. Suppose we have a piece of solid aluminum bar, 4 centimeters wide by 3 centimeters tall by 125 centimeters long, and we wish to figure the end-to-end resistance along the long dimension (125 cm). First, we would need to determine the cross-sectional area of the bar:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10224.png]

We also need to know the specific resistance of aluminum, in the unit proper for this application (Ω-cm). From our table of specific resistances, we see that this is 2.65 x 10^-6 Ω-cm. Setting up our R=ρl/A formula, we have:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10225.png]

As you can see, the sheer thickness of a busbar makes for very low resistances compared to that of standard wire sizes, even when using a material with a greater specific resistance.

The procedure for determining busbar resistance is not fundamentally different than for determining round wire resistance. We just need to make sure that cross-sectional area is calculated properly and that all the units correspond to each other as they should.

- REVIEW:

- Conductor resistance increases with increased length and decreases with increased cross-sectional area, all other factors being equal.

- Specific Resistance ("ρ") is a property of any conductive material, a figure used to determine the end-to-end resistance of a conductor given length and area in this formula: R = ρl/A

- Specific resistance for materials are given in units of Ω-cmil/ft or Ω-meters (metric). Conversion factor between these two units is 1.66243 x 10^-9 Ω-meters per Ω-cmil/ft, or 1.66243 x 10^-7 Ω-cm per Ω-cmil/ft.

- If wiring voltage drop in a circuit is critical, exact resistance calculations for the wires must be made before wire size is chosen.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_12.html#xtocid88064

## Lessons in Electric Circuits, Volume I (DC) > 12. Physics of conductors and insulators > Temperature coefficient of resistance (part 1 of 2)

You might have noticed on the table for specific resistances that all figures were specified at a temperature of 20^o Celsius. If you suspected that this meant specific resistance of a material may change with temperature, you were right!

Resistance values for conductors at any temperature other than the standard temperature (usually specified at 20 Celsius) on the specific resistance table must be determined through yet another formula:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10226.png]

The "alpha" (α) constant is known as the temperature coefficient of resistance, and symbolizes the resistance change factor per degree of temperature change. Just as all materials have a certain specific resistance (at 20^o C), they also change resistance according to temperature by certain amounts. For pure metals, this coefficient is a positive number, meaning that resistance increases with increasing temperature. For the elements carbon, silicon, and germanium, this coefficient is a negative number, meaning that resistance decreases with increasing temperature. For some metal alloys, the temperature coefficient of resistance is very close to zero, meaning that the resistance hardly changes at all with variations in temperature (a good property if you want to build a precision resistor out of metal wire!). The following table gives the temperature coefficients of resistance for several common metals, both pure and alloy:

Temperature coefficient table: below

Temperature coefficient (α) per degree C:

Material | Element/Alloy | Temp. coefficient

Nickel | Element | 0.005866

Iron | Element | 0.005671

Molybdenum | Element | 0.004579

Tungsten | Element | 0.004403

Aluminum | Element | 0.004308

Copper | Element | 0.004041

Silver | Element | 0.003819

Platinum | Element | 0.003729

Gold | Element | 0.003715

Zinc | Element | 0.003847

Steel* | Alloy | 0.003

Nichrome | Alloy | 0.00017

Nichrome V | Alloy | 0.00013

Manganin | Alloy | 0.000015

Constantan | Alloy | ±0.000074

* = S teel alloy at 99.5% iron, 0.5% carbon

Let's take a look at an example circuit to see how temperature can affect wire resistance, and consequently circuit performance:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00289.png]

This circuit has a total wire resistance (wire 1 + wire 2) of 30 Ω at standard temperature. Setting up a table of voltage, current, and resistance values we get:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10227.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_12.html#xtocid88065

## Lessons in Electric Circuits, Volume I (DC) > 12. Physics of conductors and insulators > Temperature coefficient of resistance (part 2 of 2)

At 20^o Celsius, we get 12.5 volts across the load and a total of 1.5 volts (0.75 + 0.75) dropped across the wire resistance. If the temperature were to rise to 35^o Celsius, we could easily determine the change of resistance for each piece of wire. Assuming the use of copper wire (α = 0.004041) we get:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10228.png]

Recalculating our circuit values, we see what changes this increase in temperature will bring:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10229.png]

As you can see, voltage across the load went down (from 12.5 volts to 12.42 volts) and voltage drop across the wires went up (from 0.75 volts to 0.79 volts) as a result of the temperature increasing. Though the changes may seem small, they can be significant for power lines stretching miles between power plants and substations, substations and loads. In fact, power utility companies often have to take line resistance changes resulting from seasonal temperature variations into account when calculating allowable system loading.

- REVIEW:

- Most conductive materials change specific resistance with changes in temperature. This is why figures of specific resistance are always specified at a standard temperature (usually 20^o or 25^o Celsius).

- The resistance-change factor per degree Celsius of temperature change is called the temperature coefficient of resistance. This factor is represented by the Greek lower-case letter "alpha" (α).

- A positive coefficient for a material means that its resistance increases with an increase in temperature. Pure metals typically have positive temperature coefficients of resistance. Coefficients approaching zero can be obtained by alloying certain metals.

- A negative coefficient for a material means that its resistance decreases with an increase in temperature. Semiconductor materials (carbon, silicon, germanium) typically have negative temperature coefficients of resistance.

- The formula used to determine the resistance of a conductor at some temperature other than what is specified in a resistance table is as follows:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/10226.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_12.html#xtocid88065

## Lessons in Electric Circuits, Volume I (DC) > 12. Physics of conductors and insulators > Superconductivity (part 1 of 3)

Conductors lose all of their electrical resistance when cooled to super-low temperatures (near absolute zero, about -273^o Celsius). It must be understood that superconductivity is not merely an extrapolation of most conductors' tendency to gradually lose resistance with decreasing temperature; rather, it is a sudden, quantum leap in resistivity from finite to nothing. A superconducting material has absolutely zero electrical resistance, not just some small amount.

Superconductivity was first discovered by H. Kamerlingh Onnes at the University of Leiden, Netherlands in 1911. Just three years earlier, in 1908, Onnes had developed a method of liquefying helium gas, which provided a medium with which to supercool experimental objects to just a few degrees above absolute zero. Deciding to investigate changes in electrical resistance of mercury when cooled to this low of a temperature, he discovered that its resistance dropped to nothing just below the boiling point of helium.

There is some debate over exactly how and why superconducting materials superconduct. One theory holds that electrons group together and travel in pairs (called Cooper pairs) within a superconductor rather than travel independently, and that has something to do with their frictionless flow. Interestingly enough, another phenomenon of super-cold temperatures, superfluidity, happens with certain liquids (especially liquid helium), resulting in frictionless flow of molecules.

Superconductivity promises extraordinary capabilities for electric circuits. If conductor resistance could be eliminated entirely, there would be no power losses or inefficiencies in electric power systems due to stray resistances. Electric motors could be made almost perfectly (100%) efficient. Components such as capacitors and inductors, whose ideal characteristics are normally spoiled by inherent wire resistances, could be made ideal in a practical sense. Already, some practical superconducting conductors, motors, and capacitors have been developed, but their use at this present time is limited due to the practical problems intrinsic to maintaining super-cold temperatures.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_12.html#xtocid88066

## Lessons in Electric Circuits, Volume I (DC) > 12. Physics of conductors and insulators > Superconductivity (part 2 of 3)

The threshold temperature for a superconductor to switch from normal conduction to superconductivity is called the transition temperature. Transition temperatures for "classic" superconductors are in the cryogenic range (near absolute zero), but much progress has been made in developing "high-temperature" superconductors which superconduct at warmer temperatures. One type is a ceramic mixture of yttrium, barium, copper, and oxygen which transitions at a relatively balmy -160^o Celsius. Ideally, a superconductor should be able to operate within the range of ambient temperatures, or at least within the range of inexpensive refrigeration equipment.

The critical temperatures for a few common substances are shown here in this table. Temperatures are given in kelvins, which has the same incremental span as degrees Celsius (an increase or decrease of 1 kelvin is the same amount of temperature change as 1^o Celsius), only offset so that 0 K is absolute zero. This way, we don't have to deal with a lot of negative figures.

Critical temperature, superconductors below

Critical temperatures given in Kelvins

Material | Element or Alloy | Critical temperature(K)

Aluminum | Element | 1.20

Cadmium | Element | 0.56

Lead | Element | 7.2

Mercury | Element | 4.16

Niobium | Element | 8.70

Thorium | Element | 1.37

Tin | Element | 3.72

Titanium | Element | 0.39

Uranium | ELement | 1.0

Zinc | Element | 0.91

Niobium/Tin | Alloy | 18.1

Cupric sulphide | Compound | 1.6

Superconducting materials also interact in interesting ways with magnetic fields. While in the superconducting state, a superconducting material will tend to exclude all magnetic fields, a phenomenon known as the Meissner effect. However, if the magnetic field strength intensifies beyond a critical level, the superconducting material will be rendered non-superconductive. In other words, superconducting materials will lose their superconductivity (no matter how cold you make them) if exposed to too strong of a magnetic field. In fact, the presence of any magnetic field tends to lower the critical temperature of any superconducting material: the more magnetic field present, the colder you have to make the material before it will superconduct.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_12.html#xtocid88066

## Lessons in Electric Circuits, Volume I (DC) > 12. Physics of conductors and insulators > Superconductivity (part 3 of 3)

This is another practical limitation to superconductors in circuit design, since electric current through any conductor produces a magnetic field. Even though a superconducting wire would have zero resistance to oppose current, there will still be a limit of how much current could practically go through that wire due to its critical magnetic field limit.

There are already a few industrial applications of superconductors, especially since the recent (1987) advent of the yttrium-barium-copper-oxygen ceramic, which only requires liquid nitrogen to cool, as opposed to liquid helium. It is even possible to order superconductivity kits from educational suppliers which can be operated in high school labs (liquid nitrogen not included). Typically, these kits exhibit superconductivity by the Meissner effect, suspending a tiny magnet in mid-air over a superconducting disk cooled by a bath of liquid nitrogen.

The zero resistance offered by superconducting circuits leads to unique consequences. In a superconducting short-circuit, it is possible to maintain large currents indefinitely with zero applied voltage!

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00290.png]

Rings of superconducting material have been experimentally proven to sustain continuous current for years with no applied voltage. So far as anyone knows, there is no theoretical time limit to how long an unaided current could be sustained in a superconducting circuit. If you're thinking this appears to be a form of perpetual motion, you're correct! Contrary to popular belief, there is no law of physics prohibiting perpetual motion; rather, the prohibition stands against any machine or system generating more energy than it consumes (what would be referred to as an over-unity device). At best, all a perpetual motion machine (like the superconducting ring) would be good for is to store energy, not generate it freely!

Superconductors also offer some strange possibilities having nothing to do with Ohm's Law. One such possibility is the construction of a device called a Josephson Junction, which acts as a relay of sorts, controlling one current with another current (with no moving parts, of course). The small size and fast switching time of Josephson Junctions may lead to new computer circuit designs: an alternative to using semiconductor transistors.

- REVIEW:

- Superconductors are materials which have absolutely zero electrical resistance.

- All presently known superconductive materials need to be cooled far below ambient temperature to superconduct. The maximum temperature at which they do so is called the transition temperature.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_12.html#xtocid88066

## Lessons in Electric Circuits, Volume I (DC) > 12. Physics of conductors and insulators > Insulator breakdown voltage

The atoms in insulating materials have very tightly-bound electrons, resisting free electron flow very well. However, insulators cannot resist indefinite amounts of voltage. With enough voltage applied, any insulating material will eventually succumb to the electrical "pressure" and electron flow will occur. However, unlike the situation with conductors where current is in a linear proportion to applied voltage (given a fixed resistance), current through an insulator is quite nonlinear: for voltages below a certain threshold level, virtually no electrons will flow, but if the voltage exceeds that threshold, there will be a rush of current.

Once current is forced through an insulating material, breakdown of that material's molecular structure has occurred. After breakdown, the material may or may not behave as an insulator any more, the molecular structure having been altered by the breach. There is usually a localized "puncture" of the insulating medium where the electrons flowed during breakdown.

Thickness of an insulating material plays a role in determining its breakdown voltage, otherwise known as dielectric strength. Specific dielectric strength is sometimes listed in terms of volts per mil (1/1000 of an inch), or kilovolts per inch (the two units are equivalent), but in practice it has been found that the relationship between breakdown voltage and thickness is not exactly linear. An insulator three times as thick has a dielectric strength slightly less than 3 times as much. However, for rough estimation use, volt-per-thickness ratings are fine.

Dielectric strength: below

Dielectric strength in kilovolts per inch (kV/in):

Material* | Dielectric strength

Vacuum | 20

Air | 20 to 75

Porcelain | 40 to 200

Paraffin Wax | 200 to 300

Transformer Oil | 400

Bakelite | 300 to 550

Rubber | 450 to 700

Shellac | 900

Paper | 1250

Teflon | 1500

Glass | 2000 to 3000

Mica | 5000

* = Materials listed are specially prepared for electrical use, above.

- REVIEW:

- With a high enough applied voltage, electrons can be freed from the atoms of insulating materials, resulting in current through that material.

- The minimum voltage required to "violate" an insulator by forcing current through it is called the breakdown voltage, or dielectric strength.

- The thicker a piece of insulating material, the higher the breakdown voltage, all other factors being equal.

- Specific dielectric strength is typically rated in one of two equivalent units: volts per mil, or kilovolts per inch.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_12.html#xtocid88067

## Lessons in Electric Circuits, Volume I (DC) > 12. Physics of conductors and insulators > Data

Tables of specific resistance and temperature coefficient of resistance for elemental materials (not alloys) were derived from figures found in the 78^th edition of the CRC Handbook of Chemistry and Physics.

Table of superconductor critical temperatures derived from figures found in the 21^st volume of Collier's Encyclopedia, 1968.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_12.html#xtocid88068
