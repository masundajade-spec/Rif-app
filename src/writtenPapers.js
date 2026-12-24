// Original, low-stakes RIF practice. Each part awards a mark for a
// specified intermediate result and a separate mark for the final value.
function part(prompt, answer, step, intermediate, method, answerText) {
  return {prompt,answer,step,intermediate,method,answerText}
}
function question(topic, stem, a, b, graph, figure) {
  return {topic,stem,parts:[a,b],graph,figure}
}

const cambridge = [
  question('Functions','Let f(x) = x² − 2x − 3 for x ≥ 1 and g(x) = 2x + 1.',
    part('Find f(g(2)).',12,"Find g(2).",5,'First find g(2) = 5. Substitute into f to get 25 − 10 − 3.'),
    part('Find the value of x such that f(x) = 5.',4,"After moving all terms to the left, what is the constant term?",-8,'Rearrange to x² − 2x − 8 = (x − 4)(x + 2) = 0. Reject −2 because x ≥ 1.')),
  question('Indices and Surds','Work in exact form without a calculator.',
    part('Write √75 − √12 as k√3. Find k.',3,"Write √75 as a√3. Find a.",5,'Extract square factors. √75 = 5√3 and √12 = 2√3. Subtract the coefficients.'),
    part('Write 6/(√7 − 1) as √7 + c. Find c.',1,"After multiplying by the conjugate, what is the denominator before cancelling?",6,'Multiply top and bottom by √7 + 1. The denominator becomes 7 − 1 = 6, which cancels the numerator’s factor of 6.')),
  question('Factors and Polynomials','P(x) = x³ − 4x² + ax + 6. The polynomial has a factor x − 2.',
    part('Find a.',1,"Which value of x makes the given factor zero?",2,'Use P(2) = 0. Substituting gives 8 − 16 + 2a + 6 = 0, so 2a = 2.'),
    part('Find the largest real root of P(x) = 0.',3,"Divide P(x) by x − 2. What is the coefficient of x in the quotient?",-2,'Divide by x − 2 to get x² − 2x − 3. Factor this as (x − 3)(x + 1) and compare all three roots.')),
  question('Simultaneous Equations','The curve y = x² − 4x + 6 intersects the line y = x + 2 at A and B. A has the smaller x-coordinate.',
    part('Find the x-coordinate of A.',1,"Write the intersection equation as x² + bx + c = 0. Find b.",-5,'Equate the two expressions for y. Then x² − 5x + 4 = (x − 1)(x − 4) = 0. Select the smaller root.'),
    part('Find the y-coordinate of B.',6,"Find the x-coordinate of B.",4,'Use the larger root x = 4 in the line equation. This gives y = 4 + 2.')),
  question('Quadratic Functions','A ball follows a model with height h = 1 + 8t − 2t² metres, where t is time in seconds.',
    part('Find its maximum height in metres.',9,"At what time in seconds does the maximum occur?",2,'Complete the square to get h = 9 − 2(t − 2)². The squared term is zero at t = 2.'),
    part('For how many seconds is the height at least 7 metres?',2,"At what time in seconds does the ball first reach 7 m?",1,'Solve 9 − 2(t − 2)² ≥ 7. The interval runs from t = 1 to t = 3. Subtract the endpoints.'),'height'),
  question('Logarithms','Use the laws of logarithms. All logarithms in this question have base 2.',
    part('Given log₂(x − 1) + log₂(x + 1) = 3, find x.',3,"After combining the logarithms, what is the value of (x − 1)(x + 1)?",8,'Combine the logarithms to get x² − 1 = 8. Both arguments must be positive, so discard x = −3.'),
    part('Solve log₂(4ʸ) − log₂(8) = 5 for y.',4,"Find log₂(8).",3,'Write 4ʸ as 2²ʸ and 8 as 2³. The equation becomes 2y − 3 = 5.')),
  question('Permutations and Combinations','A team of three is chosen from five runners and four swimmers. Everyone is a different person.',
    part('How many teams contain exactly two runners?',40,"How many pairs of runners are possible?",10,'Choose two of the five runners in 10 ways. Multiply by the four choices for the swimmer.'),
    part('How many teams contain at least one swimmer?',74,"How many teams of three are possible without restrictions?",84,'There are 9 × 8 × 7 / 6 = 84 teams in total. Subtract the 10 all-runner teams.')),
  question('Trigonometry','Solve 2 cos²θ − cos θ − 1 = 0 for 0° ≤ θ < 360°.',
    part('How many distinct angles satisfy the equation?',3,"Set u = cos θ. Find the negative root of 2u² − u − 1 = 0.",-0.5,'Factor into (2 cos θ + 1)(cos θ − 1). The roots give θ = 0°, 120° or 240°. Exclude 360°.'),
    part('Find the sum of the non-zero solutions in degrees.',360,"Find the smallest positive solution in degrees.",120,'For cos θ = −1/2 use the reference angle 60° in quadrants II and III. Add 120° and 240°.')),
  question('Differentiation','A curve has equation y = x³ − 6x² + 9x + 2.',
    part('Find the smaller x-coordinate of its stationary points.',1,"What is the coefficient of x in dy/dx?",-12,'Set dy/dx = 3x² − 12x + 9 = 3(x − 1)(x − 3) equal to zero. Compare the two roots.'),
    part('Find the y-coordinate of its local minimum.',2,"Find the x-coordinate of the minimum.",3,'The second derivative 6x − 12 is positive at x = 3. Substitute to get 27 − 54 + 27 + 2.')),
  question('Integration','A curve has gradient dy/dx = 6x − 4 and passes through (1, 5).',
    part('Find the constant c in y = 3x² − 4x + c.',6,"Evaluate 3x² − 4x at x = 1.",-1,'Substitute (1, 5). The equation 5 = 3 − 4 + c determines c.'),
    part('Find the area between this curve and the x-axis from x = 0 to x = 2.',12,"What is the coefficient of x³ in an antiderivative of y?",1,'The curve stays positive. Use the antiderivative x³ − 2x² + 6x at 2 and 0. Subtract to get (8 − 8 + 12) − 0.')),
]

