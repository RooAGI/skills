<!-- membrick-skill-reference -->
# 19. On finding areas by integrating

## Calculus Made Easy > 19. On finding areas by integrating (part 1 of 9)

ONE use of the integral calculus is to enable us to ascertain the values of areas bounded by curves.

Let us try to get at the subject bit by bit.

[Figure: A curve from A to B with shaded area between x₁ (M) and x₂ (N), bounded by heights y₁ (at P) and y₂ (at Q). Illustrates a definite integral — the shaded region represents ∫from x₁ to x₂ of y dx, with vertical strips showing the area accumulation.]

Fig. 52.

Let A B (Fig. 52) be a curve, the equation to which is known. That is, y in this curve is some known function of x. Think of a piece of the curve from the point P to the point Q.

Let a perpendicular P M be dropped from P, and another Q N from the point Q. Then call O M = x_1 and O N = x_2, and the ordinates P M = y_1 and Q N = y_2. We have thus marked out the area P Q N M that lies beneath the piece P Q. The problem is, how can we calculate the value of this area?

[Figure: A single narrow vertical strip with a slightly curved top — one infinitesimal element y·dx of the integral from previous figure, isolating the basic building block of Riemann integration.]

The secret of solving this problem is to conceive the area as being divided up into a lot of narrow strips, each of them being of the width dx. The smaller we take dx, the more of them there will be between x_1 and x_2. Now, the whole area is clearly equal to the sum of the areas of all such strips. Our business will then be to discover an expression for the area of any one narrow strip, and to integrate it so as to add together all the strips. Now think of any one of the strips. will be like this: being bounded between two vertical sides, with a flat bottom dx, and with a slightly curved sloping top. Suppose we take its average height as being y; then, as its width is dx, its area will be y dx. And seeing that we may take the width as narrow as we please, if we only take it narrow enough its average height will be the same as the height at the middle of it. Now let us call the unknown value of the whole area S, meaning surface. The area of one strip will be simply a bit of the whole area, and may therefore be called d S. So we may write

area of 1 strip = d S = y · dx.

If then we add up all the strips, we get

total area S = ∫ d S = ∫ y dx.

So then our finding S depends on whether we can integrate y · dx for the particular case, when we know what the value of y is as a function of x.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XIX

## Calculus Made Easy > 19. On finding areas by integrating (part 2 of 9)

For instance, if you were told that for the particular curve in question y = b + a x^2, no doubt you could put that value into the expression and say: then I must find ∫(b + a x^2) dx.

That is all very well; but a little thought will show you that something more must be done. Because the area we are trying to find is not the area under the whole length of the curve, but only the area limited on the left by P M, and on the right by Q N, it follows that we must do something to define our area between those 'limits.'

This introduces us to a new notion, namely that of integrating between limits. We suppose x to vary, and for the present purpose we do not require any value of x below x_1 (that is O M ), nor any value of x above x_2 (that is O N ). When an integral is to be thus defined between two limits, we call the lower of the two values the inferior limit, and the upper value the superior limit. Any integral so limited we designate as a definite integral, by way of distinguishing it from a general integral to which no limits are assigned.

In the symbols which give instructions to integrate, the limits are marked by putting them at the top and bottom respectively of the sign of integration. Thus the instruction

∫_(x = x_1)^(x = x_2) y · dx

will be read: find the integral of y · dx between the inferior limit x_1 and the superior limit x_2.

Sometimes the thing is written more simply

∫_x_1^x_2 y · dx.

Well, but how do you find an integral between limits, when you have got these instructions?

Look again at Fig. 52 (p. 204). Suppose we could find the area under the larger piece of curve from A to Q, that is from x = 0 to x = x_2, naming the area A Q N O. Then, suppose we could find the area under the smaller piece from A to P, that is from x = 0 to x = x_1, namely the area A P M O. If then we were to subtract the smaller area from the larger, we should have left as a remainder the area P Q N M, which is what we want. Here we have the clue as to what to do; the definite integral between the two limits is the difference between the integral worked out for the superior limit and the integral worked out for the lower limit.

Let us then go ahead. First, find the general integral thus:

∫ y dx,

and, as y = b + a x^2 is the equation to the curve (Fig. 52),

∫(b + a x^2) dx

is the general integral which we must find.

Doing the integration in question by the rule (p. 193), we get

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XIX

## Calculus Made Easy > 19. On finding areas by integrating (part 3 of 9)

b x + a/3 x^3 + C

and this will be the whole area from 0 up to any value of x that we may assign.

