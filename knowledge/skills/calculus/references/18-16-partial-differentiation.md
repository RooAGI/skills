<!-- membrick-skill-reference -->
# 16. Partial differentiation

## Calculus Made Easy > 16. Partial differentiation (part 1 of 3)

WE sometimes come across quantities that are functions of more than one independent variable. Thus, we may find a case where y depends on two other variable quantities, one of which we will call u and the other v. In symbols

y = f(u, v).

Take the simplest concrete case.

Let y = u × v.

What are we to do? If we were to treat v as a constant, and differentiate with respect to u, we should get

d y_v = v du

or if we treat u as a constant, and differentiate with respect to v, we should have:

d y_u = u dv.

The little letters here put as subscripts are to show which quantity has been taken as constant in the operation.

Another way of indicating that the differentiation has been performed only partially, that is, has been performed only with respect to one of the independent variables, is to write the differential coefficients with Greek deltas, like ∂, instead of little d. In this way

(∂ y)/(∂ u) = v,; (∂ y)/(∂ v) = u.

If we put in these values for v and u respectively, we shall have

. d y_v = (∂ y)/(∂ u) du,; d y_u = (∂ y)/(∂ v) dv, } which are partial differentials.

But, if you think of it, you will observe that the total variation of y depends on both these things at the same time. That is to say, if both are varying, the real dy ought to be written

dy = (∂ y)/(∂ u) du + (∂ y)/(∂ v) dv

and this is called a total differential. In some books it is written dy = (dy/du) du + (dy/dv) dv.

Example (1). Find the partial differential coefficients of the expression w = 2 a x^2 + 3 b x y + 4 c y^3. The answers are:

. (∂ w)/(∂ x) = 4 a x + 3 b y.; (∂ w)/(∂ y) = 3 b x + 12 c y^2. }

The first is obtained by supposing y constant, the second is obtained by supposing x constant; then

dw = (4 a x + 3 b y) dx + (3 b x + 12 c y^2) dy.

Example (2). Let z = x^y. Then, treating first y and then x as constant, we get in the usual way

. (∂ z)/(∂ x) = y x^(y - 1),; (∂ z)/(∂ y) = x^y × log_e x, }

so that dz = y x^(y - 1) dx + x^y log_e x dy.

Example (3). A cone having height h and radius of base r has volume V = 1/3 π r^2 h. If its height remains constant, while r changes, the ratio of change of volume, with respect to radius, is different from ratio of change of volume with respect to height which would occur if the height were varied and the radius kept constant, for

. (∂ V)/(∂ r) = (2 π)/3 r h,; (∂ V)/(∂ h) = π/3 r^2. }

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XVI

## Calculus Made Easy > 16. Partial differentiation (part 2 of 3)

The variation when both the radius and the height change is given by d V = (2 π)/3 r h d V + π/3 r^2 dh.

Example (4). In the following example F and f denote two arbitrary functions of any form whatsoever. For example, they may be sine-functions, or exponentials, or mere algebraic functions of the two independent variables, t and x. This being understood, let us take the expression

y = F(x + a t) + f(x - a t),

or,

y = F(w) + f(v)

where

w = x + a t, and v = x - a t.

Then

(∂ y)/(∂ x) = (∂ F(w))/(∂ w) · (∂ w)/(∂ x) + (∂ f(v))/(∂ v) · (∂ v)/(∂ x); = F′(w) · 1 + f′(v) · 1

(where the figure 1 is simply the coefficient of x in w and v); and

(∂^2y)/(∂ x^2) = F^(′ ′)(w) + f^(′ ′)(v).

Also (∂ y)/(∂ t) = (∂ F(w))/(∂ w) · (∂ w)/(∂ t) + (∂ f(v))/(∂ v) · (∂ v)/(∂ t)

= F′(w) · a - f′(v) a

and

(∂^2y)/(∂ t^2) = F^(′ ′)(w) a^2 + f^(′ ′)(v) a^2

whence

(∂^2y)/(∂ t^2) = a^2 (∂^2y)/(∂ x^2).

This differential equation is of immense importance in mathematical physics.

Maxima and Minima of Functions of two Independent Variables.