const zimsec = [
  question('Functions and Mappings','Let f(x) = 3x − 5 and g(x) = x² + 2.',
    part('Find g(f(3)).',18,"Find f(3).",4,'First evaluate f(3) = 4. Then substitute into g to get 4² + 2.'),
    part('Find x if the inverse function f⁻¹(x) equals 7.',16,"What is c in the inverse rule f⁻¹(x) = (x + c)/3?",5,'Undo the subtraction by adding 5, then divide by 3. Apply f to both sides. Then x = f(7) = 3 × 7 − 5.')),
  question('Indices and Surds','Give each answer as a single number.',
    part('Solve 9ˣ = 27 for x.',1.5,"Write 27 as a power of 3. What is the exponent?",3,'Write both powers in base 3. Then 2x = 3, so x = 3/2.'),
    part('Write (√5 + 2)² as 9 + k√5. Find k.',4,"Each cross product contributes a multiple of √5. What is the coefficient in one cross product?",2,'Each cross product is 2√5. The cross term is twice the product of √5 and 2, giving 4√5.')),
  question('Coordinate Geometry','The points A(−2, 1) and B(4, 9) lie on a straight line.',
    part('Find the length of AB.',10,"Find the horizontal distance between A and B.",6,'The horizontal and vertical changes are 6 and 8. Use √(6² + 8²).'),
    part('Find the y-intercept of the perpendicular bisector of AB.',5.75,"Find the slope of the perpendicular bisector.",-0.75,'The midpoint is (1, 5). The slope of AB is 4/3, so the perpendicular slope is −3/4. Use y − 5 = −3(x − 1)/4 to get intercept 23/4.')),
  question('Quadratic Functions','A rectangular garden has perimeter 36 m. Its length is x metres.',
    part('Find the greatest possible area in square metres.',81,"Find the sum of the length and width in metres.",18,'The width is 18 − x. Complete the square in the area x(18 − x) to obtain 81 − (x − 9)².'),
    part('When the area is 72 m² and the length exceeds the width, find the length in metres.',12,"Find the smaller root of the equation for the dimensions.",6,'Solve x² − 18x + 72 = (x − 6)(x − 12) = 0. Select the dimension greater than 9.'),'garden'),
  question('Logarithms','A population in a mathematical model doubles every three hours. It starts at 125 and follows N = 125 × 2^(t/3).',
    part('How many hours does it take to reach 1,000?',9,"By what factor must the starting population increase?",8,'Divide by 125 to get 2^(t/3) = 8. Take log₂ of both sides to get t/3 = 3.'),
    part('How many more hours does it take to grow from 1,000 to 4,000?',6,"How many extra doublings are needed?",2,'The ratio is 4. Its base-2 logarithm is 2, so the additional time is two doubling periods.')),
  question('Binomial Theorem','Consider the expansion of (2 + x)⁵.',
    part('Find the coefficient of x².',80,"How many ways can you choose two factors to supply x?",10,'Choose the two x factors in 10 ways. The remaining three factors contribute 2³, giving 10 × 8.'),
    part('Find the coefficient of x³ in (1 − x)(2 + x)⁵.',-40,"Find the coefficient of x³ in (2 + x)⁵ alone.",40,'The original x³ coefficient is 10 × 2² = 40. Subtract the original x² coefficient of 80 because of the −x factor.')),
  question('Permutations and Combinations','Five distinct students, including Tariro and Kuda, sit in a row.',
    part('How many arrangements place Tariro and Kuda next to each other?',48,"Treat the pair as one block. How many orders of the four objects are possible?",24,'Treat the pair as a block. Arrange four objects in 4! ways, then multiply by 2 for the order inside the pair.'),
    part('How many arrangements keep them apart?',72,"How many arrangements are there without restrictions?",120,'There are 5! = 120 arrangements altogether. Subtract the 48 arrangements in which the pair sit together.')),
  question('Trigonometry','A sector has radius 6 cm and arc length 9 cm. Use radians.',
    part('Find the central angle in radians.',1.5,"For an arc length of 1 cm, what would the angle be in radians? Give an exact fraction.","1/6",'Use arc length = radius × angle. Each cm gives 1/6 radian. Divide 9 by 6 to get 3/2 radians.'),
    part('Find the area of this sector in square centimetres.',27,"Find half the square of the radius.",18,'Use half the radius squared times the angle. Substitute to get (1/2) × 36 × (3/2).'),null,'sector'),
  question('Differentiation','A particle moves along a line with displacement s = t³ − 6t² + 8t metres after t seconds.',
    part('Find the velocity in metres per second at t = 2.',-4,"Calculate the value of 3t² − 12t at t = 2.",-12,'Differentiate displacement. At t = 2, v = 3t² − 12t + 8 gives 12 − 24 + 8.'),
    part('Find the time in seconds when acceleration is zero.',2,"Find the coefficient of t in the expression for acceleration.",6,'Differentiate velocity to get a = 6t − 12. Set a equal to zero and solve.')),
  question('Integration','A region lies between y = 4x − x² and the x-axis where the curve is above the axis.',
    part('Find the positive x-coordinate where the curve meets the axis.',4,"Find the other x-intercept.",0,'Set x(4 − x) = 0. The two roots are 0 and 4, so take the positive root.'),
    part('Find the area of the region. Give an exact fraction.',32/3,"Find the value of the quadratic term of the antiderivative at the upper limit.",32,'Integrate between 0 and 4. Evaluate 2x² − x³/3 at the endpoints to get 32 − 64/3 = 32/3.','32/3')),
]

