<!-- membrick-skill-reference -->
# 21. Finding some solutions

## Calculus Made Easy > 21. Finding some solutions (part 1 of 7)

IN this chapter we go to work finding solutions to some important differential equations, using for this purpose the processes shown in the preceding chapters.

The beginner, who now knows how easy most of those processes are in themselves, will here begin to realize that integration is an art. As in all arts, so in this, facility can be acquired only by diligent and regular practice. He who would attain that facility must work out examples, and more examples, and yet more examples, such as are found abundantly in all the regular treatises on the Calculus. Our purpose here must be to afford the briefest introduction to serious work.

Example 1. Find the solution of the differential equation

a y + b dy/dx = 0.

Transposing we have

b dy/dx = -a y.

Now the mere inspection of this relation tells us that we have got to do with a case in which dy/dx is proportional to y. If we think of the curve which will represent y as a function of x, it will be such that its slope at any point will be proportional to the ordinate at that point, and will be a negative slope if y is positive. So obviously the curve will be a die-away curve (p. 153), and the solution will contain e^-x as a factor. But, without presuming on this bit of sagacity, let us go to work.

As both y and dy occur in the equation and on opposite sides, we can do nothing until we get both y and dy to one side, and dx to the other. To do this, we must split our usually inseparable companions dy and dx from one another.

dy/y = -a/b dx.

Having done the deed, we now can see that both sides have got into a shape that is integrable, because we recognize dy/y, or 1/y dy, as a differential that we have met with (p. 143) when differentiating logarithms. So we may at once write down the instructions to integrate,

∫ dy/y = ∫-a/b dx

and doing the two integrations, we have:

log_e y = -a/b x + log_e C,

where log_e C is the yet undetermined constant[8] of integration. Then, delogarizing, we get:

y = C e^(-a/b x),

which is the solution required. Now, this solution looks quite unlike the original differential equation from which it was constructed: yet to an expert mathematician they both convey the same information as to the way in which y depends on x.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XXI

## Calculus Made Easy > 21. Finding some solutions (part 2 of 7)

Now, as to the C, its meaning depends on the initial value of y. For if we put x = 0 in order to see what value y then has, we find that this makes y = C e^-0; and as e^-0 = 1 we see that C is nothing else than the particular value[9] of y at starting. This we may call y_0, and so write the solution as

y = y_0 e^(-a/b x).

Example 2.

Let us take as an example to solve

a y + b dy/dx = g,

where g is a constant. Again, inspecting the equation will suggest, (1) that somehow or other e^x will come into the solution, and (2) that if at any part of the curve y becomes either a maximum or a minimum, so that dy/dx = 0, then y will have the value = g/a. But let us go to work as before, separating the differentials and trying to transform the thing into some integrable shape.

b dy/dx = g - a y; dy/dx = a/b (g/a - y); dy/(y - g/a) = -a/b dx.

Now we have done our best to get nothing but y and dy on one side, and nothing but dx on the other. But is the result on the left side integrable?

It is of the same form as the result on p. 145; so, writing the instructions to integrate, we have:

∫ dy/(y - g/a) = -∫ a/b dx

and, doing the integration, and adding the appropriate constant,

log_e(y - g/a) = -a/b x + log_e C

and finally,

whence y - g/a = C e^(-a/b x); y = g/a + C e^(-a/b x),

which is the solution.

If the condition is laid down that y = 0 when x = 0 we can find C; for then the exponential becomes = 1; and we have

0 = g/a + C,; or C = -g/a.

Putting in this value, the solution becomes

y = g/a (1 - e^(-a/b x)).

But further, if x grows indefinitely, y will grow to a maximum; for when x = ∞, the exponential = 0, giving y_max. = g/a. Substituting this, we get finally

y = y_max.(1 - e^(-a/b x)).

This result is also of importance in physical science.

Example 3.

Let

a y + b dy/dt = g · sin 2 π n t.

We shall find this much less tractable than the preceding. First divide through by b.

