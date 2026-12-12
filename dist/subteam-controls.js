var SubteamControls = {
  embedded: {
    intro: 'The embedded subteam develops flight sensing, telemetry and actuator electronics. Magnolia’s final submission documents the C6 flight-computer hub, G6 sensor board and their connections to the airbrakes and ground station.',
    sections: [
      {
        title: 'Sensor acquisition',
        text: 'G6 uses an STM32C051 to collect acceleration, pressure, magnetic-field and temperature measurements. Two IIM-42352 accelerometers use ±16 g and ±4 g ranges; a BMI270 provides backup inertial measurements. The MS5611 barometer applies calibration values read from its onboard memory.',
        pages: '16–18'
      },
      {
        title: 'Vehicle interfaces',
        text: 'A differential RS-422 connection carries G6 sensor data to C6. The H5 also receives altitude and deployment information from an RRC3 altimeter. A detachable seven-pin connector links the avionics bay to the airbrake actuator and separates during drogue deployment. Camera management runs on a separate H7 processor.',
        pages: '16–19'
      },
      {
        title: 'Packets and flight records',
        text: 'G6 builds a 75-byte sensor packet with a synchronization header and checksum. C6 adds encoder position and motor-controller telemetry to form a 100-byte aggregate packet. The Python ground station checks both checksums before unpacking measurements. Onboard SD storage and a ground-station CSV provide separate saved records.',
        pages: '18–19'
      },
      {
        title: 'Power and fault handling',
        text: 'A buck converter supplies an intermediate 5 V rail, with separate regulators for 3.3 V, 2.8 V and 1.8 V circuits. Current and voltage monitoring, brownout protection and independent watchdogs support fault detection and recovery. If a sensor read fails, its packet fields are set to zero so the acquisition loop can continue.',
        pages: '17–18'
      }
    ],
    facts: [['Flight-computer hub', 'Commodore 6 / C6'], ['Sensor node', 'G6 / STM32C051'], ['Saved flight data', 'Onboard SD + ground CSV']],
    image: '/assets/missions/magnolia-c6-block.png',
    caption: 'Magnolia C6 interfaces — final technical report, Fig. 15, p. 16.'
  },
  simulations: {
    intro: 'The simulations subteam connects aerodynamic analysis to flight predictions. Magnolia’s final submission records the CFD setup, mesh study and comparison with a precompetition test flight.',
    sections: [
      {
        title: 'From trajectory model to CFD',
        text: 'OpenRocket supplied preliminary trajectories. ANSYS Fluent modeled compressible, viscous, steady turbulent flow using the k-omega SST model. Local refinement concentrated mesh cells around the airbrakes and fins, while inflation layers resolved flow near the vehicle walls.',
        pages: '8–9'
      },
      {
        title: 'Mesh convergence',
        text: 'The grid study increased mesh resolution from approximately 5.6 million to 12.8 million cells. The reported drag coefficient changed by 0.445% and 0.186% in the final two refinements, below the team’s 1% convergence criterion. This checks sensitivity to mesh resolution; it does not by itself validate the flight model.',
        pages: '9–10'
      },
      {
        title: 'Airbrake loads and flight predictions',
        text: 'Drag data for Mach 0.1–0.7 and airbrake positions of 15°, 40°, 60° and 80° fed the RocketPy flight model. Pressure distributions also supplied loads for mechanical analysis. These computed cases helped evaluate deployment authority before flight.',
        pages: '10–12'
      },
      {
        title: 'Comparison with test telemetry',
        text: 'The team aligned GPS and onboard logs using altitude checkpoints. During unpowered coast, axial acceleration supplied the drag-force estimate; GPS-derived velocity and an atmospheric model supplied the remaining inputs. The fully deployed configuration provided the main comparison. Limited GPS sampling constrained velocity accuracy, so this flight did not demonstrate CFD agreement within 5%.',
        pages: '12–13'
      }
    ],
    facts: [['Analysis tools', 'OpenRocket, Fluent, RocketPy'], ['CFD study range', 'Mach 0.1–0.7'], ['Deployment cases', '15°, 40°, 60°, 80°']],
    image: '/assets/missions/magnolia-pressure-80.png',
    caption: 'Computed static pressure with the airbrakes at 80° — final technical report, Fig. 12, p. 12.'
  },
  airbrakes: {
    intro: 'The airbrakes subteam develops the mechanism and control system that increase drag during coast. Magnolia’s design uses three curved flaps driven by a brushless motor, reduction gears and a ball screw.',
    sections: [
      {
        title: 'Packaging and deployment',
        text: 'The mechanism was designed for a 151.765 mm internal diameter and a 225 mm axial envelope. Three flaps, spaced 120° apart, travel from flush retraction to an 80° deployment. Design requirements limited mass to 3.2 kg, current to 25 A and cost to $400; these are requirements rather than reported measured outcomes.',
        pages: '19–20'
      },
      {
        title: 'Mechanism and load path',
        text: 'A NEO 550 motor drives a 4:1 reduction and ball screw. The arms and double linkages use 7075-T6 aluminum, while a machined 6061-T6 cuff connects them to the screw nut. G10 plates, threaded rods and bearings transfer deployment loads into the bulkheads rather than the motor shaft.',
        pages: '19–20'
      },
      {
        title: 'Linkage analysis and position feedback',
        text: 'A Python model evaluated more than 1.5 million linkage configurations to reduce peak motor demand. For a worst-case Mach 0.981 deployment, it predicted 17 A at a 60° flap angle. The motor’s Hall encoder reports 42 counts per revolution, and operators establish the absolute starting position through the ground-support interface before flight.',
        pages: '20–21'
      },
      {
        title: 'Integration with recovery and propulsion',
        text: 'The assembly installs as a module with its flaps removed. Three M4 screws secure it in the airframe, and two M3 screws attach each flap. The upper plate supports the drogue harness; a threaded connection at the base interfaces with the motor casing. The avionics bay supplies the control electronics through a separable connection.',
        pages: '19–21'
      },
      {
        title: 'Test-flight lesson',
        text: 'During the April 11, 2026 test, a faulty encoder connector prevented retraction after deployment. The report records no resulting damage to the airbrakes or vehicle and states that the connector was corrected afterward. This flight supplied mechanical-load and telemetry evidence; it did not establish final closed-loop apogee-control accuracy.',
        pages: '33'
      }
    ],
    facts: [['Flap travel', '0–80°'], ['Actuation', '4:1 reduction + ball screw'], ['Feedback', 'Motor Hall encoder']],
    image: '/assets/missions/magnolia-airbrakes-cad.png',
    caption: 'Magnolia airbrake mechanism — final technical report, Fig. 18, p. 20.'
  }
};
