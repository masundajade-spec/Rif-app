// Display and mark only the matching edition of each item. No write to the
// question bank, and no retroactive change to a completed attempt.
const edits = {
  95: {
    prompt: 'What is the sum of an arithmetic series with first term 2, common difference 3, and 5 terms?',
    answer: '40',
  },
  139: {
    prompt: 'What is the binomial expansion of (1+x)ⁿ for small x?',
    question: 'Which expression gives the expansion of (1 + x)ⁿ through the x² term?',
    answer: '1 + nx + n(n-1)x²/2',
  },
  449: {
    prompt: 'What is the formula for integration by parts?',
    question: 'Which identity follows from the product rule for differentiable u and v?',
    options: ['∫u dv = uv − ∫v du','∫u dv = uv + ∫v du','∫u dv = u + v − ∫v du','∫u dv = ∫v du − uv'],
    answer: '∫u dv = uv − ∫v du',
  },
  276: {
    prompt: 'What is a geometric series with ratio 2, first term 1, and 4 terms?',
    question: 'Find the sum of the first four terms of a geometric sequence with first term 1 and common ratio 2.',
    answer: '15',
  },
}

export function revisedQuestion(q) {
  const edit = edits[q.id]
  if (!edit || edit.prompt !== q.question) return q
  const options = edit.options || [q.option_a,q.option_b,q.option_c,q.option_d]
  const index = options.indexOf(edit.answer)
  if (index === -1) return q
  return {...q, question:edit.question || q.question, correct_answer:'ABCD'[index],
    option_a:options[0], option_b:options[1], option_c:options[2], option_d:options[3]}
}

