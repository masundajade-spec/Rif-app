// Original RIF practice. Each part has one numeric answer mark and one
// separately self-checked method mark. Keep IDs versioned for saved attempts.
function part(prompt, answer, method, answerText) {
  return {prompt,answer,method,answerText}
}
function question(topic, stem, a, b) {
  return {topic,stem,parts:[a,b]}
}

const cambridge = [
  question('Functions','Let f(x) = x² − 2x − 3 for x ≥ 1 and g(x) = 2x + 1.',
    part('Find f(g(2)).',12,'First find g(2) = 5. Substitute into f to get 25 − 10 − 3.'),
    part('Find the value of x such that f(x) = 5.',4,'Rearrange to x² − 2x − 8 = (x − 4)(x + 2) = 0. Reject −2 because x ≥ 1.')),
  question('Indices and Surds','Work in exact form without a calculator.',
    part('Write √75 − √12 as k√3. Find k.',3,'Extract square factors. √75 = 5√3 and √12 = 2√3. Subtract the coefficients.'),
    part('Write 6/(√7 − 1) as √7 + c. Find c.',1,'Multiply top and bottom by √7 + 1. The denominator becomes 7 − 1 = 6, which cancels the numerator’s factor of 6.')),
  question('Factors and Polynomials','P(x) = x³ − 4x² + ax + 6. The polynomial has a factor x − 2.',
    part('Find a.',1,'Use P(2) = 0. Substituting gives 8 − 16 + 2a + 6 = 0, so 2a = 2.'),
    part('Find the largest real root of P(x) = 0.',3,'Divide by x − 2 to get x² − 2x − 3. Factor this as (x − 3)(x + 1) and compare all three roots.')),
  question('Simultaneous Equations','The curve y = x² − 4x + 6 intersects the line y = x + 2 at A and B. A has the smaller x-coordinate.',
    part('Find the x-coordinate of A.',1,'Equate the two expressions for y. Then x² − 5x + 4 = (x − 1)(x − 4) = 0. Select the smaller root.'),
    part('Find the y-coordinate of B.',6,'Use the larger root x = 4 in the line equation. This gives y = 4 + 2.')),
  question('Quadratic Functions','A ball follows a model with height h = 1 + 8t − 2t² metres, where t is time in seconds.',
    part('Find its maximum height in metres.',9,'Complete the square to get h = 9 − 2(t − 2)². The squared term is zero at t = 2.'),
    part('For how many seconds is the height at least 7 metres?',2,'Solve 9 − 2(t − 2)² ≥ 7. The interval runs from t = 1 to t = 3. Subtract the endpoints.')),
  question('Logarithms','Use the laws of logarithms. All logarithms in this question have base 2.',
    part('Given log₂(x − 1) + log₂(x + 1) = 3, find x.',3,'Combine the logarithms to get x² − 1 = 8. Both arguments must be positive, so discard x = −3.'),
    part('Solve log₂(4ʸ) − log₂(8) = 5 for y.',4,'Write 4ʸ as 2²ʸ and 8 as 2³. The equation becomes 2y − 3 = 5.')),
  question('Permutations and Combinations','A team of three is chosen from five runners and four swimmers. Everyone is a different person.',
    part('How many teams contain exactly two runners?',40,'Choose two of the five runners in 10 ways. Multiply by the four choices for the swimmer.'),
    part('How many teams contain at least one swimmer?',74,'There are 9 × 8 × 7 / 6 = 84 teams in total. Subtract the 10 all-runner teams.')),
  question('Trigonometry','Solve 2 cos²θ − cos θ − 1 = 0 for 0° ≤ θ < 360°.',
    part('How many distinct angles satisfy the equation?',3,'Factor into (2 cos θ + 1)(cos θ − 1). The roots give θ = 0°, 120° or 240°. Exclude 360°.'),
    part('Find the sum of the non-zero solutions in degrees.',360,'For cos θ = −1/2 use the reference angle 60° in quadrants II and III. Add 120° and 240°.')),
  question('Differentiation','A curve has equation y = x³ − 6x² + 9x + 2.',
    part('Find the smaller x-coordinate of its stationary points.',1,'Set dy/dx = 3x² − 12x + 9 = 3(x − 1)(x − 3) equal to zero. Compare the two roots.'),
    part('Find the y-coordinate of its local minimum.',2,'The second derivative 6x − 12 is positive at x = 3. Substitute to get 27 − 54 + 27 + 2.')),
  question('Integration','A curve has gradient dy/dx = 6x − 4 and passes through (1, 5).',
    part('Find the constant c in y = 3x² − 4x + c.',6,'Substitute (1, 5). The equation 5 = 3 − 4 + c determines c.'),
    part('Find the area between this curve and the x-axis from x = 0 to x = 2.',12,'The curve stays positive. Use the antiderivative x³ − 2x² + 6x at 2 and 0. Subtract to get (8 − 8 + 12) − 0.')),
]