Therefore, the larger area up to the superior limit x_2 will be

b x_2 + a/3 x_2^3 + C

and the smaller area up to the inferior limit x_1 will be

b x_1 + a/3 x_1^3 + C.

Now, subtract the smaller from the larger, and we get for the area S the value,

area S = b(x_2 - x_1) + a/3 (x_2^3 - x_1^3).

This is the answer we wanted. Let us give some numerical values. Suppose b = 10, a = 0.06, and x_2 = 8 and x_1 = 6. Then the area S is equal to

10(8 - 6) + 0.06/3 (8^3 - 6^3); = 20 + 0.02(512 - 216); = 20 + 0.02 × 296; = 20 + 5.92; = 25.92.

Let us here put down a symbolic way of stating what we have ascertained about limits:

∫_(x = x_1)^(x = x_2) y dx = y_2 - y_1,

where y_2 is the integrated value of y dx corresponding to x_2, and y_1 that corresponding to x_1.

All integration between limits requires the difference between two values to be thus found. Also note that, in making the subtraction the added constant C has disappeared.

Examples.

(1) To familiarize ourselves with the process, let us take a case of which we know the answer beforehand. Let us find the area of the triangle (Fig. 53), which has base x = 12 and height y = 4. We know beforehand, from obvious mensuration, that the answer will come 24.

[Figure: A triangle with base 12 and height 4, filled with vertical strips — illustrating the integral of a linear function y = x/3 from 0 to 12. The area = ½ × 12 × 4 = 24, showing integration as triangular area accumulation.]

Fig. 53.

Now, here we have as the "curve" a sloping line for which the equation is

y = x/3.

The area in question will be

∫_(x = 0)^(x = 12) y · dx = ∫_(x = 0)^(x = 12) x/3 · dx.

Integrating x/3 dx (p. 192), and putting down the value of the general integral in square brackets with the limits marked above and below, we get

area = [1/3 · 1/2 x^2]_(x = 0)^(x = 12) + C; = [(x^2)/6 ]_(x = 0)^(x = 12) + C; = [(12^2)/6 ]-[(0^2)/6 ]; = 144/6 = 24. Ans.

