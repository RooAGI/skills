<!-- membrick-skill-reference -->
# 15. How to deal with sines and cosines

## Calculus Made Easy > 15. How to deal with sines and cosines (part 1 of 3)

GREEK letters being usual to denote angles, we will take as the usual letter for any variable angle the letter θ ("theta").

Let us consider the function

y = sin θ.

[Figure: A unit circle with angle θ from center O, showing y = sin θ as the vertical height, and dθ as an infinitesimal angle increment at the top. Geometrically illustrates dy/dθ = cos θ — the rate of change of sin θ equals the horizontal projection at that point.]

Fig. 43.

What we have to investigate is the value of (d(sin θ))/dθ; or, in other words, if the angle θ varies, we have to find the relation between the increment of the sine and the increment of the angle, both increments being indefinitely small in themselves. Examine Fig. 43, wherein, if the radius of the circle is unity, the height of y is the sine, and θ is the angle. Now, if θ is supposed to increase by the addition to it of the small angle dθ—an element of angle—the height of y, the sine, will be increased by a small element dy. The new height y + dy will be the sine of the new angle θ + dθ, or, stating it as an equation,

y + dy = sin (θ + dθ)

and subtracting from this the first equation gives

dy = sin (θ + dθ) - sin θ.

The quantity on the right-hand side is the difference between two sines, and books on trigonometry tell us how to work this out. For they tell us that if M and N are two different angles,

sin M - sin N = 2 cos (M + N)/2 · sin (M - N)/2.

If, then, we put M = θ + dθ for one angle, and N = θ for the other, we may write

dy = 2 cos (θ + dθ + θ)/2 · sin (θ + dθ - θ)/2,; or, dy = 2 cos (θ + 1/2 dθ) · sin 1/2 dθ.

But if we regard dθ as indefinitely small, then in the limit we may neglect 1/2 dθ by comparison with θ, and may also take sin 1/2 dθ as being the same as 1/2 dθ. The equation then becomes:

dy = 2 cos θ × 1/2 dθ; dy = cos θ · dθ,; and, finally, dy/dθ = cos θ.

The accompanying curves, Figs. 44 and 45, show, plotted to scale, the values of y = sin θ, and dy/dθ = cos θ, for the corresponding values of θ.

[Figure: The full y = sin θ wave over 0°–360°, starting at 0, peaking at 1 at 90°, returning to zero at 180°, minimum −1 at 270°, completing the cycle at 360°. Dashed lines mark key angles — the standard sine curve, offset 90° from cosine.]

Fig. 45.

[Figure: The full y = cos θ wave over 0°–360°, starting at 1, hitting zero at 90°, minimum −1 at 180°, back to zero at 270°, and returning to 1 at 360°. Dashed lines mark key angles, confirming the standard cosine cycle with amplitude 1.]

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XV

## Calculus Made Easy > 15. How to deal with sines and cosines (part 2 of 3)

Fig. 44.

Take next the cosine.

Let y = cos θ.

Now cos θ = sin (π/2 - θ).

Therefore

dy = d(sin (π/2 - θ)) = cos (π/2 - θ) × d(-θ),; = cos (π/2 - θ) × (-dθ),; dy/dθ = - cos (π/2 - θ).

And it follows that

dy/dθ = - sin θ.

Lastly, take the tangent.

Let

y = tan θ,; dy = tan (θ + dθ) - tan θ.

Expanding, as shown in books on trigonometry,

tan (θ + dθ) = (tan θ + tan dθ)/(1 - tan θ · tan dθ); whence dy = (tan θ + tan dθ)/(1 - tan θ · tan dθ) - tan θ; = ((1 + tan^2 θ) tan dθ)/(1 - tan θ · tan dθ).

Now remember that if dθ is indefinitely diminished, the value of tan dθ becomes identical with dθ, and tan θ · dθ is negligibly small compared with 1, so that the expression reduces to

dy = ((1 + tan^2 θ) dθ)/1,; so that dy/dθ = 1 + tan^2 θ,; or dy/dθ = sec^2 θ.

Collecting these results, we have:

x | dy/dθ

sin θ | cos θ

cos θ | - sin θ

tan θ | sec^2 θ

Sometimes, in mechanical and physical questions, as, for example, in simple harmonic motion and in wave-motions, we have to deal with angles that increase in proportion to the time. Thus, if T be the time of one complete period, or movement round the circle, then, since the angle all round the circle is 2 π radians, or 360°, the amount of angle moved through in time t, will be

θ = 2 π t/T, in radians,; or θ = 360 t/T, in degrees.

If the frequency, or number of periods per second, be denoted by n, then n = 1/T, and we may then write:

θ = 2 π n t.

Then we shall have

y = sin 2 π n t.

If, now, we wish to know how the sine varies with respect to time, we must differentiate with respect, not to θ, but to t. For this we must resort to the artifice explained in Chapter IX., p. 66, and put

