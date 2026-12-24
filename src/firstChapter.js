export const firstChapter = `Functions|1.1–1.8
Imagine tracking a bus journey. At each moment, the bus has travelled one particular distance. If it waits at a stop, several times give the same distance. That simple observation explains how a function works.
##One input, one output
~One output per input › Every allowed input must have exactly one output. A vertical line can meet the graph at most once. Different inputs may share an output.
A function has a domain, the set of allowed inputs, and a rule assigning exactly one output to each of them. Its range, sometimes called its image set, contains just the outputs reached.
If the rule accepts only whole minutes, you cannot use half a minute as an input, even if the arithmetic works.
Read f: x ↦ 3x − 5 as “f maps x to three times x minus five”. The equivalent notation f(x) = 3x − 5 gives the image of x. Read f(x) as “f of x”. The brackets enclose the input. They do not indicate multiplication here.
>Replace the whole input
For f(x) = 3x − 5, calculate f(−2), f(t + 1) and the input with image 7.
Substitute with brackets. f(−2) = 3(−2) − 5 = −11 and f(t + 1) = 3(t + 1) − 5 = 3t − 2.
For the last part we know the output. Solve 3x − 5 = 7. Adding 5 and dividing by 3 gives x = 4. Check that f(4) = 7.
A relation such as y² = x with x ≥ 0 fails the function test for y. When x = 4, both y = 2 and y = −2 satisfy the equation. The vertical line x = 4 meets the graph twice. Choosing y = √x gives only the non-negative branch.
?Is the list (1, 5), (2, 5), (3, 6) a function? What if we add (3, 9)? › Yes. Two inputs may share the output 5. Adding (3, 9) gives input 3 two outputs, 6 and 9, so the enlarged relation fails.
##Finding a domain and a range
~Domain and range › Domain means allowed inputs. Range means outputs actually reached. Check endpoints and turning points. For x² − 1 on [−2, 2], the range is [−1, 3].
Start with any restrictions given in the question. Then rule out any forbidden operations. A denominator cannot be zero. The expression under an even root must be non-negative. The argument of a real logarithm must be positive. Apply all relevant conditions at the same time.
>Two restrictions in one expression
Find the largest real domain of h(x) = √(5 − x)/(x − 2).
The root requires 5 − x ≥ 0, giving x ≤ 5. The denominator excludes 2. Combine these conditions to get x < 2 or 2 < x ≤ 5. At 5 the numerator is zero, which is allowed.
To find a range, follow the graph from left to right, watching its height. Include a boundary value only when some allowed input reaches it. A curve can turn inside the interval, so checking just the ends may miss its lowest point.
@function
>Read the moving point
Move the slider from −2 to 2 and watch the height of the point on y = x² − 1. At both ends the height is 3. The lowest point is (0, −1). Squaring cannot produce a negative number, so no smaller output is possible. The curve fills every height between these values. Hence −1 ≤ f(x) ≤ 3.
If the domain changes to 0 < x ≤ 2, the new range is −1 < f(x) ≤ 3. Excluding x = 0 removes the only input that gives −1. Removing only x = 2 from the original domain would still leave height 3 at x = −2.
?Find the range of p(x) = 7 − 2x for −1 ≤ x < 4. › The line falls. At −1 it reaches 9. It approaches −1 at the excluded input 4. The range is −1 < p(x) ≤ 9. The open boundary excludes −1.
?Find the largest domain of q(x) = 1/√(2x − 6). › The root must exist and be nonzero. Thus 2x − 6 > 0, so x > 3. The endpoint would mean division by zero.
##Reversing a rule
~Inverse functions › For an inverse to exist, each horizontal line must meet the graph at most once. Restrict the domain if necessary. Write y = f(x), solve for x and swap the variable names. The original range becomes the new domain. Reflect the graph in y = x.
A one-to-one function sends distinct inputs to distinct outputs. A many-to-one function repeats an output. Use a horizontal line to test whether an output has several inputs. If it does, the reverse rule would give several answers for one input and cannot be an inverse function.
For a one-to-one function, the inverse f⁻¹ takes each output back to its original input. Its domain is the range of f, and its range is the domain of f. The reciprocal 1/f(x) divides 1 by the output and exists only when f(x) ≠ 0.
>Undo a linear rule
Let f(x) = 3x − 5 for x ≥ 1. Its smallest output is −2. Set y = 3x − 5 and isolate x. Then x = (y + 5)/3, so f⁻¹(x) = (x + 5)/3 for x ≥ −2.
Check that the inverse takes an output back to the original input. f⁻¹(f(4)) = f⁻¹(7) = 4. Why can’t we use −3 as an input to the inverse? The smallest output of f is −2, so there is no allowed input that f maps to −3.
>Choose the correct square root
Take f(x) = x² − 1 on −2 ≤ x ≤ 2. Both 1 and −1 give the output 0. Which one should the inverse return?
To give the inverse just one answer, keep the branch 0 ≤ x ≤ 2. The outputs now run from −1 to 3.
From y = x² − 1 we get x² = y + 1. Since x ≥ 0, take the non-negative square root. This gives f⁻¹(x) = √(x + 1) for −1 ≤ x ≤ 3.
@inverse
Follow the solid curve to (2, 3). The original function takes 2 to 3, so its inverse takes 3 back to 2. The dashed curve therefore passes through (3, 2). The dotted line is y = x.
What if we kept −2 ≤ x ≤ 0 instead? The inverse must now return a non-positive value, so f⁻¹(x) = −√(x + 1) for the same inputs −1 ≤ x ≤ 3.
?Find the inverse of f(x) = 5 − (x − 1)² on x ≤ 1. › From (x − 1)² = 5 − y take x − 1 = −√(5 − y). Thus f⁻¹(x) = 1 − √(5 − x) for x ≤ 5. The output must be at most 1.
?Use natural logarithms to invert f(x) = e^(3x) for all real x. › The exponential is always positive. Taking ln gives 3x = ln y. Hence f⁻¹(x) = (ln x)/3 for x > 0.
##Combining functions
~Order of composition › In gf(x) = g(f(x)), apply f first. Keep only inputs for which f(x) is in the domain of g. Changing the order can change both the result and the domain.
Think of two machines in a row. In gf(x) = g(f(x)), the input goes into f first. The output from f must be accepted by g. That condition can shrink the domain even if the final algebra looks harmless.
>Check the order
Let f(x) = 2x + 1 and g(x) = x² for all real x. Start with 2. Does the order matter?
For gf(2), apply f first. You get f(2) = 5, then g(5) = 25. In general, gf(x) = (2x + 1)².
For fg(2), apply g first. You get g(2) = 4, then f(4) = 9. In general, fg(x) = 2x² + 1.
The same input gives different answers because in the first case you square the result, and in the second you square the input.
>Applying a rule twice
Here f²(x) means f(f(x)). Applying f twice gives 2(2x + 1) + 1 = 4x + 3.
To square the output, write [f(x)]² = (2x + 1)². The brackets matter. In trigonometry, by convention, sin² x means (sin x)².
>Track an intermediate value
Let u(x) = 2x − 3 for 0 ≤ x ≤ 6 and v(x) = √x for x ≥ 0. Which inputs work in each order?
For vu(x), apply u first. Its output goes under a square root, so 2x − 3 ≥ 0. Adding 3 and dividing by 2 gives x ≥ 3/2. We must also keep the upper limit of 6 from u.
So vu(x) = √(2x − 3) on 3/2 ≤ x ≤ 6. As x increases from 3/2 to 6, the output rises from 0 to 3.
For uv(x), apply v first. Its output must be an allowed input to u, so 0 ≤ √x ≤ 6. Squaring gives 0 ≤ x ≤ 36.
So uv(x) = 2√x − 3 on 0 ≤ x ≤ 36. The output rises from −3 to 9.
?If a(x) = x + 2 and b(x) = 1/x, which input is excluded from ba? What about ab? › ba(x) = 1/(x + 2) excludes −2. For ab(x) = 1/x + 2, the first operation is b, so exclude 0.
?For f(x) = x + 3 and g(x) = 2x, solve fg(x) = 15. Check by running the two rules. › 2x + 3 = 15 gives x = 6. Applying g gives 12, then f gives 15. Inverting a composite reverses the order of operations.
##When the output is a distance
~Modulus graphs › To sketch y = |f(x)|, reflect only the parts below the horizontal axis upwards. The zeros and the domain stay the same.
The modulus |u| measures the distance from u to zero. It equals u when u ≥ 0 and −u when u < 0. To sketch y = |f(x)|, keep every part above the horizontal axis and reflect the parts below it upwards. The inputs and zeros stay fixed.
@fold
>Sketch without plotting dozens of points
Start with y = x² − 1. It crosses at −1 and 1. Between these points use 1 − x², which reaches 1 at x = 0. Outside, keep x² − 1. The joins at the two roots are sharp because the original curve crossed the axis with a nonzero slope.
The same move changes y = 2x − 4 into a V with its corner at (2, 0). For y = sin x on 0° to 360°, the part from 180° to 360° turns upwards. Each arch of |sin x| spans 180°, so the graph repeats every 180°. For y = |tan x|, every vertical asymptote stays in the same place.
?For y = |(x + 1)(x − 1)(x − 3)|, which intervals have been reflected? › Test −2, 0, 2 and 4 in the product. Its signs are negative, positive, negative, positive. Reflect x < −1 and 1 < x < 3. The three zeros remain fixed.
?A tank contains 30 litres and drains at 2 litres per minute. Give the function, physical domain, inverse and meaning of the inverse at 8. › V(t) = 30 − 2t for 0 ≤ t ≤ 15. Volume runs from 30 to 0. Solving for t gives V⁻¹(x) = (30 − x)/2 on 0 ≤ x ≤ 30. V⁻¹(8) = 11 means 8 litres remain after 11 minutes.
##An inverse inside another rule
?A temperature sensor reports f(t) = (t − 2)² for 2 ≤ t ≤ 8. A second display shows g(u) = 3u + 1. Determine the domain and range of gf, find its inverse and use it to recover the temperature for a displayed value of 49. Explain what happens if the sensor is used from 0 to 8 instead. › The sensor produces every value from 0 to 36, so the combined display runs from 1 to 109 on 2 ≤ t ≤ 8. Write y = 3(t − 2)² + 1. Subtract 1, divide by 3 and take the non-negative root because t ≥ 2. ¶ Thus (gf)⁻¹(x) = 2 + √((x − 1)/3), with 1 ≤ x ≤ 109. At 49 the recovered temperature is 6. On the extended interval, both 1 and 3 give the same display reading of 4. ¶ That one counterexample rules out a single inverse on the whole extended domain.
!How do you test a function and its inverse? › Use vertical lines for a single output and horizontal lines for a unique input. Restrict the domain before reversing a many-to-one rule.
!How are a function and its inverse related? › Domain and range swap. Each (a, b) becomes (b, a), reflected across y = x. Check the correct root branch.
!How do you find the domain of gf? › Start in the domain of f. Keep only inputs whose image under f lies in the domain of g. Apply the right-hand rule first.
!What changes under modulus? › Reflect negative outputs across the horizontal axis. Leave zeros, positive outputs and the domain alone.
%For h(x) = x² + 2 with −1 ≤ x ≤ 3, what is its range? › [2, 11] › [3, 11] › [−1, 3] › [2, 9]
%If f(x) = 2x and g(x) = x − 3, find fg(5). › 4 › 7 › 10 › −1
%Which rule reverses f(x) = x² for x ≤ 0? › −√x › √x › 1/x² › −x²`
