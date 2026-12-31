<!-- membrick-skill-reference -->
# 20. Dodges, pitfalls, and triumphs

## Calculus Made Easy > 20. Dodges, pitfalls, and triumphs (part 1 of 4)

Dodges. A great part of the labour of integrating things consists in licking them into some shape that can be integrated. The books-and by this is meant the serious books-on the Integral Calculus are full of plans and methods and dodges and artifices for this kind of work. The following are a few of them.

Integration by Parts. This name is given to a dodge, the formula for which is

∫ u dx = u x - ∫ x du + C.

It is useful in some cases that you can't tackle directly, for it shows that if in any case ∫ x du can be found, then ∫ u dx can also be found. The formula can be deduced as follows. From p. 37, we have,

d(u x) = u dx + x du,

which may be written

u(dx) = d(u x) - x du,

which by direct integration gives the above expression.

Examples.

(1) Find ∫ w · sin w dw.

Write u = w, and for sin w · dw write dx. We shall then have du = dw, while ∫ sin w · dw = - cos w = x.

Putting these into the formula, we get

∫ w · sin w dw = w(- cos w) - ∫- cos w dw; = -w cos w + sin w + C.

(2) Find ∫ x e^x dx.

Write

u = x, e^x dx = dv

then

du = dx, v = e^x,

and

∫ x e^x dx = x e^x - ∫ e^x dx (by the formula); = x e^x - e^x = e^x(x - 1) + C.

(3) Try ∫ cos^2 θ dθ.

u = cos θ, cos θ dθ = dv.

Hence du = - sin θ dθ, v = sin θ,; ∫ cos^2 θ dθ = cos θ sin θ + ∫ sin^2 θ dθ; = (2 cos θ sin θ)/2 + ∫(1 - cos^2 θ) dθ; = (sin 2 θ)/2 + ∫ dθ - ∫ cos^2 θ dθ.

Hence

2 ∫ cos^2 θ dθ = (sin 2 θ)/2 + θ

and

∫ cos^2 θ dθ = (sin 2 θ)/4 + θ/2 + C.

(4) Find ∫ x^2 sin x dx.

Write

x^2 = u, sin x dx = dv

then

du = 2 x dx, v = - cos x,

∫ x^2 sin x dx = -x^2 cos x + 2 ∫ x cos x dx.

Now find ∫ x cos x dx, integrating by parts (as in Example 1 above):

∫ x cos x dx = x sin x + cos x + C.

Hence

∫ x^2 sin x dx = -x^2 cos x + 2 x sin x + 2 cos x + C′; = 2[x sin x + cos x(1 - (x^2)/2)] + C′.

(5) Find ∫ √(1 - x^2) dx.

Write

u = √(1 - x^2), dx = dv

then

du = -(x dx)/√(1 - x^2)

(see Chap. IX., p. 66). and x = v; so that

∫ √(1 - x^2) dx = x √(1 - x^2) + ∫ (x^2 dx)/√(1 - x^2).

Here we may use a little dodge, for we can write

∫ √(1 - x^2) dx = ∫ ((1 - x^2) dx)/√(1 - x^2) = ∫ dx/√(1 - x^2) - ∫ (x^2 dx)/√(1 - x^2).

Adding these two last equations, we get rid of ∫ (x^2 dx)/√(1 - x^2), and we have

2 ∫ √(1 - x^2) dx = x √(1 - x^2) + ∫ dx/√(1 - x^2).

Do you remember meeting dx/√(1 - x^2)? it is got by differentiating y = arcsin x (see p. 168); hence its integral is arcsin x, and so

∫ √(1 - x^2) dx = (x √(1 - x^2))/2 + 1/2 arcsin x + C.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XX

## Calculus Made Easy > 20. Dodges, pitfalls, and triumphs (part 2 of 4)

You can try now some exercises by yourself; you will find some at the end of this chapter.

Substitution. This is the same dodge as explained in Chap. IX., p. 66. Let us illustrate its application to integration by a few examples.

(1) ∫ √(3 + x) dx.

Let

3 + x = u, dx = du

replace

∫ u^(1/2) du = 2/3 u^(3/2) = 2/3 (3 + x)^(3/2).

(2) ∫ dx/(e^x + e^-x).

Let

e^x = u, du/dx = e^x, and dx = du/(e^x)

so that

∫ dx/(e^x + e^-x) = ∫ du/(e^x(e^x + e^-x)) = ∫ du/(u(u + 1/u)) = ∫ du/(u^2 + 1).

du/(1 + u^2) is the result of differentiating arctan x. Hence the integral is arc tan e^x.

(3) ∫ dx/(x^2 + 2 x + 3) = ∫ dx/(x^2 + 2 x + 1 + 2) = ∫ dx/((x + 1)^2 + (√(2))^2).

