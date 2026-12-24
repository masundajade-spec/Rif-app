// These four samples correspond to free first topics in the pilot catalogue.
export const illustratedLessons = [
  {
    subject:'Additional Mathematics',curriculum:'Cambridge',topic:'Functions',figure:'function',
    notes:`## From an input to an output
A function assigns exactly one output to each input in its domain. The domain is the set of allowed inputs. The range is the set of outputs the function actually produces.
## Read the graph
Let f(x) = x^2 − 1 for −2 ≤ x ≤ 2. The input 0 gives −1. The inputs −2 and 2 both give 3. Two inputs may share an output. Because the curve is continuous, the range is −1 ≤ f(x) ≤ 3.
## Work backwards
Solving f(x) = 3 gives x^2 = 4. Both 2 and −2 satisfy the equation. A single inverse function cannot send 3 to both values. Restrict the domain to 0 ≤ x ≤ 2 and the inverse becomes f⁻¹(x) = √(x + 1) for −1 ≤ x ≤ 3.
## Combine two functions
If g(x) = x + 1, then f(g(1)) means apply g first. You get 2, which is an allowed input of f. Then f(2) = 3. Trying g(2) first gives 3, outside the domain of f.
## Check yourself
Why is f(g(2)) undefined even though the expression 3² − 1 can be calculated? The rule and the domain together define the function.`,
    cards:[['What is a domain?','The set of permitted inputs.'],['What is the range?','The set of outputs actually attained.'],['Where do you start in f(g(x))?','Evaluate g(x) and check that its result is in the domain of f.']],
    quiz:[['If f(x) = x² − 1, find f(−2).','3','−5','5','−3'],['What is the minimum of x² − 1 on [−2, 2]?','−1','−2','0','3'],['If g(x) = x + 1 and f(x) = x² − 1, find f(g(0)).','0','1','−1','3']]
  },
  {
    subject:'Physics',curriculum:'Cambridge',topic:'General Physics',figure:'motion',
    notes:`## Reading a speed–time graph
A cyclist starts at 3 m/s and speeds up uniformly to 9 m/s in 6 seconds. Read the time on the horizontal axis and the speed on the vertical axis. A point on this graph gives a speed, not a distance.
## Find the acceleration
The cyclist travels in a straight line without changing direction. The speed increases by 6 m/s in 6 s. The gradient is 6/6 = 1 m/s². Every second the speed increases by another 1 m/s.
## Find the distance
Split the shaded region into a rectangle and a triangle. The rectangle has area 6 × 3 = 18. The triangle has area 1/2 × 6 × 6 = 18. Adding gives 36 m. Multiplying seconds by metres per second leaves metres.
## Check a second way
With constant acceleration the average speed is (3 + 9)/2 = 6 m/s. Multiplying by 6 s gives the same 36 m. Using the final speed for all six seconds would overestimate the distance.
## Why the area gives distance
Imagine dividing the six seconds into short equal intervals. During a very short interval the speed changes only a little. Multiplying a representative speed by the time gives a small strip of distance. Finer strips give a closer estimate. On a straight sloping section the trapezium gives the exact total.
## When the gradient changes
A bus starts from rest and reaches 12 m/s uniformly in 4 s. It travels at this speed for 5 s and brakes uniformly to rest in 3 s. Mark the points (0, 0), (4, 12), (9, 12) and (12, 0) on axes showing seconds and metres per second. Join consecutive points with straight lines.
In the first section the gradient is 12/4 = 3 m/s². The horizontal stretch has zero acceleration even though the bus is moving. The last gradient is (0 − 12)/3 = −4 m/s². With forward motion positive this is a deceleration of magnitude 4 m/s².
## Work out the whole journey
The first triangle contributes 4 × 12/2 = 24 m. The middle rectangle contributes 5 × 12 = 60 m. The braking triangle contributes 3 × 12/2 = 18 m. The total is 102 m. Divide by all 12 seconds to obtain the average speed, 8.5 m/s.
Averaging just the first and last speeds would give zero. That shortcut fails because the acceleration changes. If the bus now waits for 5 seconds, the area stays at 102 m but the average for the full 17 seconds falls to 6 m/s.
## Speed and velocity
Speed tells us how rapidly distance accumulates. Velocity also tells us the direction. If a student walks 6 m east and then 6 m west, the distance is 12 m while the displacement is zero. The area below the axis on a velocity graph counts negatively towards displacement. A speed graph cannot go below zero.
## Try it before checking
A cyclist moving at 8 m/s brakes evenly to 2 m/s in 3 s and rides at 2 m/s for another 4 s. Find the acceleration during braking and the total distance.
The velocity change is −6 m/s over 3 s, so the acceleration is −2 m/s² along the chosen direction. The first trapezium gives (8 + 2) × 3/2 = 15 m. A further 2 × 4 = 8 m gives 23 m in total. Check that this lies between 14 m and 56 m, the distances obtained at the slowest and fastest speeds for the whole journey.`,
    cards:[['What is the area under a speed–time graph?','Distance travelled.'],['What does a horizontal segment mean?','Constant speed.'],['What is the SI unit of acceleration?','Metres per second squared, m/s².']],
    quiz:[['A speed increases from 3 to 9 m/s uniformly in 2 s in a fixed direction. Find the acceleration.','3 m/s²','6 m/s²','4.5 m/s²','12 m/s²'],['A speed of 5 m/s is held for 6 s. Find the distance.','30 m','11 m','1.2 m','5 m'],['Which graph feature gives distance on a speed–time graph?','Area underneath','Gradient','Vertical intercept','Final height']]
  },
  {
    subject:'Physics',curriculum:'ZIMSEC',topic:'Measurements and Units',figure:'block',
    notes:`## From a measurement to a density
A rectangular block has mass 800 g. A ruler gives its dimensions as 10 cm, 5 cm and 4 cm. Check the zero of the ruler and look directly above each mark to avoid parallax.
## Calculate the volume
The area of the base is 10 × 5 = 50 cm². The block extends 4 cm above it, so its volume is 50 × 4 = 200 cm³. Each factor contributes one power of length.
## Find density
Density is mass divided by volume. The ratio 800/200 gives 4 g/cm³. Each cubic centimetre has a mass of 4 g if the material is uniform.
## Convert units
One metre contains 100 centimetres. A cubic metre contains 100³ = 1,000,000 cubic centimetres. The block occupies 0.0002 m³ and has mass 0.8 kg. Dividing gives 4000 kg/m³. Converting only one of the units gives a misleading result.`,
    cards:[['What does density measure?','Mass per unit volume.'],['How many cm³ make 1 m³?','1,000,000 cm³.'],['How do you reduce parallax when reading a ruler?','Look directly above the mark.']],
    quiz:[['Find the volume of a 2 cm by 3 cm by 5 cm block.','30 cm³','10 cm³','15 cm³','60 cm³'],['A 90 g block occupies 30 cm³. Find the density.','3 g/cm³','30 g/cm³','2700 g/cm³','0.3 g/cm³'],['How many grams are in 0.6 kg?','600','60','6000','6']]
  },
  {
    subject:'Geography',curriculum:'ZIMSEC',topic:'Map Reading and Interpretation',figure:'map',
    notes:`## Locate a place
Read eastings first, then northings. In the practice map, the school lies in the square with easting 21 on its left and northing 34 at its base. Its four-figure grid reference is 2134. This identifies a square, not the exact position.
## Measure a route
The clinic is in square 2334. Both symbols are in the centres of their squares. Travelling due east from school to clinic covers two grid intervals. Each represents 1 km, so the straight-line distance is 2 km.
## Understand scale
On a printed map at 1:50,000, one centimetre represents 50,000 cm, or 500 m. Two kilometres would occupy 4 cm. On a phone, zoom changes the physical size of a centimetre, so use the labelled grid or a scale bar.
## Check your answer
The river runs through the map between the two places. A journey that must use a bridge away from the direct line will be longer than 2 km. Always check whether the question asks for route distance or straight-line distance.`,
    cards:[['Which comes first in a grid reference?','The easting.'],['What does a four-figure reference locate?','A grid square.'],['At 1:50,000 what does 1 cm represent?','500 m.']],
    quiz:[['A square has west edge 23 and south edge 34. What is its reference?','2334','3423','2435','2324'],['At 1:50,000 how far does 2 cm represent?','1 km','100 m','10 km','50 km'],['North is up. Which direction is right?','East','West','South','North']]
  }
]
export const illustrated = lesson => lesson.level==='O-Level' && illustratedLessons.find(x=>
  x.curriculum===lesson.curriculum && x.subject===lesson.subject && x.topic===lesson.topic)