dy/dt = dy/dθ · dθ/dt.

Now dθ/dt will obviously be 2 π n; so that

dy/dt = cos θ × 2 π n; = 2 π n · cos 2 π n t.

Similarly, it follows that

(d(cos 2 π n t))/dt = -2 π n · sin 2 π n t.

Second Differential Coefficient of Sine or Cosine.

We have seen that when sin θ is differentiated with respect to θ it becomes cos θ and that when cos θ is differentiated with respect to θ it becomes - sin θ; or, in symbols,

(d^2(sin θ))/dθ^2 = - sin θ.

So we have this curious result that we have found a function such that if we differentiate it twice over, we get the same thing from which we started, but with the sign changed from + to -.

The same thing is true for the cosine; for differentiating cos θ gives us - sin θ, and differentiating - sin θ gives us - cos θ or thus:

(d^2(cos θ))/dθ^2 = - cos θ.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XV

## Calculus Made Easy > 15. How to deal with sines and cosines (part 3 of 3)

Sines and cosines are the only functions of which the second differential coefficient is equal (and of opposite sign to) the original function.

Examples.

With what we have so far learned we can now differentiate expressions of a more complex nature.

(1) y = arcsin x.

If y is the arc whose sine is x, then x = sin y.

dx/dy = cos y.

Passing now from the inverse function to the original one, we get

dy/dx = 1/(dx/dy) = 1/(cos y).

Now

cos y = √(1 - sin^2 y) = √(1 - x^2)

hence

dy/dx = 1/√(1 - x^2),

a rather unexpected result.

(2) y = cos^3 θ.

This is the same thing as y = (cos θ)^3.

Let cos θ = v; then y = v^3; dy/dv = 3 v^2.

dv/dθ = - sin θ.; dy/dθ = dy/dv × dv/dθ = -3 cos^2 θ sin θ.

(3) y = sin (x + a).

Let x + a = v; then y = sin v.

dy/dv = cos v; dv/dx = 1 and dy/dx = cos (x + a).

(4) y = log_e sin θ.

Let sin θ = v; y = log_e v.

dy/dv = 1/v; dv/dθ = cos θ; dy/dθ = 1/(sin θ) × cos θ = cot θ.

(5) y = cot θ = (cos θ)/(sin θ).

dy/dθ = (- sin^2 θ - cos^2 θ)/(sin^2 θ); = -(1 + cot^2 θ) = -cosec^2 θ.

(6) y = tan 3 θ.

Let 3 θ = v; y = tan v; dy/dv = sec^2 v.

dv/dθ = 3; dy/dθ = 3 sec^2 3 θ.

(7) y = √(1 + 3 tan^2 θ); y = (1 + 3 tan^2 θ)^(1/2).

Let 3 tan^2 θ = v (see p. 67).

y = (1 + v)^(1/2); dy/dv = 1/(2 √(1 + v)); dv/dθ = 6 tan θ sec^2 θ

(for, if tan θ = u,

v = 3 u^2; dv/du = 6 u; du/dθ = sec^2 θ

hence dv/dθ = 6(tan θ sec^2 θ))

hence dy/dθ = (6 tan θ sec^2 θ)/(2 √(1 + 3 tan^2 θ)).

(8) y = sin x cos x.

dy/dx = sin x(- sin x) + cos x × cos x; = cos^2 x - sin^2 x.

Exercises XIV. (See page 261 for Answers.)

(1) Differentiate the following:

(i) y = A sin (θ - π/2).

(ii) y = sin^2 θ; and y = sin 2 θ.

(iii) y = sin^3 θ; and y = sin 3 θ.

(2) Find the value of θ for which sin θ × cos θ is a maximum.

(3) Differentiate y = 1/(2 π) cos 2 π n t.

(4) If y = sin a^x, find dy/dx.

(5) Differentiate y = log_e cos x.

(6) Differentiate y = 18.2 sin (x + 26°).

(7) Plot the curve y = 100 sin (θ - 15°); and show that the slope of the curve at θ = 75° is half the maximum slope.

(8) If y = sin θ · sin 2 θ, find dy/dθ.

(9) If y = a · tan^m(θ^n), find the differential coefficient of y with respect to θ.

(10) Differentiate y = e^x sin^2 x.

(11) Differentiate the three equations of Exercises XIII. (p. 160), No. 4, and compare their differential coefficients, as to whether they are equal, or nearly equal, for very small values of x, or for very large values of x, or for values of x in the neighbourhood of x = 30.

(12) Differentiate the following:

(i) y = sec x.

(ii) y = arc cos x.

(iii) y = arctan x.

(iv) y = arcsec x.

(v) y = tan x × √(3 sec x).

(13) Differentiate y = sin (2 θ + 3)^2.3.

(14) Differentiate y = θ^3 + 3 sin (θ + 3) - 3^(sin θ) - 3^θ.

(15) Find the maximum or minimum of y = θ cos θ.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XV
