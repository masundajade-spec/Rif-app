export const firstChapter = `Functions|1.1–1.8
A learner enters a time into a journey planner and receives the distance travelled. Two different times can give the same distance if the bus stops. But the same time cannot give two different distances on this one journey. That distinction is the starting point for everything in this chapter.
##One input, one output
A function has a domain, the set of allowed inputs, and a rule assigning exactly one output to each of them. Its range, sometimes called its image set, contains just the outputs reached. If the timetable lists only whole minutes, half a minute is outside the domain even if you can put it into the formula.
Read f: x ↦ 3x − 5 as “f maps x to three times x minus five”. The equivalent notation f(x) = 3x − 5 gives the image of x. The brackets mark the whole input. Multiplying f by x has no meaning here.
>Replace the whole input
For f(x) = 3x − 5, calculate f(−2), f(t + 1) and the input with image 7.
Substitute with brackets. f(−2) = 3(−2) − 5 = −11 and f(t + 1) = 3(t + 1) − 5 = 3t − 2.
For the last part we know the output. Solve 3x − 5 = 7. Adding 5 and dividing by 3 gives x = 4. Check that f(4) = 7.
A relation such as y² = x with x ≥ 0 fails the function test for y. At x = 4 it gives y = 2 and y = −2. A vertical line through 4 meets two points. Choosing y = √x gives only the non-negative branch.
?Is the list (1, 5), (2, 5), (3, 6) a function? What if we add (3, 9)? › Yes. The first two inputs sharing 5 is allowed. Adding (3, 9) gives input 3 two outputs, 6 and 9, so the enlarged relation fails.
##Finding a domain and a range
Begin with the domain printed in the question. Then rule out any forbidden operations. A denominator cannot equal zero, an even root needs a non-negative radicand, and the argument of a real logarithm must be positive. Several conditions must hold together.
>Two restrictions in one expression
Find the largest real domain of h(x) = √(5 − x) / (x − 2).
The root requires 5 − x ≥ 0, giving x ≤ 5. The denominator excludes 2. Combine these conditions to get x < 2 or 2 < x ≤ 5. At 5 the numerator is zero, which is allowed.
To find a range, follow the graph from left to right, watching its height. Include a boundary value only when some allowed input reaches it. A curve can turn inside the interval, so checking just the ends may miss its lowest point.
@function
>Read the moving point
Move the input along f(x) = x² − 1 for −2 ≤ x ≤ 2. At both ends the height is 3. At x = 0 the height drops to −1. Squaring cannot produce a negative number, so no smaller output is possible. The curve fills every height between these values. Hence −1 ≤ f(x) ≤ 3.
If the domain changes to 0 < x ≤ 2, the new range is −1 < f(x) ≤ 3. The point that gave −1 has gone. Removing only x = 2 from the original domain would still leave height 3 at x = −2.
?Find the range of p(x) = 7 − 2x for −1 ≤ x < 4. › The line falls. At −1 it reaches 9. It approaches −1 at the excluded input 4. The range is −1 < p(x) ≤ 9.
?Find the largest domain of q(x) = 1/√(2x − 6). › The root must exist and be nonzero. Thus 2x − 6 > 0, so x > 3. The endpoint would mean division by zero.
##Reversing a rule
A one-to-one function sends distinct inputs to distinct outputs. A many-to-one function repeats an output. Use a horizontal line to test whether an output has several inputs. If it does, the reverse rule would give several answers for one input and cannot be an inverse function.
The inverse f⁻¹ takes each output back to its original input. Its domain is the range of f, and its range is the domain of f. The reciprocal 1/f(x) does a different job.
>Undo a linear rule
Let f(x) = 3x − 5 for x ≥ 1. Its smallest output is −2. Set y = 3x − 5 and isolate x. Then x = (y + 5)/3, so f⁻¹(x) = (x + 5)/3 for x ≥ −2.
Check both order and domain. f⁻¹(f(4)) = f⁻¹(7) = 4. An input of −3 to the inverse would produce a number below 1 and is forbidden.
@inverse
>Choose the correct square root
For f(x) = x² − 1 on −2 ≤ x ≤ 2, the output 0 came from 1 and −1. Restrict to 0 ≤ x ≤ 2. Solving y + 1 = x² now gives x = √(y + 1). Hence f⁻¹(x) = √(x + 1) for −1 ≤ x ≤ 3.
Choose −2 ≤ x ≤ 0 instead and the same equation gives f⁻¹(x) = −√(x + 1). The original domain decides the sign. The point (2, 3) on the positive branch becomes (3, 2) on its inverse. Swapping coordinates reflects the graph across y = x.
?Find the inverse of f(x) = 5 − (x − 1)² on x ≤ 1. › From (x − 1)² = 5 − y take x − 1 = −√(5 − y). Thus f⁻¹(x) = 1 − √(5 − x) for x ≤ 5. The output must be at most 1.
?Use natural logarithms to invert f(x) = e^(3x) for all real x. › The exponential is always positive. Taking ln gives 3x = ln y. Hence f⁻¹(x) = (ln x)/3 for x > 0.
##Combining functions
Think of two machines in a row. In gf(x) = g(f(x)), the input goes into f first. The output from f must be accepted by g. That condition can shrink the domain even if the final algebra looks harmless.
>Check the order
Take f(x) = 2x + 1 and g(x) = x² on all real numbers. Then gf(x) = (2x + 1)², whereas fg(x) = 2x² + 1. At x = 2 these give 25 and 9 respectively.
The notation f²(x) means f(f(x)) here. It gives 2(2x + 1) + 1 = 4x + 3. Squaring the output gives [f(x)]² = (2x + 1)² instead. In trigonometry sin² x conventionally means (sin x)².
>Track an intermediate value
Let u(x) = 2x − 3 on 0 ≤ x ≤ 6 and v(x) = √x for x ≥ 0. For vu, insist on 2x − 3 ≥ 0 as well as the original interval. Hence vu(x) = √(2x − 3) for 3/2 ≤ x ≤ 6. It rises from 0 to 3.
For uv the square root must lie between 0 and 6. Squaring those bounds gives 0 ≤ x ≤ 36. Now uv(x) = 2√x − 3 has range −3 ≤ uv(x) ≤ 9.
?If a(x) = x + 2 and b(x) = 1/x, which input is excluded from ba? What about ab? › ba(x) = 1/(x + 2) excludes −2. For ab(x) = 1/x + 2, the first operation is b, so exclude 0.
?For f(x) = x + 3 and g(x) = 2x, solve fg(x) = 15. Check by running the two rules. › 2x + 3 = 15 gives x = 6. Applying g gives 12, then f gives 15. Inverting a composite reverses the order of operations.
##When the output is a distance
The modulus |u| measures the distance from u to zero. It equals u when u ≥ 0 and −u when u < 0. To sketch y = |f(x)|, keep every part above the horizontal axis and reflect the parts below it upwards. The inputs and zeros stay fixed.
@fold
>Sketch without plotting dozens of points
Start with y = x² − 1. It crosses at −1 and 1. Between these points use 1 − x², which reaches 1 at x = 0. Outside, keep x² − 1. The joins at the two roots are sharp because the original curve crossed the axis with a nonzero slope.
The same move changes y = 2x − 4 into a V with its corner at (2, 0). For y = sin x on 0° to 360°, the part from 180° to 360° turns upwards. The two arches of |sin x| now repeat every 180°. A tangent graph keeps every original vertical asymptote.
?For y = |(x + 1)(x − 1)(x − 3)|, which intervals have been reflected? › Test −2, 0, 2 and 4 in the product. Its signs are negative, positive, negative, positive. Reflect x < −1 and 1 < x < 3. The three zeros remain fixed.
?A tank contains 30 litres and drains at 2 litres per minute. Give the function, physical domain, inverse and meaning of the inverse at 8. › V(t) = 30 − 2t for 0 ≤ t ≤ 15. Volume runs from 30 to 0. Solving for t gives V⁻¹(x) = (30 − x)/2 on 0 ≤ x ≤ 30. V⁻¹(8) = 11 means 8 litres remain after 11 minutes.
##An inverse inside another rule
?A temperature sensor reports f(t) = (t − 2)² for 2 ≤ t ≤ 8. A second display shows g(u) = 3u + 1. Determine the domain and range of gf, find its inverse and use it to recover the temperature for a displayed value of 49. Explain what happens if the sensor is used from 0 to 8 instead. › The sensor produces every value from 0 to 36, so the combined display runs from 1 to 109 on 2 ≤ t ≤ 8. Write y = 3(t − 2)² + 1. Subtract 1, divide by 3 and take the non-negative root because t ≥ 2. Thus (gf)⁻¹(x) = 2 + √((x − 1)/3), with 1 ≤ x ≤ 109. At 49 the recovered temperature is 6. On the extended interval, both 1 and 3 give the same display reading of 4. That one counterexample rules out a single inverse on the whole extended domain.
!How do you test a function and its inverse? › Use vertical lines for a single output and horizontal lines for a unique input. Restrict the domain before reversing a many-to-one rule.
!What changes when a rule is inverted? › Domain and range swap. Each (a, b) becomes (b, a), reflected across y = x. Check the correct root branch.
!How do you find the domain of gf? › Start in the domain of f. Keep only inputs whose image under f lies in the domain of g. Apply the right-hand rule first.
!What changes under modulus? › Reflect negative outputs across the horizontal axis. Leave zeros, positive outputs and the domain alone.
%For h(x) = x² + 2 with −1 ≤ x ≤ 3, what is its range? › [2, 11] › [3, 11] › [−1, 3] › [2, 9]
%If f(x) = 2x and g(x) = x − 3, find fg(5). › 4 › 7 › 10 › −1
%Which rule reverses f(x) = x² for x ≤ 0? › −√x › √x › 1/x² › −x²`
