<!-- membrick-skill-reference -->
# 18. Integrating as the reverse of differentiating

## Calculus Made Easy > 18. Integrating as the reverse of differentiating (part 1 of 7)

DIFFERENTIATING is the process by which when y is given us (as a function of x ), we can find dy/dx.

Like every other mathematical operation, the process of differentiation may be reversed; thus, if differentiating y = x^4 gives us dy/dx = 4 x^3; if one begins with dy/dx = 4 x^3 one would say that reversing the process would yield y = x^4. But here comes in a curious point. We should get dy/dx = 4 x^3 if we had begun with any of the following: x^4, or x^4 + a, or x^4 + c, or x^4 with any added constant. So it is clear that in working backwards from dy/dx to y, one must make provision for the possibility of there being an added constant, the value of which will be undetermined until ascertained in some other way. So, if differentiating x^n yields n x^(n - 1), going backwards from dy/dx = n x^(n - 1) will give us y = x^n + C; where C stands for the yet undetermined possible constant.

Clearly, in dealing with powers of x, the rule for working backwards will be: Increase the power by 1, then divide by that increased power, and add the undetermined constant.

So, in the case where

dy/dx = x^n,

working backwards, we get

y = 1/(n + 1) x^(n + 1) + C.

If differentiating the equation y = a x^n gives us

dy/dx = a n x^(n - 1),

it is a matter of common sense that beginning with

dy/dx = a n x^(n - 1),

and reversing the process, will give us

y = a x^n.

So, when we are dealing with a multiplying constant, we must simply put the constant as a multiplier of the result of the integration.

Thus, if dy/dx = 4 x^2, the reverse process gives us y = 4/3 x^3.

But this is incomplete. For we must remember that if we had started with

y = a x^n + C,

where C is any constant quantity whatever, we should equally have found

dy/dx = a n x^(n - 1).

So, therefore, when we reverse the process we must always remember to add on this undetermined constant, even if we do not yet know what its value will be.

This process, the reverse of differentiating, is called integrating; for it consists in finding the value of the whole quantity y when you are given only an expression for dy or for dy/dx. Hitherto we have as much as possible kept dy and dx together as a differential coefficient: henceforth we shall more often have to separate them.

If we begin with a simple case,

dy/dx = x^2.

We may write this, if we like, as

dy = x^2 dx.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XVIII

## Calculus Made Easy > 18. Integrating as the reverse of differentiating (part 2 of 7)

Now this is a "differential equation" which informs us that an element of y is equal to the corresponding element of x multiplied by x^2. Now, what we want is the integral; therefore, write down with the proper symbol the instructions to integrate both sides, thus:

∫ dy = ∫ x^2 dx.

[Note as to reading integrals: the above would be read thus:

"Integral dee-wy equals integral eks-squared dee-eks."]

We haven't yet integrated: we have only written down instructions to integrate—if we can. Let us try. Plenty of other fools can do it-why not we also? The left-hand side is simplicity itself. The sum of all the bits of y is the same thing as y itself. So we may at once put:

y = ∫ x^2 dx.

But when we come to the right-hand side of the equation we must remember that what we have got to sum up together is not all the dx's, but all such terms as x^2 dx; and this will not be the same as x^2 ∫ dx, because x^2 is not a constant. For some of the dx's will be multiplied by big values of x^2, and some will be multiplied by small values of x^2, according to what x happens to be. So we must bethink ourselves as to what we know about this process of integration being the reverse of differentiation. Now, our rule for this reversed process—see p. 189 ante—when dealing with x^n is "increase the power by one, and divide by the same number as this increased power." That is to say, x^2 dx will be changed[5] to 1/3 x^3. Put this into the equation; but don't forget to add the "constant of integration" C at the end. So we get:

y = 1/3 x^3 + C.

You have actually performed the integration. How easy!

Let us try another simple case.

Let

dy/dx = a x^12,