// These short worked solutions are scoped to the original course and prompt.
export const mathsSteps = {
  1:'Subtract 5 from each side to get 2x = 10. Divide both sides by 2 to get x = 5.',
  2:'Each term contains x. Add the coefficients, remembering that −x means −1x. (3 + 2 − 1)x = 4x.',
  3:'10% of 200 is 20. Another 5% is half of 20, so 15% is 20 + 10 = 30.',
  4:'Both 5 × 5 and (−5) × (−5) give 25. Keep both solutions, x = ±5.',
  5:'Each row contains 8 unit squares and there are 5 rows. Area = 8 × 5 = 40 cm².',
  47:'π begins 3.14159… The third decimal digit is 1, so the hundredths digit stays at 4.',
  48:'Compare y = 3x + 2 with y = mx + c. A one-unit increase in x increases y by 3.',
  49:'Find two numbers with product 6 and sum 5. They are 2 and 3, giving (x + 2)(x + 3).',
  50:'Bisect an equilateral triangle with sides of length 2. The side opposite 30° is 1 and the hypotenuse is 2, so sin 30° = 1/2.',
  51:'There are 3 layers of 3 × 3 cubes. Volume = 3³ = 27 cm³.',
  92:'Bring the exponent down as a factor and reduce it by one. The derivative of x³ is 3x².',
  93:'Increase the power by one and divide by the new power. ∫2x dx = 2x²/2 + C = x² + C.',
  94:'A logarithm asks for the exponent. Since 2³ = 8, log₂8 = 3.',
  95:'Add 3 each time. The terms are 2, 5, 8, 11 and 14. The mean is (2 + 14)/2 = 8, so the sum is 5 × 8 = 40.',
  96:'The squared distance from the origin is x² + y². Set it equal to the square of the radius, 5² = 25.',
  137:'With x in radians, the rate of change of sin x is cos x. At x = 0 the slope is 1, which also checks the sign.',
  138:'Differentiating eˣ returns eˣ. Include the constant because every eˣ + C has that same derivative.',
  139:'The first three binomial coefficients are 1, n and n(n − 1)/2. Multiply by 1, x and x² respectively.',
  140:'A speed of 5 m/s gives magnitude alone. Adding a direction, such as east, gives a velocity vector.',
  141:'For a two-by-two matrix subtract the product of the off-diagonal entries from the main diagonal product. Here 2 × 2 − 1 × 1 = 3.',
  272:'The power rule gives 4 × x raised to the power 4 − 1, so the derivative is 4x³.',
  273:'Increase the exponent to 3 and divide by 3. ∫3x² dx = 3x³/3 + C = x³ + C. Differentiate to check.',
  274:'Write 8 as 2³. The bases now match, so x = 3.',
  275:'In the quadratic formula the expression under the square root is b² − 4ac. Its sign determines the number of distinct real roots.',
  276:'Double each term to get 1, 2, 4 and 8. The fourth term is 8 and their sum is 15.',
  277:'Each input must have one output. Two different inputs may still share an output, as 2 and −2 do when squared.',
  278:'Read fg(x) as f(g(x)). Work out g(x) first, then use that result as the input to f.',
  279:'Squaring any real number gives a non-negative result. Zero occurs at x = 0 and every positive y occurs at x = √y.',
  280:'A polynomial is a finite sum of terms with constant coefficients and non-negative integer exponents. A term such as 1/x has exponent −1 and is excluded.',
  281:'Write f(x) = (x − a)q(x) + r. At x = a the product disappears, so the remainder r equals f(a).',
  352:'In y = mx + c the coefficient m is the gradient. Here y increases by 2 for each unit increase in x.',
  353:'Add 6 to both sides to get 3x = 6. Divide by 3 to get x = 2.',
  354:'Area = πr². Using the given approximation, (22/7) × 7² = 22 × 7 = 154 cm².',
  355:'Multiply 4 by 2 and add the exponents of the common base. The product is 8x⁵.',
  356:'25% is one quarter. Divide 80 by 4 to get 20.',
  357:'Volume = (4/3)πr³. With r = 3 this is 36π. Using 22/7 gives 792/7, about 113.1 cm³.',
  358:'Use the difference of squares. Since 9 = 3², x² − 9 = (x − 3)(x + 3).',
  359:'The numbers are already ordered. There are five values, so the median is the third value, 7.',
  360:'The factors are (x − 2)(x − 3). Set each to zero to find x = 2 or x = 3.',
  361:'List multiples of 4 and 6. The first positive value in both lists is 12.',
  397:'In y = mx + c the gradient is 2 and the point (0, 3) gives c = 3. This gives y = 2x + 3.',
  398:'Multiply out to get x² − 2x + 3x − 6. The middle terms combine to give x² + x − 6.',
  399:'Bisect an equilateral triangle of side 2. The adjacent side at 60° is 1 and the hypotenuse is 2. Their ratio is 0.5.',
  400:'For a fair coin there is one head among two equally likely outcomes. The probability is 1/2.',
  401:'A cube has six square faces, each with area 4 × 4 = 16 cm². Multiply by 6 to obtain 96 cm².',
  402:'Differentiate the outer sine and multiply by the derivative of 2x. This gives cos(2x) × 2.',
  403:'The derivative of sin x is cos x for angles in radians. Include the arbitrary constant in the integral.',
  404:'The ratio has magnitude below 1, so the sum converges to a/(1 − r) = 4/(1 − 0.5) = 8.',
  405:'For x > 0, set y = ln x. Then eʸ = x, so eʸ dy/dx = 1 and dy/dx = 1/x.',
  406:'Take natural logarithms of both sides. Since ln(eˣ) = x, the result is x = ln 5.',
  447:'At a stationary point a positive second derivative indicates a local minimum and a negative one a local maximum. Zero requires another check.',
  448:'Differentiate the outer function at g(x), then multiply by the rate of change of g. The product is f′(g(x))g′(x).',
  449:'Start with d(uv) = u dv + v du. Integrate both sides and move ∫v du across to obtain ∫u dv = uv − ∫v du, up to a constant.',
  450:'A stationary point has a horizontal tangent. The tangent’s gradient is zero even if its height is non-zero.',
  451:'The point (a, b) lies a distance √(a² + b²) from the origin in the complex plane. That distance is the modulus.',
}
