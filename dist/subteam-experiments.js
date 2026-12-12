var SubteamExperiments = {
  payload: {
    intro: "The payload subteam develops the experiment carried aboard the rocket. Magnolia’s HEART experiment studied a mechanical heart valve using a compact fluid circuit, sensors and onboard data recording.",
    sections: [
      {
        title: "HEART: the experiment",
        text: "HEART stands for Heart-valve Effectiveness under Applied Rocket Thrust. The experiment used a 17 mm mechanical aortic valve and artificial blood formulated to approximate blood viscosity. The team planned to compare flow rate and fluid temperature in flight with a ground baseline. The final submission describes the apparatus and proposed analysis; it does not report recovered scientific flight results.",
        pages: [21, 22, 24]
      },
      {
        title: "A closed fluid circuit",
        text: "A diaphragm micropump circulates fluid through the valve. Two solenoid valves alternate high and low pressure on opposite sides to cycle it at approximately 120 beats per minute. Custom adapters join the pump’s 2 mm tubing, the flowmeter’s 6 mm connection and the 21 mm valve housing. A temperature sensor sits at the valve, with the flowmeter downstream.",
        pages: [23, 24]
      },
      {
        title: "Recording the measurements",
        text: "The design uses a waterproof DS18B20 temperature sensor, a Hall-effect turbine flowmeter and a Raspberry Pi Pico-family controller with microSD storage. The planned sampling interval is 0.05 seconds, or 20 samples per second. Separate supplies power the pump and solenoids, while a regulator provides a 5 V bus for the controller and sensors.",
        pages: [23, 24, 69]
      },
      {
        title: "Changes made during development",
        text: "The team redesigned an earlier aluminum frame in ABS to reduce cost and manufacturing time. Components mount directly to the walls of the 3U structure. Solenoid valves replaced a rotating mechanism that could not maintain a watertight seal. Stronger printed fittings and metal hose clamps addressed leaks at the tubing connections.",
        pages: [23, 61, 62]
      },
      {
        title: "What testing established",
        text: "The payload section describes a preliminary flight with the electronics inactive and no observed leak. That test checked the package, rather than the heart valve’s measured performance. The report’s lessons learned also document leakage during a test launch above the avionics stack. The team revised the clamps and added a seal below the payload to protect electronics from a future leak. These observations describe separate integration issues; they do not establish scientific flight results.",
        pages: [23, 27]
      }
    ],
    facts: [
      ["Experiment", "HEART · Magnolia 2026"],
      ["Mechanical valve", "17 mm"],
      ["Fluid-cycle design", "Approximately 120 BPM"],
      ["Planned sampling", "20 Hz"],
      ["Experiment frame", "3U · ABS"]
    ],
    image: "/assets/missions/magnolia-heart-cad.png",
    caption: "HEART payload assembly CAD from Magnolia’s technical report, page 22."
  },
  canards: {
    intro: "The canards subteam is developing roll-control surfaces for Church, the 2027 vehicle. This work is in development and is separate from Magnolia’s flown airbrake system.",
    sections: [
      {
        title: "Three control surfaces",
        text: "The current concept places three canards 120 degrees apart, ahead of the airbrakes and aligned radially with the fins. The team is exploring a NACA 0010-based profile and servo-driven shafts for changing the surfaces’ angle.",
        pages: []
      },
      {
        title: "Choosing the mechanism",
        text: "A shared servo with linkages and a layout with three independent servos remain design options. The team is also considering a neutral feathering failsafe. These are design trades, rather than a confirmed flight configuration.",
        pages: []
      },
      {
        title: "Checks still ahead",
        text: "Servo torque, shaft strength, mechanical stops and aerodynamic interaction must be checked together before selecting the hardware. The available design-review material does not establish a completed flight test or measured roll-control performance.",
        pages: []
      }
    ],
    facts: [
      ["Vehicle", "Church · 2027 development"],
      ["Surface arrangement", "Three · 120° apart"],
      ["Profile concept", "NACA 0010-based"],
      ["Actuation", "Servo architecture under study"]
    ],
    image: "/assets/missions/church-canard-cad.png",
    caption: "Church canard mechanism concept from design-review slide 80; the configuration remains in development.",
    development: true
  }
};