Example (5). Let us take up again Exercise IX., p. 107, No. 4.

Let x and y be the length of two of the portions of the string. The third is 30 - (x + y), and the area of the triangle is A = √(s(s - x)(s - y)(s - 30 + x + y)), where s is the half perimeter, 15, so that A = √(15 P), where

P = (15 - x)(15 - y)(x + y - 15); = x y^2 + x^2 y - 15 x^2 - 15 y^2 - 45 x y + 450 x + 450 y - 3375.

Clearly A is maximum when P is maximum.

d P = (∂ P)/(∂ x) dx + (∂ P)/(∂ y) dy.

For a maximum (clearly it will not be a minimum in this case), one must have simultaneously

(∂ P)/(∂ x) = 0 and (∂ P)/(∂ y) = 0

that is,

. 2 x y - 30 x + y^2 - 45 y + 450 = 0,; 2 x y - 30 y + x^2 - 45 x + 450 = 0. }

An immediate solution is x = y.

If we now introduce this condition in the value of P, we find

P = (15 - x)^2(2 x - 15) = 2 x^3 - 75 x^2 + 900 x - 3375.

For maximum or minimum, (d P)/dx = 6 x^2 - 150 x + 900 = 0, which gives x = 15 or x = 10.

Clearly x = 15 gives minimum area; x = 10 gives the maximum, for (d^2 P)/dx^2 = 12 x - 150, which is +30 for x = 15 and -30 for x = 10.

Example (6). Find the dimensions of an ordinary railway coal truck with rectangular ends, so that, for a given volume V the area of sides and floor together is as small as possible.

The truck is a rectangular box open at the top. Let x be the length and y be the width; then the depth is V/(x y). The surface area is S = x y + (2 V)/x + (2 V)/y

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XVI

## Calculus Made Easy > 16. Partial differentiation (part 3 of 3)

dS = (∂ S)/(∂ x) dx + (∂ S)/(∂ y) dy = (y - (2 V)/(x^2)) dx + (x - (2 V)/(y^2)) dy.

For minimum (clearly it won't be a maximum here),

y - (2 V)/(x^2) = 0, x - (2 V)/(y^2) = 0.

Here also, an immediate solution is x = y, so that S = x^2 + 4V/x, (d S)/dx = 2 x - (4 V)/(x^2) = 0 for minimum, and

x = ∛(2 V).

Exercises XV. (See page 263 for Answers.)

(1) Differentiate the expression (x^3)/3 - 2 x^3 y - 2 y^2 x + y/3 with respect to x alone, and with respect to y alone.

(2) Find the partial differential coefficients with respect to x, y and z, of the expression

x^2 y z + x y^2 z + x y z^2 + x^2 y^2 z^2.

(3) Let r^2 = (x - a)^2 + (y - b)^2 + (z - c)^2.

Find the value of (∂ r)/(∂ x) + (∂ r)/(∂ y) + (∂ r)/(∂ z). Also find the value of (∂^2r)/(∂ x^2) + ∂^2r/(∂ y^2) + (∂^2r)/(∂ z^2).

(4) Find the total differential of y = u^v.

(5) Find the total differential of y = u^3 sin v; of y = (sin x)^u; and of y = (log_e u)/v.

(6) Verify that the sum of three quantities x, y, z, whose product is a constant k, is maximum when these three quantities are equal.

(7) Find the maximum or minimum of the function

u = x + 2 x y + y.

(8) The post-office regulations state that no parcel is to be of such a size that its length plus its girth exceeds 6 feet. What is the greatest volume that can be sent by post (a) in the case of a package of rectangular cross section; (b) in the case of a package of circular cross section.

(9) Divide π into 3 parts such that the continued product of their sines may be a maximum or minimum.

(10) Find the maximum or minimum of u = (e^(x + y))/(x y).

(11) Find maximum and minimum of

u = y + 2 x - 2 log_e y - log_e x.

(12) A telpherage bucket of given capacity has the shape of a horizontal isosceles triangular prism with the apex underneath, and the opposite face open. Find its dimensions in order that the least amount of iron sheet may be used in its construction.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XVI