where a is any constant multiplier. Well, we found when differentiating (see p. 27) that any constant factor in the value of y reappeared unchanged in the value of dy/dx. In the reversed process of integrating, it will therefore also reappear in the value of y. So we may go to work as before, thus

dy = a x^12 · dx,; ∫ dy = ∫ a x^12 · dx,; ∫ dy = a ∫ x^12 dx,; y = a × 1/13 x^13 + C.

So that is done. How easy!

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XVIII

## Calculus Made Easy > 18. Integrating as the reverse of differentiating (part 3 of 7)

We begin to realize now that integrating is a process of finding our way back, as compared with differentiating. If ever, during differentiating, we have found any particular expression-in this example a x^12—we can find our way back to the y from which it was derived. The contrast between the two processes may be illustrated by the following remark due to a well-known teacher. If a stranger were set down in Trafalgar Square, and told to find his way to Euston Station, he might find the task hopeless. But if he had previously been personally conducted from Euston Station to Trafalgar Square, it would be comparatively easy to him to find his way back to Euston Station.

Integration of the Sum or Difference of two Functions.

Let

dy/dx = x^2 + x^3,

then

dy = x^2 dx + x^3 dx.

There is no reason why we should not integrate each term separately: for, as may be seen on p. 34, we found that when we differentiated the sum of two separate functions, the differential coefficient was simply the sum of the two separate differentiations. So, when we work backwards, integrating, the integration will be simply the sum of the two separate integrations.

Our instructions will then be:

∫ dy = ∫(x^2 + x^3) dx; = ∫ x^2 dx + ∫ x^3 dx; y = 1/3 x^3 + 1/4 x^4 + C.

If either of the terms had been a negative quantity, the corresponding term in the integral would have also been negative. So that differences are as readily dealt with as sums.

How to deal with Constant Terms.

Suppose there is in the expression to be integrated a constant term—such as this:

dy/dx = x^n + b.

This is laughably easy. For you have only to remember that when you differentiated the expression y = a x, the result was dy/dx = a. Hence, when you work the other way and integrate, the constant reappears multiplied by x. So we get

dy = x^n dx + b · dx,; ∫ dy = ∫ x^n dx + ∫ b dx,; y = 1/(n + 1) x^(n + 1) + b x + C.

Here are a lot of examples on which to try your newly acquired powers.

Examples.

(1) Given dy/dx = 24 x^11. Find y. Ans. y = 2x^12 + C.

(2) Find ∫(a + b)(x + 1) dx. It is (a + b) ∫(x + 1) dx or (a + b)[∫ x dx + ∫ dx] or (a + b)((x^2)/2 + x) + C.

(3) Given du/dt = g t^(1/2). Find u. Ans. u = 2/3 g t^(3/2) + C.

(4) dy/dx = x^3 - x^2 + x. Find y.

dy = (x^3 - x^2 + x) dx or; dy = x^3 dx - x^2 dx + x dx; y = ∫ x^3 dx - ∫ x^2 dx + ∫ x dx

and

y = 1/4 x^4 - 1/3 x^3 + 1/2 x^2 + C.

(5) Integrate 9.75 x^2.25 dx. Ans. y = 3 x^3.25 + C.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XVIII

## Calculus Made Easy > 18. Integrating as the reverse of differentiating (part 4 of 7)

All these are easy enough. Let us try another case.

Let dy/dx = a x^-1.

Proceeding as before, we will write

dy = a x^-1 · dx, ∫ dy = a ∫ x^-1 dx.

Well, but what is the integral of x^-1 dx?

If you look back amongst the results of differentiating x^2 and x^3 and x^n, etc., you will find we never got x^-1 from any one of them as the value of dy/dx. We got 3 x^2 from x^3; we got 2 x from x^2; we got 1 from x^1 (that is, from x itself); but we did not get x^-1 from x^0, for two very good reasons. First, x^0 is simply = 1, and is a constant, and could not have a differential coefficient. Secondly, even if it could be differentiated, its differential coefficient (got by slavishly following the usual rule) would be 0 × x^-1, and that multiplication by zero gives it zero value! Therefore when we now come to try to integrate x^-1 dx, we see that it does not come in anywhere in the powers of x that are given by the rule:

∫ x^n dx = 1/(n + 1) x^(n + 1).

It is an exceptional case.

Well; but try again. Look through all the various differentials obtained from various functions of x, and try to find amongst them x^-1. A sufficient search will show that we actually did get dy/dx = x^-1 as the result of differentiating the function y = log_e x (see p. 145).

Then, of course, since we know that differentiating log_e x gives us x^-1, we know that, by reversing the process, integrating dy = x^-1 dx will give us y = log_e x. But we must not forget the constant factor a that was given, nor must we omit to add the undetermined constant of integration. This then gives us as the solution to the present problem,

y = a log_e x + C.

N.B.—Here note this very remarkable fact, that we could not have integrated in the above case if we had not happened to know the corresponding differentiation. If no one had found out that differentiating log_e x gave x^-1, we should have been utterly stuck by the problem how to integrate x^-1 dx. Indeed it should be frankly admitted that this is one of the curious features of the integral calculus:—that you can't integrate anything before the reverse process of differentiating something else has yielded that expression which you want to integrate. No one, even to-day, is able to find the general integral of the expression,

dy/dx = a^(-x^2),

because a^(-x^2) has never yet been found to result from differentiating anything else.

Another simple case.

Find ∫(x + 1)(x + 2) dx.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XVIII

## Calculus Made Easy > 18. Integrating as the reverse of differentiating (part 5 of 7)

On looking at the function to be integrated, you remark that it is the product of two different functions of x. You could, you think, integrate (x + 1) dx by itself, or (x + 2) dx by itself. Of course you could. But what to do with a product? None of the differentiations you have learned have yielded you for the differential coefficient a product like this. Failing such, the simplest thing is to multiply up the two functions, and then integrate. This gives us

∫(x^2 + 3 x + 2) dx.

And this is the same as

∫ x^2 dx + ∫ 3 x dx + ∫ 2 dx.

And performing the integrations, we get

1/3 x^3 + 3/2 x^2 + 2 x + C.

Some other Integrals.

Now that we know that integration is the reverse of differentiation, we may at once look up the differential coefficients we already know, and see from what functions they were derived. This gives us the following integrals ready made:

x^-1 (p. 145); 1/(x + a) (p. 145); ∫ 1/(x + a) dx; e^x (p. 139); ∫ e^x dx; e^-x log_e x + C.; ∫ e^-x dx; = e^x + C.; = e^-x + C

(for if y = -1/(e^x), dy/dx = -(e^x × 0 - 1 × e^x)/(e^2x) = e^-x ).

sin x (p. 165); ∫ sin x dx = - cos x + C.; cos x (p. 163); ∫ cos x dx = sin x + C.

Also we may deduce the following:

log_e x; ∫ log_e x dx = x(log_e x - 1) + C

(for if y = x log_e x - x, dy/dx = x/x + log_e x - 1 = log_e x).

log_10 x; ∫ log_10 x dx = 0.4343 x(log_e x - 1) + C.; a^x (p. 146); ∫ a^x dx = (a^x)/(log_e a) + C.; cos a x; ∫ cos a x dx = 1/a sin a x + C

(for if y = sin a x, dy/dx = a cos a x; hence to get cos a x one must differentiate y = 1/a sin a x).

sin a x; ∫ sin a x dx = -1/a cos a x + C.

Try also cos^2 θ; a little dodge will simplify matters:

cos 2 θ = cos^2 θ - sin^2 θ = 2 cos^2 θ - 1; hence cos^2 θ = 1/2 (cos 2 θ + 1),

and

∫ cos^2 θ dθ = 1/2 ∫(cos 2 θ + 1) dθ; = 1/2 ∫ cos 2 θ dθ + 1/2 ∫ dθ.; = (sin 2 θ)/4 + θ/2 + C.(See also p. 225).