const zimsec = [
  question('Functions and Mappings','Let f(x) = 3x − 5 and g(x) = x² + 2.',
    part('Find g(f(3)).',18,'First evaluate f(3) = 4. Then substitute into g to get 4² + 2.'),
    part('Find x if the inverse function f⁻¹(x) equals 7.',16,'Apply f to both sides. Then x = f(7) = 3 × 7 − 5.')),
  question('Indices and Surds','Give each answer as a single number.',
    part('Solve 9ˣ = 27 for x.',1.5,'Write both powers in base 3. Then 2x = 3, so x = 3/2.'),
    part('Write (√5 + 2)² as 9 + k√5. Find k.',4,'Expand the square. The cross term is twice the product of √5 and 2, giving 4√5.')),
  question('Coordinate Geometry','The points A(−2, 1) and B(4, 9) lie on a straight line.',
    part('Find the length of AB.',10,'The horizontal and vertical changes are 6 and 8. Use √(6² + 8²).'),
    part('Find the y-intercept of the perpendicular bisector of AB.',5.75,'The midpoint is (1, 5). The slope of AB is 4/3, so the perpendicular slope is −3/4. Use y − 5 = −3(x − 1)/4 to get intercept 23/4.')),
  question('Quadratic Functions','A rectangular garden has perimeter 36 m. Its length is x metres.',
    part('Find the greatest possible area in square metres.',81,'The width is 18 − x. Complete the square in the area x(18 − x) to obtain 81 − (x − 9)².'),
    part('When the area is 72 m² and the length exceeds the width, find the length in metres.',12,'Solve x² − 18x + 72 = (x − 6)(x − 12) = 0. Select the dimension greater than 9.')),
  question('Logarithms','A population in a mathematical model doubles every three hours. It starts at 125 and follows N = 125 × 2^(t/3).',
    part('How many hours does it take to reach 1,000?',9,'Divide by 125 to get 2^(t/3) = 8. Take log₂ of both sides to get t/3 = 3.'),
    part('How many more hours does it take to grow from 1,000 to 4,000?',6,'The ratio is 4. Its base-2 logarithm is 2, so the additional time is two doubling periods.')),
  question('Binomial Theorem','Consider the expansion of (2 + x)⁵.',
    part('Find the coefficient of x².',80,'Choose the two x factors in 10 ways. The remaining three factors contribute 2³, giving 10 × 8.'),
    part('Find the coefficient of x³ in (1 − x)(2 + x)⁵.',-40,'The original x³ coefficient is 10 × 2² = 40. Subtract the original x² coefficient of 80 because of the −x factor.')),
  question('Permutations and Combinations','Five distinct students, including Tariro and Kuda, sit in a row.',
    part('How many arrangements place Tariro and Kuda next to each other?',48,'Treat the pair as a block. Arrange four objects in 4! ways, then multiply by 2 for the order inside the pair.'),
    part('How many arrangements keep them apart?',72,'There are 5! = 120 arrangements altogether. Subtract the 48 arrangements in which the pair sit together.')),
  question('Trigonometry','A sector has radius 6 cm and arc length 9 cm. Use radians.',
    part('Find the central angle in radians.',1.5,'Use arc length = radius × angle. Divide 9 by 6 to get 3/2 radians.'),
    part('Find the area of this sector in square centimetres.',27,'Use half the radius squared times the angle. Substitute to get (1/2) × 36 × (3/2).')),
  question('Differentiation','A particle moves along a line with displacement s = t³ − 6t² + 8t metres after t seconds.',
    part('Find the velocity in metres per second at t = 2.',-4,'Differentiate displacement. At t = 2, v = 3t² − 12t + 8 gives 12 − 24 + 8.'),
    part('Find the time in seconds when acceleration is zero.',2,'Differentiate velocity to get a = 6t − 12. Set a equal to zero and solve.')),
  question('Integration','A region lies between y = 4x − x² and the x-axis where the curve is above the axis.',
    part('Find the positive x-coordinate where the curve meets the axis.',4,'Set x(4 − x) = 0. The two roots are 0 and 4, so take the positive root.'),
    part('Find the area of the region. Give an exact fraction.',32/3,'Integrate between 0 and 4. Evaluate 2x² − x³/3 at the endpoints to get 32 − 64/3 = 32/3.','32/3')),
]

export const papers = [cambridge, zimsec].map((questions,i) => ({
  id: i ? 'zim-add-o-1-v1' : 'cam-add-o-1-v1',
  title: 'Additional Mathematics', subject: 'Additional Mathematics',
  curriculum: i ? 'ZIMSEC' : 'Cambridge', level:'O-Level', duration_minutes:60, questions,
}))

export function numberFrom(text) {
  const value = text.trim().replaceAll('−','-').replace(/\s*\/\s*/g,'/')
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/[+-]?\d+)?$/.test(value)) return null
  const [top,bottom=1] = value.split('/').map(Number)
  return bottom && Number.isFinite(top/bottom) ? top/bottom : null
}

export function markAnswers(paper, answers) {
  return paper.questions.flatMap(q => q.parts).map((p,i) => {
    const value = numberFrom(answers[i] || '')
    if (p.answerText) {
      const m = /^([+-]?\d+)\s*\/\s*([+-]?\d+)$/.exec((answers[i] || '').trim().replaceAll('−','-'))
      const [numerator,denominator] = p.answerText.split('/').map(BigInt)
      return value !== null && !!m && denominator*BigInt(m[1])===numerator*BigInt(m[2])
    }
    return value !== null && value === p.answer
  })
}

export const remaining = deadline => Math.max(0, Math.ceil((deadline-Date.now())/1000))
export const sittingKey = (id,paper) => 'rif:written:'+id+':'+paper.id

export function readSitting(id,paper) {
  try {
    const state = JSON.parse(sessionStorage.getItem(sittingKey(id,paper)))
    if (!state || !['work','check','marked'].includes(state.stage) ||
        !Number.isSafeInteger(state.deadline) || !Number.isInteger(state.index) || !paper.questions[state.index] ||
        !state.answers || !state.flags || !state.methods || !Object.values(state.answers).every(s=>typeof s==='string')) return null
    return state.stage !== 'marked' && !remaining(state.deadline) ? {...state,stage:'marked',expired:true} : state
  } catch { return null }
}
