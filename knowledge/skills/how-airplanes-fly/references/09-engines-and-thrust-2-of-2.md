<!-- membrick-skill-reference -->
# Engines and thrust (2 of 2)

## How Airplanes Fly > Engines and thrust > Power Stroke (part 2 of 2)

During the power stroke, no heat is transferred to the exhaust gases. As the volume is increased because of the piston’s motion, the pressure in the gas is decreased. In the figure, the mixture has been colored red at stage 4 and yellow at stage 5 to denote a moderate decrease in pressure. Unlike the compression stroke, the hot gas does work on the piston during the power stroke. The force on the piston is transmitted by the piston rod to the crankshaft, where the linear motion of the piston is converted to angular motion of the crankshaft. The work done on the piston is then used to turn the shaft, and the propellers, and to compress the gases in the neighboring cylinder’s compression stroke. There are thermodynamic equations which relate the pressure decrease and temperature decrease to the change in volume:

### T5 / T4 = (V4 / V5) ^ (gamma – 1)

where p is the pressure, T is the temperature, V is the volume of the mixture, and gamma is the ratio of specific heats of the mixture. The numbers indicate the two stages of the cycle. Since V4 is less than V5 and gamma is greater than 1 (1.4 for pure air), then p5 is less than p4 and T5 is less than T4. Pressure and temperature of the exhaust both decrease during the power stroke, and the final value (p5 and T5) depends only on a geometric expansion ratio (V4/V5) to some power multiplied by the initial value (p4 and T4).

Source: NASA Glenn Research Center, Beginner’s Guide to Aeronautics. https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/power-stroke/

## How Airplanes Fly > Engines and thrust > Exhaust Stroke (part 1 of 2)

Home > Beginners Guide to Aeronautics

Exhaust Stroke

This is a computer drawing of one cylinder of the Wright brothers’ 1903 aircraft engine. This engine powered the first, heavier than air, self-propelled, maneuverable, piloted aircraft; the Wright 1903 Flyer. The engine consisted of four cylinders like the one shown above, with each piston connected to a common crankshaft which turns the propellers to produce thrust.

The brothers’ design is very simple by today’s standards, so it is a good engine for students to study to learn the fundamentals of engine operation. This type of internal combustion engine is called a four-stroke engine because there are four movements (strokes) of the piston before the entire engine firing sequence is repeated. In the figure, we have colored the fuel/air intake system red, the electrical system green, and the exhaust system blue. We also represent the fuel/air mixture and the exhaust gases by small colored balls to show how these gases move through the engine. Since we will be referring to the movement of various engine parts, here is a figure showing the names of the parts:

Computer drawing of the Wright 1903 aircraft engine showing the labeled parts in a single cylinder.

Mechanical Operation

At the end of the heat rejection process, the piston is at the far left and exhaust gas has been cooled to nearly atmospheric conditions. The exhaust valve is then opened to begin the exhaust stroke. The purpose of the exhaust stroke is to clear the cylinder of the spent exhaust in preparation for another ignition cycle. The exhaust stroke begins at Stage 6 as the piston is pushed towards the combustion chamber (to the right in the figure). The intake valve is closed, the electrical contact is open, and the exhaust valve is opened by the cam pushing on the rocker arm. The exhaust gas is pushed past the valve and exits the engine. The end of the exhaust stroke produces the Stage 1 conditions, where the piston is located at the far right and is ready to begin another intake stroke after the exhaust valve is closed and the intake valve is opened.

Thermodynamics

Source: NASA Glenn Research Center, Beginner’s Guide to Aeronautics. https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/exhaust-stroke/

## How Airplanes Fly > Engines and thrust > Exhaust Stroke (part 2 of 2)

The exhaust stroke takes place at a nearly constant atmospheric pressure because the exhaust valve is open to the atmosphere throughout the stroke. There is (theoretically) no work done on the exhaust during this process. The random motion of the gas causes to exit the combustion chamber and cylinder as the volume is decreased by the piston motion. The pressure and temperature ratios are both 1.0 during the exhaust stroke.

Source: NASA Glenn Research Center, Beginner’s Guide to Aeronautics. https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/exhaust-stroke/

## How Airplanes Fly > Engines and thrust > Nozzle Design (part 1 of 3)

Home > Beginners Guide to Aeronautics

Nozzle Design

Nozzle Design Physics Summary