const additional = [cambridge, zimsec].map((questions,i) => ({
  id: i ? 'zim-add-o-1-v2' : 'cam-add-o-1-v2',
  title: 'Additional Mathematics', subject: 'Additional Mathematics',
  curriculum: i ? 'ZIMSEC' : 'Cambridge', level:'O-Level', duration_minutes:60, questions,
}))

// Short papers use the same two-part format and link to course-specific Notes.
const mathsCam = [
  question('Number','A shop reduces the price of a bag from $48 by 25%. The next day it increases the reduced price by 25%.',
    part('Find the reduced price in dollars.',36,'Find the first discount in dollars.',12,'A quarter of 48 is 12. Subtract 12 from 48 to get 36.'),
    part('Find the final price in dollars.',45,'Find the increase in dollars.',9,'The new base is 36. Its quarter is 9, so the final price is 36 + 9.')),
  question('Algebra','Two pens and three pencils cost 19 dollars. One pen and one pencil cost 8 dollars.',
    part('Find the cost of a pencil in dollars.',3,'What do two pens and two pencils cost?',16,'Double the second cost. Subtract 16 from 19 to isolate the extra pencil.'),
    part('Find the cost of four pens in dollars.',20,'Find the price of one pen.',5,'One pen costs 8 − 3 = 5. Four cost 4 × 5.')),
  question('Coordinate Geometry','A line passes through (−1, 2) and (3, 10).',
    part('Find the gradient.',2,'Find the change in y from the first point to the second.',8,'The rise is 10 − 2 = 8 and the run is 3 − (−1) = 4. Divide the rise by the run.'),
    part('Find the x-intercept.',-2,'Find the y-intercept.',4,'Substitute (−1, 2) in y = 2x + c to get c = 4. Set y = 0 and solve 2x + 4 = 0.')),
  question('Mensuration','A closed cuboid measures 8 cm by 5 cm by 3 cm. The 8 cm by 5 cm face is its base.',
    part('Find the volume in cm³.',120,'Find the base area in cm².',40,'Area = 8 × 5 = 40. Multiply by the height of 3.'),
    part('Find the total surface area in cm².',158,'Find the combined area of the four vertical faces in cm².',78,'The base perimeter is 26. Multiply by height to get 78. Add the two horizontal faces of 40 each.')),
  question('Probability','A bag contains three red and two blue counters. Two counters are drawn at random without replacement.',
    part('Find the probability that both are red.',0.3,'Find the probability that the first counter is red.',0.6,'Multiply 3/5 by 2/4 since only two red counters remain after drawing red.'),
    part('Find the probability of one counter of each colour.',0.6,'Find the probability of blue followed by red.',0.3,'Blue then red has probability (2/5)(3/4) = 3/10. Red then blue has the same probability. Add both orders.')),
]
const mathsZim = [
  question('Number and Number Sense','A school shares 180 exercise books between two classes in the ratio 4 to 5.',
    part('How many books does the smaller share contain?',80,'How many books correspond to one ratio unit?',20,'There are 9 units. Divide 180 by 9 and multiply by 4.'),
    part('The class with the larger share has 25 pupils. How many books can each receive equally?',4,'How many books are in the larger share?',100,'Five units give 5 × 20 = 100 books. Divide by 25.')),
  question('Sequences and Series','The first four terms of an arithmetic sequence are 7, 11, 15 and 19. The first term has position 1.',
    part('Find the twentieth term.',83,'Find the common difference.',4,'Add 19 equal jumps of 4 to 7.'),
    part('At which position is the term 127?',31,'How many jumps from 7 to 127?',30,'The increase is 120. Divide by 4 to get 30 jumps, then add 1 for the starting position.')),
  question('Simultaneous Equations','At a school concert, 50 tickets sell for $130. Adult tickets cost $4 and student tickets cost $2.',
    part('How many adults bought tickets if each buyer bought one ticket?',15,'What would the revenue be in dollars if all 50 paid the student rate?',100,'The extra $30 is $2 per adult. Divide 30 by 2.'),
    part('Find the revenue from students in dollars.',70,'How many student tickets were sold?',35,'Subtract 15 from 50. Multiply the remaining 35 by 2.')),
  question('Mensuration','A water tank is a cylinder of radius 7 cm and height 20 cm. Use π = 22/7.',
    part('Find its capacity in cm³.',3080,'Find the circular base area in cm².',154,'The base has area (22/7) × 49 = 154. Multiply by 20.'),
    part('Water reaches a depth of 15 cm. What percentage of the tank is empty?',25,'Find the unfilled height in cm.',5,'The base area is constant. The empty fraction is (20 − 15)/20 = 1/4.')),
  question('Statistics and Probability','Five scores are 4, 6, 6, 9 and 10.',
    part('Find the mean.',7,'Find the sum of the scores.',35,'Add the five scores to get 35, then divide by 5.'),
    part('A sixth score raises the mean to 8. Find this score.',13,'What total do six scores need for this mean?',48,'The total must be 6 × 8 = 48. Subtract the original 35.')),
]
const physicsCam = [
  question('General Physics','A cyclist accelerates uniformly from 2 m/s to 10 m/s in 4 s.',
    part('Find the acceleration in m/s².',2,'Find the change in speed in m/s.',8,'Subtract 2 from 10. Divide the change of 8 by 4 s.'),
    part('Find the distance in metres.',24,'Find the average speed in m/s.',6,'For uniform acceleration, average the two speeds to get 6 m/s. Multiply by 4 s.'),'cyclist'),
  question('Thermal Physics','An insulated heater transfers 600 J each second to 2 kg of liquid. The specific heat capacity is 3,000 J/(kg °C). Ignore losses.',
    part('Find the temperature rise in °C in 30 s.',3,'Find the energy supplied in 30 s in joules.',18000,'Energy = 600 × 30 = 18,000 J. Divide by mass times specific heat capacity, 6,000 J/°C.'),
    part('Find the time in seconds for a rise of 8 °C from the start.',80,'How many joules does this rise require?',48000,'Multiply 2 × 3,000 × 8. Divide the energy by 600 J/s.')),
  question('Properties of Waves','A ripple source produces 30 waves in 6 s. The wavelength is 40 cm.',
    part('Find the wave speed in m/s.',2,'Find the frequency in Hz.',5,'Frequency is 30/6 = 5 Hz. Multiply by 0.40 m.'),
    part('At the same speed, what wavelength in metres results when frequency doubles?',0.2,'Find the new frequency in Hz.',10,'Double 5 Hz to 10 Hz. Divide 2 m/s by 10 Hz.')),
  question('Electricity and Magnetism','A 4 Ω resistor and an 8 Ω resistor are in series across an ideal 6 V supply.',
    part('Find the current in amperes.',0.5,'Find the total resistance in ohms.',12,'In series the resistances add. Use I = 6/12.'),
    part('Find the power in watts in the 8 Ω resistor.',2,'Find the potential difference across it in volts.',4,'The voltage is 0.5 × 8 = 4 V. Multiply by 0.5 A.'),null,'series'),
  question('Atomic Physics','A detector measures 180 counts per minute at first. Background stays at 20 counts per minute. The source has a half-life of 3 hours.',
    part('What total count rate per minute is expected after 3 hours?',100,'What is the initial count rate from the source alone?',160,'Subtract the background to get 160. Halve the source rate to 80, then add 20.'),
    part('After how many hours from the start is the expected total rate 40 counts per minute?',9,'How many half-lives have elapsed?',3,'The source must fall to 20. Halving 160 three times gives 80, 40, 20. Each interval lasts 3 hours.')),
]
const physicsZim = [
  question('Measurements and Units','A solid block of mass 600 g measures 10 cm by 5 cm by 4 cm.',
    part('Calculate the density in g/cm³.',3,'Calculate the volume in cm³.',200,'Multiply the dimensions to obtain 200 cm³. Divide 600 g by 200 cm³.'),
    part('Calculate the density in kg/m³.',3000,'Convert the original mass to kg.',0.6,'600 g is 0.6 kg. The volume is 0.0002 m³, so divide 0.6 by 0.0002.'),null,'block'),
  question('Motion and Forces','A trolley of mass 5 kg starts from rest. It is pushed with a constant force of 22 N against a constant resistance of 7 N.',
    part('Find the acceleration in m/s².',3,'Find the resultant force in newtons.',15,'Subtract 7 from 22. Use acceleration = 15/5.'),
    part('Find the distance in metres travelled during the first 4 s.',24,'Find the speed at 4 s in m/s.',12,'Starting at rest, speed reaches 3 × 4 = 12 m/s. Average speed is 6 m/s, so distance is 6 × 4.'),'trolley'),
  question('Work Energy and Power','A motor lifts 12 kg vertically by 5 m in 4 s at steady speed. Take g = 10 N/kg.',
    part('Calculate useful work in joules.',600,'Calculate the weight in newtons.',120,'Weight = 12 × 10 = 120 N. Multiply by 5 m.'),
    part('Calculate the efficiency as a percentage if input power is 200 W.',75,'Calculate useful power in watts.',150,'Output power is 600/4 = 150 W. Multiply 150/200 by 100.')),
  question('Sound','A pupil hears an echo 0.6 s after a clap. Sound travels at 340 m/s.',
    part('How far away is the wall in metres?',102,'How far does the sound travel in total in metres?',204,'Multiply 340 by 0.6 to get 204 m. The return journey doubles the distance.'),
    part('The pupil moves 34 m towards the wall. Find the new echo delay in seconds.',0.4,'Find the new distance to the wall in metres.',68,'Subtract 34 from 102. Divide twice 68 by 340.')),
  question('Electricity and Magnetism','Two resistors of 6 Ω and 3 Ω are connected in parallel across an ideal 12 V battery.',
    part('Find the total current in amperes.',6,'Find the current through the 6 Ω branch in amperes.',2,'Both branches have 12 V. Add 12/6 and 12/3.'),
    part('Find the energy supplied in joules over 10 seconds.',720,'Find the total power in watts.',72,'Power = 12 × 6 = 72 W. Multiply by 10 s.'),null,'parallel'),
]
export const papers = additional.concat(
  [mathsCam,mathsZim,physicsCam,physicsZim].map((questions,i)=>{
    const subject = i < 2 ? 'Mathematics' : 'Physics'
    const curriculum = i % 2 ? 'ZIMSEC' : 'Cambridge'
    return {calculator:true,id:curriculum+'-'+subject+'-o-1-v1',title:subject,subject,curriculum,
      level:'O-Level',duration_minutes:30,questions}
  })
)
// Compare exactly so rounded decimals never earn an exact fraction mark.
function ratio(raw, requireFraction=false) {
  if (typeof raw!=='string' || raw.length>32) return null
  const value=raw.trim().replaceAll('−','-').replace(/\s*\/\s*/g,'/')
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/[+-]?\d+)?$/.test(value)) return null
  const [top,bottom='1']=value.split('/')
  if (requireFraction && (!value.includes('/') || top.includes('.'))) return null
  const scale=top.split('.')[1]?.length || 0
  const denominator=BigInt(bottom)*10n**BigInt(scale)
  return denominator ? [BigInt(top.replace('.','')),denominator] : null
}