See also the Table of Standard Forms on pp. 249-251. You should make such a table for yourself, putting in it only the general functions which you have successfully differentiated and integrated. See to it that it grows steadily!

On Double and Triple Integrals.

In many cases it is necessary to integrate some expression for two or more variables contained in it; and in that case the sign of integration appears more than once. Thus,

∬ f(x, y,) dx dy

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XVIII

## Calculus Made Easy > 18. Integrating as the reverse of differentiating (part 6 of 7)

means that some function of the variables x and y has to be integrated for each. It does not matter in which order they are done. Thus, take the function x^2 + y^2. Integrating it with respect to x gives us:

∫(x^2 + y^2) dx = 1/3 x^3 + x y^2.

Now, integrate this with respect to y:

∫(1/3 x^3 + x y^2) dy = 1/3 x^3 y + 1/3 x y^3,

to which of course a constant is to be added. If we had reversed the order of the operations, the result would have been the same.

In dealing with areas of surfaces and of solids, we have often to integrate both for length and breadth, and thus have integrals of the form

∬ u · dx dy,

where u is some property that depends, at each point, on x and on y. This would then be called a surface-integral. It indicates that the value of all such elements as u · dx · dy (that is to say, of the value of u over a little rectangle dx long and dy broad) has to be summed up over the whole length and whole breadth.

Similarly in the case of solids, where we deal with three dimensions. Consider any element of volume, the small cube whose dimensions are dx dy dz. If the figure of the solid be expressed by the function f(x, y, z), then the whole solid will have the volume-integral,

volume = ∭ f(x, y, z) · dx · dy · dz.

Naturally, such integrations have to be taken between appropriate limits[6] in each dimension; and the integration cannot be performed unless one knows in what way the boundaries of the surface depend on x, y, and z. If the limits for x are from x_1 to x_2, those for y from y_1 to y_2, and those for z from z_1 to z_2, then clearly we have

volume = ∫_(z 1)^(z 2) ∫_(y 1)^(y 2) ∫_(x 1)^(x 2) f(x, y, z) · dx · dy · dz.

There are of course plenty of complicated and difficult cases; but, in general, it is quite easy to see the significance of the symbols where they are intended to indicate that a certain integration has to be performed over a given surface, or throughout a given solid space.

Exercises XVII. (See p. 264 for the Answers.)

(1) Find ∫ y dx when y^2 = 4 a x.

(2) Find ∫ 3/(x^4) dx.

(3) Find ∫ 1/a x^3 dx.

(4) Find ∫(x^2 + a) dx.

(5) Integrate 5 x^(-7/2).

(6) Find ∫(4 x^3 + 3 x^2 + 2 x + 1) dx.

(7) If dy/dx = (a x)/2 + (b x^2)/3 + (c x^3)/4; find y.

(8) Find ∫((x^2 + a)/(x + a)) dx.

(9) Find ∫(x + 3)^3 dx.

(10) Find ∫(x + 2)(x - a) dx.

(11) Find ∫(√(x) + ∛(x)) 3 a^2 dx.

(12) Find ∫(sin θ - 1/2) dθ/3.

(13) Find ∫ cos^2 a θ dθ.

(14) Find ∫ sin^2 θ dθ.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XVIII

## Calculus Made Easy > 18. Integrating as the reverse of differentiating (part 7 of 7)

(15) Find ∫ sin^2 a θ dθ.

(16) Find ∫ e^(3 x) dx.

(17) Find ∫ dx/(1 + x).

(18) Find ∫ dx/(1 - x).

[5] [You may ask, what has become of the little dx at the end? Well, remember that it was really part of the differential coefficient, and when changed over to the right-hand side, as in the x^2 dx, serves as a reminder that x is the independent variable with respect to which the operation is to be effected; and, as the result of the product being totalled up, the power of x has increased by one. You will soon become familiar with all this.]

[6] See p. 206 for integration between limits.

Source: Silvanus P. Thompson, Calculus Made Easy, 1910. https://www.gutenberg.org/cache/epub/33283/pg33283-images.html#CHAPTER_XVIII