Ramjets, scramjets, and rockets all use nozzles to accelerate hot exhaust to produce thrust as described by Newton’s third law of motion. The amount of thrust produced by the engine depends on the mass flow rate through the engine, the exit velocity of the flow, and the pressure at the exit of the engine. The values of these three flow variables are all determined by the nozzle design.

A nozzle is a relatively simple device, just a specially shaped tube through which hot gases flow. Ramjets and rockets typically use a fixed convergent section followed by a fixed divergent section for the design of the nozzle. This nozzle configuration is called a convergent-divergent, or CD, nozzle. In a CD nozzle, the hot exhaust leaves the combustion chamber and converges down to the minimum area, or throat, of the nozzle.

The throat size is chosen to choke the flow and set the mass flow rate through the system. The flow in the throat is sonic which means the Mach number is equal to one in the throat. Downstream of the throat, the geometry diverges, and the flow is isentropically expanded to a supersonic Mach number that depends on the area ratio of the exit to the throat.

Expansion of a supersonic flow causes the static pressure and temperature to decrease from the throat to the exit, so the amount of the expansion also determines the exit pressure and temperature. The exit temperature determines the exit speed of sound, which determines the exit velocity. The exit velocity, pressure, and mass flow through the nozzle determine the amount of thrust produced by the nozzle.

Supersonic and Subsonic Flow

On this page, we derive the equations which explain and describe why a supersonic flow accelerates in the divergent section of the nozzle while a subsonic flow decelerates in a divergent duct. We begin with the conservation of mass equation:

\(\LARGE \dot{m}=\rho VA=\text{constant}\)

where mdot (\(\bf \dot{m}\)) is the mass flow rate, rho (\(\bf\rho\)) is the gas density, V is the gas velocity, and A is the cross-sectional flow area. If we differentiate this equation, we obtain:

\(\LARGE VA\text{d}\rho+\rho A\text{d}V+\rho V\text{d}A=0\)

divide by (\(\rho VA\)) to get:

\(\LARGE \frac{\text{d}\rho}{\rho}+\frac{\text{d}V}{V}+\frac{\text{d}A}{A}=0\)

Now we use the conservation of momentum equation:

Source: NASA Glenn Research Center, Beginner’s Guide to Aeronautics. https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/nozzle-design/

## How Airplanes Fly > Engines and thrust > Nozzle Design (part 2 of 3)

\(\LARGE \rho V\text{d}V=-\text{d}p\)

and an isentropic flow relation:

\(\LARGE \frac{\text{d}p}{p}=\gamma\frac{\text{d}\rho}{\rho}\)

where gam (\(\bf \gamma\)) is the ratio of specific heats. This is Equation #10 on the page which contains the derivation of the isentropic flow relations. We can use algebra on this equation to obtain:

\(\LARGE \text{d}p=\gamma\frac{p}{\rho}\text{d}\rho\)

and use the equation of state:

\(\LARGE \frac{p}{\rho}=RT\)

where R is the gas constant and T is temperature, to get:

\(\LARGE d_{p}=\gamma RT\text{d}\rho\)

the equation \(\gamma RT\) is the square of the speed of sound a:

\(\LARGE \text{d}p=a^{2}\text{d}\rho\)

Combining this equation for the change in pressure with the momentum equation we obtain:

\(\LARGE \rho V\text{d}V=-a^{2}\text{d}\rho\)

\(\LARGE \frac{V}{a^{2}}\text{d}V=-\frac{\text{d}\rho}{\rho}\)

\(\LARGE -M^{2}\frac{\text{d}V}{V}=\frac{\text{d}\rho}{\rho}\)

using the definition of the Mach number M = V / a. Now we substitute this value of (\(\frac{\text{d}\rho}{\rho}\)) into the mass flow equation to get:

\(\LARGE -(M^{2})\frac{\text{d}V}{V}+\frac{\text{d}V}{V}+\frac{\text{d}A}{A}=0\)

\(\LARGE (1-M^{2})\frac{\text{d}V}{V}=-\frac{\text{d}A}{A}\)

This equation tells us how the velocity V changes when area A changes, and the results depend on the Mach number M of the flow. If the flow is subsonic then (M < 1) and the term multiplying the velocity change is positive (1 – M^2 > 0). An increase in the area (dA > 0 ) produces a negative increase (decrease) in the velocity (dV < 0). For our CD nozzle, if the flow in the throat is subsonic, the flow downstream of the throat will decelerate and stay subsonic.

