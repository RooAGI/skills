<!-- membrick-skill-reference -->
# 6. Sums, differences, products and quotients

## Calculus Made Easy > 6. Sums, differences, products and quotients (part 1 of 5)

WE have learned how to differentiate simple algebraical functions such as x^2 + c or a x^4, and we have now to consider how to tackle the sum of two or more functions.

For instance, let

y = (x^2 + c) + (a x^4 + b)

what will its dy/dx be? How are we to go to work on this new job?

The answer to this question is quite simple: just differentiate them, one after the other, thus:

dy/dx = 2 x + 4 a x^3. (Ans.)

If you have any doubt whether this is right, try a more general case, working it by first principles. And this is the way.

Let y = u + v, where u is any function of x, and v any other function of x. Then, letting x increase to x + dx, y will increase to y + dy; and u will increase to u + du; and v to v + dv.

And we shall have:

y + dy = u + du + v + dv.

Subtracting the original y = u + v, we get

dy = du + dv,

and dividing through by dx, we get:

dy/dx = du/dx + dv/dx.

This justifies the procedure. You differentiate each function separately and add the results. So if now we take the example of the preceding paragraph, and put in the values of the two functions, we shall have, using the notation shown (p. 16),

dy/dx = (d(x^2 + c))/dx + (d(a x^4 + b))/dx; = 2 x + 4 a x^3,

exactly as before.

If there were three functions of x, which we may call u, v and w, so that

y = u + v + w; then dy/dx = du/dx + dv/dx + dw/dx.

As for subtraction, it follows at once; for if the function v had itself had a negative sign, its differential coefficient would also be negative; so that by differentiating

y = u - v,; we should get dy/dx = du/dx - dv/dx.

But when we come to do with Products, the thing is not quite so simple.

Suppose we were asked to differentiate the expression

y = (x^2 + c) × (a x^4 + b),

what are we to do? The result will certainly not be 2 x × 4 ax^3; for it is easy to see that neither c × a x^4, nor x^2 × b, would have been taken into that product.

Now there are two ways in which we may go to work.

First way. Do the multiplying first, and, having worked it out, then differentiate.

Accordingly, we multiply together x^2 + c and a x^4 + b.

This gives a x^6 + a c x^4 + b x^2 + b c.

Now differentiate, and we get:

dy/dx = 6 a x^5 + 4 a c x^3 + 2 b x.

Second way. Go back to first principles, and consider the equation

y = u × v

where u is one function of x, and v is any other function of x. Then, if x grows to be x + dx; and y to y + dy; and u becomes u + du, and v becomes v + dv, we shall have:

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_VI

## Calculus Made Easy > 6. Sums, differences, products and quotients (part 2 of 5)

y + dy = (u + du) × (v + dv); = u · v + u · dv + v · du + du · dv.

Now du · dv is a small quantity of the second order of smallness, and therefore in the limit may be discarded, leaving

y + dy = u · v + u · dv + v · du.

Then, subtracting the original y = u · v, we have left

dy = u · dv + v · du

and, dividing through by dx, we get the result:

dy/dx = u dv/dx + v du/dx.

This shows that our instructions will be as follows: To differentiate the product of two functions, multiply each function by the differential coefficient of the other, and add together the two products so obtained.

You should note that this process amounts to the following: Treat u as constant while you differentiate v; then treat v as constant while you differentiate u; and the whole differential coefficient dy/dx will be the sum of these two treatments.

Now, having found this rule, apply it to the concrete example which was considered above.

We want to differentiate the product

(x^2 + c) × (a x^4 + b).

Call (x^2 + c) = u and (a x^4 + b) = v.

Then, by the general rule just established, we may write:

dy/dx = (x^2 + c) (d(a x^4 + b))/dx + (a x^4 + b) (d(x^2 + c))/dx; = (x^2 + c) 4 a x^3 + (a x^4 + b) 2 x; = 4 a x^5 + 4 a c x^3 + 2 a x^5 + 2 b x,; dy/dx = 6 a x^5 + 4 a c x^3 + 2 b x,

exactly as before.

Lastly, we have to differentiate quotients.

