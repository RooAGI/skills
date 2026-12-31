<!-- membrick-skill-reference -->
# 9. Introducing a useful dodge

## Calculus Made Easy > 9. Introducing a useful dodge (part 1 of 3)

SOMETIMES one is stumped by finding that the expression to be differentiated is too complicated to tackle directly.

Thus, the equation

y = (x^2 + a^2)^(3/2)

is awkward to a beginner.

Now the dodge to turn the difficulty is this: Write some symbol, such as u, for the expression x^2 + a^2; then the equation becomes

y = u^(3/2),

which you can easily manage; for

dy/du = 3/2 u^(1/2).

Then tackle the expression

u = x^2 + a^2,

and differentiate it with respect to x,

du/dx = 2 x.

Then all that remains is plain sailing;

for dy/dx = dy/du × du/dx

that is,

dy/dx = 3/2 u^(1/2) × 2 x; = 3/2 (x^2 + a^2)^(1/2) × 2 x; = 3 x(x^2 + a^2)^(1/2)

and so the trick is done.

By and bye, when you have learned how to deal with sines, and cosines, and exponentials, you will find this dodge of increasing usefulness.

Examples.

Let us practise this dodge on a few examples.

(1) Differentiate y = √(a + x).

Let a + x = u.

du/dx = 1; y = u^(1/2); dy/du = 1/2 u^(-1/2) = 1/2 (a + x)^(-1/2).; dy/dx = dy/du × du/dx = 1/(2 √(a + x)).

(2) Differentiate y = 1/√(a + x^2).

Let a + x^2 = u.

du/dx = 2 x; y = u^(-1/2); dy/du = -1/2 u^(-3/2).; dy/dx = dy/du × du/dx = -x/(√((a + x^2)^3)).

(3) Differentiate y = (m - n x^(2/3) + p/(x^(4/3)))^a.

Let m - n x^(2/3) + p x^(-4/3) = u.

du/dx = -2/3 n x^(-1/3) - 4/3 p x^(-7/3); y = u^a; dy/du = a u^(a - 1).; dy/dx = dy/du × du/dx = -a(m - n x^(2/3) + p/(x^(4/3)))^(a - 1)(2/3 n x^(-1/3) + 4/3 p x^(-7/3)).

(4) Differentiate y = 1/√(x^3 - a^2).

Let u = x^3 - a^2.

du/dx = 3 x^2; y = u^(-1/2); dy/du = -1/2 (x^3 - a^2)^(-3/2).; dy/dx = dy/du × du/dx = -(3 x^2)/(2 √((x^3 - a^2)^3)).

(5) Differentiate y = √((1 - x)/(1 + x)).

Write this as y = ((1 - x)^(1/2))/((1 + x)^(1/2)).

dy/dx = ((1 + x)^(1/2) (d(1 - x)^(1/2))/dx - (1 - x)^(1/2) (d(1 + x)^(1/2))/dx)/(1 + x).

(We may also write y = (1 - x)^(1/2)(1 + x)^(-1/2) and differentiate as a product.)

Proceeding as in example (1) above, we get

(d(1 - x)^(1/2))/dx = -1/(2 √(1 - x)); and (d(1 + x)^(1/2))/dx = 1/(2 √(1 + x)).

Hence

dy/dx = -((1 + x)^(1/2))/(2(1 + x) √(1 - x)) - ((1 - x)^(1/2))/(2(1 + x) √(1 + x)); = -1/(2 √(1 + x) √(1 - x)) - √(1 - x)/(2 √((1 + x)^3))

or

dy/dx = -1/((1 + x) √(1 - x^2)).

(6) Differentiate y = √((x^3)/(1 + x^2)).

We may write this

y = x^(3/2)(1 + x^2)^(-1/2); dy/dx = 3/2 x^(1/2)(1 + x^2)^(-1/2) + x^(3/2) × (d[(1 + x^2)^(-1/2)])/(dx).

Differentiating (1 + x^2)^(-1/2), as shown in example (2) above, we get

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_IX

## Calculus Made Easy > 9. Introducing a useful dodge (part 2 of 3)

(d[(1 + x^2)^(-1/2)])/dx = -x/(√((1 + x^2)^3))

so that

dy/dx = (3 √(x))/(2 √(1 + x^2)) - √(x^5)/(√((1 + x^2)^3)) = (√(x)(3 + x^2))/(2 √((1 + x^2)^3)).

(7) Differentiate y = (x + √(x^2 + x + a))^3.

Let x + √(x^2 + x + a) = u.

du/dx = 1 + (d[(x^2 + x + a)^(1/2)])/dx.; y = u^3; and dy/du = 3 u^2 = 3(x + √(x^2 + x + a))^2.

Now let (x^2 + x + a)^(1/2) = v and (x^2 + x + a) = w.

dw/dx = 2 x + 1; v = w^(1/2); dv/dw = 1/2 w^(-1/2).; dv/dx = dv/dw × dw/dx = 1/2 (x^2 + x + a)^(-1/2)(2 x + 1).

Hence du/dx = 1 + (2 x + 1)/(2 √(x^2 + x + a)),

dy/dx = dy/du × du/dx; = 3(x + √(x^2 + x + a))^2(1 + (2 x + 1)/(2 √(x^2 + x + a))).

(8) Differentiate y = √((a^2 + x^2)/(a^2 - x^2)) ∛((a^2 - x^2)/(a^2 + x^2)).

We get

