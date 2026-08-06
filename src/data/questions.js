const questions = [

{
  id: 1,
  type: "text",
  question: "What does a red traffic light mean?",
  image: "",
  options: ["Go", "Prepare to go", "Stop", "Speed up"],
  correctAnswer: 2,
  explanation: "A steady red traffic light means you must come to a complete stop."
},

{
  id: 2,
  type: "text",
  question: "What does a green traffic light mean?",
  image: "",
  options: ["Stop", "Go if the intersection is clear", "Turn around", "Park"],
  correctAnswer: 1,
  explanation: "Proceed only when it is safe."
},

{
  id: 3,
  type: "text",
  question: "What does a yellow traffic light mean?",
  image: "",
  options: ["Speed up", "Stop if it is safe", "Ignore the light", "Turn left only"],
  correctAnswer: 1,
  explanation: "A yellow light warns that the signal is about to change."
},

{
  id: 4,
  type: "image",
  question: "What does this stop sign mean?",
  image: "/images/driving_image_4.png",
  options: ["Yield", "Slow down", "Come to a complete stop", "No parking"],
  correctAnswer: 2,
  explanation: "Drivers must stop completely before proceeding."
},

{
  id: 5,
  type: "image",
  question: "What does this Yield sign require you to do?",
  image: "/images/driving_image_5.png",
  options: ["Always stop", "Give the right-of-way when necessary", "Speed up", "Turn left"],
  correctAnswer: 1,
  explanation: "Yield means let other traffic or pedestrians go first when necessary."
},

{
  id: 6,
  type: "image",
  question: "What is the maximum legal speed shown on this sign?",
  image: "/images/driving_image_6.png",
  options: ["Minimum speed", "55 mph", "65 mph", "School zone"],
  correctAnswer: 1,
  explanation: "The sign shows a maximum speed limit of 55 mph."
},

{
  id: 7,
  type: "image",
  question: "Before changing lanes, what should you check?",
  image: "/images/driving_image_7.png",
  options: ["Only your mirrors", "Mirrors and blind spot", "Only traffic ahead", "Nothing"],
  correctAnswer: 1,
  explanation: "Always check your mirrors and blind spot before changing lanes."
},

{
  id: 8,
  type: "image",
  question: "What does this sign warn drivers about?",
  image: "/images/driving_image_8.png",
  options: ["School zone", "Pedestrian crossing ahead", "Bike crossing", "Playground"],
  correctAnswer: 1,
  explanation: "Watch for pedestrians crossing the roadway."
},

{
  id: 9,
  type: "image",
  question: "What control is being used in this picture?",
  image: "/images/driving_image_9.png",
  options: ["Windshield wipers", "Turn signal", "Cruise control", "Headlights"],
  correctAnswer: 1,
  explanation: "The driver is operating the turn signal lever."
},

{
  id: 10,
  type: "image",
  question: "What following distance is recommended in normal driving conditions?",
  image: "/images/driving_image_10.png",
  options: ["1 second", "2 seconds", "3 seconds or more", "No minimum distance"],
  correctAnswer: 2,
  explanation: "Maintain at least a three-second following distance."
},

{
  id: 11,
  type: "image",
  question: "What must you do when a school bus has flashing red lights?",
  image: "/images/driving_image_11.png",
  options: ["Pass carefully", "Stop", "Honk", "Speed up"],
  correctAnswer: 1,
  explanation: "Drivers must stop for a school bus displaying flashing red lights."
},

{
  id: 12,
  type: "image",
  question: "What does this sign indicate?",
  image: "/images/driving_image_12.png",
  options: ["Bridge ahead", "Railroad crossing", "Sharp curve", "Tunnel"],
  correctAnswer: 1,
  explanation: "Prepare to stop for trains if necessary."
},

{
  id: 13,
  type: "image",
  question: "What should you do when an emergency vehicle approaches with lights and sirens?",
  image: "/images/driving_image_13.png",
  options: ["Ignore it", "Move over and stop if necessary", "Race it", "Continue normally"],
  correctAnswer: 1,
  explanation: "Yield the right-of-way to emergency vehicles."
},

{
  id: 14,
  type: "image",
  question: "What does this sign mean?",
  image: "/images/driving_image_14.png",
  options: ["No U-turn", "Turn left", "Roundabout ahead", "Yield"],
  correctAnswer: 0,
  explanation: "U-turns are prohibited."
},

{
  id: 15,
  type: "image",
  question: "How should you drive during heavy rain?",
  image: "/images/driving_image_15.png",
  options: ["Increase speed", "Slow down and use headlights", "Turn off headlights", "Follow closely"],
  correctAnswer: 1,
  explanation: "Reduce speed and turn on your headlights."
},

{
  id: 16,
  type: "image",
  question: "What does this winding road sign warn drivers about?",
  image: "/images/driving_image_16.png",
  options: ["Road work", "Winding road ahead", "Slippery road", "Roundabout"],
  correctAnswer: 1,
  explanation: "Reduce speed and prepare for several curves."
},

{
  id: 17,
  type: "image",
  question: "What should you check regularly to help prevent a tire blowout?",
  image: "/images/driving_image_17.png",
  options: ["Fuel level", "Tire pressure", "Oil color", "Windshield"],
  correctAnswer: 1,
  explanation: "Maintaining proper tire pressure reduces the risk of a blowout."
},

{
  id: 18,
  type: "image",
  question: "What does this parking sign indicate?",
  image: "/images/driving_image_18.png",
  options: ["Parking is permitted", "No parking", "Handicap parking only", "Bus stop"],
  correctAnswer: 0,
  explanation: "The blue 'P' sign indicates a parking area."
},

{
  id: 19,
  type: "image",
  question: "What is the most important thing every driver should do before starting to drive?",
  image: "/images/driving_image_19.png",
  options: ["Adjust mirrors and fasten the seat belt", "Honk the horn", "Turn on hazard lights", "Rev the engine"],
  correctAnswer: 0,
  explanation: "Always prepare yourself before moving the vehicle."
},

{
  id: 20,
  type: "text",
  question: "What should you do at a flashing red traffic signal?",
  image: "",
  options: ["Treat it like a stop sign", "Ignore it", "Speed through", "Yield only"],
  correctAnswer: 0,
  explanation: "A flashing red signal requires a complete stop."
},

{
  id: 21,
  type: "image",
  question: "What does this highway exit sign indicate?",
  image: "/images/driving_image_21.png",
  options: ["Rest area", "Upcoming highway exit", "Road closed", "Toll booth"],
  correctAnswer: 1,
  explanation: "The sign tells drivers an exit is approaching."
},

{
  id: 22,
  type: "text",
  question: "What should you do before backing up?",
  image: "",
  options: ["Only use mirrors", "Look behind the vehicle and check surroundings", "Accelerate", "Honk continuously"],
  correctAnswer: 1,
  explanation: "Always check behind your vehicle before reversing."
},

{
  id: 23,
  type: "image",
  question: "What does this school crossing sign mean?",
  image: "/images/driving_image_23.png",
  options: ["School crossing ahead", "No pedestrians", "Playground only", "Bus stop"],
  correctAnswer: 0,
  explanation: "Watch for children crossing the road."
},

{
  id: 24,
  type: "image",
  question: "What does this sign mean?",
  image: "/images/driving_image_24.png",
  options: ["No passing", "Passing allowed", "No parking", "Road closed"],
  correctAnswer: 0,
  explanation: "Passing is prohibited in this area."
},

{
  id: 25,
  type: "image",
  question: "What does this roundabout warning sign indicate?",
  image: "/images/driving_image_25.png",
  options: ["Roundabout ahead", "U-turn ahead", "Sharp curve", "One-way street"],
  correctAnswer: 0,
  explanation: "Slow down and prepare to yield before entering the roundabout."
},

{
  id: 26,
  type: "image",
  question: "What does this Road Work Ahead sign mean?",
  image: "/images/driving_image_26.png",
  options: [
    "Road work ahead",
    "Road closed permanently",
    "Detour only",
    "School zone"
  ],
  correctAnswer: 0,
  explanation: "Slow down and watch for workers and changing road conditions."
},

{
  id: 27,
  type: "image",
  question: "When driving on a two-lane road like this, what should you do?",
  image: "/images/driving_image_27.png",
  options: [
    "Stay in your lane",
    "Drive in the middle",
    "Pass continuously",
    "Use hazard lights"
  ],
  correctAnswer: 0,
  explanation: "Always remain in your lane unless it is safe and legal to change lanes."
},

{
  id: 28,
  type: "image",
  question: "What does this Lane Narrows sign warn drivers about?",
  image: "/images/driving_image_28.png",
  options: [
    "The lane becomes narrower ahead",
    "Road closed",
    "No passing",
    "Bridge ahead"
  ],
  correctAnswer: 0,
  explanation: "Be prepared for reduced lane width."
},

{
  id: 29,
  type: "image",
  question: "What does this traffic signal indicate?",
  image: "/images/driving_image_29.png",
  options: [
    "Proceed without stopping",
    "Obey the traffic light",
    "Only buses may continue",
    "Pedestrians only"
  ],
  correctAnswer: 1,
  explanation: "Traffic signals regulate vehicle movement through intersections."
},

{
  id: 30,
  type: "image",
  question: "What does this Detour sign indicate?",
  image: "/images/driving_image_30.png",
  options: [
    "Follow the temporary route",
    "Road ends",
    "Parking only",
    "School zone"
  ],
  correctAnswer: 0,
  explanation: "Drivers should follow the posted detour."
},

{
  id: 31,
  type: "image",
  question: "What does this Hospital sign indicate?",
  image: "/images/driving_image_31.png",
  options: [
    "Hospital nearby",
    "Parking only",
    "Emergency exit",
    "Fire station"
  ],
  correctAnswer: 0,
  explanation: "This sign marks the location of a nearby hospital."
},

{
  id: 32,
  type: "image",
  question: "What does this Slippery When Wet sign mean?",
  image: "/images/driving_image_32.png",
  options: [
    "Road may become slippery when wet",
    "Loose gravel",
    "Sharp turn only",
    "Flood ahead"
  ],
  correctAnswer: 0,
  explanation: "Reduce speed and avoid sudden braking or steering."
},

{
  id: 33,
  type: "image",
  question: "What does this traffic signal with a left arrow control?",
  image: "/images/driving_image_33.png",
  options: [
    "Left turns",
    "Pedestrians",
    "Railroad traffic",
    "Emergency vehicles"
  ],
  correctAnswer: 0,
  explanation: "Arrow signals apply only to traffic turning in that direction."
},

{
  id: 34,
  type: "image",
  question: "What does this Two-Way Traffic sign warn about?",
  image: "/images/driving_image_34.png",
  options: [
    "Two-way traffic ahead",
    "One-way street",
    "Road closed",
    "Passing lane"
  ],
  correctAnswer: 0,
  explanation: "Traffic will be traveling in both directions."
},

{
  id: 35,
  type: "image",
  question: "What does this clearance sign indicate?",
  image: "/images/driving_image_35.png",
  options: [
    "Maximum vehicle height",
    "Speed limit",
    "Bridge weight",
    "Road width"
  ],
  correctAnswer: 0,
  explanation: "Vehicles taller than the posted height cannot safely pass."
},

{
  id: 36,
  type: "image",
  question: "When driving in fog like this, what should you do?",
  image: "/images/driving_image_36.png",
  options: [
    "Use low beams and slow down",
    "Use high beams",
    "Increase speed",
    "Turn off your lights"
  ],
  correctAnswer: 0,
  explanation: "Low beams improve visibility in fog."
},

{
  id: 37,
  type: "image",
  question: "What should drivers watch for around motorcycles?",
  image: "/images/driving_image_37.png",
  options: [
    "Motorcycles can stop quickly and are harder to see",
    "Motorcycles always have priority",
    "Motorcycles cannot use highways",
    "Motorcycles may ignore traffic signs"
  ],
  correctAnswer: 0,
  explanation: "Give motorcycles extra space and check carefully before changing lanes."
},

{
  id: 38,
  type: "image",
  question: "What should drivers do when sharing the road with bicycles?",
  image: "/images/driving_image_38.png",
  options: [
    "Leave plenty of space when passing",
    "Honk continuously",
    "Drive very close",
    "Force them onto the shoulder"
  ],
  correctAnswer: 0,
  explanation: "Cyclists are entitled to share the roadway."
},

{
  id: 39,
  type: "image",
  question: "What does this snowflake warning sign indicate?",
  image: "/images/driving_image_39.png",
  options: [
    "Possible icy conditions",
    "Avalanche area",
    "Ski resort",
    "No parking"
  ],
  correctAnswer: 0,
  explanation: "Roads may be icy even if they appear dry."
},

{
  id: 40,
  type: "image",
  question: "What does this Do Not Enter sign mean?",
  image: "/images/driving_image_40.png",
  options: [
    "Do not enter this roadway",
    "One-way street",
    "Parking only",
    "Yield"
  ],
  correctAnswer: 0,
  explanation: "Entering from this direction is prohibited."
},

{
  id: 41,
  type: "image",
  question: "What does this Deer Crossing sign warn about?",
  image: "/images/driving_image_41.png",
  options: [
    "Wild animals may cross the road",
    "Zoo entrance",
    "Farm vehicles",
    "Horse trail only"
  ],
  correctAnswer: 0,
  explanation: "Reduce speed and watch carefully for deer."
},

{
  id: 42,
  type: "image",
  question: "What does this One Way sign indicate?",
  image: "/images/driving_image_42.png",
  options: [
    "Traffic moves in one direction only",
    "Road closed",
    "No entry",
    "Yield ahead"
  ],
  correctAnswer: 0,
  explanation: "Travel only in the direction shown."
},

{
  id: 43,
  type: "text",
  question: "What should you do if your ABS activates during hard braking?",
  image: "",
  options: [
    "Keep firm pressure on the brake pedal",
    "Pump the brakes",
    "Release the brake completely",
    "Accelerate"
  ],
  correctAnswer: 0,
  explanation: "With ABS, keep steady pressure on the brake pedal."
},

{
  id: 44,
  type: "image",
  question: "What does this Right Curve sign indicate?",
  image: "/images/driving_image_44.png",
  options: [
    "Curve to the right ahead",
    "Turn right immediately",
    "Road closed",
    "Merge right"
  ],
  correctAnswer: 0,
  explanation: "Slow down before entering the curve."
},

{
  id: 45,
  type: "image",
  question: "What does this No U-Turn sign mean?",
  image: "/images/driving_image_45.png",
  options: [
    "U-turns are prohibited",
    "Left turn only",
    "Roundabout ahead",
    "Yield"
  ],
  correctAnswer: 0,
  explanation: "Drivers may not make a U-turn at this location."
},

{
  id: 46,
  type: "image",
  question: "What do these traffic cones indicate?",
  image: "/images/driving_image_46.png",
  options: [
    "Temporary traffic control or construction",
    "Parking area",
    "School crossing",
    "Hospital entrance"
  ],
  correctAnswer: 0,
  explanation: "Traffic cones warn drivers of temporary hazards or work zones."
},

{
  id: 47,
  type: "image",
  question: "What does this Right Turn Only sign require drivers to do?",
  image: "/images/driving_image_47.png",
  options: [
    "Turn right only",
    "Continue straight",
    "Turn left",
    "Make a U-turn"
  ],
  correctAnswer: 0,
  explanation: "Vehicles in this lane must turn right."
},

{
  id: 48,
  type: "image",
  question: "What does this Lane Ends sign mean?",
  image: "/images/driving_image_48.png",
  options: [
    "Lane ends ahead",
    "Road closed",
    "No passing",
    "Exit only"
  ],
  correctAnswer: 0,
  explanation: "Merge safely before the lane ends."
},

{
  id: 49,
  type: "text",
  question: "Before starting your vehicle, what should you do first?",
  image: "",
  options: [
    "Adjust your seat and mirrors, then fasten your seat belt",
    "Press the horn",
    "Turn on the high beams",
    "Rev the engine"
  ],
  correctAnswer: 0,
  explanation: "Always prepare your driving position before moving the vehicle."
},

{
  id: 50,
  type: "text",
  question: "What is the most important responsibility of every driver?",
  image: "",
  options: [
    "Arrive quickly",
    "Drive safely and obey traffic laws",
    "Use the horn often",
    "Follow other cars closely"
  ],
  correctAnswer: 1,
  explanation: "Safe driving protects you and everyone else on the road."
},
]

export default questions