So, if the converging section is too large and does not choke the flow in the throat, the exit velocity is very slow and doesn’t produce much thrust. On the other hand, if the converging section is small enough so that the flow chokes in the throat, then a slight increase in the area causes the flow to go supersonic.

Source: NASA Glenn Research Center, Beginner’s Guide to Aeronautics. https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/nozzle-design/

## How Airplanes Fly > Engines and thrust > Nozzle Design (part 3 of 3)

For a supersonic flow (M > 1) the term multiplying velocity change is negative (1 – M^2 < 0). Then an increase in the area (dA > 0) produces an increase in the velocity (dV > 0). This effect is exactly the opposite of what happens sub-sonically. Why the big difference? Because, to conserve mass in a supersonic (compressible) flow, both the density and the velocity are changing as the area changes. For subsonic (incompressible) flows, the density remains fairly constant, so the increase in the area produces only a change in velocity. But in supersonic flows, there are two changes: the velocity and the density.

The equation:

\(\LARGE -(M^{2})\frac{\text{d}V}{V}=\frac{\text{d}\rho}{\rho}\)

tells us that for M > 1, the change in density is much greater than the change in velocity. To conserve both mass and momentum in a supersonic flow, the velocity increases, and the density decreases as the area is increased.

Source: NASA Glenn Research Center, Beginner’s Guide to Aeronautics. https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/nozzle-design/

## How Airplanes Fly > Engines and thrust > Vectored Thrust

Home > Beginners Guide to Aeronautics

Vectored Thrust

Four Forces

There are four forces that act on an aircraft in flight: lift, weight, thrust, and drag. The motion of the aircraft through the air depends on the relative size of the various forces and the orientation of the aircraft. For an aircraft in cruise, the four forces are balanced, and the aircraft moves at a constant velocity and altitude. Some modern fighter aircraft can change the angle of the thrust by using a movable nozzle. The ability to change the angle of the thrust is called thrust vectoring, or vectored thrust.

Vector Quantities

Forces are vector quantities having a magnitude and a direction. The resulting acceleration, velocity and displacement of the aircraft are also vector quantities which can be determined by Newton’s second law of motion and the rules of vector algebra. There are two component equations for the force on an aircraft. One equation gives the the net vertical force \(F_v\), and the other gives the net horizontal force \(F_h\). If we denote the thrust by the symbol T, the lift by L, the drag by D, and the weight by W, the usual force equations for an aircraft in level flight are:

\(\LARGE Vertical: L-W=F_v\)

\(\LARGE Horizontal: T-D=F_h\)

Excess Thrust

The quantity (\(T-D\)) is called the excess thrust and is related to the aircraft’s ability to accelerate. Good fighter aircraft have high excess thrust. The ability to climb and maneuver involves the vertical net force as well as the excess thrust. Since the thrust force is already a large force for fighter aircraft, designers have sought ways to bring this force into the vertical equations of motion. With new mechanical systems it is possible to deflect the engine exhaust from the nozzle and cant the thrust vector at an angle. We will call this angle c. The resulting force equations are shown on the slide:

\(\LARGE Vertical: L-W+Tsin(c)=F_v\)

\(\LARGE Horizontal: Tcos(c)-D=F_h\)

where sin and cos are the trigonometric sine and cosine functions. The thrust now appears in the vertical force equation. This allows the aircraft to climb faster than an aircraft without thrust vectoring and to execute sharper turns than an un-vectored aircraft. For moderate angles, the cos is nearly equal to one, so the aircraft still has high excess thrust. The horizontal acceleration \(a_h\) and vertical acceleration \(a_v\) of the aircraft are given by:

\(\LARGE a_v=\frac{F_v}{m}\)

\(\LARGE a_h=\frac{F_h}{m}\)

where m is the mass of the aircraft. The only serious penalty for having vectored thrust is that the nozzle is heavier than a standard nozzle.

Source: NASA Glenn Research Center, Beginner’s Guide to Aeronautics. https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/vectored-thrust/

## How Airplanes Fly > Engines and thrust > Specific Impulse (part 1 of 2)

Home > Beginners Guide to Aeronautics

Specific Impulse

Specific Impulse Summary

Thrust

Thrust is the force that moves a rocket through the air. Thrust is generated by the rocket engine through the reaction of accelerating a mass of gas. The gas is accelerated to the rear and the rocket is accelerated in the opposite direction. To accelerate the gas, we need some kind of propulsion system. We will discuss the details of various propulsion systems on some other pages. For right now, let us just think of the propulsion system as some machine that accelerates a gas.