export function numberFrom(text) {
  const pair=ratio(text)
  return pair ? Number(pair[0])/Number(pair[1]) : null
}
function matches(raw, key, requireFraction=false) {
  const a=ratio(raw,requireFraction)
  const b=ratio(String(key))
  return !!a && !!b && a[0]*b[1]===b[0]*a[1]
}
export function markAnswers(paper,answers) {
  return paper.questions.flatMap(q=>q.parts).map((p,i)=>
    matches(answers[i],p.answerText ?? p.answer,!!p.answerText))
}
export function gradePaper(paper,{answers,steps}) {
  const finals=markAnswers(paper,answers)
  const working=paper.questions.flatMap(q=>q.parts).map((p,i)=>matches(steps[i],p.intermediate))
  const score=finals.filter(Boolean).length+working.filter(Boolean).length
  const review=paper.questions.filter((q,i)=>q.parts.some((_,j)=>!finals[2*i+j] || !working[2*i+j]))
  return {finals,working,score,review}
}

export const remaining = deadline => Math.max(0, Math.ceil((deadline-Date.now())/1000))
export const sittingKey = (id,paper) => 'rif:written:'+id+':'+paper.id

export function readSitting(id,paper) {
  try {
    const state = JSON.parse(sessionStorage.getItem(sittingKey(id,paper)))
    if (!state || !['work','check','marked'].includes(state.stage) ||
        !Number.isSafeInteger(state.deadline) || !Number.isInteger(state.index) || !paper.questions[state.index] ||
        !state.flags || ![state.answers,state.steps,state.notes].every(fields =>
          fields && typeof fields==='object' && Object.values(fields).every(s=>typeof s==='string'))) return null
    return state.stage !== 'marked' && !remaining(state.deadline) ? {...state,stage:'marked',expired:true} : state
  } catch { return null }
}