[Figure: A linear function with shaded rectangular strips from x=3 to x=12, divided at x=6 and x=9 — showing a right Riemann sum approximation. Each rectangle's height is taken at the left endpoint, illustrating how the sum underestimates the triangular area beneath the line.]

Fig. 54.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XIX

## Calculus Made Easy > 19. On finding areas by integrating (part 4 of 9)

Let us satisfy ourselves about this rather surprising dodge of calculation, by testing it on a simple example. Get some squared paper, preferably some that is ruled in little squares of one-eighth inch or one-tenth inch each way. On this squared paper plot out the graph of the equation,

y = x/3.

The values to be plotted will be:

x | 0 | 3 | 6 | 9 | 12

y | 0 | 1 | 2 | 3 | 4

The plot is given in Fig. 54.

Now reckon out the area beneath the curve by counting the little squares below the line, from x = 0 as far as x = 12 on the right. There are 18 whole squares and four triangles, each of which has an area equal to 1 1/2 squares; or, in total, 24 squares. Hence 24 is the numerical value of the integral of x/3 dx between the lower limit of x = 0 and the higher limit of x = 12.

As a further exercise, show that the value of the same integral between the limits of x = 3 and x = 15 is 36.

[Figure: A hyperbola-like decaying curve with vertical strips showing the integral from 0 to x, starting at height b/a on the y-axis. The curve extends left of O (dashed), illustrating the area under a function like y = b/(a+x) — suggesting a logarithmic integral accumulating as x grows.]

Fig. 55.

(2) Find the area, between limits x = x_1 and x = 0, of the curve y = b/(x + a).

Area = ∫_(x = 0)^(x = x_1) y · dx = ∫_(x = 0)^(x = x_1) b/(x + a) dx; = b[ log_e(x + a)]_0^x_1 + C; = b[ log_e(x_1 + a) - log_e(0 + a)]; = b log_e (x_1 + a)/a. Ans.

N.B.—Notice that in dealing with definite integrals the constant C always disappears by subtraction.

[Figure: Two concentric circles with radii r₁ (inner) and r₂ (outer), illustrating an annulus. The shaded ring area = π(r₂² − r₁²) — a classic integration application showing area as the difference between two circles.]

Fig. 56.

Let it be noted that this process of subtracting one part from a larger to find the difference is really a common practice. How do you find the area of a plane ring (Fig. 56), the outer radius of which is r_2 and the inner radius is r_1? You know from mensuration that the area of the outer circle is π r_2^2; then you find the area of the inner circle, π r_1^2; then you subtract the latter from the former, and find area of ring = π(r_2^2 - r_1^2); which may be written

π(r_2 + r_1)(r_2 - r_1)

= mean circumference of ring × width of ring.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XIX

## Calculus Made Easy > 19. On finding areas by integrating (part 5 of 9)

(3) Here's another case - that of the die-away curve (p. 153). Find the area between x = 0 and x = a, of the curve (Fig. 57) whose equation is

y = b e^-x.; Area = b ∫_(x = 0)^(x = a) e^-x · dx.

The integration (p. 198) gives

= b[-e^-x]_0^a; = b[-e^-a - (-e^-0)]; = b(1 - e^-a).

[Figure: A decaying curve starting at b, with vertical strips showing the definite integral from 0 to a. The shaded area represents ∫₀ᵃ y dx — illustrating finite area under an exponential-like decay curve, despite the curve continuing beyond x = a.]

Fig. 57.

[Figure: A p-V diagram with a hyperbolic curve (Boyle's Law: pV = constant). Vertical strips show work done = ∫p dv from v₁ to v₂, with pressure dropping from p₁ to p₂ — the shaded area represents thermodynamic work during isothermal expansion.]

Fig. 58.

(4) Another example is afforded by the adiabatic curve of a perfect gas, the equation to which is p v^n = c, where p stands for pressure, v for volume, and n is of the value 1.42 (Fig. 58).

Find the area under the curve (which is proportional to the work done in suddenly compressing the gas) from volume v_2 to volume v_1.

Here we have

area = ∫_(v = v_1)^(v = v_2) c v^-n · dv; = c[1/(1 - n) v^(1 - n)]_v_1^v_2; = c 1/(1 - n) (v_2^(1 - n) - v_1^(1 - n)); = (-c)/0.42 (1/(v_2^0.42) - 1/(v_1^0.42)).

An Exercise.

Prove the ordinary mensuration formula, that the area A of a circle whose radius is R, is equal to π R^2.

[Figure: A circle of radius R with a thin ring of width dr at radius r (dashed). Illustrates integrating circular area as concentric rings: dA = 2πr·dr, so ∫₀ᴿ 2πr dr = πR² — building up area element by element radially.]

Fig. 59.

Consider an elementary zone or annulus of the surface (Fig. 59), of breadth dr, situated at a distance r from the centre. We may consider the entire surface as consisting of such narrow zones, and the whole area A will simply be the integral of all such elementary zones from centre to margin, that is, integrated from r = 0 to r = R.

We have therefore to find an expression for the elementary area d A of the narrow zone. Think of it as a strip of breadth dr, and of a length that is the periphery of the circle of radius r, that is, a length of 2 π r. Then we have, as the area of the narrow zone,

d A = 2 π r dr.

Hence the area of the whole circle will be:

A = ∫ d A = ∫_(r = 0)^(r = R) 2 π r · dr = 2 π ∫_(r = 0)^(r = R) r · dr.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XIX

## Calculus Made Easy > 19. On finding areas by integrating (part 6 of 9)

Now, the general integral of r · dr is 1/2 r^2. Therefore,

A = 2 π[1/2 r^2]_(r = 0)^(r = R); or A = 2 π[1/2 R^2 - 1/2 (0)^2]; whence A = π R^2.

Another Exercise.

[Figure: A bell-shaped curve over interval 1 (O to N), with peak M and marked height 1/4 at center. Vertical strips show the definite integral — likely y = x(1−x), where the area = ∫₀¹ x(1−x)dx = 1/6, illustrating integration of a simple parabolic arch.]

Fig. 60.

Let us find the mean ordinate of the positive part of the curve y = x - x^2, which is shown in Fig. 60. To find the mean ordinate, we shall have to find the area of the piece O M N, and then divide it by the length of the base O N. But before we can find the area we must ascertain the length of the base, so as to know up to what limit we are to integrate. At N the ordinate y has zero value; therefore, we must look at the equation and see what value of x will make y = 0. Now, clearly, if x is 0, y will also be 0, the curve passing through the origin O; but also, if x = 1, y = 0; so that x = 1 gives us the position of the point N.

Then the area wanted is

= ∫_(x = 0)^(x = 1)(x - x^2) dx; = [1/2 x^2 - 1/3 x^3]_0^1; = [1/2 - 1/3 ]-[0 - 0]; = 1/6.

But the base length is 1.

Therefore, the average ordinate of the curve = 1/6.

[N.B.—It will be a pretty and simple exercise in maxima and minima to find by differentiation what is the height of the maximum ordinate. It must be greater than the average.]

The mean ordinate of any curve, over a range from x = 0 to x = x_1, is given by the expression,

mean y = 1/x_1 ∫_(x = 0)^(x = x_1) y · dx.

One can also find in the same way the surface area of a solid of revolution.

Example.

The curve y = x^2 - 5 is revolving about the axis of x. Find the area of the surface generated by the curve between x = 0 and x = 6.

A point on the curve, the ordinate of which is y, describes a circumference of length 2 π y, and a narrow belt of the surface, of width dx, corresponding to this point, has for area 2 π y dx. The total area is

2 π ∫_(x = 0)^(x = 6) y dx = 2 π ∫_(x = 0)^(x = 6)(x^2 - 5) dx = 2 π[(x^3)/3 - 5 x]_0^6; = 6.28 × 42 = 263.76.

Areas in Polar Coordinates.

[Figure: A radius r at angle θ with infinitesimal sector dθ between radii OA and OB. Illustrates the area element in polar coordinates: dA = ½r²dθ, the building block for integrating polar areas via ∫½r²dθ.]

Fig. 61.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XIX

## Calculus Made Easy > 19. On finding areas by integrating (part 7 of 9)

When the equation of the boundary of an area is given as a function of the distance r of a point of it from a fixed point O (see Fig. 61) called the pole, and of the angle which r makes with the positive horizontal direction O X, the process just explained can be applied just as easily, with a small modification. Instead of a strip of area, we consider a small triangle O A B, the angle at O being dθ, and we find the sum of all the little triangles making up the required area.

The area of such a small triangle is approximately (A B)/2 × r or (r dθ)/2 × r; hence the portion of the area included between the curve and two positions of r corresponding to the angles θ_1 and θ_2 is given by

1/2 ∫_(θ = θ_1)^(θ = θ_2) r^2 dθ.

Examples.

(1) Find the area of the sector of 1 radian in a circumference of radius a inches.

The polar equation of the circumference is evidently r = a. The area is

1/2 ∫_(θ = θ_1)^(θ = θ_2) a^2 dθ = (a^2)/2 ∫_(θ = 0)^(θ = 1) dθ = (a^2)/2.

(2) Find the area of the first quadrant of the curve (known as "Pascal's Snail"), the polar equation of which is r = a(1 + cos θ).

Area = 1/2 ∫_(θ = 0)^(θ = π/2) a^2(1 + cos θ)^2 dθ; = (a^2)/2 ∫_(θ = 0)^(θ = π/2)(1 + 2 cos θ + cos^2 θ) dθ; = (a^2)/2 [θ + 2 sin θ + θ/2 + (sin 2 θ)/4 ]_0^(π/2); = (a^2(3 π + 8))/8.

Volumes by Integration.

What we have done with the area of a little strip of a surface, we can, of course, just as easily do with the volume of a little strip of a solid. We can add up all the little strips that make up the total solid, and find its volume, just as we have added up all the small little bits that made up an area to find the final area of the figure operated upon.

Examples.

(1) Find the volume of a sphere of radius r.

A thin spherical shell has for volume 4 π x^2 dx (see Fig. 59, p. 214); summing up all the concentric shells which make up the sphere, we have

volume sphere = ∫_(x = 0)^(x = r) 4 π x^2 dx = 4 π[(x^3)/3 ]_0^r = 4/3 π r^3.

[Figure: A circle with a vertical strip of width dx at position x, height 2y (spanning both halves). Illustrates integrating the circle's area as vertical strips: dA = 2y·dx, where y = √(r²−x²), giving ∫₋ᵣʳ 2√(r²−x²)dx = πr².]

Fig. 62.

We can also proceed as follows: a slice of the sphere, of thickness dx, has for volume π y^2 dx (see Fig. 62). Also x and y are related by the expression

y^2 = r^2 - x^2.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XIX

## Calculus Made Easy > 19. On finding areas by integrating (part 8 of 9)

Hence volume sphere = 2 ∫_(x = 0)^(x = r) π(r^2 - x^2) dx; = 2 π[∫_(x = 0)^(x = r) r^2 dx - ∫_(x = 0)^(x = r) x^2 dx]; = 2 π[r^2 x - (x^3)/3 ]_0^r = (4 π)/3 r^3.

(2) Find the volume of the solid generated by the revolution of the curve y^2 = 6 x about the axis of x, between x = 0 and x = 4.

The volume of a strip of the solid is π y^2 dx.

Hence

volume = ∫_(x = 0)^(x = 4) π y^2 dx = 6 π ∫_(x = 0)^(x = 4) x dx; = 6 π[(x^2)/2 ]_0^4 = 48 π = 150.8

On Quadratic Means.

In certain branches of physics, particularly in the study of alternating electric currents, it is necessary to be able to calculate the quadratic mean of a variable quantity. By "quadratic mean" is denoted the square root of the mean of the squares of all the values between the limits considered. Other names for the quadratic mean of any quantity are its "virtual" value, or its "R.M.S." (meaning root-mean-square) value. The French term is valeur efficace. If y is the function under consideration, and the quadratic mean is to be taken between the limits of x = 0 and x = l; then the quadratic mean is expressed as

[root 2](1/l ∫_0^l y^2 dx).

Examples.

(1) To find the quadratic mean of the function y = a x (Fig. 63).

Here the integral is ∫_0^l a^2 x^2 dx, which is 1/3 a^2 l^3. Dividing by l and taking the square root, we have

quadratic mean = 1/√(3) al.

[Figure: A triangle of base l and height y, filled with vertical strips — integrating a linear function from 0 to l. Area = ½ly, the standard triangle formula derived as ∫₀ˡ (y/l)x dx = ½ly.]

Fig. 63.

Here the arithmetical mean is 1/2 a l; and the ratio of quadratic to arithmetical mean (this ratio is called the form-factor) is 2/√(3) = 1.155.

(2) To find the quadratic mean of the function y = x^a.

The integral is ∫_(x = 0)^(x = l) x^(2 a) dx, that is (l^(2a + 1))/(2 a + 1).

Hence

quadratic mean = [root 2]((l^(2 a))/(2 a + 1)).

(3) To find the quadratic mean of the function y = a^(x/2).

The integral is ∫_(x = 0)^(x = l)(a^(x/2))^2 dx, that is ∫_(x = 0)^(x = l) a^x dx,

or [(a^x)/(log_e a) ]_(x = 0)^(x = l),

which is (a^l - 1)/(log_e a).

Hence the quadratic mean is [root 2]((a^l - 1)/(l log_e a)).

Exercises XVIII. (See p. 265 for Answers.)

(1) Find the area of the curve y = x^2 + x - 5 between x = 0 and x = 6, and the mean ordinates between these limits.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XIX

## Calculus Made Easy > 19. On finding areas by integrating (part 9 of 9)

(2) Find the area of the parabola y = 2 a √(x) between x = 0 and x = a. Show that it is two-thirds of the rectangle of the limiting ordinate and of its abscissa.

(3) Find the area of the positive portion of a sine curve and the mean ordinate.

(4) Find the area of the positive portion of the curve y = sin^2 x, and find the mean ordinate.

(5) Find the area included between the two branches of the curve y = x^2 ± x^(5/2) from x = 0 to x = 1, also the area of the positive portion of the lower branch of the curve (see Fig. 30, p. 106).

(6) Find the volume of a cone of radius of base r, and of height h.

(7) Find the area of the curve y = x^3 - log_e x between x = 0 and x = 1.

(8) Find the volume generated by the curve y = √(1 + x^2), as it revolves about the axis of x, between x = 0 and x = 4.

(9) Find the volume generated by a sine curve revolving about the axis of x. Find also the area of its surface.

(10) Find the area of the portion of the curve x y = a included between x = 1 and x = a. Find the mean ordinate between these limits.

(11) Show that the quadratic mean of the function y = sin x, between the limits of 0 and π radians, is √(2)/2. Find also the arithmetical mean of the same function between the same limits; and show that the form-factor is = 1.11.

(12) Find the arithmetical and quadratic means of the function x^2 + 3 x + 2, from x = 0 to x = 3.

(13) Find the quadratic mean and the arithmetical mean of the function y = A_1 sin x + A_1 sin 3 x.

(14) A certain curve has the equation y = 3.42 e^(0.21 x). Find the area included between the curve and the axis of x, from the ordinate at x = 2 to the ordinate at x = 8. Find also the height of the mean ordinate of the curve between these points.

(15) Show that the radius of a circle, the area of which is twice the area of a polar diagram, is equal to the quadratic mean of all the values of r for that polar diagram.

(16) Find the volume generated by the curve y = ± x/6 √(x(10 - x)) rotating about the axis of x.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XIX