Think of this example, y = (b x^5 + c)/(x^2 + a). In such a case it is no use to try to work out the division beforehand, because x^2 + a will not divide into b x^5 + c, neither have they any common factor. So there is nothing for it but to go back to first principles, and find a rule.

So we will put y = u/v;

where u and v are two different functions of the independent variable x. Then, when x becomes x + dx, y will become y + dy; and u will become u + du; and v will become v + dv. So then

y + dy = (u + du)/(v + dv).

Now perform the algebraic division, thus:

v + dv| u + du | u/v + du/v - (u · dv)/(v^2).; (u + (u · dv)/v)/(du - (u · dv)/v); (du + (du · dv)/v)/(-(u · dv)/v - (du · dv)/v); (-(u · dv)/v - (u · dv · dv)/(v^2))/(-(du · dv)/v + (u · dv · dv)/(v^2)).

As both these remainders are small quantities of the second order, they may be neglected, and the division may stop here, since any further remainders would be of still smaller magnitudes.

So we have got:

y + dy = u/v + du/v - (u · dv)/(v^2)

which may be written

= u/v + (v · du - u · dv)/(v^2).

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_VI

## Calculus Made Easy > 6. Sums, differences, products and quotients (part 3 of 5)

Now subtract the original y = u/v, and we have left:

dy = (v · du - u · dv)/(v^2); whence dy/dx = (v du/dx - u dv/dx)/(v^2).

This gives us our instructions as to how to differentiate a quotient of two functions. Multiply the divisor function by the differential coefficient of the dividend function; then multiply the dividend function by the differential coefficient of the divisor function; and subtract. Lastly divide by the square of the divisor function.

Going back to our example y = (b x^5 + c)/(x^2 + a),

write b x^5 + c = u

and

x^2 + a = v.

Then

dy/dx = ((x^2 + a) (d(b x^5 + c))/dx - (b x^5 + c) (d(x^2 + a))/(dx))/((x^2 + a)^2); = ((x^2 + a)(5 b x^4) - (b x^5 + c)(2 x))/((x^2 + a)^2),; dy/dx = (3 b x^6 + 5 a b x^4 - 2 c x)/((x^2 + a)^2). (Answer.)

The working out of quotients is often tedious, but there is nothing difficult about it.

Some further examples fully worked out are given hereafter.

(1) Differentiate y = a/(b^2) x^3 - (a^2)/b x + (a^2)/(b^2).

Being a constant, (a^2)/(b^2) vanishes, and we have

dy/dx = a/(b^2) × 3 × x^(3 - 1) - (a^2)/b × 1 × x^(1 - 1).

But x^(1 - 1) = x^0 = 1; so we get:

dy/dx = (3 a)/(b^2) x^2 - (a^2)/b.

(2) Differentiate y = 2 a √(b x^3) - (3 b ∛(a))/x - 2 √(a b).

Putting x in the index form, we get

y = 2 a √(b) x^(3/2) - 3 b ∛(a) x^-1 - 2 √(a b).

Now

dy/dx = 2 a √(b) × 3/2 × x^(3/2 - 1) - 3 b ∛(a) × (-1) × x^(-1 - 1); or, dy/dx = 3 a √(b x) + (3 b ∛(a))/(x^2).

(3) Differentiate z = 1.8 ∛(1/(θ^2)) - 4.4/([root 5](θ)) - 27°.

This may be written: z = 1.8 θ^(-2/3) - 4.4 θ^(-1/5) - 27°.

The 27° vanishes, and we have

dz/dθ = 1.8 × -2/3 × θ^(-2/3 - 1) - 4.4 × (-1/5) θ^(-1/5 - 1)

or,

dz/dθ = -1.2 θ^(-5/3) + 0.88 θ^(-6/5)

or,

dz/dθ = 0.88/([root 5](θ^6)) - 1.2/(∛(θ^5)).

(4) Differentiate v = (3 t^2 - 1.2 t + 1)^3.

A direct way of doing this will be explained later (see p. 66); but we can nevertheless manage it now without any difficulty.

Developing the cube, we get