// Retake values are deterministic per saved sitting. Keep the original
// questions available for error review without altering a completed attempt.
export function sittingPaper(base,version=0) {
  if(!Number.isSafeInteger(version) || version<1) return base
  const n=2+(version-1)%8
  const z=base.curriculum==='ZIMSEC'
  const questions=base.questions.slice()
  function replace(index,stem,a,b){
    questions[index]=question(questions[index].topic,stem,a,b)
  }
  if(base.subject==='Additional Mathematics'){
    replace(0,'A machine applies f(x) = '+n+'x + 1 first, then g(x) = x². Only non-negative inputs are allowed.',
      part('Find g(f(3)).',(3*n+1)**2,'Find f(3).',3*n+1,'Multiply 3 by '+n+' and add one. Square '+(3*n+1)+'.'),
      part('Which input gives a final output of '+(n*n+1)**2+'?',n,'What was the value just before squaring?',n*n+1,'Use the positive square root, subtract one and divide by '+n+'.'))
    replace(8,'A curve has equation y = x² − '+2*n+'x + '+(n*n+3)+'.',
      part('Find the x-coordinate of its stationary point.',n,'Find the constant term in dy/dx.',-2*n,'Differentiate to get 2x − '+2*n+'. Set the derivative equal to zero.'),
      part('Find the value of y at the minimum.',3,'Find x² at this point.',n*n,'Substitute x = '+n+' or complete the square to obtain y = (x − '+n+')² + 3.'))
  } else if(base.subject==='Mathematics'){
    replace(0,'A school buys '+(10*n)+' notebooks at $1.50 each. The shop offers 20% off the total.',
      part('Find the amount paid in dollars.',12*n,'What was the original total in dollars?',15*n,'Multiply the quantity by 1.50. Then multiply the result by 0.8.'),
      part('How many extra notebooks could the saving buy at the original price?',2*n,'Find the saving in dollars.',3*n,'The saving is one fifth of '+(15*n)+'. Divide it by 1.50.'))
    replace(3,'A solid rectangular box measures '+n+' cm by '+(n+1)+' cm by 10 cm.',
      part('Find the volume in cm³.',10*n*(n+1),'Find the area in cm² of the face with the two shortest sides.',n*(n+1),'Multiply '+n+' by '+(n+1)+' to get the base area, then multiply by 10.'),
      part('Find its total surface area in cm².',2*n*(n+1)+20*(2*n+1),'Find the perimeter in cm of the base used in part (a).',2*(2*n+1),'Multiply the base perimeter by height 10. Add twice the base area.'))
  } else {
    replace(z?1:0,'A car travelling at '+n+' m/s in a straight line accelerates uniformly for 6 seconds to '+(n+12)+' m/s.',
      part('Find its acceleration in m/s².',2,'Find the change in speed in m/s.',12,'Subtract the initial speed from the final speed. Divide the change by 6.'),
      part('Find the distance in metres.',6*(n+6),'Find the average speed in m/s.',n+6,'Average the two speeds, then multiply by 6 s.'))
    replace(z?4:3,'A lamp draws '+n+' A from a 12 V supply for '+(n+3)+' minutes at a steady current.',
      part('Find its energy consumption in joules.',12*n*60*(n+3),'Find the power in watts.',12*n,'Multiply voltage by current. Multiply that power by '+60*(n+3)+' seconds.'),
      part('How much charge flows through the lamp in coulombs?',n*60*(n+3),'Convert the duration to seconds.',60*(n+3),'Multiply the time in seconds by the current in amperes.'))
  }
  return {...base,questions}
}