Thrust Equation

From Newton’s second law of motion, we can define a force to be the change in momentum of an object with a change in time. Momentum is the object’s mass times the velocity. When dealing with a gas, the basic thrust equation is given as:

\(\LARGE F=\dot{m}_{e}V_{e}-\dot{m}_{0}V_{0}+A_{e}(p_{e}-p_{0})\)

Thrust F is equal to the exit mass flow rate mdot e (\(\bf \dot{m}_{e}\)) times the exit velocity V_e minus the free stream mass flow rate mdot 0 (\(\bf \dot{m}_{0}\)) times the free stream velocity V_0 plus the pressure difference across the engine p_e – p_0 times the engine area A_e.

For liquid or solid rocket engines, the propellants, fuel, and oxidizer are carried on board. There is no free stream air brought into the propulsion system, so the thrust equation simplifies to:

\(\LARGE F=\dot{m}_{e}V_{e}+A_{e}(p_{e}-p_{0})\)

where we have dropped the exit designation on the mass flow rate.

Using algebra, let us divide by mdot (\(\dot{m}\)):

\(\LARGE \frac{F}{\dot{m}}=\frac{V_{e}+A_{e}(p_{e}-p_{0})}{\dot{m}}\)

We define a new velocity called the equivalent velocity V_eq to be the velocity on the right-hand side of the above equation:

\(\LARGE V_{eq}=\frac{V_{e}+A_{e}(p_{e}-p_{0})}{\dot{m}}\)

Then the rocket thrust equation becomes:

\(\LARGE F=\dot{m}V_{eq}\)

Total Impulse

The total impulse (I) of a rocket is defined as the average thrust times the total time of firing. On the page, we show the total time as “delta t”. (Delta (\(\Delta\)) is the Greek symbol that looks like a triangle):

\(\LARGE I=F\Delta t\)

Since the thrust may change with time, we can also define an integral equation for the total impulse. Using the symbol (\(\int\)) for the integral, we have:

\(\LARGE I=\int F\text{d}t\)

Substituting the equation for thrust given above:

\(\LARGE I=\int \dot{m}V_{eq}\text{d}t\)

Source: NASA Glenn Research Center, Beginner’s Guide to Aeronautics. https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/specific-impulse/

## How Airplanes Fly > Engines and thrust > Specific Impulse (part 2 of 2)

Remember that mdot (\(\bf \dot{m}\)) is the mass flow rate; it is the amount of exhaust mass per time that comes out of the rocket. Assuming the equivalent velocity remains constant with time, we can integrate the equation to get:

\(\LARGE I=mV_{eq}\)

where m is the total mass of the propellant. We can divide this equation by the weight of the propellants to define the specific impulse. The word “specific” just means “divided by weight”. The specific impulse Isp is given by:

\(\LARGE \mathit{Isp}=\frac{V_{eq}}{g_{0}}\)

where g_0 is the gravitational acceleration constant (32.2 ft/sec^2 in English units, 9.8 m/sec^2 in metric units). Now, if we substitute for the equivalent velocity in terms of the thrust:

\(\LARGE \mathit{Isp}=\frac{F}{\dot{m}g_{0}}\)

Mathematically, the Isp is a ratio of the thrust produced to the weight flow of the propellants. A quick check of the units for Isp shows that:

\(\LARGE \mathit{Isp}=\frac{(\frac{\text{m}}{\text{sec}})}{(\frac{\text{m}}{\text{sec}^{2}})}=\text{sec}\)

Specific Impulse

Why are we interested in specific impulse? First, it gives us a quick way to determine the thrust of a rocket if we know the weight flow rate through the nozzle. Second, it is an indication of engine efficiency. Two different rocket engines have different values of specific impulse. The engine with the higher specific impulse is more efficient because it produces more thrust for the same amount of propellant. Third, it simplifies our mathematical analysis of rocket thermodynamics. The units of specific impulse are the same whether we use English units or metric units. Fourth, it gives us an easy way to “size” an engine during preliminary analysis. The result of our thermodynamic analysis is a certain value of specific impulse. The rocket weight will define the required value of thrust. Dividing the thrust required by the specific impulse will tell us how much weight flow of propellants our engine must produce. This information determines the physical size of the engine.

There is a similar efficiency parameter called the specific thrust which is used to characterize turbine engine performance.

Source: NASA Glenn Research Center, Beginner’s Guide to Aeronautics. https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/specific-impulse/