v = 27 t^6 - 32.4 t^5 + 39.96 t^4 - 23.328 t^3 + 13.32 t^2 - 3.6 t + 1

hence

dv/dt = 162 t^5 - 162 t^4 + 159.84 t^3 - 69.984 t^2 + 26.64 t - 3.6.

(5) Differentiate y = (2 x - 3)(x + 1)^2.

dy/dx = (2 x - 3) (d[(x + 1)(x + 1)])/dx + (x + 1)^2 (d(2 x - 3))/dx; = (2 x - 3)[(x + 1) (d(x + 1))/dx + (x + 1) (d(x + 1))/dx ]; + (x + 1)^2 (d(2 x - 3))/dx; = 2(x + 1)[(2 x - 3) + (x + 1)] = 2(x + 1)(3 x - 2)

or, more simply, multiply out and then differentiate.

(6) Differentiate y = 0.5 x^3(x - 3).

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_VI

## Calculus Made Easy > 6. Sums, differences, products and quotients (part 4 of 5)

dy/dx = 0.5[x^3 (d(x - 3))/dx + (x - 3) (d(x^3))/dx ]; = 0.5[x^3 + (x - 3) × 3 x^2] = 2 x^3 - 4.5 x^2.

Same remarks as for preceding example.

(7) Differentiate w = (θ + 1/θ)(√(θ) + 1/√(θ)).

This may be written

w = (θ + θ^-1)(θ^(1/2) + θ^(-1/2)).; dw/dθ = (θ + θ^-1) (d(θ^(1/2) + θ^(-1/2)))/(dθ) + (θ^(1/2) + θ^(-1/2)) (d(θ + θ^-1))/dθ; = (θ + θ^-1)(1/2 θ^(-1/2) - 1/2 θ^(-3/2)) + (θ^(1/2) + θ^(-1/2))(1 - θ^-2); = 1/2 (θ^(1/2) + θ^(-3/2) - θ^(-1/2) - θ^(-5/2)) + (θ^(1/2) + θ^(-1/2) - θ^(-3/2) - θ^(-5/2)); = 3/2 (√(θ) - 1/√(θ^5)) + 1/2 (1/√(θ) - 1/√(θ^3)).

This, again, could be obtained more simply by multiplying the two factors first, and differentiating afterwards. This is not, however, always possible; see, for instance, p. 170, example 8, in which the rule for differentiating a product must be used.

(8) Differentiate y = a/(1 + a √(x) + a^2 x).

dy/dx = ((1 + a x^(1/2) + a^2 x) × 0 - a (d(1 + a x^(1/2) + a^2 x))/dx)/((1 + a √(x) + a^2 x)^2); = -(a(1/2 a x^(-1/2) + a^2))/((1 + a x^(1/2) + a^2 x)^2).

(9) Differentiate y = (x^2)/(x^2 + 1).

dy/dx = ((x^2 + 1) 2 x - x^2 × 2 x)/((x^2 + 1)^2) = (2 x)/((x^2 + 1)^2).

(10) Differentiate y = (a + √(x))/(a - √(x)).

In the indexed form, y = (a + x^(1/2))/(a - x^(1/2)).

dy/dx = ((a - x^(1/2)) (1/2 x^(-1/2)) - (a + x^(1/2)) (-1/2 x^(-1/2)))/((a - x^(1/2))^2) = (a - x^(1/2) + a + x^(1/2))/(2(a - x^(1/2))^2 x^(1/2))

hence

dy/dx = a/((a - √(x))^2 √(x)).

(11) Differentiate

θ = (1 - a ∛(t^2))/(1 + a [root 2](t^3)).

Now

θ = (1 - a t^(2/3))/(1 + a t^(3/2)).

dθ/dt = ((1 + a t^(3/2))(-2/3 a t^(-1/3)) - (1 - a t^(2/3)) × 3/2 a t^(1/2))/((1 + a t^(3/2))^2); = (5 a^2 [root 6](t^7) - (4 a)/(∛(t)) - 9 a [root 2](t))/(6(1 + a [root 2](t^3))^2).

