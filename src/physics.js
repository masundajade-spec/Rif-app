// Original RIF teaching text. Cambridge O Level Physics 5054, 2026–28,
// syllabus version 2, pp. 12–18. The free General Physics topic is unit 1 only.
export const physics = `General Physics|1.1–1.8
A bus pulls away from a stop in Harare. A standing passenger feels pushed backwards. What actually pushed them? By the end of this unit you will be able to explain the journey, read its graphs and calculate what happens when the bus brakes.
Use the contents to study one section at a time. Make a prediction before moving a slider. For calculations, write down the quantities, convert units, choose a relationship and check whether the answer makes sense.
##Measuring small changes
~Measurement › Choose a scale fine enough to resolve the change. Check zero first, look straight at the scale and keep the units. Measuring several repeats together reduces the effect of uncertainty at the endpoints.
A ruler marked in millimetres can measure a pencil. A tape can reach across a classroom without repeated joins. Neither is a good choice for the thickness of one page. The smallest change an instrument can distinguish is its resolution.
Place the start of the object against a clear mark. Look directly down to avoid a shift in the apparent position called parallax. If the end of the ruler is worn, subtract two readings. An object from 1.2 cm to 8.7 cm is 7.5 cm long.
>Measure a page
A stack of 100 sheets, without the covers, is 9.0 mm thick. One sheet averages 9.0 ÷ 100 = 0.090 mm. A reading uncertainty of 0.5 mm for the stack corresponds to 0.005 mm per sheet. Air gaps can still make the estimate too large.
=Reading a micrometer
The sleeve shows whole and half millimetres. On this instrument a full turn moves the spindle 0.50 mm and the rotating thimble has 50 divisions. Each division represents 0.01 mm.
Check the closed instrument for a zero error. Place a wire between the faces and use the ratchet for gentle, repeatable contact. Read the last visible sleeve mark, then add the thimble division aligned with the reference line.
@physics-micro
>Correct a zero error
The sleeve shows 4.50 mm and division 23 aligns with the line. The indicated diameter is 4.50 + 0.23 = 4.73 mm. If the instrument reads 0.02 mm when closed, it overreads by 0.02 mm. The corrected diameter is 4.71 mm.
Measure at several positions and rotate the wire to check whether its cross-section is circular. Repeating a reading cannot remove a constant zero error.
=Timing a pendulum
A clock is suitable for the duration of a lesson. For a short oscillation use a digital timer. Start at a centre crossing, count that as zero, then count each return through the centre in the same direction. A complete return takes one period T.
>Reduce reaction-time error
Twenty oscillations take 32.4 s, so T = 32.4 ÷ 20 = 1.62 s. A timing error of 0.2 s in the total would change the estimate of one period by only 0.01 s. Repeat the run and compare the results before taking a mean.
?A micrometer shows 6.00 mm on the sleeve and division 8 on the thimble. Its closed reading is −0.03 mm. Find the corrected length. › The indicated length is 6.00 + 0.08 = 6.08 mm. Subtract the signed error. This gives 6.08 − (−0.03) = 6.11 mm.
?A student counts every crossing of the centre after starting a timer at the centre. There are 30 further crossings in 24 s. Find the period. › Two crossings make one full oscillation. There are 15 periods in 24 s, so T = 24 ÷ 15 = 1.6 s.
##Scalars and vectors
~Size and direction › A scalar needs only a value and unit. A vector also needs direction. Add vectors head to tail. Use Pythagoras only for perpendicular components and give the direction of the resultant.
Walk 6 m east, then 6 m west. You travel a distance of 12 m but end where you started. Your displacement, the change in position from start to finish, is zero.
Distance, speed, time, mass, energy and temperature are scalars. Displacement, velocity, acceleration, force, weight, momentum and gravitational and electric field strengths are vectors. A negative temperature alone does not make temperature a vector.
>Find the shortcut
A pupil walks 60 m east to the library, then 80 m north to class. The route is 140 m. Draw 3 cm to the right and then 4 cm upwards using 1 cm for 20 m. Join the start to the finish with an arrow.
@physics-route
The arrow measures 5 cm, so the displacement has magnitude 100 m. Check by calculating √(60² + 80²) = 100 m. From east towards north, tan θ = 80/60. The direction is about 53° north of east. Measuring from north instead would give 37° east of north.
?Two forces act at one point, 12 N west and 5 N south. Find the resultant. › The forces are perpendicular. The magnitude is √(144 + 25) = 13 N. The angle south of west is the inverse tangent of 5/12, about 23°. Both size and direction are needed.
##Motion and journey graphs
~Reading motion › Average speed uses total distance and all elapsed time. Average velocity uses displacement. A distance–time gradient gives speed. Area under a speed–time graph gives distance. In a fixed forward direction its gradient gives acceleration.
Speed measures distance covered per unit time. For steady speed, v = s/t, where s is the distance and t is the time. At 36 km/h you cover 36 000 m in 3600 s, or 10 m/s. To convert km/h to m/s divide by 3.6.
For a whole journey divide total distance by total elapsed time, including stops. Average velocity is change in position divided by time. A return trip can have positive average speed and zero average velocity.
Acceleration is change in velocity per unit time, a = Δv/Δt. The symbol Δ means final value minus initial value. A change of 2 m/s each second in a fixed direction gives a uniform acceleration of 2 m/s². Unequal changes in equal times indicate non-uniform acceleration.
With forward chosen as positive, a forward-moving bus slowing down has negative acceleration. A negative acceleration can also speed up an object moving in the negative direction. In free fall near Earth, ignoring air resistance, acceleration is about 9.8 m/s² downwards.
=Read the axes before the curve
On a distance–time graph a horizontal line means no distance is being added. A straight rising line means constant speed. A curve getting steeper shows increasing speed. A curve flattening out shows slowing down. The gradient of a tangent gives the speed at one instant.
@physics-distance
>Time spent waiting
From 0 to 4 s the distance rises from 0 to 8 m. The gradient is 8 ÷ 4 = 2 m/s. From 4 to 6 s the walker rests. In the last 4 s the walker covers 4 m, so the speed is 1 m/s. The average is 12 ÷ 10 = 1.2 m/s.
On a speed–time graph a horizontal line above zero means steady motion. A line along zero means rest. For straight motion without reversal a constant slope gives constant acceleration, while a changing slope shows acceleration is changing.
>Read a cyclist’s graph
A cyclist speeds up uniformly from 3 to 9 m/s in 6 s along a straight road. Before calculating, predict whether the distance is closer to 18 m or 54 m.
@motion
The gradient is (9 − 3) ÷ 6 = 1 m/s². The rectangle contributes 6 × 3 = 18 m. The triangle contributes ½ × 6 × 6 = 18 m. Together they give 36 m, exactly halfway between the two estimates.
Why area? Over a short interval, speed multiplied by time gives approximately the distance in that interval. Adding many narrow strips approaches the area. Seconds cancel against seconds in m/s, leaving metres.
>Accelerate, cruise and brake
The bus reaches 12 m/s from rest in 4 s, cruises for 5 s and comes to rest in 3 s. Assume uniform acceleration and braking. The first gradient is 12 ÷ 4 = 3 m/s² and the last is −12 ÷ 3 = −4 m/s².
@physics-bus
The two triangles and the rectangle give 24 + 60 + 18 = 102 m. Average speed is 102 ÷ 12 = 8.5 m/s. Averaging the initial and final speeds would give zero because the bus started and finished at rest. That shortcut requires uniform acceleration throughout.
?The bus waits 5 s after stopping. Find the average speed from the start until the end of the wait. › Waiting adds time but no area. Divide the same 102 m by 17 s to get 6 m/s.
?A cyclist slows uniformly from 8 to 2 m/s in 3 s, then rides at 2 m/s for 4 s. Calculate the acceleration during braking and the total distance. › The acceleration is (2 − 8) ÷ 3 = −2 m/s². During braking the average speed is 5 m/s. The cyclist covers 15 m then 8 m, giving 23 m.
##Mass, weight and inertia
~Mass and weight › Mass in kg measures the amount of matter and determines inertia. Weight is a gravitational force in N. Use W = mg. Changing the gravitational field changes weight even when mass stays the same.
A full trolley is harder to start and harder to stop than an empty one. This resistance to a change in velocity is inertia. The larger the mass, the smaller the acceleration produced by a given resultant force.
A gravitational field is a region where a mass experiences gravitational attraction. Its strength g is the force on each kilogram, so g = W/m. Near Earth, 9.8 N/kg corresponds to a free-fall acceleration of 9.8 m/s².
Zero an electronic balance before placing the object on it. Read its mass and check whether the display uses grams or kilograms. An equal-arm balance compares weights. With equal arms and the same local g on both sides, equal weights mean equal masses.
To measure weight directly, zero a force meter vertically, hang the object and wait for a steady reading in newtons. A swinging load can give a changing reading.
>Carry the same bag elsewhere
A 2.5 kg schoolbag weighs 2.5 × 9.8 = 24.5 N near Earth. In a field of 1.6 N/kg it weighs only 4.0 N. Its mass is still 2.5 kg. It still resists a change in horizontal velocity.
?A meter reads 3.92 N for a 400 g object. Calculate the field strength. › Convert 400 g to 0.400 kg. The force per kilogram is 3.92 ÷ 0.400 = 9.8 N/kg.
##Density in the laboratory
~Density › Divide mass by volume. For a liquid subtract the mass of the container. For a sinking solid subtract the initial water reading from the final reading. Multiply g/cm³ by 1000 to obtain kg/m³.
Density ρ tells you how much mass occupies each unit of volume. Use ρ = m/V. Cut a uniform block into two equal pieces. Each piece has half the mass and half the volume. The density stays the same.
>Measure a regular block
A block measures 10 cm by 5 cm by 4 cm. Its volume is 10 × 5 × 4 = 200 cm³. A balance reads 540 g, so its density is 540 ÷ 200 = 2.7 g/cm³.
One cubic centimetre is one millionth of a cubic metre. One gram is one thousandth of a kilogram. Dividing the mass conversion by the volume conversion gives 1 g/cm³ = 1000 kg/m³. The block has density 2700 kg/m³.
>Find the mass of a liquid
Place a measuring cylinder on a level bench. For water, read the bottom of the curved surface, or meniscus, at eye level. Check the value of one small division by dividing the difference between two labels by the number of gaps.
The dry cylinder has mass 62 g. With 50 cm³ of a liquid it reads 102 g. Only 102 − 62 = 40 g belongs to the liquid. Its density is 40 ÷ 50 = 0.80 g/cm³.
>Measure an irregular stone
A non-porous stone sinks without dissolving. Lower it gently on a thin thread into water. Fully submerge it and remove trapped bubbles. The rise in volume equals the volume of the stone. One millilitre equals one cubic centimetre.
@physics-water
The reading rises from 40 to 64 cm³. The stone occupies 24 cm³. If its mass is 72 g, its density is 72 ÷ 24 = 3.0 g/cm³. A trapped air bubble would make the apparent volume larger, so the calculated density would be too low.
?A 54 g metal sample raises the reading from 32 to 52 mL. Find its density in kg/m³. › Its volume is 20 cm³. Divide 54 by 20 to get 2.7 g/cm³, then multiply by 1000 to obtain 2700 kg/m³.
?Why is a floating cork unsuitable for the same method without modification? › Part of the cork is above the water. The rise measures only its submerged volume. Use a submerged sinker and subtract the displacement of the sinker alone from the combined displacement.
##Forces and Newton’s laws
~Resultant force › Draw only the forces acting on the chosen object. Add them with signs along each axis. A zero resultant keeps velocity constant. For constant mass use resultant force F = ma. Third-law partners act on different objects.
When the bus pulls away, the floor pushes a standing passenger’s feet forwards. The upper body tends to keep its previous velocity. Relative to the bus the passenger appears to lean backwards. No extra backward push is needed.
Newton’s first law describes what happens with zero resultant force. An object at rest stays at rest. A moving object maintains its speed and direction. A force can change direction even if the speed stays the same.
=Choose the object first
A free-body diagram isolates one object. Draw arrows pointing in the directions of the external forces acting on it. A surface pushes perpendicular to itself. Friction acts along the surface and opposes relative sliding or its tendency. Drag resists motion relative to a fluid. A taut string pulls along its length.
A stretched spring pulls back. An engine and the road can provide a driving force. Gravity, electric forces between charges and magnetic forces can act without direct contact.
>Pull a crate
A horizontal rope pulls a 10 kg crate with 60 N to the right. Friction is 20 N to the left. Its weight is 98 N downwards and the floor pushes up with 98 N. Predict which arrows cancel.
@physics-crate
The vertical resultant is zero. Taking right as positive, the horizontal resultant is 60 − 20 = 40 N. Newton’s second law gives a = F/m = 40 ÷ 10 = 4 m/s² to the right. Using 60 N alone ignores friction.
Newton’s third law connects two objects. The rope pulls the crate to the right and the crate pulls the rope equally hard to the left. These forces are of the same kind and act on different objects. The crate’s weight and the floor’s upward force both act on the crate, so they are not a third-law pair.
?A 6 kg cart moving right feels 12 N right and 18 N left. What happens immediately? › With right positive the resultant is −6 N. Divide by 6 kg to get −1 m/s². The cart is still moving right initially but slows down. Acceleration points left.
?What is the partner of Earth’s gravitational pull on the crate? › The crate attracts Earth gravitationally with an equal and opposite force. This force acts on Earth.
##Drag, braking and circular paths
~Changing velocity › Increasing drag can reduce the resultant force to zero at terminal speed. Stopping distance combines travel before and during braking. For steady circular motion the resultant points towards the centre.
Friction can transfer energy to the internal stores of two surfaces. Rub your palms together and they warm up. Friction can also provide grip. When you walk, your foot pushes the ground backwards and the ground pushes you forwards.
=Why falling speed can level off
Imagine a ball released from rest in air. At first drag is zero, so its weight accelerates it downwards. As speed rises, upward drag increases. The downward resultant shrinks, so the speed increases more slowly.
When drag equals weight the acceleration is zero. The ball now falls at constant terminal velocity. Without air resistance its acceleration near Earth would remain approximately g. In a liquid, include upthrust as well as drag when balancing the weight.
The same idea explains a vehicle with constant driving force. If resistive forces rise to match the driving force, speed becomes steady.
>Separate reaction from braking
Thinking distance is how far a vehicle travels before braking begins. Braking distance is the distance from applying the brakes until rest. Their sum is the stopping distance.
At 15 m/s with a reaction time of 0.8 s, thinking distance is 15 × 0.8 = 12 m. Uniform braking to rest in 4 s gives a triangular area of ½ × 4 × 15 = 30 m. Total stopping distance is 42 m.
Tiredness, alcohol and some drugs can lengthen reaction time. Worn tyres or a wet surface can reduce grip. A greater load at the same braking force reduces deceleration. Raising initial speed increases both distances if the other conditions are fixed.
=Turning without speeding up
A ball on a string can move at constant speed while its velocity changes continuously. At each instant its velocity is tangent to the circle. The inward resultant is perpendicular to that velocity and turns it towards the centre.
At fixed mass and radius, higher speed requires greater inward force. At fixed speed and mass, a greater inward force produces a tighter turn. A larger mass needs more inward force for the same speed and radius. If the inward force disappears and no other force acts, the object travels along the tangent.
?An object falls straight down at 12 m/s with constant velocity. Its weight is 8 N and the only other force is air resistance. Find the drag. › The velocity is constant, so the resultant is zero. The drag is 8 N upwards. A moving object can have balanced forces.
?Reaction time rises from 0.8 to 1.2 s at 15 m/s. Braking is unchanged. How much extra distance is required? › The extra delay is 0.4 s. The vehicle travels 15 × 0.4 = 6 m farther before braking, so the total increases by 6 m.
##Springs and proportionality
~Elastic deformation › Extension is loaded length minus original length. On the straight part through the origin, F = kx. On a graph of load against extension, the gradient is k. Check whether the axis uses cm or m.
A force can change the shape or size of a body. A spring stretches under tension and shortens under compression. If the change is elastic the spring returns to its original length when unloaded.
For a spring investigation record the unloaded length. Use a fixed vertical scale and read a pointer at eye level. Add equal small loads, allow the spring to settle, and record the new length each time. Subtract the original length before plotting extension on the horizontal axis and force on the vertical axis.
>Read the straight section
A spring is 12 cm long without a load. Under 4 N its length is 16 cm. Its extension x is 4 cm, or 0.040 m. The spring constant k = F/x = 4 ÷ 0.040 = 100 N/m.
@physics-spring
At 6 N the extension is 6 cm. Beyond this point the plotted curve bends away from the straight line. The last point before that departure marks the limit of proportionality in this model. Do not use the initial gradient to predict loads beyond it.
?A spring of constant 250 N/m extends from 18 cm to 20 cm within its proportional range. What is the load? › The extension is 0.020 m. Multiply by 250 N/m to obtain 5.0 N. Using 0.20 m would give ten times the correct load.
##Moments and stability
~Turning effects › A moment equals force times perpendicular distance from the pivot to the force’s line of action. Equilibrium requires zero resultant force and zero resultant moment. A low centre of gravity and a wide base increase stability.
Open a door near its hinge, then near its handle. A push perpendicular to the door produces a larger turning effect farther from the hinge. A push whose line goes through the hinge has zero moment.
The moment of a force is measured in newton metres, N m. For rotational balance, clockwise moments about a pivot equal anticlockwise moments about that pivot. The forces themselves need not be equal.
>Balance a beam
A light horizontal beam carries 6 N at 0.40 m to the left of a pivot. Its anticlockwise moment is 6 × 0.40 = 2.4 N m. An 8 N load on the right must act 2.4 ÷ 8 = 0.30 m from the pivot. Predict what happens if it moves farther out.
@physics-beam
With the loads balanced, the pivot must also exert 14 N upwards to balance the two downward forces. The pivot’s own force has zero moment about the pivot.
=Test the principle
First find where a metre rule balances on its own. Support it at that point so the rule’s weight has no turning effect about the support. Hang different known weights on opposite sides. Move one until the rule is level. Include the hangers and measure each distance from the support, not from the end of the rule.
Compare the two products of force and distance. Repeat with different combinations. A wide pivot makes the exact position uncertain, especially when a load is close to it.
=Where does the weight act?
The centre of gravity is the point through which a body’s weight can be treated as acting. Suspend an irregular flat card freely from a hole near its edge. Mark the vertical line indicated by a plumb line through the suspension point. Hang from a different hole and repeat. The intersection gives the centre of gravity. A third line checks it.
When an object tilts, imagine a vertical line down from its centre of gravity. Once this line passes outside the base, weight tends to tip the object further. A wider base or a lower centre of gravity allows a greater tilt before this happens.
?A 20 N force acts at right angles 15 cm from a pivot. Find its moment. What if it acts directly towards the pivot? › Convert 15 cm to 0.15 m. The first moment is 20 × 0.15 = 3.0 N m. For a force directed towards the pivot the perpendicular distance is zero, so the moment is zero.
##Momentum and impulse
~Collisions › Choose a positive direction before using p = mv. Impulse equals the change in momentum. During a short collision with negligible external impulse, total momentum stays constant even if kinetic energy changes.
A moving loaded trolley is harder to stop than an empty one at the same speed. Momentum p combines mass and velocity. Its SI unit is kg m/s. Because velocity includes direction, two trolleys can have a total momentum of zero even while both move.
For a constant resultant force, impulse = FΔt. More generally use the average resultant force over the interval. Impulse equals final momentum minus initial momentum. One N s is one kg m/s. Divide the change by the time to find the average resultant force.
>Catch a ball
A 0.20 kg ball travels to the right at 15 m/s. Its momentum is +3.0 kg m/s. Bringing it to rest changes that momentum by 0 − 3.0 = −3.0 kg m/s.
In 0.10 s the average force is −30 N. Increasing the stopping time to 0.30 s makes it −10 N. The same impulse is delivered over a longer time, reducing the average force.
>Join two trolleys
A 2 kg trolley travels right at 3 m/s. A 1 kg trolley travels left at 3 m/s. They stick together. Take right as positive. The total momentum before impact is 2 × 3 + 1 × (−3) = 3 kg m/s.
External impulse is negligible, so the combined 3 kg must have the same momentum. Its velocity is 3 ÷ 3 = 1 m/s to the right. The internal contact forces act for the same time in opposite directions, so their impulses cancel for the pair.
?A 0.15 kg ball approaches a wall at 8 m/s and rebounds at 6 m/s. Take motion towards the wall as positive. Find the impulse on the ball. › The final velocity is −6 m/s. The change is 0.15 × (−6 − 8) = −2.1 N s. Reversing direction makes the size of the change larger than it would be for stopping alone.
?A 4 kg cart at 2 m/s catches and couples to a stationary 6 kg cart. Neglect external impulse. Find their common speed. › Initial momentum is 8 kg m/s. Divide by the combined mass of 10 kg. They move together at 0.8 m/s in the original direction.
##Energy, work and power
~Tracking energy › Work done by a force equals force times distance moved in its direction. Kinetic energy is ½mv². A height gain Δh increases gravitational potential energy by mgΔh near Earth. Power measures the rate of transfer. Efficiency compares useful output with total input.
A stretched spring stores elastic energy. A moving cart has kinetic energy. A raised mass and Earth have gravitational potential energy. Fuels and food hold chemical energy. Other stores include internal energy in matter, nuclear energy in nuclei and electrostatic energy associated with separated charges.
Energy can move between stores. A force doing work transfers energy mechanically. A current transfers it electrically. Energy can also pass by heating or by waves such as light and sound. In an isolated system the total stays constant. Energy dispersed into the surroundings becomes less useful for the original purpose.
>Lift a schoolbag
A 5 kg bag is raised vertically at constant speed through 1.2 m. Use g = 9.8 N/kg. The lifting force balances the weight of 49 N. The force acts along the movement, so the work done is 49 × 1.2 = 58.8 J.
This equals the gain in gravitational potential energy, ΔE = mgΔh. A joule is the work done by a force of one newton moving an object one metre in its direction. Carrying the bag horizontally at constant height does no work on it through the upward support force, even though your muscles use energy.
>Why speed matters
A 2 kg trolley at 3 m/s has kinetic energy ½ × 2 × 3² = 9 J. At 6 m/s it has 36 J. Doubling speed quadruples kinetic energy because speed is squared.
A constant braking force of 3 N transfers 3 J for each metre travelled. To remove 9 J it must act over 3 m. To remove 36 J it must act over 12 m. This comparison assumes the same braking force and a level surface.
>Rate a pump
Power is energy transferred per second. Use P = ΔE/t, or work done divided by time. One watt is one joule per second. A pump takes in 6000 J in 20 s, giving an input power of 300 W. It lifts 100 kg of water through 3.0 m.
The useful output is 100 × 9.8 × 3.0 = 2940 J. Useful power is 147 W. Percentage efficiency is 100 × useful output ÷ total input. Either 2940 ÷ 6000 or 147 ÷ 300 gives 0.49, so efficiency is 49%. Compare like quantities over the same interval.
?The same pump delivers 147 W of useful power for one minute. Find the useful energy transferred. › Convert one minute to 60 s. Each second transfers 147 J, so the total is 147 × 60 = 8820 J.
?A motor takes in 800 J and does 600 J of useful work. State its efficiency and account for the remaining energy. › The efficiency is 600 ÷ 800 × 100% = 75%. The other 200 J is transferred elsewhere, for example through heating the motor and surroundings or emitting sound.
##Choosing energy resources
~Generating electricity › Trace the energy from its source to the electrical output. Turbines turn generators in many systems. Photovoltaic cells convert light directly. Compare availability, renewal and environmental effects separately.
A generator transfers mechanical energy into electrical energy. A turbine provides rotation when driven by moving water, steam or air. The energy source determines when electricity can be supplied and what happens to the surroundings.
=Heat and steam
Coal, oil and natural gas are fossil fuels. In a steam power station combustion heats water in a boiler. Steam turns a turbine connected to a generator. A condenser returns the steam to liquid. Stored fuel allows generation when required, but supplies are finite and burning releases carbon dioxide and other pollutants.
Biofuels can feed a similar boiler. Crop residues such as bagasse can be replenished, but supply depends on harvests. Burning still releases gases, and growing fuel crops can compete with food production.
Nuclear fission releases energy that can heat water to produce steam. A plant can provide steady output with low direct carbon dioxide emissions during generation. Its fuel is finite and radioactive waste requires long-term management.
Geothermal systems use heat from underground to provide steam or heat a second fluid that turns a turbine. Suitable sites can give steady renewable power if managed sustainably. Drilling and local effects on water and gases matter.
=Water, wind and sunlight
In a hydroelectric scheme such as Kariba, water stored at height flows down through turbines. Stored water can be released when needed, but low inflow limits supply. Reservoirs can flood habitats and change river ecosystems.
Wind turns blades linked to a generator. It is renewable but variable. Locations with reliable wind are valuable, and siting affects wildlife and nearby homes.
Solar photovoltaic cells supply electricity directly from light. A solar water heater instead transfers energy into water. Sunlight is renewable, but clouds reduce output and there is no direct sunlight at night. Panels need materials and space.
Tidal schemes use moving seawater or a difference in water level to drive turbines. Tides are predictable but generation varies throughout the cycle. Wave devices can use the rise and fall of floats to drive generators. Their output depends on sea conditions. Both are renewable, need suitable coastal sites and can affect marine habitats.
>Plan for an evening study room
A school wants lighting after sunset. A large daytime solar output alone cannot establish that lighting will be available at night. The school could store energy in a battery or arrange a second supply. Charging and discharging transfer some energy to the surroundings.
?Why might a renewable hydroelectric station produce less electricity in a dry year even if its turbines are unchanged? › The water cycle replenishes the resource over time, but less inflow can mean less water available or a smaller height difference. Either can reduce energy transferred to the turbines.
##Pressure at surfaces and in liquids
~Pressure › Use p = F/A with the force perpendicular to the surface. One pascal equals one newton per square metre. For a liquid of uniform density the increase in pressure is ρgΔh. Add surface pressure when total pressure is required.
The same bag feels more comfortable with wide straps. Its weight is unchanged, but the supporting force acts over a larger area. Pressure is perpendicular force per unit area. At fixed force, doubling the area halves the average pressure.
>Stand a block on two faces
A block pushes down with 60 N over 300 cm². Since 1 m² = 10 000 cm², the area is 0.030 m². Pressure is 60 ÷ 0.030 = 2000 Pa. On a 100 cm² face, the area is 0.010 m² and the pressure rises to 6000 Pa.
=Investigate water pressure
Water at rest exerts a force perpendicular to each surface. In a demonstration, water leaving a small opening in a vertical tank wall initially travels horizontally before curving down. Turn the wall so it faces another direction. The initial jet changes direction with the perpendicular to the wall.
Imagine a column of water with cross-sectional area A and depth h. Its volume is Ah. Its mass is ρAh and its weight is ρAhg. Dividing by A cancels the area. The pressure added by the column is therefore ρgh. Only the vertical depth matters for a given liquid and field strength.
>Compare two windows
The centres of two small windows are 0.50 m and 1.50 m below the surface of fresh water. Take ρ = 1000 kg/m³ and g = 9.8 N/kg. The difference in depth is 1.00 m, so the lower window experiences 9800 Pa more pressure.
@physics-depth
For the lower window alone, the water adds 14 700 Pa. If air pressure at the surface is 101 000 Pa, total pressure there is 115 700 Pa. When comparing the two windows, the common surface pressure cancels.
=Read a barometer
In a liquid barometer the atmosphere pushes on the open reservoir. The column in a closed vertical tube has nearly a vacuum above it. At the reservoir level the two pressures balance. Atmospheric pressure is approximately ρgh, with h measured vertically from reservoir surface to column top.
For a liquid of density 13 600 kg/m³ and a 0.760 m column, the estimate is 13 600 × 9.8 × 0.760 ≈ 101 000 Pa. A less dense liquid needs a taller column for the same atmospheric pressure.
?A diver moves down 2.0 m in water of density 1030 kg/m³. Use g = 9.8 N/kg. Find the increase in pressure. › Multiply 1030 × 9.8 × 2.0 = 20 188 Pa, about 20 kPa. The change is positive because the diver goes deeper. No air pressure needs to be added to this difference.
?The pressure difference across a small flat hatch is 5000 Pa. Its area is 0.12 m². Find the resultant force due to pressure. › Rearrange p = F/A to get F = pA. Multiplying gives 600 N, perpendicular to the hatch towards the side at lower pressure.
##The last stop
?A 1500 kg minibus travels on level ground at 12 m/s. The driver reacts for 0.75 s at unchanged speed, then brakes uniformly to rest in 4.0 s. Find the full stopping distance, average resultant force during braking and initial kinetic energy. Use work done to check your result. Why might passengers move forwards? › During the reaction the bus travels 12 × 0.75 = 9 m. The braking triangle contributes ½ × 12 × 4 = 24 m, so the total is 33 m. ¶ Take forwards as positive. During braking a = (0 − 12) ÷ 4 = −3 m/s². The resultant force is 1500 × (−3) = −4500 N. Its direction is backwards. ¶ The initial kinetic energy is ½ × 1500 × 12² = 108 000 J. The braking force removes 4500 × 24 = 108 000 J. Use only the braking distance because the bus does not slow down during the reaction. ¶ Passengers tend to keep their original velocity through inertia. A backward force is needed to slow them with the bus.
!How can you time one short oscillation more reliably? › Time many complete oscillations between matching points moving in the same direction, then divide by the number of cycles.
!Why can distance be positive when displacement is zero? › A return trip covers ground but ends at its starting position.
!What does a flat line above zero mean on a speed–time graph? › Speed is constant and positive. A flat distance–time graph instead means rest.
!Why can mass stay the same when weight changes? › The amount of matter stays the same while the gravitational force per kilogram changes.
!What volume belongs to a submerged stone? › Subtract the initial water volume from the final reading. Exclude bubbles.
!Why do third-law forces never cancel on one free-body diagram? › They act on different objects. Draw only the forces acting on the chosen object.
!Why is terminal velocity constant? › Resistive and other upward forces balance weight. The resultant and acceleration are zero.
!When is the load proportional to extension? › On the straight portion through the origin, up to the limit of proportionality.
!Which distance determines a moment? › The shortest distance from the pivot to the line of action of the force.
!What does increasing stopping time do for a fixed change in momentum? › It reduces the magnitude of the average force because the same impulse is spread over longer.
!What happens to kinetic energy when speed triples at fixed mass? › It increases by a factor of nine because speed is squared.
!Which solar device converts light directly to electricity? › A photovoltaic cell. A solar water heater transfers energy to water.
!What happens to the pressure increase when depth doubles in the same liquid? › At fixed field strength the pressure increase from the surface doubles.
%A bus accelerates uniformly from rest to 8 m/s in 5 s. How far does it travel? › 20 m › 40 m › 1.6 m › 13 m
%A horizontal resultant of 15 N acts on a 5 kg trolley. What is its acceleration? › 3 m/s² › 75 m/s² › 10 m/s² › 0.33 m/s²
%A pump takes in 500 J and transfers 350 J usefully. What is its efficiency? › 70% › 30% › 150% › 1.43%`
