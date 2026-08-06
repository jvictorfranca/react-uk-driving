const questions = [
  {
    id: 1,
    type: "text",
    question: "What does a red traffic light mean?",
    image: "",
    options: ["Go", "Prepare to go", "Stop", "Speed up"],
    correctAnswer: 2,
    explanation: "A red traffic light always means stop."
  },
  {
    id: 2,
    type: "text",
    question: "What does a green traffic light mean?",
    image: "",
    options: ["Stop", "Go if the intersection is clear", "Turn around", "Park"],
    correctAnswer: 1,
    explanation: "A green light allows you to proceed when it is safe."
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
    explanation: "You must come to a complete stop before proceeding."
  },
  {
    id: 5,
    type: "image",
    question: "What does a Yield sign require you to do?",
    image: "/images/driving_image_5.png",
    options: ["Stop always", "Give the right-of-way if needed", "Speed up", "Turn left"],
    correctAnswer: 1,
    explanation: "Yield means give the right-of-way when necessary."
  },
  {
    id: 6,
    type: "image",
    question: "What does this speed limit sign indicate?",
    image: "/images/driving_image_6.png",
    options: ["Minimum speed", "Maximum legal speed", "Recommended speed", "School zone"],
    correctAnswer: 1,
    explanation: "Speed limit signs show the maximum legal speed."
  },
  {
    id: 7,
    type: "image",
    question: "What should you do before changing lanes?",
    image: "/images/driving_image_7.png",
    options: ["Honk only", "Check mirrors and blind spot", "Accelerate immediately", "Brake hard"],
    correctAnswer: 1,
    explanation: "Always check mirrors, signal, and check your blind spot."
  },
  {
    id: 8,
    type: "image",
    question: "What does this pedestrian crossing sign mean?",
    image: "/images/driving_image_8.png",
    options: ["School ahead", "Pedestrian crossing ahead", "No walking", "Bike lane"],
    correctAnswer: 1,
    explanation: "Drivers should watch for pedestrians crossing."
  },
  {
    id: 9,
    type: "image",
    question: "When should you use your turn signal?",
    image: "/images/driving_image_9.png",
    options: ["Only at night", "Only on highways", "Before turning or changing lanes", "Never"],
    correctAnswer: 2,
    explanation: "Signals communicate your intentions to other road users."
  },
  {
    id: 10,
    type: "image",
    question: "What is the safest following distance in normal conditions?",
    image: "/images/driving_image_10.png",
    options: ["1 second", "2 seconds", "3 seconds or more", "No distance needed"],
    correctAnswer: 2,
    explanation: "Maintain at least a three-second following distance."
  },
  {
    id: 11,
    type: "image",
    question: "What should you do when approaching a school bus with flashing red lights?",
    image: "/images/driving_image_11.png",
    options: ["Pass carefully", "Stop", "Honk", "Speed up"],
    correctAnswer: 1,
    explanation: "You must stop for a school bus displaying flashing red lights."
  },
  {
    id: 12,
    type: "image",
    question: "What does this railroad crossing sign warn about?",
    image: "/images/driving_image_12.png",
    options: ["Bridge ahead", "Railroad crossing ahead", "Tunnel ahead", "Sharp curve"],
    correctAnswer: 1,
    explanation: "Be prepared to stop for approaching trains."
  },
  {
    id: 13,
    type: "image",
    question: "What should you do if an emergency vehicle approaches with sirens?",
    image: "/images/driving_image_13.png",
    options: ["Ignore it", "Move over and stop if necessary", "Race it", "Continue normally"],
    correctAnswer: 1,
    explanation: "Yield the right-of-way to emergency vehicles."
  },
  {
    id: 14,
    type: "image",
    question: "What does this no U-turn sign mean?",
    image: "/images/driving_image_14.png",
    options: ["U-turn allowed", "No U-turn permitted", "Turn left only", "Roundabout ahead"],
    correctAnswer: 1,
    explanation: "Drivers may not make a U-turn at this location."
  },
  {
    id: 15,
    type: "image",
    question: "When driving in heavy rain, you should:",
    image: "/images/driving_image_15.png",
    options: ["Increase speed", "Reduce speed and use headlights", "Turn off headlights", "Drive closer"],
    correctAnswer: 1,
    explanation: "Reduced speed and headlights improve safety."
  },
  {
    id: 16,
    type: "image",
    question: "What is the purpose of seat belts?",
    image: "/images/driving_image_16.png",
    options: ["Comfort", "Reduce injury in a crash", "Improve fuel economy", "Increase speed"],
    correctAnswer: 1,
    explanation: "Seat belts greatly reduce the risk of serious injury."
  },
  {
    id: 17,
    type: "image",
    question: "What should you do if a tire blows out?",
    image: "/images/driving_image_17.png",
    options: ["Brake hard", "Hold the steering wheel firmly and slow down gradually", "Turn sharply", "Accelerate"],
    correctAnswer: 1,
    explanation: "Stay calm and slow down gradually."
  },
  {
    id: 18,
    type: "image",
    question: "What does this slippery road sign warn about?",
    image: "/images/driving_image_18.png",
    options: ["Road work", "Slippery road ahead", "Loose gravel", "Flooding"],
    correctAnswer: 1,
    explanation: "Reduce speed and avoid sudden movements."
  },
  {
    id: 19,
    type: "image",
    question: "When parking uphill with a curb, your wheels should:",
    image: "/images/driving_image_19.png",
    options: ["Face straight", "Turn away from the curb", "Turn toward the curb", "It doesn't matter"],
    correctAnswer: 1,
    explanation: "Turn wheels away from the curb when parking uphill."
  },
  {
    id: 20,
    type: "image",
    question: "What should you do at a flashing red traffic signal?",
    image: "/images/driving_image_20.png",
    options: ["Treat it like a stop sign", "Ignore it", "Speed through", "Yield only"],
    correctAnswer: 0,
    explanation: "A flashing red light requires a complete stop."
  },
  {
    id: 21,
    type: "image",
    question: "What is hydroplaning?",
    image: "/images/driving_image_21.png",
    options: ["Driving uphill", "Tires losing contact with the road due to water", "Driving too slowly", "Engine failure"],
    correctAnswer: 1,
    explanation: "Hydroplaning happens when tires ride on water."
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
    question: "What does this no parking sign indicate?",
    image: "/images/driving_image_23.png",
    options: ["Parking allowed", "Parking prohibited", "Loading zone", "Bus stop"],
    correctAnswer: 1,
    explanation: "Parking is not allowed in the marked area."
  },
  {
    id: 24,
    type: "image",
    question: "What should you do if traffic lights are out?",
    image: "/images/driving_image_24.png",
    options: ["Drive through", "Treat the intersection as a four-way stop", "Follow the car ahead", "Speed up"],
    correctAnswer: 1,
    explanation: "Treat a non-functioning traffic signal as a four-way stop."
  },

  {
    id: 25,
    type: "image",
    question: "Why should you avoid using a mobile phone while driving?",
    image: "/images/driving_image_25.png",
    options: ["It drains the battery", "It distracts the driver", "It uses fuel", "It damages the car"],
    correctAnswer: 1,
    explanation: "Distracted driving greatly increases crash risk."
  },


  {
    id: 26,
    type: "image",
    question: "What does this merge sign indicate?",
    image: "/images/driving_image_26.png",
    options: ["Road ends", "Traffic merges ahead", "No passing", "Exit only"],
    correctAnswer: 1,
    explanation: "Traffic from another lane will merge into your lane."
  },
  {
    id: 27,
    type: "image",
    question: "When should you use your headlights?",
    image: "/images/driving_image_27.png",
    options: ["Only at night", "Only in rain", "From sunset to sunrise and in poor visibility", "Only on highways"],
    correctAnswer: 2,
    explanation: "Headlights should be used whenever visibility is reduced."
  },
  {
    id: 28,
    type: "image",
    question: "What does this bicycle crossing sign mean?",
    image: "/images/driving_image_28.png",
    options: ["No bicycles", "Bicycle crossing ahead", "Bike parking", "Bike lane ends"],
    correctAnswer: 1,
    explanation: "Watch for cyclists crossing the roadway."
  },
  {
    id: 29,
    type: "image",
    question: "What should you do if another driver is tailgating you?",
    image: "/images/driving_image_29.png",
    options: ["Brake suddenly", "Move to another lane when safe", "Speed up aggressively", "Honk continuously"],
    correctAnswer: 1,
    explanation: "Allow the tailgating driver to pass when it is safe."
  },
  {
    id: 30,
    type: "image",
    question: "What does a double solid yellow line mean?",
    image: "/images/driving_image_30.png",
    options: ["Passing allowed", "No passing in either direction", "One-way traffic", "Bus lane"],
    correctAnswer: 1,
    explanation: "A double solid yellow line prohibits passing."
  },
  {
    id: 31,
    type: "image",
    question: "What should you do before entering a highway?",
    image: "/images/driving_image_31.png",
    options: ["Stop completely", "Match the speed of traffic", "Drive slowly", "Use hazard lights"],
    correctAnswer: 1,
    explanation: "Accelerate on the entrance ramp to safely match highway traffic."
  },
  {
    id: 32,
    type: "image",
    question: "What does this curve warning sign indicate?",
    image: "/images/driving_image_32.png",
    options: ["Sharp curve ahead", "Dead end", "Road closed", "Bridge ahead"],
    correctAnswer: 0,
    explanation: "Slow down before entering the curve."
  },
  {
    id: 33,
    type: "image",
    question: "What should you do if your brakes fail?",
    image: "/images/driving_image_33.png",
    options: ["Turn off the engine immediately", "Pump the brake pedal and shift to a lower gear", "Accelerate", "Jump out"],
    correctAnswer: 1,
    explanation: "Try pumping the brakes and slow the vehicle safely."
  },
  {
    id: 34,
    type: "image",
    question: "What does this lane-use sign indicate?",
    image: "/images/driving_image_34.png",
    options: ["Turn only from the marked lane", "Road closed", "No U-turn", "Parking lane"],
    correctAnswer: 0,
    explanation: "Lane-use signs indicate permitted directions of travel."
  },
  {
    id: 35,
    type: "image",
    question: "When driving at night, you should:",
    image: "/images/driving_image_35.png",
    options: ["Drive faster", "Reduce speed and increase following distance", "Turn off headlights", "Follow closely"],
    correctAnswer: 1,
    explanation: "Night driving requires extra caution due to reduced visibility."
  },
  {
    id: 36,
    type: "image",
    question: "What should you do when approaching a roundabout?",
    image: "/images/driving_image_36.png",
    options: ["Speed through", "Yield to traffic already in the roundabout", "Stop in the middle", "Honk before entering"],
    correctAnswer: 1,
    explanation: "Vehicles already inside the roundabout have the right-of-way."
  },
  {
    id: 37,
    type: "image",
    question: "What does this construction sign mean?",
    image: "/images/driving_image_37.png",
    options: ["Road work ahead", "Parking area", "Tunnel ahead", "No trucks"],
    correctAnswer: 0,
    explanation: "Be prepared for workers, equipment, and changing road conditions."
  },
  {
    id: 38,
    type: "image",
    question: "What is the safest way to handle driver fatigue?",
    image: "/images/driving_image_38.png",
    options: ["Drink more coffee only", "Stop and rest before continuing", "Drive faster", "Open the window"],
    correctAnswer: 1,
    explanation: "The safest solution is to stop and rest."
  },
  {
    id: 39,
    type: "image",
    question: "What does this one-way sign indicate?",
    image: "/images/driving_image_39.png",
    options: ["Traffic flows in one direction only", "Two-way traffic", "Road closed", "Detour"],
    correctAnswer: 0,
    explanation: "You must travel only in the indicated direction."
  },
  {
    id: 40,
    type: "image",
    question: "When is it legal to pass another vehicle?",
    image: "/images/driving_image_40.png",
    options: ["Whenever you want", "Only when it is safe and permitted", "At intersections", "On solid yellow lines"],
    correctAnswer: 1,
    explanation: "Pass only where allowed and when it can be done safely."
  },
  {
    id: 41,
    type: "image",
    question: "What should you do when approaching a crosswalk with pedestrians?",
    image: "/images/driving_image_41.png",
    options: ["Speed up", "Yield to pedestrians", "Honk", "Drive around them"],
    correctAnswer: 1,
    explanation: "Pedestrians have the right-of-way in marked crosswalks."
  },
  {
    id: 42,
    type: "image",
    question: "What does this no entry sign mean?",
    image: "/images/driving_image_42.png",
    options: ["Road open", "Do not enter", "Parking allowed", "Yield"],
    correctAnswer: 1,
    explanation: "Entering this roadway is prohibited."
  },
  {
    id: 43,
    type: "image",
    question: "What is the purpose of anti-lock brakes (ABS)?",
    image: "/images/driving_image_43.png",
    options: ["Increase speed", "Help maintain steering control during braking", "Reduce fuel use", "Improve acceleration"],
    correctAnswer: 1,
    explanation: "ABS helps prevent wheel lockup during hard braking."
  },
  {
    id: 44,
    type: "image",
    question: "What should you do if visibility becomes extremely poor due to fog?",
    image: "/images/driving_image_44.png",
    options: ["Use high beams", "Slow down and use low beams", "Speed up", "Turn off lights"],
    correctAnswer: 1,
    explanation: "Low beams improve visibility in fog."
  },
  {
    id: 45,
    type: "image",
    question: "What does this deer crossing sign warn about?",
    image: "/images/driving_image_45.png",
    options: ["Zoo nearby", "Wild animals may cross", "Farm entrance", "Horse trail"],
    correctAnswer: 1,
    explanation: "Reduce speed and watch for animals."
  },
  {
    id: 46,
    type: "image",
    question: "Why should you keep both hands on the steering wheel?",
    image: "/images/driving_image_46.png",
    options: ["For better vehicle control", "To save fuel", "To reduce tire wear", "To increase speed"],
    correctAnswer: 0,
    explanation: "Using both hands provides maximum steering control."
  },
  {
    id: 47,
    type: "image",
    question: "What should you do if you miss your highway exit?",
    image: "/images/driving_image_47.png",
    options: ["Reverse on the shoulder", "Continue to the next exit", "Make a U-turn", "Stop immediately"],
    correctAnswer: 1,
    explanation: "Never back up or stop on a highway."
  },
  {
    id: 48,
    type: "image",
    question: "What does this lane ends sign mean?",
    image: "/images/driving_image_48.png",
    options: ["Lane ends ahead", "Road closed", "No passing", "Exit only"],
    correctAnswer: 0,
    explanation: "Merge safely before the lane ends."
  },
  {
    id: 49,
    type: "image",
    question: "What should you do before starting your vehicle?",
    image: "/images/driving_image_49.png",
    options: ["Check mirrors, fasten seat belt, and adjust your seat", "Press the horn", "Turn on high beams", "Accelerate immediately"],
    correctAnswer: 0,
    explanation: "Prepare yourself and your vehicle before driving."
  },
  {
    id: 50,
    type: "image",
    question: "What is the most important responsibility of every driver?",
    image: "/images/driving_image_50.png",
    options: ["Arrive quickly", "Drive safely and obey traffic laws", "Use the horn often", "Follow other cars closely"],
    correctAnswer: 1,
    explanation: "Safe driving and following traffic laws help protect everyone on the road."
  }
];