dy/dt + a/b y = g/b sin 2 π n t.

Now, as it stands, the left side is not integrable. But it can be made so by the artifice - and this is where skill and practice suggest a plan-of multiplying all the terms by e^(a/b t), giving us:

dy/dt e^(a/b t) + a/b y e^(a/b t) = g/b e^(a/b t) · sin 2 π n t,

which is the same as

dy/dt e^(a/b t) + y (d(e^(a/b t)))/dt = g/b e^(a/b t) · sin 2 π n t

and this being a perfect differential may be integrated thus:-since, if u = y e^(a/b t), du/dt = dy/dt e^(a/b t) + y (d(e^(a/b t)))/dt,

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XXI

## Calculus Made Easy > 21. Finding some solutions (part 3 of 7)

y e^(a/b t) = g/b ∫ e^(a/b t) · sin 2 π n t · dt + C,; or y = g/b e^(-a/b t) ∫ e^(a/b t) · sin 2 π n t · dt + C e^(-a/b t). [A]

The last term is obviously a term which will die out as t increases, and may be omitted. The trouble now comes in to find the integral that appears as a factor. To tackle this we resort to the device (see p. 224) of integration by parts, the general formula for which is ∫ u dv = u v - ∫ v du. For this purpose write

{ u = e^(a/b t); dv = sin 2 π n t · dt..

We shall then have

{ du = e^(a/b t) × a/b dt; v = -1/(2 π n) cos 2 π n t..

Inserting these, the integral in question becomes:

∫ e^(a/b t) · sin 2 π n t · dt; = -1/(2 π n) · e^(a/b t) · cos 2 π n t - ∫-1/(2 π n) cos 2 π n t · e^(a/b t) · a/b dt; = -1/(2 π n) e^(a/b t) cos 2 π n t + a/(2 π n b) ∫ e^(a/b t) · cos 2 π n t · dt. [B]

The last integral is still irreducible. To evade the difficulty, repeat the integration by parts of the left side, but treating it in the reverse way by writing:

{ u = sin 2 π n t; dv = e^(a/b t) · dt; .; whence { du = 2 π n · cos 2 π n t · dt; v = b/a e^(a/b t).

Inserting these, we get

∫ e^(a/b t) · sin 2 π n t · dt; = b/a · e^(a/b t) · sin 2 π n t - (2 π n b)/a ∫ e^(a/b t) · cos 2 π n t · dt. [C]

Noting that the final intractable integral in [C] is the same as that in [B], we may eliminate it, by multiplying [B] by (2 π n b)/a, and multiplying [c] by a/(2 π n b), and adding them.

The result, when cleared down, is:

∫ e^(a/b t) · sin 2 π n t · dt = e^(a/b t){(a b · sin 2 π n t - 2 π n b^2 · cos 2 π n t)/(a^2 + 4 π^2 n^2 b^2) } [D]

Inserting this value in [A], we get

y = g{(a · sin 2 π n t - 2 π n b · cos 2 π n t)/(a^2 + 4 π^2 n^2 b^2) }.

To simplify still further, let us imagine an angle φ such that tan φ = (2 π n b)/a.

Then

sin φ = (2 π n b)/√(a^2 + 4 π^2 n^2 b^2),

and

cos φ = a/√(a^2 + 4 π^2 n^2 b^2).

Substituting these, we get:

y = g (cos φ · sin 2 π n t - sin φ · cos 2 π n t)/√(a^2 + 4 π^2 n^2 b^2),

which may be written

y = g (sin (2 π n t - φ))/√(a^2 + 4 π^2 n^2 b^2),

which is the solution desired.

This is indeed none other than the equation of an alternating electric current, where g represents the amplitude of the electromotive force, n the frequency, a the resistance, b the coefficient of self-induction of the circuit, and φ is an angle of lag.

Example 4.

Suppose that M dx + N dy = 0.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XXI

## Calculus Made Easy > 21. Finding some solutions (part 4 of 7)

We could integrate this expression directly, if M were a function of x only, and N a function of y only; but, if both M and N are functions that depend on both x and y, how are we to integrate it? Is it itself an exact differential? That is: have M and N each been formed by partial differentiation from some common function U, or not? If they have, then

{ (∂ U)/(∂ x) = M,; (∂ U)/(∂ y) = N..

And if such a common function exists, then

(∂ U)/(∂ x) dx + (∂ U)/(∂ y) dy

is an exact differential (compare p. 172).

Now the test of the matter is this. If the expression is an exact differential, it must be true that

(d M)/dy = (d N)/dx; for then (d(d U))/(dx dy) = (d(d U))/(dy dx),

which is necessarily true.

Take as an illustration the equation

(1 + 3 x y) dx + x^2 dy = 0.

Is this an exact differential or not? Apply the test.

{ (d(1 + 3 x y))/dy = 3 x,; (d(x^2))/dx = 2 x,.

which do not agree. Therefore, it is not an exact differential, and the two functions 1 + 3 x y and x^2 have not come from a common original function.

It is possible in such cases to discover, however, an integrating factor, that is to say, a factor such that if both are multiplied by this factor, the expression will become an exact differential. There is no one rule for discovering such an integrating factor; but experience will usually suggest one. In the present instance 2 x will act as such. Multiplying by 2 x, we get

(2 x + 6 x^2 y) dx + 2 x^3 dy = 0.

Now apply the test to this.

{ (d(2 x + 6 x^2 y))/dy = 6 x^2,; (d(2 x^3))/dx = 6 x^2,.

which agrees. Hence this is an exact differential, and may be integrated. Now, if w = 2 x^3 y,

dw = 6 x^2 y dx + 2 x^3 dy.

Hence

∫ 6 x^2 y dx + ∫ 2 x^3 dy = w = 2 x^3 y

so that we get

U = x^2 + 2 x^3 y + C.

Example 5. Let (d^2y)/dt^2 + n^2 y = 0.

In this case we have a differential equation of the second degree, in which y appears in the form of a second differential coefficient, as well as in person.

Transposing, we have (d^2y)/dt^2 = -n^2 y.

It appears from this that we have to do with a function such that its second differential coefficient is proportional to itself, but with reversed sign. In Chapter XV, we found that there was such a function-namely, the sine (or the cosine also) which possessed this property. So, without further ado, we may infer that the solution will be of the form y = A sin (p t + q). However, let us go to work.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XXI

## Calculus Made Easy > 21. Finding some solutions (part 5 of 7)

Multiply both sides of the original equation by 2 dy/dt and integrate, giving us 2 (d^2y)/dt^2 dy/dt + 2 x^2 y dy/dt = 0, and, as

2 (d^2y)/dt^2 dy/dt = (d(dy/dt)^2)/(dt), (dy/dt)^2 + n^2(y^2 - C^2) = 0,

C being a constant. Then, taking the square roots,

dy/dt = -n √(y^2 - C^2) and dy/√(C^2 - y^2) = n · dt.

But it can be shown that (see p. 168)

1/√(C^2 - y^2) = (d(arcsin y/C))/dy

whence, passing from angles to sines,

arcsin y/C = n t + C_1 and y = C sin (n t + C_1),

where C_1 is a constant angle that comes in by integration.

Or, preferably, this may be written

y = A sin n t + B cos n t, which is the solution.

Example 6. (d^2y)/dt^2 - n^2 y = 0.

Here we have obviously to deal with a function y which is such that its second differential coefficient is proportional to itself. The only function we know that has this property is the exponential function (see p. 139), and we may be certain therefore that the solution of the equation will be of that form.

Proceeding as before, by multiplying through by 2 dy/dx, and integrating, we get 2 (d^2y)/dx^2 dy/dx - 2 x^2 y dy/dx = 0, and, as 2 (d^2y)/dx^2 dy/dx = (d(dy/dx)^2)/dx, (dy/dx)^2 - n^2(y^2 + c^2) = 0,

dy/dx - n √(y^2 + c^2) = 0,

where c is a constant, and dy/√(y^2 + c^2) = n dx.

Now, if w = log_e(y + √(y^2 + c^2)) = log_e u,

dw/du = 1/u, du/dy = 1 + y/√(y^2 + c^2) = (y + √(y^2 + c^2))/√(y^2 + c^2)

and

dw/dy = 1/√(y^2 + c^2).

Hence, integrating, this gives us

log_e(y + √(y^2 + c^2)) = n x + log_e C,; y + √(y^2 + c^2) = C e^(n x). (1)

Now

(y + √(y^2 + c^2)) × (-y + √(y^2 + c^2)) = c^2

whence

-y + √(y^2 + c^2) = (c^2)/C e^(-n x). (2)

Subtracting (2) from (1) and dividing by 2, we then have

y = 1/2 C e^(n x) - 1/2 (c^2)/C e^(-n x),

which is more conveniently written

y = A e^(n x) + B e^(-n x).

Or, the solution, which at first sight does not look as if it had anything to do with the original equation, shows that y consists of two terms, one of which grows logarithmically as x increases, and of a second term which dies away as x increases.

Example 7.

Let b (d^2y)/dt^2 + a dy/dt + g y = 0.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XXI

## Calculus Made Easy > 21. Finding some solutions (part 6 of 7)

Examination of this expression will show that, if b = 0, it has the form of Example 1, the solution of which was a negative exponential. On the other hand, if a = 0, its form becomes the same as that of Example 6, the solution of which is the sum of a positive and a negative exponential. It is therefore not very surprising to find that the solution of the present example is

y = (e^(-m t))(A e^(n t) + B e^(-n t)),; where m = a/(2 b) and n = √((a^2)/(4 b^2)) - g/b.

The steps by which this solution is reached are not given here; they may be found in advanced treatises.

Example 8.

(d^2y)/dt^2 = a^2 (d^2y)/dx^2.

It was seen (p. 174) that this equation was derived from the original

y = F(x + a t) + f(x - a t),

where F and f were any arbitrary functions of t.

Another way of dealing with it is to transform it by a change of variables into

(d^2y)/(du · dv) = 0,

where u = x + a t, and v = x - a t, leading to the same general solution. If we consider a case in which F vanishes, then we have simply

y = f(x - a t)

and this merely states that, at the time t = 0, y is a particular function of x, and may be looked upon as denoting that the curve of the relation of y to x has a particular shape. Then any change in the value of t is equivalent simply to an alteration in the origin from which x is reckoned. That is to say, it indicates that, the form of the function being conserved, it is propagated along the x direction with a uniform velocity a; so that whatever the value of the ordinate y at any particular time t_0 at any particular point x_0, the same value of y will appear at the subsequent time t_1 at a point further along, the abscissa of which is x_0 + a(t_1 - t_0). In this case the simplified equation represents the propagation of a wave (of any form) at a uniform speed along the x direction.

If the differential equation had been written

m (d^2y)/dt^2 = k (d^2y)/dx^2,

the solution would have been the same, but the velocity of propagation would have had the value

a = √(k/m).

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XXI

## Calculus Made Easy > 21. Finding some solutions (part 7 of 7)

You have now been personally conducted over the frontiers into the enchanted land. And in order that you may have a handy reference to the principal results, the author, in bidding you farewell, begs to present you with a passport in the shape of a convenient collection of standard forms (see pp. 249-251). In the middle column are set down a number of the functions which most commonly occur. The results of differentiating them are set down on the left; the results of integrating them are set down on the right. May you find them useful!

[8] We may write down any form of constant as the "constant of integration," and the form log_e C is adopted here by preference, because the other terms in this line of equation are, or are treated as logarithms; and it saves complications afterward if the added constant be of the same kind.

[9] Compare what was said about the "constant of integration," with reference to Fig. 48 on p. 184, and Fig. 51 on p. 187.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XXI