y = ((a^2 + x^2)^(1/2)(a^2 - x^2)^(1/3))/((a^2 - x^2)^(1/2)(a^2 + x^2)^(1/3)) = (a^2 + x^2)^(1/6)(a^2 - x^2)^(-1/6).; dy/dx = (a^2 + x^2)^(1/6) (d[(a^2 - x^2)^(-1/6)])/(dx) + (d[(a^2 + x^2)^(1/6)])/((a^2 - x^2)^(1/6) dx).

Let u = (a^2 - x^2)^(-1/6) and v = (a^2 - x^2).

u = v^(-1/6); du/dv = -1/6 v^(-7/6); dv/dx = -2 x.; du/dx = du/dv × dv/dx = 1/3 x(a^2 - x^2)^(-7/6).

Let w = (a^2 + x^2)^(1/6) and z = (a^2 + x^2).

w = z^(1/6); dw/dz = 1/6 z^(-5/6); dz/dx = 2 x.; dw/dx = dw/dz × dz/dx = 1/3 x(a^2 + x^2)^(-5/6).

Hence

dy/dx = (a^2 + x^2)^(1/6) x/(3(a^2 - x^2)^(7/6)) + x/(3(a^2 - x^2)^(1/6)(a^2 + x^2)^(5/6)); dy/dx = x/3 [[root 6]((a^2 + x^2)/((a^2 - x^2)^7)) + 1/(.[root 6]((a^2 - x^2)(a^2 + x^2)^5)]) ].

(9) Differentiate y^n with respect to y^5.

(d(y^n))/(d(y^5)) = (n y^(n - 1))/(5 y^(5 - 1)) = n/5 y^(n - 5).

(10) Find the first and second differential coefficients of y = x/b √((a - x) x).

dy/dx = x/b (d{[(a - x) x]^(1/2)})/dx + (√((a - x) x))/b.

Let [(a - x) x]^(1/2) = u and let (a - x) x = w; then u = w^(1/2).

du/dw = 1/2 w^(-1/2) = 1/(2 w^(1/2)) = 1/(2 √((a - x) x)).; dw/dx = a - 2 x.; du/dw × dw/dx = du/dx = (a - 2 x)/(2 √((a - x) x)).

Hence

dy/dx = (x(a - 2 x))/(2 b √((a - x) x)) + (√((a - x) x))/b = (x(3 a - 4 x))/(2 b √((a - x) x)).

Now

(d^2y)/dx^2 = (2 b √((a - x) x)(3 a - 8 x) - ((3 a x - 4 x^2) b(a - 2 x))/(√((a - x) x)))/(4 b^2(a - x) x); = (3 a^2 - 12 a x + 8 x^2)/(4 b(a - x) √((a - x) x)).

(We shall need these two last differential coefficients later on. See Ex. X. No. 11.)

Exercises VI. (See page 255 for Answers.)

Differentiate the following:

(1) y = √(x^2 + 1).

(2) y = √(x^2 + a^2).

(3) y = 1/√(a + x).

(4) y = a/√(a - x^2).

(5) y = √(x^2 - a^2)/(x^2).

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_IX

## Calculus Made Easy > 9. Introducing a useful dodge (part 3 of 3)

(6) y = (∛(x^4 + a))/([root 2](x^3 + a)).

(7) y = (a^2 + x^2)/((a + x)^2).

(8) Differentiate y^5 with respect to y^2.

(9) Differentiate y = √(1 - θ^2)/(1 - θ).

The process can be extended to three or more differential coefficients, so that dy/dx = dy/dz × dz/dv × dv/dx.

Examples.

(1) If z = 3 x^4; v = 7/(z^2); y = √(1 + v), find dv/dx.

We have

dy/dv = 1/(2 √(1 + v)); dv/dz = -14/(z^3); dz/dx = 12 x^3.; dy/dx = -(168 x^3)/((2 √(1 + v)) z^3) = -28/(3 x^5 √(9 x^8 + 7)).

(2) If t = 1/(5 √(θ)); x = t^3 + t/2; v = (7 x^2)/(∛(x - 1)), find dv/dθ.

dv/dx = (7 x(5 x - 6))/(3 ∛((x - 1)^4)); dx/dt = 3 t^2 + 1/2; dt/dθ = -1/(10 √(θ^3)).

Hence

dv/dθ = -(7 x(5 x - 6)(3 t^2 + 1/2))/(30 ∛((x - 1)^4) √(θ^3)),

an expression in which x must be replaced by its value, and t by its value in terms of θ.

(3) If θ = (3 a^2 x)/√(x^3); ω = √(1 - θ^2)/(1 + θ) and φ = √(3) - 1/(ω √(2)), find (d φ)/dx.

We get

θ = 3 a^2 x^(-1/2); ω = √((1 - θ)/(1 + θ)); and φ = √(3) - 1/√(2) ω^-1.; dθ/dx = -(3 a^2)/(2 √(x^3)); (d ω)/dθ = -1/((1 + θ) √(1 - θ^2))

(see example 5, p. 68); and

(d φ)/(d ω) = 1/(√(2) ω^2).

So that dθ/dx = 1/(√(2) × ω^2) × 1/((1 + θ) √(1 - θ^2)) × (3 a^2)/(2 √(x^3)).

Replace now first ω, then θ by its value.

Exercises VII. You can now successfully try the following. (See page 256 for Answers.)

(1) If u = 1/2 x^3; v = 3(u + u^2) and w = 1/(v^2), find dw/dx.

(2) If y = 3 x^2 + √(2); z = √(1 + y) and v = 1/(√(3) + 4 z), find dv/dx.

(3) If y = (x^3)/√(3); z = (1 + y)^2 and u = 1/√(1 + z), find du/dx.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_IX