Let

x + 1 = u, dx = du

then the integral becomes ∫ du/(u^2 + (√(2))^2); but du/(u^2 + a^2) is the result of differentiating u = 1/a arctan u/a.

Hence one has finally 1/√(2) arctan (x + 1)/√(2) for the value of the given integral.

Formulæ of Reduction are special forms applicable chiefly to binomial and trigonometrical expressions that have to be integrated, and have to be reduced into some form of which the integral is known.

Rationalization, and Factorization of Denominator are dodges applicable in special cases, but they do not admit of any short or general explanation. Much practice is needed to become familiar with these preparatory processes.

The following example shows how the process of splitting into partial fractions, which we learned in Chap. XIII., p. 118, can be made use of in integration.

Take again ∫ dx/(x^2 + 2 x + 3); if we split 1/(x^2 + 2 x + 3) into partial fractions, this becomes (see p. 230):

1/(2 √(-2)) [∫ dx/(x + 1 - √(-2)) - ∫ dx/(x + 1 + √(-2)) ]; = 1/(2 √(-2)) log_e (x + 1 - √(-2))/(x + 1 + √(-2)).

Notice that the same integral can be expressed sometimes in more than one way (which are equivalent to one another).

Pitfalls. A beginner is liable to overlook certain points that a practised hand would avoid; such as the use of factors that are equivalent to either zero or infinity, and the occurrence of indeterminate quantities such as 0/0. There is no golden rule that will meet every possible case. Nothing but practice and intelligent care will avail. An example of a pitfall which had to be circumvented arose in Chap. XVIII., p. 189, when we came to the problem of integrating x^-1 dx.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XX

## Calculus Made Easy > 20. Dodges, pitfalls, and triumphs (part 3 of 4)

Triumphs. By triumphs must be understood the successes with which the calculus has been applied to the solution of problems otherwise intractable. Often in the consideration of physical relations one is able to build up an expression for the law governing the interaction of the parts or of the forces that govern them, such expression being naturally in the form of a differential equation, that is an equation containing differential coefficients with or without other algebraic quantities. And when such a differential equation has been found, one can get no further until it has been integrated. Generally it is much easier to state the appropriate differential equation than to solve it: the real trouble begins then only when one wants to integrate, unless indeed the equation is seen to possess some standard form of which the integral is known, and then the triumph is easy. The equation which results from integrating a differential equation is called[7] its "solution"; and it is quite astonishing how in many cases the solution looks as if it had no relation to the differential equation of which it is the integrated form. The solution often seems as different from the original expression as a butterfly does from the caterpillar that it was. Who would have supposed that such an innocent thing as

dy/dx = 1/(a^2 - x^2)

could blossom out into

y = 1/(2 a) log_e (a + x)/(a - x) + C?

yet the latter is the solution of the former.

As a last example, let us work out the above together.

By partial fractions,

1/(a^2 - x^2) = 1/(2 a(a + x)) + 1/(2 a(a - x)),; dy = dx/(2 a(a + x)) + dx/(2 a(a - x)),; y = 1/(2 a) (∫ dx/(a + x) + ∫ dx/(a - x)); = 1/(2 a) (log_e(a + x) - log_e(a - x)); = 1/(2 a) log_e (a + x)/(a - x) + C.

Not a very difficult metamorphosis!

There are whole treatises, such as Boole's Differential Equations, devoted to the subject of thus finding the "solutions" for different original forms.

Exercises XIX. (See p. 266 for Answers.)

(1) Find ∫ √(a^2 - x^2) dx.

(2) Find ∫ x log_e x dx.

(3) Find ∫ x^a log_e x dx.

(4) Find ∫ e^x cos e^x dx.

(5) Find ∫ 1/x cos (log_e x) dx.

(6) Find ∫ x^2 e^x dx.

(7) Find ∫ ((log_e x)^a)/x dx.

(8) Find ∫ dx/(x log_e x).

(9) Find ∫ (5 x + 1)/(x^2 + x - 2) dx.

(10) Find ∫ ((x^2 - 3) dx)/(x^3 - 7 x + 6).

(11) Find ∫ (b dx)/(x^2 - a^2).

(12) Find ∫ (4 x dx)/(x^4 - 1).

(13) Find ∫ dx/(1 - x^4).

(14) Find ∫ dx/(x √(a - b x^2)).

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XX

## Calculus Made Easy > 20. Dodges, pitfalls, and triumphs (part 4 of 4)

[7] This means that the actual result of solving it is called its "solution." But many mathematicians would say, with Professor Forsyth, "every differential equation is considered as solved when the value of the dependent variable is expressed as a function of the independent variable by means either of known functions, or of integrals, whether the integrations in the latter can or cannot be expressed in terms of functions already known."

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XX
