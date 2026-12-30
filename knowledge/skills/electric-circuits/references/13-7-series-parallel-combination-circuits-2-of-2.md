<!-- membrick-skill-reference -->
# 7. Series-parallel combination circuits (2 of 2)

## Lessons in Electric Circuits, Volume I (DC) > 7. Series-parallel combination circuits > Building series-parallel resistor circuits (part 3 of 4)

Although there are minor variations possible with this terminal strip circuit, the choice of connections shown in this example sequence is both electrically accurate (electrically identical to the schematic diagram) and carries the additional benefit of not burdening any one screw terminal on the strip with more than two wire ends, a good practice in any terminal strip circuit.

An example of a "variant" wire connection might be the very last wire added (step 11), which I placed between the left terminal of R_2 and the left terminal of R_3. This last wire completed the parallel connection between R_2 and R_3 in the circuit. However, I could have placed this wire instead between the left terminal of R_2 and the right terminal of R_1, since the right terminal of R_1 is already connected to the left terminal of R_3 (having been placed there in step 9) and so is electrically common with that one point. Doing this, though, would have resulted in three wires secured to the right terminal of R_1 instead of two, which is a faux pax in terminal strip etiquette. Would the circuit have worked this way? Certainly! It's just that more than two wires secured at a single terminal makes for a "messy" connection: one that is aesthetically unpleasing and may place undue stress on the screw terminal.

Another variation would be to reverse the terminal connections for resistor R_7. As shown in the last diagram, the voltage polarity across R_7 is negative on the left and positive on the right (- , +), whereas all the other resistor polarities are positive on the left and negative on the right (+ , -):

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00492.png]

While this poses no electrical problem, it might cause confusion for anyone measuring resistor voltage drops with a voltmeter, especially an analog voltmeter which will "peg" downscale when subjected to a voltage of the wrong polarity. For the sake of consistency, it might be wise to arrange all wire connections so that all resistor voltage drop polarities are the same, like this:

[Figure: https://ibiblio.org/kuphaldt/electricCircuits/DC/00493.png]

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_7.html#xtocid87614

## Lessons in Electric Circuits, Volume I (DC) > 7. Series-parallel combination circuits > Building series-parallel resistor circuits (part 4 of 4)

Though electrons do not care about such consistency in component layout, people do. This illustrates an important aspect of any engineering endeavor: the human factor. Whenever a design may be modified for easier comprehension and/or easier maintenance -- with no sacrifice of functional performance -- it should be done so.

- REVIEW:

- Circuits built on terminal strips can be difficult to lay out, but when built they are robust enough to be considered permanent, yet easy to modify.

- It is bad practice to secure more than two wire ends and/or component leads under a single terminal screw or clip on a terminal strip. Try to arrange connecting wires so as to avoid this condition.

- Whenever possible, build your circuits with clarity and ease of understanding in mind. Even though component and wiring layout is usually of little consequence in DC circuit function, it matters significantly for the sake of the person who has to modify or troubleshoot it later.

Source: Tony R. Kuphaldt and contributors, Lessons in Electric Circuits, CC BY 4.0. https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_7.html#xtocid87614