(12) A reservoir of square cross-section has sides sloping at an angle of 45° with the vertical. The side of the bottom is 200 feet. Find an expression for the quantity pouring in or out when the depth of water varies by 1 foot; hence find, in gallons, the quantity withdrawn hourly when the depth is reduced from 14 to 10 feet in 24 hours.

The volume of a frustum of pyramid of height H, and of bases A and a, is V = H/3 (A + a + √(A a)). It is easily seen that, the slope being 45°, if the depth be h, the length of the side of the square surface of the water is 200 + 2 h feet, so that the volume of water is

h/3 [200^2 + (200 + 2 h)^2 + 200(200 + 2 h)]; = 40,000 h + 400 h^2 + (4 h^3)/3.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_VI

## Calculus Made Easy > 6. Sums, differences, products and quotients (part 5 of 5)

(d V)/dh = 40,000 + 800 h + 4 h^2 = cubic feet per foot of depth variation. The mean level from 14 to 10 feet is 12 feet, when h = 12, (d V)/dh = 50, 176 cubic feet.

Gallons per hour corresponding to a change of depth of 4 ft. in 24 hours = (4 × 50,176 × 6.25)/24 = 52,267 gallons.

(13) The absolute pressure, in atmospheres, P, of saturated steam at the temperature t° C. is given by Dulong as being P = ((40 + t)/140)^5 as long as t is above 80°. Find the rate of variation of the pressure with the temperature at 100° C.

Expand the numerator by the binomial theorem (see p. 137).

P = 1/(140^5) (40^5 + 5 × 40^4 t + 10 × 40^3 t^2 + 10 × 40^2 t^3 + 5 × 40 t^4 + t^5)

hence (d P)/dt = 1/(537,824 × 10^5)

(5 × 40^4 + 20 × 40^3 t + 30 × 40^2 t^2 + 20 × 40 t^3 + 5 t^4),

when t = 100 this becomes 0.036 atmosphere per degree Centigrade change of temperature.

Exercises III. (See the Answers on p. 253.)

(1) Differentiate

(a) u = 1 + x + (x^2)/(1 × 2) + (x^3)/(1 × 2 × 3) +....

(b) y = a x^2 + b x + c.

(c) y = (x + a)^2.

(d) y = (x + a)^3.

(2) If w = a t - 1/2 b t^2, find dw/dt.

(3) Find the differential coefficient of

y = (x + √(-1)) × (x - √(-1)).

(4) Differentiate

y = (197 x - 34 x^2) × (7 + 22 x - 83 x^3).

(5) If x = (y + 3) × (y + 5), find dx/dy.

(6) Differentiate y = 1.3709 x × (112.6 + 45.202 x^2).

Find the differential coefficients of

(7) y = (2 x + 3)/(3 x + 2).

(8) y = (1 + x + 2 x^2 + 3 x^3)/(1 + x + 2 x^2).

(9) y = (a x + b)/(c x + d).

(10) y = (x^n + a)/(x^-n + b).

(11) The temperature t of the filament of an incandescent electric lamp is connected to the current passing through the lamp by the relation

C = a + b t + c t^2.

Find an expression giving the variation of the current corresponding to a variation of temperature.

(12) The following formulae have been proposed to express the relation between the electric resistance R of a wire at the temperature t° C., and the resistance R_0 of that same wire at 0° Centigrade, a, b, c being constants.

R = R_0(1 + a t + b t^2).; R = R_0(1 + a t + b √(t)).; R = R_0(1 + a t + b t^2)^-1.

Find the rate of variation of the resistance with regard to temperature as given by each of these formulae.

(13) The electromotive-force E of a certain type of standard cell has been found to vary with the temperature t according to the relation

E = 1.4340[1 - 0.000814(t - 15) + 0.000007(t - 15)^2] volts.

Find the change of electromotive-force per degree, at 15°, 20° and 25°.

(14) The electromotive-force necessary to maintain an electric arc of length l with a current of intensity i has been found by Mrs. Ayrton to be

E = a + b l + (c + k l)/i,

where a, b, c, k are constants.

Find an expression for the variation of the electromotive-force (a) with regard to the length of the arc; (b) with regard to the strength of the current.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_VI
