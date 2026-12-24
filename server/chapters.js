// Original RIF chapters. Keep in the authenticated endpoint.
export const chapters = [
`Indices and Surds|Algebra toolkit
The decimal 2.828 approximates √8. Writing √8 as 2√2 makes it easy to see why √8 + √2 equals 3√2 exactly. Exact forms let us see shared factors, cancel terms and solve equations without rounding.
##Extend the meaning of a power
~Powers and roots › For positive a, a^(−n) = 1/a^n. In a^(m/n), n gives the root and m gives the power. Remember that √(x²) = |x|.
For a positive base a, a^m × a^n = a^(m+n). For positive integer indices, count the factors to see why. Dividing removes factors, so a^m / a^n = a^(m−n). Raising a power to a power multiplies indices because the entire group is repeated.
>Zero, negative and fractional indices
Divide a³ by itself. The quotient is 1 and the index rule gives a⁰, so a⁰ = 1. Dividing a² by a⁵ leaves 1/a³. That is the meaning of a^(−3).
If (a^(1/2))² = a, the positive value a^(1/2) is √a. More generally a^(m/n) means take an nth root and raise the result to m. For 27^(−2/3), the cube root is 3, squaring gives 9, and the negative sign takes the reciprocal, 1/9.
When variables can be negative, take care with square roots. √(x²) = |x|. Substituting −4 proves why simply writing x would sometimes fail.
>Match the bases
Solve 8^(x−1) = 4^(x+1). Both sides are powers of 2. Write 2^(3x−3) = 2^(2x+2). Equal powers of this base have equal indices, so 3x − 3 = 2x + 2 and x = 5. Both sides are then 2¹².
?Simplify (16x⁸)^(3/4) for x > 0. › The fourth root gives 2x². Cubing gives 8x⁶. Check x = 1 to verify the coefficient.
?Solve 9^x = 27^(x−2). › Use base 3. Equating indices gives 2x = 3x − 6 and x = 6.
##Extract a square factor
~Simplifying surds › Factor out the largest perfect square. Only like roots combine. For example, √12 + √27 = 2√3 + 3√3 = 5√3.
For non-negative a and b, √(ab) = √a × √b. Search for a perfect square inside the root. Only like radicals can be collected, just as 2x and 3x combine but 2x and 3y cannot.
>Find an exact perimeter
A rectangle has sides √48 and √27 centimetres. Since √48 = 4√3 and √27 = 3√3, the perimeter is 2(4√3 + 3√3) = 14√3 cm. Its area is 4√3 × 3√3 = 36 cm². An irrational length can give a rational area.
?Simplify √72 − √32 + √8. › Extract 36, 16 and 4 respectively. This gives (6 − 4 + 2)√2 = 4√2.
##Remove a root from a denominator
~Rationalising › For a single root, multiply top and bottom by that root. For a sum or difference such as 3 + √5, use the conjugate 3 − √5.
The identity (a + b)(a − b) = a² − b² cancels the middle terms. The partner with the sign reversed is called the conjugate. Multiply numerator and denominator by the same nonzero quantity to preserve the value.
>Choose the conjugate
Simplify 6/(√7 − 1). Multiply above and below by √7 + 1. The denominator becomes 7 − 1 = 6. The numerator becomes 6(√7 + 1), leaving √7 + 1. Check by multiplying the answer by the original denominator.
For a single root, 5/√3 becomes 5√3/3. There is no second term to cancel.
?Rationalise 4/(3 + √5). › Use 3 − √5. The denominator is 9 − 5 = 4, giving 3 − √5.
?A pupil writes √(9 + 16) = 3 + 4. Explain the error. › The left side is √25 = 5. Squaring the proposed answer gives 49 because the extra term 2 × 3 × 4 appears. The square root of a sum is generally different from the sum of the square roots.
##Compare exact quantities
?Two paths have lengths √50 + √8 metres and 10 metres. Which is shorter? Express the exact difference as a fraction with a positive rational numerator using the conjugate. Explain why a rounded answer alone could be misleading. › The first path has length 7√2. Its square is 98, below 100, so it is shorter because both lengths are positive. The gap is 10 − 7√2. ¶ Multiplying this difference by its conjugate gives 100 − 98 = 2, so the gap can also be written 2/(10 + 7√2). Rounding both lengths to the nearest metre gives 10 m and conceals the difference.
!What does a negative exponent do? › It takes a reciprocal. The base must be nonzero.
!How do you collect surds? › Extract square factors and combine only matching roots.
!Why multiply by the conjugate? › The difference of squares removes the irrational cross terms.
%Find 8^(−2/3). › 1/4 › 4 › −4 › 1/2
%Simplify √20 + √5. › 3√5 › 5 › 2√5 › √30
%Which expression equals 1/(√3 − 1)? › (√3 + 1)/2 › √3 + 1 › (√3 − 1)/2 › 2√3`,
`Quadratic Functions|2.1–2.5
A ball rises, slows and falls. The height at launch, the highest point and the moment it lands are different features of one curve. Three algebraic forms of a quadratic put those features within reach.
##Read the shape
~Turning point › In y = a(x − h)² + k the vertex is (h, k). The value k is a minimum if a > 0 and a maximum if a < 0. Check the allowed interval.
For y = ax² + bx + c with a ≠ 0, the intercept on the vertical axis is c. A positive a opens the parabola upwards. A negative a opens it downwards. In vertex form a(x − h)² + k, the squared part vanishes at x = h. The turning point is (h, k) and the axis of symmetry is x = h.
>Complete the square with a multiplier
Rewrite 2x² − 12x + 13. Factor 2 out of the first two terms to get 2(x² − 6x) + 13. Half of −6 is −3. Since (x − 3)² = x² − 6x + 9, subtract 9 inside the brackets.
This gives 2[(x − 3)² − 9] + 13 = 2(x − 3)² − 5. The minimum value is −5, reached at x = 3. A calculus check gives f′(x) = 4x − 12, zero at 3, and f″(x) = 4 > 0.
For 1 ≤ x ≤ 4, compare the vertex with both ends. The values are 3, −5 and −3. Therefore −5 ≤ y ≤ 3. On 4 ≤ x ≤ 6 the vertex is outside the interval, and the range becomes −3 ≤ y ≤ 13.
@quadratic
?Find the maximum of 12x − 2x² + 1. › Write −2(x − 3)² + 19. The maximum is 19 at x = 3. The negative multiplier makes every move from 3 decrease the value.
##Choose a root method
~Finding roots › Set the quadratic equal to zero. Factorise, complete the square or use the quadratic formula. When taking a square root, consider both signs.
A root is an input where the graph reaches height zero. If the expression factorises easily, use the zero-product rule. Otherwise complete the square or use the quadratic formula. Always put the equation in the form ax² + bx + c = 0 before identifying its coefficients.
>Three routes to roots
For 2x² − 5x − 3 = 0 split the middle term into −6x + x. Grouping gives (2x + 1)(x − 3) = 0, so x = −1/2 or 3.
For 2(x − 3)² − 5 = 0 isolate the square. Taking both signs gives x = 3 ± √(5/2).
The general formula x = (−b ± √(b² − 4ac))/(2a) gives the same result for 2x² − 12x + 13 = 0. Here the discriminant is 144 − 104 = 40, giving (12 ± √40)/4.
?Solve 3x² + 2x − 2 = 0 exactly. › The discriminant is 4 + 24 = 28. The roots are (−2 ± √28)/6 = (−1 ± √7)/3.
##Count intersections before solving
~Counting roots › For D = b² − 4ac, a positive value gives two real roots, zero gives a repeated root and a negative value gives no real roots. For a line and a parabola, equate their heights first.
Write D = b² − 4ac. If D > 0 the square root gives two distinct real roots. If D = 0 the roots coincide. If D < 0 no real square root exists. To compare a line and a parabola, first set their heights equal and apply this rule to the resulting quadratic.
>Find a tangent without calculus
For y = x² − 4x + 6 and y = x + k, the intersection equation is x² − 5x + 6 − k = 0. Its discriminant is 25 − 4(6 − k) = 1 + 4k.
Tangency requires k = −1/4. The repeated root is 5/2 and the height is 9/4. Larger k gives two intersections and smaller k gives none.
?For which p does x² + px + 9 = 0 have no real roots? › Require p² − 36 < 0, giving −6 < p < 6. At either boundary the roots coincide.
##Read intervals from a sketch
~Inequalities › Mark each root, test a value in each interval and keep the required signs. Include a root only when equality is allowed.
Mark the zeros on a number line. A continuous polynomial cannot change sign between consecutive zeros, so one test point per interval is enough. Include the zeros only if equality is permitted.
>Solve a downward-opening inequality
Solve 6 + x − x² ≥ 0. Rewrite it as −(x − 3)(x + 2) ≥ 0. The roots are −2 and 3. At x = 0 the expression is 6, while both far ends fall below zero. The answer is −2 ≤ x ≤ 3.
?Solve x² − 5x + 4 > 0. › Factor as (x − 1)(x − 4). The upward-opening curve is positive outside the roots. Thus x < 1 or x > 4.
?A ball has height h = 1 + 8t − 4t² metres at time t ≥ 0. Find its highest point and landing time. › Write h = 5 − 4(t − 1)². It reaches 5 m after 1 s. Setting h = 0 gives t = 1 ± √5/2. Only 1 + √5/2 seconds lies in the physical domain.
##A line that just clears a curve
?For the curve y = 2x² − 8x + 11 and a horizontal line y = k, find the value of k giving contact at one point. Then choose k so the two intersections are 6 units apart. Check both answers using the same form of the curve. › Completing the square gives y = 2(x − 2)² + 3. At k = 3 the only point is (2, 3). For a chord 6 units long, symmetry puts each end 3 units from x = 2. The two inputs are −1 and 5. ¶ Substituting either into the squared form gives k = 2 × 9 + 3 = 21. The difference between 5 and −1 is 6.
!How do you find a restricted range? › Compare values at the endpoints and any turning point inside the domain. Check whether bounds are included.
!What does the discriminant measure? › Its sign tells you whether there are two, one repeated, or no real roots.
!How do you test tangency? › Equate heights, collect the quadratic and set its discriminant to zero.
%Find the axis of symmetry of y = 2(x + 4)² − 1. › x = −4 › x = 4 › y = −1 › x = −1
%How many real roots has x² + 3x + 4 = 0? › 0 › 1 › 2 › 4
%Solve x² < 9. › −3 < x < 3 › x < 3 › x > 3 › −3 ≤ x ≤ 3`,
`Factors and Polynomials|3.1–3.3
A polynomial may look quite different when written as a product, yet both forms have to give exactly the same value for every input. Choosing an input that makes one factor zero gives a quick way to study a long expression.
##Remainders without division
~Remainder theorem › For division by x − a, the remainder is P(a). For 2x − 1 use the input 1/2, which makes the divisor zero.
When a polynomial P is divided by x − a, the result can be written P(x) = (x − a)Q(x) + r. The remainder r is constant because the divisor has degree one. Substituting x = a removes the entire product, leaving P(a) = r. This is the remainder theorem.
>Watch the sign
For P(x) = 2x³ − x² + 4, find the remainder on division by x + 2. The divisor vanishes at −2, so evaluate P(−2) = −16 − 4 + 4 = −16. Negative remainders are allowed.
For division by 2x − 1, substitute 1/2. Now P(1/2) = 1/4 − 1/4 + 4 = 4. The required input is the zero of the whole divisor.
?When x³ + kx + 2 is divided by x − 2, the remainder is 4. Find k. › Set 8 + 2k + 2 = 4. Therefore 2k = −6 and k = −3. Check by evaluating at 2.
##From a zero to a factor
~Factor theorem › P(a) = 0 exactly when x − a divides P(x) without a remainder. Use a given factor to find a missing coefficient.
A zero remainder means exact division. Consequently x − a is a factor precisely when P(a) = 0. If a factor is supplied, use it immediately. For a monic polynomial with integer coefficients, any integer root must divide the constant term. Test both signs.
>Recover a missing coefficient
Suppose x − 2 divides P(x) = x³ − 4x² + ax + 6. Then P(2) = 8 − 16 + 2a + 6 = 0, giving a = 1. This tells us one root, not necessarily the largest.
?Find a factor of x³ + 2x² − x − 2 using a small integer. › Substitute 1. Since 1 + 2 − 1 − 2 = 0, x − 1 is a factor. Grouping as x²(x + 2) − (x + 2) also reveals x + 2.
##Divide and finish the cubic
~Solving a cubic › Divide by a known linear factor. Solve the remaining quadratic, then check for repeated roots and count each distinct solution once.
At each division step cancel the leading term. Subtract the whole product, including its signs. Write a zero coefficient for any absent power to keep the columns aligned.
>Divide the polynomial found above
Divide x³ − 4x² + x + 6 by x − 2. The first quotient term is x². Subtract x³ − 2x² to leave −2x² + x + 6.
The next term is −2x. Subtract −2x² + 4x to leave −3x + 6. Finally subtract −3(x − 2). Nothing remains.
Thus P(x) = (x − 2)(x² − 2x − 3) = (x − 2)(x − 3)(x + 1). The three roots are −1, 2 and 3, so the largest is 3. Their sum is 4, which agrees with the coefficient of x² after expansion.
A quadratic factor may have no real roots. For example x³ − x² + x − 1 = (x − 1)(x² + 1) has just one real root. Do not force a cubic to have three distinct real solutions.
?Solve x³ − 7x + 6 = 0. › Testing 1 gives zero. Dividing by x − 1 gives x² + x − 6 = (x + 3)(x − 2). The solutions are −3, 1 and 2.
?Find all real roots of x³ − 3x² + 4 and identify any repeated root. › Testing −1 gives zero. The quotient is x² − 4x + 4 = (x − 2)². The roots are −1 and 2, with 2 repeated. The graph touches the axis at 2.
##Find a polynomial from two clues
?A monic cubic P(x) = x³ + ax² + bx + 6 has a factor x − 1 and leaves remainder 12 on division by x + 1. Find a and b, factorise P completely and check the remainder. › P(1) = 0 gives a + b = −7. P(−1) = 12 gives a − b = 7. Adding gives a = 0, then b = −7. Division of x³ − 7x + 6 by x − 1 gives x² + x − 6. Hence P(x) = (x − 1)(x − 2)(x + 3). At −1 the factors give (−2)(−3)(2) = 12.
!Which value gives the remainder for division by ax + b? › Use −b/a, the input making the divisor zero.
!How do you prove x − a is a factor? › Show P(a) = 0 and invoke the factor theorem.
!How do you finish a cubic after one root? › Divide by its linear factor and solve the remaining quadratic, checking for repeated or non-real roots.
%Find the remainder of x³ + 1 on division by x + 2. › −7 › 9 › −9 › 7
%If P(3) = 0, which factor is certain? › x − 3 › x + 3 › 3x − 1 › x² − 9
%How many distinct real roots has (x − 2)²(x + 1) = 0? › 2 › 1 › 3 › 0`,
`Equations and Inequalities|4.1–4.5
The distance between two houses along a straight street is 4 km. If one house is at kilometre 7, the other might be at 3 or 11. An absolute value keeps the size of a difference but discards its direction.
##Split an absolute value carefully
~Absolute value › To solve |u| = v, require v ≥ 0. Solve u = v and u = −v. Check both sets of candidates in the original equation.
For c ≥ 0, |u| = c means u = c or u = −c. If the right side depends on x, first insist that it is non-negative.
To solve graphically, draw both sides against the same scale and read the horizontal coordinates of intersections. Use accurate coordinates when a question asks for a graphical solution.
>Reject an impossible answer
Solve |2x − 3| = x − 2. The right side requires x ≥ 2. The two equations 2x − 3 = x − 2 and 2x − 3 = 2 − x give x = 1 and x = 5/3. Neither is allowed, so the solution set is empty.
When both sides are absolute values, the sign restriction is automatic. For |2x − 1| = |x + 4| solve 2x − 1 = x + 4 or 2x − 1 = −x − 4. This gives x = 5 or −1.
?Solve |x² − 5| = 4. › The inside can be 4 or −4. Thus x² = 9 or 1. The four solutions are −3, −1, 1 and 3.
##Inside and outside intervals
~Inside or outside › For c > 0, |u| ≤ c gives −c ≤ u ≤ c. For |u| > c use u < −c or u > c.
For positive c, the condition |u| ≤ c means −c ≤ u ≤ c. By contrast |u| > c means u < −c or u > c. Divide out a positive multiplier before splitting. If the bound is a variable expression, the inside condition requires both inequalities at once.
>Compare a distance with a line
For |2x − 3| ≤ x + 1 write −x − 1 ≤ 2x − 3 ≤ x + 1. The left inequality gives x ≥ 2/3. The right gives x ≤ 4. Their common part is 2/3 ≤ x ≤ 4.
For 2|x| ≤ |x + 3| both sides are non-negative, so squaring preserves order. Obtain 4x² ≤ x² + 6x + 9, hence (x − 3)(x + 1) ≤ 0. The solution is −1 ≤ x ≤ 3.
>Work with a quadratic inside
Solve |x² − 5| ≤ 4. Add 5 throughout −4 ≤ x² − 5 ≤ 4 to get 1 ≤ x² ≤ 9. Both signs matter, giving [−3, −1] and [1, 3]. For the strict opposite inequality take all points outside these closed intervals.
?Solve 3|x − 1| > 6. › After dividing by 3, the distance from 1 must exceed 2. Thus x < −1 or x > 3.
##Recognise a hidden quadratic
~Substitution › Replace a repeated expression by u. Solve the quadratic in u and substitute back. If u = e^x, discard any u ≤ 0.
When one expression is the square of another, replace the simpler one with a letter. Record its possible values, solve for that letter and substitute back. A solution for the letter alone is unfinished.
>Use a substitution
Solve x⁴ − 5x² + 4 = 0. Put u = x². Then (u − 1)(u − 4) = 0. Both values are non-negative, so taking square roots gives x = ±1 or ±2.
For e^(2x) + e^x − 6 = 0 put u = e^x. Then (u + 3)(u − 2) = 0. Reject −3 because exponentials are positive, leaving x = ln 2.
?Solve (ln x)² − ln x − 2 = 0. › Let u = ln x. Then (u − 2)(u + 1) = 0. Both 2 and −1 are valid logarithms. The inputs are e² and 1/e.
##Use the shape of a cubic
~Cubic graphs › Label the intercepts. A simple root crosses the axis and a double root touches it. For f(x) ≥ k, select the parts on or above y = k.
Read the roots from the factors and find the vertical intercept by setting x = 0. The polynomial changes sign at a simple root. At a double root the curve turns back. The leading term determines which end rises.
@cubic
>Compare a cubic with a horizontal level
For f(x) = (x + 1)(x − 1)(x − 3), the roots are −1, 1 and 3. The curve crosses the vertical axis at 3. Reading above the horizontal axis gives f(x) ≥ 0 on [−1, 1] and x ≥ 3.
To solve f(x) ≥ 3 draw the horizontal line y = 3. Read the crossings, then choose the parts on or above that line. Algebra checks the drawing.
Subtracting 3 gives x(x² − 3x − 1), with zeros (3 − √13)/2, 0 and (3 + √13)/2. The required intervals run from the smallest root to zero inclusive, and from the largest root upwards.
?Describe the graph of |f(x)| for this cubic. › Keep the intercepts. Fold the sections left of −1 and between 1 and 3 above the axis. Its vertical intercept remains 3.
##Combine two restrictions
?A control dial has setting x between 0 and 6 inclusive. Its error is the absolute value of x² − 6x + 5. For which settings is the error at most 3? Give exact intervals and check the midpoint of the dial. › Complete the square inside to get (x − 3)² − 4. Requiring this to lie between −3 and 3 gives 1 ≤ (x − 3)² ≤ 7. The distance from 3 must be between 1 and √7. The two intervals are [3 − √7, 2] and [4, 3 + √7]. ¶ Both fit inside the dial limits. At x = 3 the error is 4, correctly excluded.
!When can you square both sides of an inequality? › When both sides are non-negative, squaring preserves their order.
!How do you solve an absolute value equation? › Check the right side is non-negative. Solve both signed equations and verify the candidates.
!What finishes a substitution problem? › Return to the original variable and check its domain, especially for logs and roots.
%How many real solutions does |x² − 1| = 0 have? › 2 › 0 › 1 › 4
%Solve |x + 1| ≤ 2. › −3 ≤ x ≤ 1 › −1 ≤ x ≤ 3 › x ≥ 1 › x ≤ −3
%Which input solves e^(2x) = 9? › ln 3 › ln 9 › 3 › −3`,
`Simultaneous Equations|5.1
A pair of numbers must satisfy both equations at the same time. Graphically, look for points belonging to both curves. Algebraically, reduce the system to one variable and then reconstruct each ordered pair.
##Decide what to eliminate
~Elimination › Match coefficients, then add or subtract the equations to remove one term. Substitute back to find all the corresponding values.
Look first for matching coefficients or a variable already isolated. Adding or subtracting equations removes matching terms. Substitution replaces a variable with an expression equal to it. Both methods work when the equations contain products or powers.
>Remove a shared term
Solve x² + y = 13 and x² − 2y = 1. Subtract the second equation from the first. The squared terms cancel and y − (−2y) = 12, so y = 4.
Substitute into x² + 4 = 13. Both x = 3 and x = −3 work. Report (3, 4) and (−3, 4). Check the second equation in each case using 9 − 8 = 1.
?Solve 2x + 3y = 19 and 3x − 2y = 9. › Double the first equation and triple the second. Adding gives 13x = 65, so x = 5. Substituting gives y = 3.
##A straight line through a curve
~Intersections › Substitute the line into the curve. Match each x with its own y and check the pair in both equations.
If the line gives y directly, substitute it into the curve. Keep brackets around the whole expression whenever it is squared or multiplied. The number of real roots tells you how many intersections to expect when each input has a single corresponding output.
>Match coordinates correctly
Find where y = x² − 4x + 6 meets y = x + 2. Equating the expressions gives x² − 5x + 4 = 0, so (x − 1)(x − 4) = 0.
When x = 1, y = 3. When x = 4, y = 6. Thus the points are (1, 3) and (4, 6). Substituting (1, 6) would fail both equations. Keep the values paired throughout the calculation.
?Solve y = x − 1 and x² + y² = 13. › Expand x² + (x − 1)² = 13. Divide by 2 to get x² − x − 6 = 0. The pairs are (3, 2) and (−2, −3).
##Products and division
~Safe division › Before cancelling a variable, check whether it can be zero. In xy = 2x, factor x(y − 2) = 0 to keep both cases.
A product equation may make division efficient. Before cancelling, ask whether the cancelled expression could be zero. When it could, split into separate cases. Otherwise a valid intersection may disappear.
>Divide only when safe
Given xy² = 18 and xy = 6, neither x nor y can vanish. Divide the first equation by the second. This gives y = 3 and therefore x = 2. Checking the first gives 2 × 9 = 18.
If xy = 2x and y = x + 1, dividing by x would lose a solution. Instead factor x(y − 2) = 0. Either x = 0, giving (0, 1), or y = 2, giving (1, 2).
?Solve x/y + y/x = 5/2 and y = x − 1. › Neither variable can be zero. Multiply by 2xy and factor 2x² − 5xy + 2y² = (2x − y)(x − 2y). Using y = 2x gives (−1, −2). Using x = 2y gives (2, 1). Both pairs are valid.
?A rectangular plot has perimeter 34 m and area 60 m². Determine the sides. › Let the lengths be x and y. Then x + y = 17 and xy = 60. Substitution gives x² − 17x + 60 = 0. Factoring gives 5 m and 12 m. Interchanging the sides describes the same plot.
##Check a geometric model
?A right triangle has perpendicular sides totalling 17 cm and hypotenuse 13 cm. Set up simultaneous equations, find the two shorter lengths and show that the two possible ordered pairs describe just one triangle up to reflection. › Write x + y = 17 and x² + y² = 169. Squaring the first equation and subtracting the second gives 2xy = 120. Thus x(17 − x) = 60. Factoring x² − 17x + 60 = 0 gives (x − 5)(x − 12) = 0. ¶ Both (5, 12) and (12, 5) have the same three side lengths. Interchanging perpendicular sides leaves the triangle congruent.
!When is elimination efficient? › When a term has equal or opposite coefficients, or can be made to do so easily.
!What can go wrong with division? › Cancelling a possibly zero term can remove an entire case.
!What counts as a complete answer? › Give each matching ordered pair and check it in both original equations.
%Solve y = x + 1 and x + y = 7. › (3, 4) › (4, 3) › (2, 5) › (3, 3)
%If xy = 4 and xy² = 12, find y. › 3 › 4 › 8 › 1/3
%How many intersections do y = x² and y = −1 have? › 0 › 1 › 2 › 3`,
`Logarithms|6.1–6.3
A quantity doubles every hour. After three hours its growth factor is 8. How long does it take to grow by a factor of 10? Logarithms turn a question about an unknown power into a calculation.
##Exponential and logarithmic scales
~Inverse operations › For a > 0 and a ≠ 1, logₐ b = c means a^c = b. The argument b must be positive. The graphs of e^x and ln x reflect in y = x.
The statement logₐ b = c means a^c = b, where a > 0, a ≠ 1 and b > 0. A negative exponent is possible, but a negative argument is not. The notation lg means base 10. Natural logarithms, written ln, have base e, approximately 2.71828.
>Read powers backwards
Because 2⁻³ = 1/8, log₂(1/8) = −3. Because any allowed base raised to zero gives 1, logₐ 1 = 0. Similarly ln(e⁵) = 5 and e^(ln 7) = 7. The functions e^x and ln x undo each other.
@exponential
The graph of y = e^x passes through (0, 1) and approaches y = 0 as x decreases. The inverse passes through (1, 0) and approaches the vertical line x = 0. These lines are asymptotes. An exponential with base between 0 and 1 decreases as x increases.
>Transform the graph
For y = 3e^(−2x) + 4 the exponential term remains positive. The curve passes through (0, 7), falls towards y = 4 and has range y > 4.
For y = 2 ln(3x − 6), the argument must be positive, so x > 2. The asymptote is x = 2. The graph crosses the horizontal axis when 3x − 6 = 1, giving x = 7/3. Its range is all real numbers.
?Describe y = −2e^x + 5. › At x = 0 the value is 3. As x decreases without bound it approaches y = 5 from below. The range is y < 5 and the curve decreases everywhere.
##Build the laws from indices
~Logarithm laws › With a common base and positive arguments, products become sums and quotients become differences. A power becomes a multiplier. There is no rule for splitting ln(a + b).
Multiplication of powers adds exponents. Therefore logₐ(uv) = logₐ u + logₐ v for positive u and v. Division gives a difference, and logₐ(u^r) = r logₐ u. These laws require a common base. There is no corresponding rule that splits the logarithm of a sum.
>Collect terms into one logarithm
Write 2 + 3 lg p − lg q as one logarithm, where p and q are positive. Replace 2 by lg 100. Move the coefficient into the power of p. Combining the three terms gives lg(100p³/q).
?Simplify ln 12 − ln 3 + 2 ln 5. › The quotient is 4, and the power contributes 25. The result is ln 100.
##Recover an exponent
~Solving for an exponent › For a > 0, a ≠ 1 and b > 0, the solution of a^x = b is x = (ln b)/(ln a). Check the domain of each original logarithm before accepting a solution.
If a^x = b, take natural logarithms. The power law gives x ln a = ln b, hence x = (ln b)/(ln a). This is the change-of-base formula for logₐ b. Any shared logarithm base gives the same ratio.
>Model a changing quantity
Solve 2^t = 10. Taking logs gives t = (ln 10)/(ln 2) ≈ 3.32 hours. Check the scale. Three hours gives 8 and four gives 16, so the time must be between 3 and 4 hours.
>Check for an invalid root
Solve ln(x − 1) + ln(x − 3) = ln 8. Both arguments need to be positive, so x > 3. Combining gives (x − 1)(x − 3) = 8, hence x² − 4x − 5 = 0. Only 5 survives, since −1 violates the domain.
?Solve 5^(2x−1) = 13 exactly. › Take ln on both sides. Then 2x − 1 = (ln 13)/(ln 5). Add 1 and halve to obtain x = (1 + ln 13 / ln 5)/2.
?Solve 3e^x = 7 − 2e^(−x). › Multiply by e^x and set u = e^x. Solve 3u² − 7u + 2 = (3u − 1)(u − 2) = 0. Both values are positive, giving x = −ln 3 or ln 2.
##When does a quantity cross a threshold?
?An item loses 15% of its value each year. Its value after t years is modelled by V = 800(0.85)^t. Find the time at which it first equals 400. If the value is recorded only at whole years, which is the first year when the recorded value is below 400? Explain the inequality sign. › Divide by 800 and take natural logarithms. Equality gives t = ln(0.5)/ln(0.85) ≈ 4.265. For values below 400, dividing by the negative ln(0.85) reverses the inequality, giving t greater than this value. ¶ The first whole year is 5. As a check the year 4 value is about 418 and the year 5 value is about 355.
!What does a logarithm return? › The power needed to produce its positive argument from the specified base.
!How do you find a logarithmic asymptote? › Set the linear argument to zero. Use its positive side for the domain.
!What is change of base? › Divide the logarithm of the argument by the logarithm of the base, using the same base for both logs.
%Find log₂ 32. › 5 › 4 › 16 › 10
%State the asymptote of y = e^x − 3. › y = −3 › x = −3 › y = 0 › x = 0
%Solve ln(x + 2) = 0. › −1 › −2 › 0 › 1`,
`Straight-line Graphs|7.1–7.4
Suppose a trip costs a fixed booking fee plus an amount per kilometre. On a cost–distance graph, the starting height tells you the fee and the steepness tells you the rate. Even a curved relationship can sometimes be replotted to reveal these two kinds of information.
##Read and construct a line
~Gradient and direction › Gradient is change in y divided by change in x. Parallel lines have the same direction. Finite perpendicular gradients multiply to −1. Horizontal and vertical lines are perpendicular.
The gradient m is the vertical change divided by the horizontal change. Subtract both coordinates in the same order. A line through (a, b) with gradient m satisfies y − b = m(x − a). Expanding gives y = mx + c, where c is the height at x = 0.
>Recover a fare rule
A 2 km trip costs $3 and a 6 km trip costs $5. The gradient is (5 − 3)/(6 − 2) = 1/2 dollar per kilometre. Through (2, 3), the rule is y − 3 = (x − 2)/2, hence y = x/2 + 2. The booking fee is $2.
A vertical line has equation x = a and undefined gradient. A horizontal line has equation y = b and gradient zero. They are perpendicular. For two nonvertical lines, equal gradients give parallel directions and gradients whose product is −1 give perpendicular directions.
?Find the line through (3, 7) parallel to 2x + y = 5. › Rearrange to find m = −2. Use y − 7 = −2(x − 3), so y = −2x + 13.
##Lengths, midpoints and equal distances
~Perpendicular bisector › Average each coordinate to find the midpoint. Draw the perpendicular through it. Every point on this line is equally far from the two endpoints.
A displacement from A to B forms the hypotenuse of a right triangle with legs equal to the coordinate changes. Pythagoras gives the length. Averaging the two horizontal coordinates and the two vertical coordinates separately locates the midpoint.
@bisector
>Construct a perpendicular bisector
Take A(1, 1) and B(5, 3). The length is √(4² + 2²) = 2√5. The midpoint is M(3, 2). Since AB has gradient 1/2, the perpendicular has gradient −2.
Through M this gives y − 2 = −2(x − 3), or y = 8 − 2x. Every point on this line is equally far from A and B. For example (4, 0) has squared distances 3² + 1² and 1² + 3², both 10.
?Find the perpendicular bisector of the segment from (−2, 4) to (6, 4). › The segment is horizontal. Its midpoint is (2, 4). Its perpendicular bisector is the vertical line x = 2.
##Turn curved data into a straight line
~Transformed axes › For y = Ax^n plot lg y against lg x to get gradient n. For y = Ab^x plot lg y against x to get gradient lg b. Both intercepts are lg A when the logarithms exist.
Identify exactly what is plotted on each axis. Name the horizontal quantity X and the vertical quantity Y. Rearrange the given relationship as Y = mX + c. Read the constants from m and c, then reverse any transformation.
>Power or exponential?
For positive x, y and A with y = Ax^n, taking lg gives lg y = n lg x + lg A. On axes X = lg x and Y = lg y, a gradient 3 and intercept 2 give n = 3 and A = 100. Thus y = 100x³.
For positive A and b in y = Ab^x, taking lg gives lg y = x lg b + lg A. Here the horizontal axis is x itself. A gradient lg 2 and intercept lg 5 give y = 5 × 2^x. Always read the labels before converting the gradient.
>Reverse other transformations
If Y = y² and X = x³ and the plotted line passes through (1, 7) and (4, 19), then m = 12/3 = 4 and c = 3. Replace the labels to recover y² = 4x³ + 3. A positive physical length would require the positive root.
?The vertical axis is e^(2y) and the horizontal axis is x². A line has gradient 5 and intercept 2. Find y. › Write e^(2y) = 5x² + 2. Take ln and divide by 2, giving y = ln(5x² + 2)/2.
?Plotting y³ against ln x produces a line through (0, 1) and (2, 7). Recover the relation. › The gradient is (7 − 1)/2 = 3. Hence y³ = 3 ln x + 1, for x > 0.
##Interpret experimental axes
?A learner suspects y = Ab^x. A graph of lg y against x passes through (1, 2) and (4, 5). Find the model, predict y at x = 2 and explain what a constant gradient means for successive y values. › The gradient is (5 − 2)/(4 − 1) = 1. Substituting (1, 2) gives intercept 1. Thus lg y = x + 1, so y = 10 × 10^x. At x = 2, y = 1000. Each extra unit of x adds 1 to lg y, multiplying y by 10. ¶ The untransformed values grow by a common factor.
!What does a line through (a, b) satisfy? › y − b = m(x − a) for a finite gradient m.
!How do you bisect a segment at right angles? › Find its midpoint, take the negative reciprocal gradient and use the midpoint. Handle horizontal and vertical lines separately.
!Which plot straightens a power law? › Plot log y against log x. The gradient is the exponent and the intercept is the log of the multiplier.
%Find the gradient from (1, 2) to (3, 8). › 3 › 6 › 1/3 › −3
%Which gradient is perpendicular to −4? › 1/4 › 4 › −1/4 › −4
%On a plot of lg y against lg x, what is A in y = Ax^n if the intercept is 3? › 1000 › 3 › 30 › 100`,
`Coordinate Geometry of the Circle|8.1–8.4
A transmitter covers every location within a fixed distance of its mast. The boundary is a circle. A straight road may pass through the region, just touch the boundary or miss it. These possibilities have precise algebraic tests.
##Read the centre and radius
~Centre and radius › Complete both squares. In (x − a)² + (y − b)² = r² the centre is (a, b) and the radius is r.
Every point (x, y) on a circle is the same distance r from its centre (a, b). Squaring the distance formula gives (x − a)² + (y − b)² = r². To read the centre from an expanded equation, complete the two squares separately.
>Recover a hidden circle
For x² + y² − 6x + 4y − 12 = 0, group x² − 6x and y² + 4y. Completing gives (x − 3)² − 9 + (y + 2)² − 4 = 12.
Hence (x − 3)² + (y + 2)² = 25. The centre is (3, −2) and the radius is 5. The constant on the right is the square of the radius.
?Find the circle with diameter endpoints (−1, 2) and (5, 10). › Average the coordinates to get (2, 6). The diameter is √(6² + 8²) = 10, so (x − 2)² + (y − 6)² = 25.
##A line through a circle
~Lines and tangents › Substitute the line into the circle. Two intersections give a chord. One repeated solution gives a tangent, perpendicular to the radius at contact.
Substitute the equation of the line into the circle. Two distinct real roots give the ends of a chord, one repeated root gives tangency, and no real roots mean the line misses the circle.
@circle
>Find a chord and a tangent
For x² + y² = 25, the line y = 3 gives x² = 16. The chord runs from (−4, 3) to (4, 3), a length of 8. Raising the line to y = 5 gives x = 0 only, while y = 6 gives x² = −11.
To find the tangent at (4, 3), use the radius from the origin. Its gradient is 3/4. The tangent has gradient −4/3, so y − 3 = −4(x − 4)/3. Rearranging gives 4x + 3y = 25. Check that the point satisfies both equations.
?Find the tangent at (7, −2) to the circle with centre (3, −2) and radius 4. › The radius is horizontal. The perpendicular line through the point is x = 7.
##Where two circles meet
~Two circles › Subtract the standard expanded equations to eliminate x² and y². Substitute the resulting line into a circle to find any common points. Handle coincident centres separately.
At a shared point both equations are true. Subtract their expanded equations to eliminate x² and y². If there are two intersection points, the resulting line contains the common chord. Substitute back to locate the actual points.
>Subtract before solving
Take x² + y² = 25 and (x − 6)² + y² = 25. Expanding the second and subtracting the first gives −12x + 36 = 0. Hence the common chord lies on x = 3. The first equation gives y² = 16, so the ends are (3, 4) and (3, −4).
For distinct centres separated by d and radii R ≥ r, two intersections occur when R − r < d < R + r. Equality at either bound gives one point of contact.
Greater separation means an external gap. Below the smaller bound the small circle sits entirely inside the large one. Concentric circles are identical if their radii agree and disjoint otherwise.
?Two circles have radii 7 and 2. Classify separations of 4, 5, 8, 9 and 10. › The boundaries are 5 and 9. In order the cases are containment without contact, internal contact, two intersections, external contact and an external gap.
?Find the common chord of x² + y² = 10 and x² + (y − 2)² = 10. › Subtract to get −4y + 4 = 0. Thus y = 1 and the endpoints are (−3, 1) and (3, 1).
##A common chord and two tangents
?The circles x² + y² = 25 and (x − 6)² + y² = 25 meet at P and Q. Find the length of PQ and the intersection of the tangents to the first circle at P and Q. › Subtract the circle equations to obtain x = 3. The endpoints have y = ±4, so PQ has length 8. With the origin as centre, the radius gradients are 4/3 and −4/3. The tangent gradients are −3/4 and 3/4. ¶ Using the endpoints gives 3x + 4y = 25 and 3x − 4y = 25. Adding yields x = 25/3. Substitution yields y = 0, as expected from symmetry.
!How do you read a circle in expanded form? › Complete a square in each variable, then take the positive square root of the constant on the right.
!What is special about the tangent? › It is perpendicular to the radius at the point of contact.
!Why subtract circle equations? › The squared terms cancel after normalisation, leaving a linear equation.
%Find the radius of (x + 2)² + (y − 3)² = 49. › 7 › 49 › −7 › 14
%How many times does the line x = 4 meet the circle x² + y² = 9? › 0 › 1 › 2 › 4
%Circles with radii 3 and 5 have centres 8 apart. What happens? › External contact › Internal contact › Two intersections › No contact`,
`Circular Measure|9.1
If a wheel rolls without slipping, the length of rim that touches the road equals the distance travelled. A radian measures a turn by comparing a swept arc with its radius.
##Measure a turn
~Radians › π radians equals 180°. Multiply degrees by π/180 to convert to radians. One radian gives an arc as long as the radius.
One radian is the angle at the centre subtended by an arc equal in length to the radius. A full turn sweeps 2πr, so it measures 2π radians. A half-turn is π radians or 180°. Multiply degrees by π/180 to convert to radians. Multiply radians by 180/π to reverse the conversion.
>Choose the correct unit
A turn of 135° is 135π/180 = 3π/4 radians. An angle of 2 radians is 360/π degrees, about 114.6°. Since 2 lies between π/2 and π, the result should lie between 90° and 180°.
?Express 72° in radians and 5π/6 in degrees. › 72π/180 = 2π/5. Multiplying 5π/6 by 180/π gives 150°.
##Arc, sector and perimeter
~Sector and arc › For θ in radians, arc length is rθ and sector area is r²θ/2. A sector perimeter also includes both radii.
For θ in radians, the fraction of the circle is θ/(2π). Multiply the circumference by that fraction to get arc length s = rθ. Multiply the circle area by the same fraction to get sector area A = r²θ/2. Substitution also gives A = rs/2.
@sector
>Compare a boundary and an area
A sector has radius 6 cm and angle π/3. The curved boundary measures 6 × π/3 = 2π cm. The whole perimeter includes both radii and is 12 + 2π cm. The area is 36 × π/6 = 6π cm².
If instead you know a sector has area 24 cm² and arc length 8 cm, then r = 2A/s = 6 cm and θ = s/r = 4/3 radians. Check that the units of the angle cancel.
?A bicycle wheel has radius 0.35 m. How far does its centre move over a turn of 12 radians without slipping? › Use the arc length at the rim. The distance is 0.35 × 12 = 4.2 m.
##Combine shapes
~Segments and rings › For a minor segment, subtract the triangle from the sector. For an annular sector, subtract the inner sector area from the outer one. Add all exposed edges for the perimeter.
A sector is bounded by two radii and an arc. A segment sits between the arc and its straight chord. For a minor segment, subtract the triangle formed by the two radii from the sector. A ring-shaped sector instead subtracts two sectors with the same angle.
>Find a segment
Use the previous 6 cm sector. The triangle between the radii has area 6² sin(π/3)/2 = 9√3 cm². The small segment therefore has area 6π − 9√3 cm². Its chord has length 2r sin(θ/2) = 6 cm, obtained by bisecting the isosceles triangle. The segment perimeter is 6 + 2π cm.
?A curved path has radii 5 m and 8 m and angle 1.2 radians. Find its area and perimeter. › Subtract sector areas to get (64 − 25) × 1.2/2 = 23.4 m². Add both arcs and two straight ends to get (8 + 5) × 1.2 + 2 × 3 = 21.6 m.
?What is the area of a major sector if the omitted minor sector has radius 4 and angle π/2? › The remaining angle is 3π/2. The area is 16 × 3π/4 = 12π square units. This is three quarters of the circle.
##Design a wire sector
?A wire of length 24 cm forms two radii and the arc of a sector whose area is 32 cm². Find all possible radii and angles. Explain why both solutions are geometrically possible. › For radius r the remaining arc is 24 − 2r. Set r(24 − 2r)/2 = 32. This gives r² − 12r + 32 = 0, so r is 4 or 8 cm. The corresponding arcs are 16 or 8 cm, giving angles 4 or 1 radian respectively. ¶ Both angles lie between 0 and 2π. The first describes a major sector and the second a minor sector.
!When can you use s = rθ directly? › When the angle is measured in radians.
!How do you find sector area? › Take half the product of the radius and arc length, equivalently r²θ/2.
!How do you find minor segment area? › Subtract the triangle area from the corresponding minor sector area.
%Convert 120° to radians. › 2π/3 › π/3 › 3π/2 › π/2
%Find the arc length for r = 4 and θ = 1.5 radians. › 6 › 12 › 3 › 8
%Find the sector area for r = 3 and θ = 2 radians. › 9 › 6 › 18 › 3`,
`Trigonometry|10.1–10.6
The height of a point on a rotating wheel rises, falls and returns to its starting value. A right triangle describes part of that motion. A unit circle extends the same definitions through every turn, including negative angles.
##Six functions from two coordinates
~Signs and reciprocals › On the unit circle, the point is (cos θ, sin θ). Tangent is sine divided by cosine. Secant, cosecant and cotangent are reciprocals of cosine, sine and tangent where both expressions exist.
Start at the positive horizontal axis. Turn anticlockwise for a positive angle θ or clockwise for a negative one. On the unit circle, the circle of radius 1 centred at the origin, the point you reach is (cos θ, sin θ).
For a point (x, y) on the same ray at distance r > 0 from the origin, divide each coordinate by r to get the unit-circle coordinates.
cos θ = x/r and sin θ = y/r. When x ≠ 0, tan θ = y/x.
A reciprocal is 1 divided by a number. The reciprocal ratios are
sec θ = \\frac{1}{cos θ},   cosec θ = \\frac{1}{sin θ}   and   cot θ = \\frac{cos θ}{sin θ}.
Check the denominator each time. At 90° the point is (0, 1). Tangent and secant both involve division by zero, but cotangent is 0 divided by 1, which equals 0.
>Use the signs in each quadrant
Draw a ray from the origin through (−3, 4) in quadrant II. By Pythagoras, the point’s distance from the origin is √(9 + 16) = 5. The x-coordinate is negative and the y-coordinate is positive. Thus cos θ = −3/5, sin θ = 4/5 and tan θ = −4/3. Taking reciprocals gives sec θ = −5/3, cosec θ = 5/4 and cot θ = −3/4.
A clockwise turn of 30° gives the same final direction as an anticlockwise turn of 330°. For θ = −30°, the ratios are sin θ = −1/2, cos θ = √3/2 and tan θ = −1/√3. A whole turn changes none of these values.
?Find sec 120° and cot 225° exactly. › The first angle has cosine −1/2, so sec 120° = −2. At 225° both sine and cosine equal −√2/2, so their ratio is 1.
##Sketch a repeating curve
~Amplitude and period › For a sin(bx) + c with a and b nonzero, the midline is y = c, the amplitude is |a| and the period is 2π/|b| radians. Cosine follows the same rules. Tangent has period π/|b| and no amplitude.
For y = a sin(bx) + c or y = a cos(bx) + c with a and b both nonzero, the middle height is c and the amplitude is |a|. A whole cycle requires bx to change by 360° or 2π radians. Divide that turn by |b| to find the period.
@wave
>Plot one cycle in five steps
For y = 2 sin(2x) + 1, the angle 2x makes a full turn when x reaches 180°. Split 180° into four equal intervals of 45° to get five plotting points.
Start at (0°, 1). At x = 45° the angle inside sine is 90°, so y = 2 × 1 + 1 = 3. This gives the peak (45°, 3).
Return to the midline at (90°, 1), reach the minimum at (135°, −1) and finish at (180°, 1). Join the points smoothly and repeat the cycle as needed.
>Compare with cosine in radians
For y = 2 cos(x/2) + 1, two things change. Cosine starts at its maximum because cos 0 = 1. The angle x/2 takes twice as long to reach 2π, so the period is 4π radians.
Each quarter of the cycle spans π radians. The five points are (0, 3), (π, 1), (2π, −1), (3π, 1) and (4π, 3).
>Keep tangent branches separate
Tangent repeats every 180° before scaling and has no amplitude because it is unbounded. For y = 3 tan(2x) − 1 the period is 90°. On 0° to 180° draw vertical asymptotes at 45° and 135°. The graph passes through height −1 at 0°, 90° and 180°. Never join the branches across an asymptote.
?State the range and period of 4 cos(3x) − 2 in radians. › The midline is −2. Moving four units above and below gives [−6, 2]. The period is 2π/3.
##Prove identities
~Identities › Start with sin² x + cos² x = 1. Divide by cos² x or sin² x to obtain the other square identities where the divisor is nonzero.
An identity is an equation that is true for every input for which both sides are defined. On the unit circle, the coordinates are cos x and sin x. The radius is 1, so Pythagoras gives
sin² x + cos² x = 1.
Divide each term by cos² x where cos x ≠ 0. The first term becomes tan² x and the second becomes 1. This gives tan² x + 1 = sec² x.
Dividing the original identity by sin² x where sin x ≠ 0 gives 1 + cot² x = cosec² x.
>Start from the more complicated side
Prove sin x tan x + cos x = sec x for cos x ≠ 0.
Write tan x as \\frac{sin x}{cos x}. The left side becomes
\\frac{sin² x}{cos x} + cos x.
To add the terms, give them the same denominator. Multiply cos x by \\frac{cos x}{cos x}, which equals 1.
\\frac{sin² x}{cos x} + \\frac{cos² x}{cos x} = \\frac{sin² x + cos² x}{cos x}.
The numerator is 1 by the unit-circle identity. This leaves \\frac{1}{cos x} = sec x, as required.
>Keep the original restrictions
In \\frac{1 − cos² x}{sin x}, replace the numerator with sin² x. Cancelling gives sin x wherever sin x ≠ 0.
Check x = 0. The simplified expression gives 0, but the original fraction would divide by zero. That input must stay excluded.
?Prove (sec² x − 1)cos² x = sin² x. › Use sec² x − 1 = tan² x. The left side becomes \\frac{sin² x}{cos² x} × cos² x. Cancelling cos² x gives sin² x wherever cos x ≠ 0.
##Solve on the whole interval
~All solutions › If the angle is 2x, double both interval endpoints. Find every valid angle before halving. Keep any factor that could be zero.
A calculator gives one angle when you use inverse sine. The question may ask for several. Check how many complete turns the angle covers and where the graph reaches the required height.
>Double the interval
Solve sin(2x) = 1/2 for 0° ≤ x ≤ 360°.
Let θ = 2x. When x goes from 0° to 360°, θ goes from 0° to 720°. That gives us two full turns to check.
On the first turn, sin 30° = 1/2. Sine is also positive in quadrant II, so the second angle is 180° − 30° = 150°.
On the next turn, add 360° to each angle. This gives 390° and 510°.
These four angles are values of 2x. Halve each one to get x = 15°, 75°, 195° or 255°.
>Use an identity to make a quadratic
Solve 2 cos² x + sin x = 1 for 0 ≤ x ≤ 2π radians.
We want just one trig function. Replace cos² x with 1 − sin² x and let u = sin x.
2(1 − u²) + u = 1
Expand the bracket and move all terms to the right to get 2u² − u − 1 = 0.
Factorise to get (2u + 1)(u − 1) = 0. Either u = −1/2 or u = 1.
Now return to the angles. When sin x = 1, the point is at the top of the unit circle, so x = π/2.
When sin x = −1/2, the point is below the horizontal axis. The reference angle is π/6. In quadrant III we add it to π, and in quadrant IV we subtract it from 2π.
The three solutions are π/2, 7π/6 and 11π/6.
?Solve sec x = −2 on 0° ≤ x < 360°. › Take reciprocals. cos x = −1/2 gives 120° and 240°.
?Solve 4 cot x = tan x on 0° < x < 180°. Give answers to one decimal place. › Both ratios must exist. Multiplying by tan x gives tan² x = 4. Take both signs, so x ≈ 63.4° or 116.6°.
?Solve cosec(x/2) = 2 on 0 ≤ x ≤ 2π. › The half angle is in [0, π]. Its sine is 1/2 at π/6 and 5π/6. Double to get π/3 and 5π/3.
##Check a lost solution
?A learner solves 2 sin x cos x = sin x for 0° ≤ x ≤ 360° by dividing by sin x and reports only 60° and 300°. Give a complete solution and explain the missing values. › Rearrange to sin x(2 cos x − 1) = 0. The sine factor vanishes at 0°, 180° and 360°. The other factor gives cos x = 1/2, producing 60° and 300°. All five inputs lie in the closed interval. ¶ The division erased three valid cases because it assumed the divisor was nonzero.
!Where does tangent have vertical asymptotes? › Where cosine of its argument is zero. Account for any multiplier on the angle.
!How are the three square identities connected? › Divide the unit-circle identity by the square of sine or cosine, wherever possible.
!How can you avoid losing solutions? › Transform the interval with the angle, list every branch and avoid cancelling a factor that could be zero.
%Find the period of sin(4x) in degrees. › 90° › 45° › 180° › 360°
%What is cosec 30°? › 2 › 1/2 › √3 › 0
%How many roots has cos x = 0 on 0 ≤ x ≤ 2π? › 2 › 0 › 1 › 3`,
`Permutations and Combinations|11.1–11.3
From a club of eight students, choosing a captain and a deputy is different from sending two representatives with identical responsibilities. Swap the two people. If the result changes, count arrangements. If it stays the same, count selections.
##Count choices in stages
~Ordered arrangements › When roles differ, order matters. For r distinct choices from n without replacement, P(n, r) = n!/(n − r)!.
If a first decision can be made in m ways and each of those decisions leaves n ways to finish, the product mn counts all outcomes. Add counts when cases are mutually exclusive. Ask whether every outcome appears exactly once.
>Fill different positions
Choose the captain in 8 ways and the deputy in 7 remaining ways. This gives 8 × 7 = 56 outcomes. Continuing in this way to arrange all eight distinct students in a row gives 8! = 8 × 7 × … × 1 = 40 320.
There is one way to arrange no items, the empty ordering. Hence 0! = 1. This also preserves 1! = 1 × 0!. The number of ordered choices of r distinct items from n is P(n, r) = n!/(n − r)!.
?How many three-letter codes can be made from the five distinct letters in PLANE, using each letter at most once? › There are 5 choices, then 4, then 3. P(5, 3) = 60.
##Remove overcounting
~Unordered selections › For a group with identical roles, divide the ordered count by r!. Thus C(n, r) = n!/[r!(n − r)!].
Every unordered group of r people can be arranged in r! ways. The ordered count includes all of those copies. Divide by r! to get C(n, r) = n!/[r!(n − r)!]. This is also written nCr or “n choose r”.
>Select a delegation
From eight people there are 56 ordered pairs but only 56/2 = 28 groups of two. Choosing six to stay behind gives the same count, because the omitted pair fixes the other six. In general C(n, r) = C(n, n − r).
For C(10, 3), cancel 7! first. Calculate (10 × 9 × 8)/(3 × 2 × 1) = 120. Cancelling keeps the numbers manageable even without a calculator.
?A class of 12 selects 4 people for a team. A designated pupil must be included. How many teams are possible? › Fix that pupil first. Choose three of the remaining eleven, giving C(11, 3) = 165.
##Restrictions and complements
~Restrictions › For at least one, subtract the count with none from the total. For adjacent items, group them and count their internal orders too.
For “at least one”, try subtracting the case with none from the unrestricted count. For arrangements involving neighbours, group neighbours into one block and remember the orders inside the block.
>Count what is missing
From five seniors and four juniors choose three students with at least one junior. All groups total C(9, 3) = 84. The groups with only seniors total C(5, 3) = 10. The answer is 74.
>Keep two books together
Six different books include two volumes which must be adjacent. Treat the pair as one object beside the other four books. These five objects can be ordered in 5! ways. The pair can switch positions, so there are 2 × 5! = 240 orders.
?How many ways can six students stand in a row if two named students must be apart? › There are 6! = 720 orders. Subtract the 240 adjacent orders to get 480.
?If C(n, 2) = 45, find n. › Use n(n − 1)/2 = 45. Factor n² − n − 90 as (n − 10)(n + 9). Only n = 10 is a valid count.
?A club has five seniors and four juniors. How many groups can be formed with exactly two seniors and two juniors? › Choose independently within each category. C(5, 2) × C(4, 2) = 10 × 6 = 60. Each group appears once.
##Compare two counting methods
?A team of four is chosen from six students in one year and four in another. At least one student from each year is required. Count by exclusion and then by separate cases. › Out of C(10, 4) = 210 teams, subtract C(6, 4) = 15 from the first year alone and C(4, 4) = 1 from the second alone. The result is 194. ¶ Taking one, two or three from the first year gives 6 × 4 + 15 × 6 + 20 × 4 = 24 + 90 + 80 = 194. The cases cannot overlap because their first-year counts differ.
!How do you choose between P and C? › Swap two chosen people. If their roles change the result, use an ordered arrangement.
!Why divide by r! in a combination? › The same selection appears in r! orders.
!How do you handle at least one? › Subtract the count with none from the total when that is simpler.
%Find 0!. › 1 › 0 › Undefined › −1
%Find P(6, 2). › 30 › 15 › 36 › 12
%Select three of five distinct books. How many selections? › 10 › 60 › 15 › 20`,
`Series|12.1–12.5
A sequence lists terms in order. A series adds them. The fourth payment and the total of the first four payments answer different questions. Write down what is being counted before choosing a formula.
##Build a binomial expansion
~Binomial terms › For (a + b)^n, choosing b exactly r times gives C(n, r)a^(n−r)b^r. This is term r + 1. A constant term has net power zero.
In (a + b)ⁿ each of the n brackets contributes either a or b. To obtain exactly r factors of b, choose r of the brackets. This gives the term Tᵣ₊₁ = C(n, r)a^(n−r)b^r. The first term has r = 0. For a positive integer n the expansion stops after n + 1 terms.
>Keep signs inside brackets
Expand (2 − x)⁴. Use coefficients 1, 4, 6, 4, 1. The first terms are 2⁴, 4 × 2³(−x) and 6 × 2²(−x)². Continue with 4 × 2(−x)³ and (−x)⁴.
Collect to get 16 − 32x + 24x² − 8x³ + x⁴. Substitute x = 1 as a quick check. The expansion gives 1, agreeing with (2 − 1)⁴.
>Locate a constant term
In (x² + 2/x)⁶ a general term is C(6, r)2^r x^(12−3r). For independence from x, solve 12 − 3r = 0. Thus r = 4 and the fifth term is C(6, 4) × 16 = 240.
?Find the coefficient of x³ in (1 − 2x)⁵. › Choose r = 3. The coefficient is C(5, 3)(−2)³ = −80.
##Arithmetic progressions
~Arithmetic progressions › A fixed difference d gives uₙ = a + (n − 1)d. The sum of the first n terms is n(a + uₙ)/2.
A constant difference d identifies an arithmetic progression. Starting at a, it takes n − 1 additions to reach term n, so uₙ = a + (n − 1)d.
Pair the first and last terms, then the second and penultimate. Each pair has the same sum. Equivalently add a forward and reversed copy of the list and halve.
This gives Sₙ = n(a + uₙ)/2 = n[2a + (n − 1)d]/2. It works even when the number of terms is odd.
>Plan a reading schedule
Tariro reads 8 pages on day one and increases the target by 3 pages daily. On day 10 the target is 8 + 9 × 3 = 35 pages. The cumulative target is 10(8 + 35)/2 = 215 pages.
?The fourth and ninth terms of an arithmetic progression are 17 and 37. Find the first term and the sum of 12 terms. › Five steps add 20, so d = 4. The first term is 17 − 12 = 5. The twelfth is 49. Hence S₁₂ = 6(5 + 49) = 324.
##Geometric progressions
~Geometric progressions › A fixed multiplier r gives uₙ = ar^(n−1). For r ≠ 1 the sum is a(1 − r^n)/(1 − r). For r = 1 it is na.
A constant ratio r identifies a geometric progression. With first term a, term n is ar^(n−1). To find the sum, write Sₙ = a + ar + … + ar^(n−1). Multiplying by r shifts the powers one place. Subtracting leaves (1 − r)Sₙ = a(1 − r^n).
For r ≠ 1 use Sₙ = a(1 − r^n)/(1 − r). For r = 1 every term equals a and Sₙ = na.
>Follow a repeated reduction
A sheet is cut into strips of length 80 cm, 40 cm, 20 cm and so on. The sixth length is 80(1/2)⁵ = 2.5 cm. The first six total 80(1 − 1/64)/(1 − 1/2) = 157.5 cm.
?A geometric progression starts with 3, −6, 12. Find term five and the sum of five terms. › The ratio is −2. Term five is 3(−2)⁴ = 48. Adding 3 − 6 + 12 − 24 + 48 gives 33.
##Can infinitely many terms have a finite sum?
~Sum to infinity › For a nonzero first term the sum converges only when −1 < r < 1. Divide the first term by 1 − r. Negative ratios can converge too.
For a nonzero first term, the geometric sum approaches a finite limit precisely when |r| < 1. In that case r^n approaches zero and S∞ = a/(1 − r). A negative ratio can converge by alternating with decreasing size. At r = −1 the partial sums alternate without settling.
>Estimate the part still missing
The strips above approach a total of 80/(1 − 1/2) = 160 cm. After six strips 2.5 cm remains in the infinite tail. Its first term is 1.25 cm, and its sum is 1.25/(1 − 1/2) = 2.5 cm, confirming the subtraction.
?A ball is dropped 2 m and rebounds to three quarters of each previous height. Find its total vertical travel in the ideal model. › The first drop is 2 m. The upward trips sum to 1.5/(1 − 0.75) = 6 m. Each rebound has an equal descent, so the total is 2 + 2 × 6 = 14 m.
?Does 5 − 3 + 1.8 − … converge if the ratio continues? › The ratio is −0.6. Its magnitude is below one, so the sum is 5/(1 + 0.6) = 3.125.
##Recover a geometric progression
?A convergent geometric progression has sum to infinity 40 and sum of its first two terms 30. Find all possible common ratios and first terms. Explain why taking only a positive square root would be incomplete. › The remaining sum is 10. Starting two terms later multiplies every term and hence the sum by r². Thus 40r² = 10 and r = ±1/2. Since a = 40(1 − r), the pairs (a, r) are (20, 1/2) and (60, −1/2). ¶ The first two terms total 20 + 10 or 60 − 30. Both ratios have magnitude below one, so alternating terms are valid.
!What determines the binomial term number? › Choosing r copies of the second term produces term r + 1 with coefficient C(n, r) before simplifying powers.
!How do you distinguish the two progressions? › Check successive differences for arithmetic and successive ratios for geometric. The nth term is separate from the cumulative sum.
!When is a geometric sum finite at infinity? › For nonzero a, require −1 < r < 1. The sum is a/(1 − r).
%Find the coefficient of x² in (1 + x)⁶. › 15 › 6 › 12 › 20
%Find the tenth term of 2, 5, 8, … › 29 › 32 › 27 › 30
%Find the infinite sum 6 + 2 + 2/3 + … › 9 › 8 › 12 › 18`,
`Vectors in Two Dimensions|13.1–13.4
Walk 3 m east and 4 m north. You have walked 7 m, but the straight displacement from your starting point is only 5 m. A vector carries direction as well as magnitude, so combining vectors calls for more than adding their lengths.
##Write a displacement
~Magnitude and direction › For (x, y) the magnitude is √(x² + y²). Divide both components by this length to get a unit vector, provided the vector is nonzero.
Take i and j as unit vectors pointing right and up. The displacement above is 3i + 4j, written as a column with 3 above 4. In ordered component notation we will also write (3, 4). The vector AB means the displacement from A to B. Reversing the arrow negates both components.
@vector
>Build a unit vector
For v = 3i + 4j, its magnitude is √(3² + 4²) = 5. Divide both components by 5 to obtain a vector of length 1 in the same direction, (3/5, 4/5). A displacement of length 15 in the opposite direction is −15 times this unit vector, giving (−9, −12).
Multiplying by a positive scalar stretches or shrinks without changing direction. A negative scalar reverses direction. The zero vector has no unique direction, so division by its length is impossible.
?Find a vector of length 10 in the direction (−5, 12). › The original length is 13. Multiply by 10/13 to obtain (−50/13, 120/13). Its length is 10.
##Use position vectors
~Position vectors › Subtract the starting position from the ending position. To find a point partway along a segment, add the required fraction of that displacement to the starting position.
A position vector measures from a fixed origin O. If OA = a and OB = b, then AB = b − a. Imagine travelling from A back to O and then to B. For a path through a third point, AB + BC = AC because the intermediate positions cancel.
>Divide a line in a given ratio
Let A = (−1, 2) and B = (8, 5). If AP:PB = 2:1, P is two thirds of the way along AB. First AB = (9, 3). Then AP = (6, 2). Add this to A to get P = (5, 4). Check that PB = (3, 1) is half of AP.
>Prove a line is parallel
In triangle OAB take M and N as the midpoints of OA and OB. Their positions are a/2 and b/2. Hence MN = (b − a)/2 = AB/2. The positive multiplier proves that MN runs in the same direction as AB and has half its length.
?For independent directions a and b, solve (2p − 1)a + (p + q)b = 5a + 8b. › Equate corresponding coefficients. Then 2p − 1 = 5 gives p = 3, and p + q = 8 gives q = 5. Independence makes these coefficients unique.
##Resolve and combine velocities
~Velocity components › For speed v at angle θ north of east, use v cos θ east and v sin θ north. Add corresponding components before finding the resultant speed.
Measure the angle from the specified direction. For speed v at angle θ north of east the eastern component is v cos θ and the northern component v sin θ. A bearing measured clockwise from north uses the northern component as the adjacent side instead.
>A boat in a current
A boat travels at 4 m/s north relative to the water. The current moves east at 3 m/s. Add (0, 4) and (3, 0) to obtain (3, 4) m/s relative to the bank. The speed is 5 m/s. Its angle east of north has tangent 3/4, so the bearing is approximately 037°.
To cross a river 80 m wide, use the northern component. The crossing takes 80/4 = 20 s and the boat travels 3 × 20 = 60 m downstream.
?Resolve a speed of 12 m/s at 30° north of east. › Eastward speed is 12 cos 30° = 6√3 m/s and northward speed is 12 sin 30° = 6 m/s.
##Test for a collision
~Collision test › For constant velocity, add time multiplied by velocity to the starting position. Both coordinates must agree at the same allowed time for a collision.
With constant velocity v the position after time t is r(t) = r₀ + tv. A collision needs the same position at the same non-negative time. Crossing the same location at different times is insufficient.
>Match both components
Particle A starts at (1, 2) with velocity (2, 1). B starts at (10, −1) with velocity (−1, 2). Equate horizontal positions 1 + 2t = 10 − t to find t = 3. The heights are 2 + 3 = 5 and −1 + 6 = 5. They meet at (7, 5).
?What changes if B starts at (10, 0) with the same velocity? › The only possible horizontal meeting remains at t = 3. B now has height 6 while A has height 5. There is no collision.
##Plan an interception
?A boat starts at (0, 0) and a marker at (12, 5) drifts with velocity (−1, 0) m/s. Find the constant velocity needed for the boat to meet it after 4 seconds and the speed required. Would a boat limited to 2 m/s manage this? › At 4 s the marker is at (8, 5). Divide the displacement by 4 to get (2, 5/4) m/s. The speed is √89/4 m/s, approximately 2.36 m/s. ¶ A boat limited to 2 m/s can cover only 8 m in 4 s, shorter than the required straight-line distance √89 m. It cannot arrive in time.
!How do you find the vector from A to B? › Subtract the starting position from the ending position, component by component.
!How do you get a unit vector? › Divide a nonzero vector by its magnitude. Check its new length is one.
!What proves a collision? › Both position components must agree at one common time in the permitted interval.
%Find the magnitude of the vector (−8, 6). › 10 › 14 › 2 › 100
%Find the vector from A = (1, 4) to B = (5, 3). › (4, −1) › (−4, 1) › (6, 7) › (4, 1)
%A particle starts at (2, 0) with velocity (1, 3). Where is it at t = 2? › (4, 6) › (3, 3) › (2, 6) › (6, 4)`,
`Differentiation|14.1–14.9
A journey of 120 km in two hours has an average speed of 60 km/h. The speedometer can show many different values during that same journey. Differentiation describes how quickly a quantity is changing at a particular instant.
##From a chord to a tangent
~Tangent gradient › The gradient of the tangent is the limiting slope of nearby chords. At x = 2 on y = x² the slope is 4.
On y = f(x), choose inputs x and x + δx. The change in height is δy = f(x + δx) − f(x). The slope of the chord is δy/δx. Imagine shrinking the nonzero step δx towards zero. If the slopes approach a single value, that limit is the gradient of the tangent.
@tangent
>Watch the slope settle
For f(x) = x² near x = 2, using a step of 1 gives (9 − 4)/1 = 5. A step of 0.1 gives (4.41 − 4)/0.1 = 4.1. A step of −0.1 gives (3.61 − 4)/(−0.1) = 3.9.
For a step h the quotient simplifies to [(2 + h)² − 4]/h = 4 + h. As h approaches zero this tends to 4. The derivative f′(2) is 4. Setting h equal to zero in the original quotient would give division by zero.
Repeating this idea at every input gives the derived function f′(x), also written dy/dx. Differentiating again gives f″(x) or d²y/dx², the rate at which the gradient itself changes.
##Differentiate familiar functions
~Standard derivatives › For x^n the derivative is nx^(n−1) where defined. In radians, sin x gives cos x and cos x gives −sin x. The derivative of ln x is 1/x for x > 0.
For y = x^n the power rule gives dy/dx = nx^(n−1) wherever the derivative exists. Constants differentiate to zero. Differentiate sums term by term and keep constant multipliers. Rewrite roots and reciprocals as powers first.
>Use rational powers
For y = 3x⁴ − 5/x + 2√x, write y = 3x⁴ − 5x⁻¹ + 2x^(1/2). Then y′ = 12x³ + 5x⁻² + x^(−1/2). The negative multiplier and negative index in the middle term produce a positive sign.
In radians the derivatives of sin x, cos x and tan x are respectively cos x, −sin x and sec² x. The derivative of e^x is itself and the derivative of ln x is 1/x on x > 0.
?Find the first and second derivatives of y = 4x³ − 3x² + 7x − 2. › First y′ = 12x² − 6x + 7. Then y″ = 24x − 6.
##Choose a rule for the structure
~Chain, product and quotient › Differentiate the outer function at the inner expression, then multiply by the derivative of the inner expression. For uv use u′v + uv′. For u/v use (u′v − uv′)/v² where v ≠ 0.
For a function of a function, differentiate the outer layer keeping the inside intact, then multiply by the derivative of that inside. This chain rule expresses dy/dx as (dy/du)(du/dx).
>Work from the outside in
Let y = (3x² + 1)⁵. Write u = 3x² + 1. Multiply 5u⁴ by 6x to get 30x(3x² + 1)⁴. For y = sin(3x²), the same inside derivative gives 6x cos(3x²).
A product uv has derivative u′v + uv′. A quotient u/v has derivative (u′v − uv′)/v² wherever v ≠ 0. In a product both factors can change, which is why two terms are needed.
>Compare product and quotient
For y = x²e^(3x), the two changes give y′ = 2xe^(3x) + 3x²e^(3x) = xe^(3x)(2 + 3x).
For y = (ln x)/x, put u = ln x and v = x. Then u′v = 1 and uv′ = ln x, giving y′ = (1 − ln x)/x² for x > 0.
?Differentiate y = √(5 − 2x) at x = 2. › The chain rule gives y′ = (1/2)(5 − 2x)^(−1/2)(−2) = −1/√(5 − 2x). At 2 this is −1.
?Find the derivative of x sin(2x). › Apply the product rule, then the chain rule to the sine. The result is sin(2x) + 2x cos(2x).
##Tangents, normals and turning points
~Normals and stationary points › A normal is perpendicular to the tangent. At a stationary point f′ = 0. If the derivative changes from positive to negative, there is a local maximum. A change from negative to positive gives a local minimum.
To find a tangent use the derivative for its gradient and the original equation for its point. The normal passes through that same point at right angles to the tangent.
>Find two lines
For y = x² + 1, the derivative is 2x. At x = 2, the point is (2, 5) and the gradient is 4. The tangent has equation y − 5 = 4(x − 2).
The normal has gradient −1/4, so its equation is y − 5 = −(x − 2)/4. If the tangent is horizontal, the normal is vertical.
At a stationary point, y′ = 0. If y′ changes from positive to negative, the point is a local maximum. A change from negative to positive gives a local minimum.
Alternatively, a negative second derivative there gives a local maximum and a positive one gives a local minimum. If the second derivative vanishes, inspect the first derivative on both sides.
>Classify and justify
For f(x) = x³ − 3x² − 9x + 2, f′(x) = 3(x − 3)(x + 1). The stationary inputs are −1 and 3. Since f″(x) = 6x − 6, the values −12 and 12 show a local maximum at (−1, 7) and a local minimum at (3, −25).
As a check, f′ is positive to the left of −1, negative between −1 and 3, and positive beyond 3. This explains the rise, fall and rise without relying on the second derivative.
?Classify the stationary point of y = x⁴. › At zero both derivatives vanish. But 4x³ changes from negative to positive, so (0, 0) is a minimum.
##Design for a maximum
~Optimisation › Express the quantity in one variable. Test stationary points and relevant endpoints in the allowed interval. Justify the maximum or minimum and give units.
Express the quantity of interest using one variable. Write down its meaningful interval. A stationary point is only a candidate. Justify its type and check possible endpoints.
>Fence a garden
A school has 40 m of fencing for three sides of a rectangular garden against a wall. Let each width be x. The length is 40 − 2x, so A = 40x − 2x² for 0 ≤ x ≤ 20.
A′ = 40 − 4x vanishes at x = 10. Since A″ = −4 the graph opens downwards. Both endpoints give zero area. The greatest area is therefore 200 m², from widths of 10 m and length 20 m.
?A rectangle has perimeter 28 cm. Find its greatest area and justify it. › A = x(14 − x). Set 14 − 2x = 0, giving x = 7. The second derivative is −2 and the endpoints give zero. The maximum is 49 cm².
##Link rates and estimate small changes
~Rates and estimates › For a small step δx, estimate δy ≈ f′(x)δx. For changing radius, dA/dt = (dA/dr)(dr/dt). Check the resulting units.
If radius changes with time and area depends on radius, chain the rates. For small changes the tangent gives the approximation δy ≈ f′(x)δx. The approximation usually worsens for larger steps because the gradient can change.
>Follow an expanding circle
Let A = πr². If dr/dt = 0.4 cm/s, then dA/dt = 2πr × dr/dt. At r = 5 cm this is 4π cm²/s. The units multiply as centimetres times centimetres per second.
>An estimate without a calculator
Estimate √(25.2). At x = 25, √x = 5 and its derivative is 1/(2√25) = 0.1. Multiply by δx = 0.2 to estimate the change as 0.02. Hence √(25.2) ≈ 5.02. Squaring gives 25.2004, reassuringly close.
?A cube edge grows at 2 cm/s. How fast is the volume growing at side length 3 cm? › V = x³, so dV/dt = 3x² dx/dt. Substitution gives 3 × 9 × 2 = 54 cm³/s.
##Minimise material use
?An open box has a square base of side x cm and fixed volume 108 cm³. Find the dimensions that minimise its surface area and justify the minimum for positive x. › The height is 108/x². The base and four sides give A = x² + 432/x. Differentiate to get A′ = 2x − 432/x². Multiplication by positive x² shows the sign is that of 2x³ − 432, which changes from negative to positive at x = 6. ¶ This is the only positive turning point, with area falling then rising. The height is 108/36 = 3 cm and the least area is 108 cm².
!Which rule fits a nested function? › The chain rule. Differentiate the outside and multiply by the derivative of the inside.
!How do you distinguish a maximum from a minimum? › At a stationary point inspect the sign change of the first derivative or the sign of a nonzero second derivative.
!How do you connect two rates? › Identify the shared variable, multiply the derivatives and check the resulting units.
!How do you estimate a small change? › Multiply the derivative at the starting input by the small change in input, then add to the starting value.
%Find the derivative of cos(3x) in radians. › −3 sin(3x) › 3 sin(3x) › −sin(3x) › 3 cos(3x)
%Find the slope of the normal when the tangent slope is 2. › −1/2 › 2 › 1/2 › −2
%At a stationary point f″(x) = 6. Which description fits? › Local minimum › Local maximum › Vertical tangent › No conclusion`,
`Integration|14.10–14.13
A graph gives a filling rate in litres per minute. Adding the small amounts delivered in successive short intervals gives the total volume added. Integration makes that accumulation precise. It also reverses differentiation, which gives us a way to calculate the total.
##Recover a family of curves
~Reverse a derivative › For power n ≠ −1, increase the index by one and divide by the new index. Include the constant C for an indefinite integral. Differentiate to check.
An antiderivative F of f satisfies F′(x) = f(x). For example, x² and x² + 7 both differentiate to 2x. With no starting value we cannot know which vertical position is correct. Write ∫2x dx = x² + C. The symbol dx identifies the variable of integration.
For n ≠ −1, add one to the index and divide by the new index. Thus ∫x^n dx = x^(n+1)/(n + 1) + C. The rule follows by differentiating the right side. Integrate sums one term at a time.
>Recover a particular curve
A curve has gradient 6x² − 4x + 3 and passes through (1, 8). Integrate to obtain y = 2x³ − 2x² + 3x + C. Substitute the point into the new equation, giving 8 = 2 − 2 + 3 + C. Therefore C = 5.
Differentiate the result to check the gradient and substitute the point to check the constant. One check alone cannot verify both pieces of information.
?Integrate 3√x − 4/x² for x > 0. › Use the indices 1/2 and −2. The result is 2x^(3/2) + 4/x + C. Differentiating 4/x returns the negative term.
##Reverse a linear inner function
~Linear inner rule › Divide by the inner gradient a when integrating a function of ax + b with a ≠ 0. For 1/(ax + b), the result is ln |ax + b| / a + C on an interval where ax + b never vanishes.
Differentiating a function of ax + b brings down an extra factor a. To undo that effect divide by a when a ≠ 0. The method works directly because a is constant.
>Adjust the multiplier
For ∫(3x + 2)⁴ dx, raise the power to 5 and divide by both 5 and 3. This gives (3x + 2)⁵/15 + C. Differentiation restores the missing factor 15.
For ∫1/√(2x + 1) dx the power becomes 1/2. Dividing by 1/2 and by 2 cancels, leaving √(2x + 1) + C.
The exception is power −1, where the new index would be zero. On either side of zero the derivative of ln |x| is 1/x. Thus ∫1/(ax + b) dx = ln |ax + b| / a + C on an interval avoiding the zero of the denominator.
?Integrate 6/(2x − 5) on x > 5/2. › The inner derivative is 2. The result is 3 ln(2x − 5) + C. Differentiate it to recover the integrand.
##Trigonometric and exponential integrals
~Standard integrals › In radians, sin x integrates to −cos x, cos x to sin x and sec² x to tan x. The integral of e^x is e^x + C. Remember the constant in each indefinite integral.
Use radians. With u = ax + b, integrate cos u to sin u / a, sin u to −cos u / a, sec² u to tan u / a, and e^u to e^u / a. Include C after combining the terms. Remember that differentiating cosine introduces a minus sign.
>Handle more than one frequency
Integrate 4 sin(2x) + 6 cos(3x) − 5e^(−x). The first term gives −2 cos(2x), the second gives 2 sin(3x), and the third gives 5e^(−x). Add C. The negative inner derivative accounts for the positive final term.
?Find ∫[3 sec²(3x + 1) + 2e^(4x)] dx. › The result is tan(3x + 1) + e^(4x)/2 + C on intervals where the tangent exists. Its derivative checks both multipliers.
##Definite integrals and sign
~Signed area › An antiderivative F gives F(b) − F(a) from a to b. For geometric area split at sign changes and add positive contributions.
For a continuous integrand from a to b, calculate F(b) − F(a). Any constant cancels. Positive heights contribute positively and negative heights negatively. A geometric area cannot be negative, so split the interval wherever the sign changes.
>Compare net accumulation and area
For y = x − 1 between 0 and 3 take F(x) = x²/2 − x. The definite integral is F(3) − F(0) = 3/2. But the graph crosses the axis at 1.
From 0 to 1 the integral is −1/2. From 1 to 3 it is 2. The total geometric area is 1/2 + 2 = 5/2 square units. Two triangles give the same answer.
?Evaluate the integral of 3x² + 2 from 1 to 3. › Use x³ + 2x. The upper value is 33 and the lower is 3, so the difference is 30.
##Area between curves
~Between curves › Find where the graphs cross. Integrate upper minus lower, splitting wherever their order changes. Give area in square units.
A thin vertical strip has height equal to the upper function minus the lower one. Find intersections first, then test a point inside each interval to decide which function is on top. A change of order requires a new integral.
@area
>Between a line and a parabola
Find the area enclosed by y = 2x and y = x². Equating gives x(x − 2) = 0, so the limits are 0 and 2. At 1 the line has height 2 and the curve has height 1. Integrate 2x − x².
An antiderivative is x² − x³/3. At 2 this equals 4 − 8/3 = 4/3. At 0 it is zero, so the area is 4/3 square units.
>Two curved boundaries
For y = 2 − x² and y = x², equality gives x = ±1. The upper curve at zero is 2 − x². Their difference is 2 − 2x². The region is symmetric, so double the integral from 0 to 1 to get 2(2 − 2/3) = 8/3 square units.
?Find the combined area between y = x³ and y = x from −1 to 1. › The curves cross at −1, 0 and 1. On the positive half, integrate x − x³ to obtain 1/2 − 1/4 = 1/4. The other half has the same area with reversed order. Total area is 1/2.
##Recover a boundary and its area
?A curve has gradient 4 − 2x and passes through the origin. Find the other intersection with the line y = x and the area enclosed between them. Explain the order of subtraction. › Integration gives y = 4x − x² + C. The origin gives C = 0. Equating with x gives x(3 − x) = 0. The other intersection is (3, 3). Between 0 and 3, x(3 − x) is positive, so the curve lies above the line. ¶ Integrate 3x − x² to get 3x²/2 − x³/3. Evaluating from 0 to 3 gives 27/2 − 9 = 9/2 square units.
!Why is C needed? › Differentiation erases constants. A known point selects one antiderivative. In a definite integral the constants cancel.
!Which power needs a different rule? › Power −1 integrates to a logarithm. Check the interval and divide by any constant inner derivative.
!When should you split an area integral? › At each change of sign or change of upper boundary. Add the positive areas.
%Find ∫6x² dx. › 2x³ + C › 3x² + C › 12x + C › 6x³ + C
%Find ∫cos(2x) dx. › sin(2x)/2 + C › 2 sin(2x) + C › −sin(2x) + C › cos(2x)/2 + C
%Find the area under y = x² from 0 to 3. › 9 › 3 › 6 › 27`,
`Kinematics|14.14–14.15
A runner goes 20 m along a track and returns to the starting mark. The displacement is zero and the distance travelled is 40 m. The distinction becomes especially important when velocity changes sign during a journey.
##Choose an origin and direction
~Position and direction › Velocity is the slope of displacement against time. Acceleration is the slope of velocity against time. Speed is |v|. A turn requires a change in the sign of v.
Let s(t) be displacement in metres from an origin with one direction declared positive. Velocity v = ds/dt gives the rate of change of displacement, including its sign. Acceleration a = dv/dt = d²s/dt² measures the rate of change of velocity. Their units are m/s and m/s².
Speed is |v|. A negative velocity means movement in the negative direction. A negative acceleration can increase speed if the velocity is already negative. To decide whether a moving particle speeds up, compare the signs of v and a.
>Differentiate a position
Let s(t) = t² − 4t + 3 for 0 ≤ t ≤ 5. Then v = 2t − 4 and a = 2. Initially s = 3 and v = −4. At t = 2 the velocity is zero and changes from negative to positive. The particle turns at s = −1.
Solving s = 0 gives (t − 1)(t − 3) = 0. Thus the particle passes the origin at 1 s and 3 s. Neither time is its turning time. A position of zero says where the particle is, while a velocity of zero says it is instantaneously at rest.
?At t = 1 in this example, give velocity, speed and acceleration. › Velocity is −2 m/s, speed is 2 m/s and acceleration is 2 m/s². Opposite velocity and acceleration signs show it is slowing down.
##Interpret five graphs together
~Reading the five graphs › Displacement has slope v. Distance has slope |v|. The signed area under velocity gives the change in displacement. The area under speed gives distance travelled. The signed area under acceleration gives the change in velocity.
@motionSet
The slope of a displacement–time graph gives velocity. In this example, the velocity changes from negative to positive at 2 s, so displacement has a minimum there. A change from positive to negative would give a maximum.
On a distance graph the slope is speed, so accumulated distance never falls. At the turn the distance graph has a horizontal tangent. It rises again as the particle moves back.
On the velocity graph the gradient gives acceleration and signed area gives change in displacement. Reflect negative parts upwards for the speed graph. Its area gives distance. The signed area under the acceleration–time graph gives the change in velocity.
>Calculate the two totals
For the model above the positions at 0, 2 and 5 seconds are 3, −1 and 8 metres. The final displacement from the origin is 8 m. The change in displacement is 8 − 3 = 5 m.
The distance is 4 + 9 = 13 m. On the velocity graph the triangular areas below and above the axis have magnitudes 4 and 9, giving the same results.
?For this journey, find the distance travelled by t = 3 and compare with the displacement at t = 3. › It travels 4 m to the turn and 1 m back, so distance is 5 m. Its position is the origin, giving displacement 0 m from that origin.
##Work backwards from acceleration
~Working backwards › Integrate acceleration to get velocity and use a known velocity to find the first constant. Integrate again and use a known position for the second constant. Split the journey at reversals when finding total distance.
Integrate acceleration to find velocity, using a velocity condition to determine the constant. Integrate velocity to get displacement, using a position condition for a second constant. Write different constants because they have different physical units.
>Handle changing acceleration
Suppose a = 6t − 6, v(0) = 2 and s(0) = 5. Integrating gives v = 3t² − 6t + C. At zero this equals C, so C = 2. Integrate again to obtain s = t³ − 3t² + 2t + D. The initial position gives D = 5.
At t = 2 the position is 8 − 12 + 4 + 5 = 5. The particle has returned to its initial position. Since it began with nonzero velocity, its distance travelled cannot be zero.
?A particle has velocity v = (t² − 4) m/s for 0 ≤ t ≤ 3 seconds. Find the total distance. › The sign changes at t = 2. Use F(t) = t³/3 − 4t. The values at 0, 2 and 3 are 0, −16/3 and −3. Distance is 16/3 + 7/3 = 23/3 m.
?A particle has an initial velocity of 12 m/s and a constant acceleration of −3 m/s². How far does it travel before first coming to rest? › Integration gives v = 12 − 3t. It first stops at 4 s. The area of the triangle under velocity is 4 × 12/2 = 24 m.
##Account for two reversals
?A particle has velocity v = (3t² − 12t + 9) m/s for 0 ≤ t ≤ 4 seconds. It starts at the origin. Find its turning times, final displacement and total distance. State the acceleration at the second turn. › Factor v = 3(t − 1)(t − 3). The sign changes at 1 s and 3 s. Integration with the initial condition gives s = t³ − 6t² + 9t. At times 0, 1, 3 and 4 the positions are 0, 4, 0 and 4 m. ¶ Final displacement is 4 m and total distance is 4 + 4 + 4 = 12 m. Since a = 6t − 12, the second turn has acceleration 6 m/s².
!What distinguishes a turn from a stop? › At a turn the velocity changes sign. Zero velocity alone is insufficient.
!How do you find total distance? › Split at each reversal and add the magnitudes of the displacement changes, or integrate speed.
!Which conditions determine the constants? › Use velocity data after the first integration of acceleration and position data after the second.
%If s = t³ − 2t, find v at t = 2. › 10 › 4 › 12 › 6
%Which graph has gradient equal to speed? › Distance against time › Velocity against time › Acceleration against time › Speed against time
%If v = −5 and a = −2, what happens to speed? › It increases › It decreases › It stays constant › It is zero`
]
