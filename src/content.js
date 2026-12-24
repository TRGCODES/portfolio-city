export const me = {
  name: 'Rishabh Gotawat', handle: 'TRG', email: 'rishig0407@gmail.com', place: 'Bengaluru, India',
  line: 'I build robots and the machine learning that runs them.',
  about: 'Second-year B.Tech Computer Science student in the AI and Machine Learning branch at RV University, Bengaluru, with a minor in Robotics and Industrial Automation. I like projects where hardware and software have to work together: rescue rovers, gesture gloves, networks that defend themselves.',
  links: [
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/rishabh-gotawat-294b60330/' },
    { id: 'github', label: 'GitHub', url: 'https://github.com/TRGCODES' },
    { id: 'kaggle', label: 'Kaggle', url: 'https://www.kaggle.com/rishabhgotawat' },
    { id: 'leetcode', label: 'LeetCode', url: 'https://leetcode.com/u/WFDDSZv9uA/' },
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/rishabhgotawat/' },
  ],
};
export const projects = [
  { id: 'arrow', ref: 'U1', name: 'ARROW Lite', tag: 'Search and rescue rover',
    short: 'A low-cost rover that enters unsafe places first, finds people with AI and drives itself home.',
    what: 'Rescue teams often enter smoky or collapsed spaces before anyone knows what is inside. ARROW Lite goes in first. It streams live video, detects people with YOLOv8 and ByteTrack, reads gas, light, GPS and battery, and plans its own route home with A* on a grid it builds as it drives.',
    facts: [['22 ms', 'direct control round trip'], ['41 × 41', 'grid built on board for A*'], ['1.5 s', 'to steer around an obstacle']],
    stack: ['ESP32', 'ESP32-CAM', 'C++', 'Python', 'YOLOv8', 'ByteTrack', 'Firebase', 'WebSocket', '3D-printed chassis'],
    kind: 'College semester-end IoT project', role: 'Semester-end project for the IoT course at RV University, team of four', repo: 'https://github.com/TRGCODES/ARROW-Lite', media: [['/media/arrow-drive', 'v', 'The rover driving indoors during testing'], ['/media/arrow-people', 'v', 'Testing the dashboard: YOLOv8 finds a person in the live video, tracks them and saves the sighting. Face hidden for privacy'], ['/media/arrow-radar', 'v', 'Testing the distance radar: red means closer than the 20 cm stop zone'], ['/media/arrow-dashboard', 'p', 'The mission control dashboard in a test run, with drive modes, live video, gas, light and GPS'], ['/media/arrow-phone', 'p', 'ARROW Pilot, the phone app that drives the rover'], ['/media/arrow-system', 'p', 'How the parts talk: rover, camera, cloud and laptop'], ['/img/arrow-planner', 'p', 'Tests of the A* and Greedy route planners: cells checked, route length and unexplored cells']],
    fixes: [['The controller kept resetting', 'The motors and electronics now have separate power: a power bank for the boards, a battery pack for the wheels.'], ['Turns came out at the wrong angle', 'Each turn is now timed from real wheel movement.'], ['College Wi-Fi needs a login page, which an ESP32 cannot open', 'The rover joins a phone hotspot instead.']], demo: 'astar' },
  { id: 'net', ref: 'U2', name: 'NetSentinel', tag: 'Self-defending campus network',
    short: 'A simulated 24-device campus network where a Random Forest spots attacks and writes the firewall rule that stops them.',
    what: 'A normal firewall checks addresses and ports, so a flood of fake visitors to a website walks straight through. NetSentinel judges behaviour instead. A Random Forest on the core router watches every connection, and when it is sure, it writes the narrowest Cisco access rule that stops the attacker.',
    facts: [['98.3%', 'F1 score on 88,172 simulated connections'], ['305,102', 'labelled connections used for training'], ['0', 'innocent hosts blocked in 15 attack runs']],
    note: 'On the harder public KDDTest+ benchmark, which has 17 attack types it never saw, recall is 64.1%.',
    stack: ['Python', 'scikit-learn', 'Random Forest', 'NSL-KDD', 'Flask', 'JavaScript'],
    kind: 'Computer Networks course project', role: 'Computer Networks course at RV University, team of four', repo: 'https://github.com/TRGCODES/NetSentinel', media: [['/media/net-dashboard', 'p', 'The campus network running normally'], ['/media/net-attack', 'p', 'A flood attack with the AI off: website health falls to 30%'], ['/media/net-blocked', 'p', 'The same attack with the AI on: it writes one firewall rule and health is back to 100%'], ['/media/net-service', 'p', 'Real visitors served during two attacks. Blue is with auto-block, red is without'], ['/media/net-lab', 'p', 'The packet lab: open a website and follow every packet, layer by layer']], demo: 'forest' },
  { id: 'orbit', ref: 'U3', name: 'Orbital Guardian', tag: 'Live satellite collision watch',
    short: 'A live 3D globe of satellites and debris that finds close passes and plans the smallest burn to avoid a crash.',
    what: 'Orbital Guardian is a website that moves thousands of real satellites and pieces of debris around a 3D Earth, using public orbit data that refreshes every two hours. Pick any object and it finds close passes in the next 24 hours, with the distance, how sure it is and the chance of a crash. A learned model estimates how far each orbit forecast can drift, live space weather widens that range in a solar storm, and a planner looks for the smallest push that makes the pass safe.',
    facts: [['18,650', 'objects on the live globe'], ['2.19 M', 'orbit comparisons it learned from'], ['0.24 m', 'largest error against Python SGP4']],
    note: 'I am still working on this one, so it will keep changing. It uses public data only, so treat its risk values as a screening guide. The code is not public yet.',
    stack: ['Python', 'FastAPI', 'SGP4', 'XGBoost', 'SciPy', 'JavaScript', 'CesiumJS', 'CelesTrak data'],
    kind: 'AI/ML course, in progress', role: 'AI and ML course project at RV University, team of four', demo: 'burn', media: [['/media/orbit-globe', 'p', 'Every tracked object on the live globe, with a feed of the riskiest passes'], ['/media/orbit-replay', 'v', 'Replay of a real public warning: the two orbits, and the avoidance burn worked out beside them'], ['/media/orbit-pass', 'p', 'One close pass, with its distance and chance of a crash'], ['/media/orbit-steps', 'p', 'How a burn is worked out, one step at a time'], ['/media/orbit-map', 'p', 'The same objects on a flat map']] },
  { id: 'gestro', ref: 'U4', name: 'GESTRO', tag: 'Hand-gesture rover',
    short: 'Tilt your hand and the rover follows. A sensor glove drives it over a direct radio link.',
    what: 'A glove with a motion sensor reads how your hand tilts and sends it to the rover over ESP-NOW, with no router in between. I calibrated the sensor from logged tilt readings. A smaller 3D-printed version with a camera and laser obstacle sensing is in development, and its body is the rover you are driving here.',
    facts: [['2', 'ESP32 boards, one on the hand and one on the rover'], ['ESP-NOW', 'direct link, no Wi-Fi router']],
    stack: ['ESP32-C3', 'MPU6050', 'ESP-NOW', 'C++', 'CadQuery', '3D printing'],
    kind: 'Personal project', role: 'Personal project',
    media: [['/media/gestro-working', 'v', 'GESTRO working on the bench, before it goes into its 3D-printed body: tilt the glove and the rover motors answer'], ['/media/gestro-glove', 'p', 'Glove electronics on a breadboard: ESP32, motion sensor, screen and battery. The screen shows gesture mode and what the rover\'s left, front and right sensors see'], ['/media/gestro-search', 'p', 'The glove looking for its rover over the radio link'], ['/media/gestro-rover', 'p', 'Rover electronics in the first stage: motor driver, two geared motors, distance sensors and charger'], ['/media/gestro-auto', 'p', 'Automatic mode, with the motor values on the screen'], ['/media/gestro-idle', 'p', 'Idle mode, with all three directions blocked']],
    fixes: [['The motion sensor did not answer like an MPU6050', 'I read its ID register. The board is sold as an MPU6050 but carries an MPU6500, a close relative.']], demo: 'tilt' },
  { id: 'omni', ref: 'U5', name: 'OmniStock', tag: 'Inventory management system',
    short: 'Stock, purchases and sales for four staff roles, with the rules enforced inside the database.',
    what: 'A full-stack inventory system with separate dashboards for admin, manager, sales and purchasing. Stock levels stay correct because triggers in the database update them, not the web page.',
    facts: [['7', 'normalised tables'], ['5', 'triggers that keep stock correct'], ['4', 'role dashboards']],
    stack: ['MySQL', 'Node.js', 'Express', 'JavaScript', 'Bootstrap'],
    kind: 'DBMS course project', role: 'Database Management Systems course at RV University, team of two', repo: 'https://github.com/TRGCODES/OmniStock-Inventory-Management', media: [['/media/omni-manager', 'p', 'Manager view: stock value, sales and purchases. All data shown is made up'], ['/media/omni-admin', 'p', 'Admin view, with low stock flagged'], ['/media/omni-sales', 'p', 'Sales view: record a sale and the stock drops by itself'], ['/media/omni-purchase', 'p', 'Purchasing view: suppliers and orders']], demo: 'trigger' },
  { id: 'billing', ref: 'U7', name: 'Billing app', tag: 'Bills, stock and GST for small shops',
    short: 'A shopkeeper adds items and gets a bill with discounts and GST worked out, ready to print.',
    what: 'A billing counter that runs fully in the browser. It keeps stock, takes discounts on one item or the whole bill, adds GST, saves every bill and prints it. There is nothing to install and no server to run.',
    facts: [['1 file', 'holds the whole app'], ['GST', 'worked out on every bill'], ['Dark mode', 'and a print-ready bill']],
    stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'LocalStorage'],
    kind: 'Web Application course project', role: 'Web Application course at RV University', repo: 'https://github.com/TRGCODES/WEB-Based-Billing-Application', media: [['/media/bill-new', 'p', 'Making a bill, with GST added. The shop and items are made up'], ['/media/bill-history', 'p', 'Every saved bill can be found again and reprinted'], ['/media/bill-start', 'p', 'The start page']] },
  { id: 'city', ref: 'U6', name: 'Portfolio City', tag: 'My resume as a 3D world',
    short: 'My resume turned into a city you can drive through, with its own physics, live circuits and hand control.',
    what: 'Every building and robot here is modelled by a Python script in Blender, then drawn in the browser with Three.js. The rover has its own physics for grip, drifting, jumps and the loop, objects can be knocked over, and a webcam can replace the keyboard.',
    facts: [['120', 'physics steps every second'], ['1.6 MB', 'for every 3D model in the city'], ['3', 'linked circuit boards']],
    stack: ['Three.js', 'JavaScript', 'Blender', 'Python', 'MediaPipe', 'Cloudflare Workers', 'D1'],
    kind: 'Personal project', role: 'Personal project', repo: 'https://github.com/TRGCODES/portfolio-city' },
];
export const workshop = [
  ['Robot kinematics simulator', 'Forward and inverse kinematics for a two-wheel robot and a two-joint arm, in Python and Pygame. Team of five.'],
  ['Image compression with SVD', 'Shrinks colour photos using singular value decomposition, in Python.'],
  ['Obstacle-avoiding robot', 'An Arduino robot that also senses flame and gas.'],
];
export const experience = [
  { t: 'President, IUCEE Student Chapter', w: 'RV University', d: 'Leading the chapter and organising core team recruitment for 2026–27.' },
];
export const education = [{ t: 'B.Tech, Computer Science and Engineering (AI and ML)', w: 'RV University, Bengaluru', d: 'Second year. Minor in Robotics and Industrial Automation.' }];
export const skills = {
  'Machine learning': ['Python', 'scikit-learn', 'Random Forest', 'YOLOv8', 'OpenCV', 'NumPy'],
  'Robotics and hardware': ['ESP32', 'Arduino', 'Sensors', 'Motor control', 'ESP-NOW', 'Kinematics'],
  'Software': ['C++', 'JavaScript', 'Node.js', 'React', 'MySQL', 'Firebase', 'Git'],
  'Making': ['CadQuery', 'OpenSCAD', '3D printing', 'PCB design'],
};
export const certs = [
  { t: 'Intermediate Machine Learning', by: 'Kaggle', d: 'December 2026', url: 'https://www.kaggle.com/learn/certification/rishabhgotawat/intermediate-machine-learning' },
  { t: 'Intro to Machine Learning', by: 'Kaggle', d: 'December 2026', url: 'https://www.kaggle.com/learn/certification/rishabhgotawat/intro-to-machine-learning' },
];
export const studying = 'Oracle Cloud Infrastructure AI Foundations';
// Buildings on the board: x, z centre, pad = where the rover parks, size = collision box
export const places = [
  { id: 'arrow', x: -20, z: 19, pad: [-20, 30], w: 15, d: 12 },
  { id: 'gestro', x: 20, z: 19, pad: [20, 30], w: 15, d: 12 },
  { id: 'net', x: -20, z: -7, pad: [-20, 4], w: 15, d: 13 },
  { id: 'omni', x: 20, z: -7, pad: [20, 4], w: 16, d: 12 },
  { id: 'orbit', x: -20, z: -33, pad: [-20, -22], w: 13, d: 13 },
  { id: 'city', x: 20, z: -33, pad: [20, -22], w: 15, d: 11 },
  { id: 'billing', x: 60.4, z: -23.5, pad: [48, -23.5], w: 10, d: 11, side: -1 },
  { id: 'experience', ref: 'Q1', name: 'Experience tower', x: 0, z: -58, pad: [0, -48], w: 11, d: 11 },
  { id: 'skills', ref: 'RN1', name: 'Skills yard', x: -27, z: -58, pad: [-27, -48], w: 25, d: 12 },
  { id: 'certs', ref: 'J1', name: 'Certificate hall', x: 27, z: -58, pad: [27, -48], w: 19, d: 9 },
  { id: 'contact', ref: 'ANT1', name: 'Contact station', x: 20, z: 47, pad: [9, 47], w: 11, d: 11 },
  { id: 'plaza', ref: 'SW1', name: 'Visitor plaza', x: -21, z: 47, pad: [-9, 47], w: 0, d: 0 },
  { id: 'feedback', ref: 'FB1', name: 'Feedback corner', x: 46, z: 46, pad: [46, 36], w: 13, d: 8, flip: 1 },
  { id: 'nvidia', ref: 'G1', name: 'NVIDIA', x: 60.4, z: 20, pad: [48, 20], w: 11, d: 14, side: -1, goal: 1 },
  { id: 'anthropic', ref: 'G2', name: 'Anthropic', x: -60.4, z: 20, pad: [-48, 20], w: 11, d: 14, side: 1, goal: 1 },
  { id: 'power', ref: 'PS1', name: 'Power and industry', x: 110, z: 6, pad: [110, 18], w: 15, d: 15, far: 1 },
  { id: 'play', ref: 'S1', name: 'Playground and stunts', x: -105, z: 27, pad: [-106, 14], w: 50, d: 11, far: 1 },
].map(p => { const q = projects.find(r => r.id === p.id); return { ...p, ref: p.ref || q.ref, name: p.name || q.name, tag: q?.tag }; });
// Companies he hopes to work for. Plain names only: no logos and no claim of any link with them
export const goals = {
  nvidia: { sub: 'A company I want to work for', what: 'NVIDIA builds the chips and tools that much of modern AI and robotics runs on, from training models to running them on small boards inside robots.', fit: ['arrow', 'gestro'], why: 'The work that points this way: robots that see and decide for themselves.' },
  anthropic: { sub: 'A company I want to work for', what: 'Anthropic is an AI safety and research company. It makes the Claude models.', fit: ['net', 'orbit'], why: 'The work that points this way: models that have to be right when it matters, with honest test scores.' },
};
// Changes made because a visitor asked, newest first: ['24 Dec 2026', 'what changed']. Shown in the feedback corner
export const updates = [];
// Flying billboards: kicker, headline, line below. Only facts from the lists above
export const billboards = [
  { x: -9.6, z: 22, k: 'Leadership', t: 'President, IUCEE Student Chapter', d: 'RV University, 2026\u201327' },
  { x: 9.8, z: -4, k: 'GESTRO', t: 'Tilt a glove, drive a rover', d: 'ESP32, ESP-NOW and 3D printing' },
  { x: -9.8, z: -12, k: 'NetSentinel', t: '98.3% F1 score', d: 'on 88,172 simulated connections' },
  { x: 9.8, z: -30, k: 'Certified', t: 'Intermediate Machine Learning', d: 'Kaggle, December 2026' },
  { x: -9.8, z: -38, k: 'Orbital Guardian', t: '18,650 objects, one live globe', d: 'Close passes, crash risk and safe burns' },
  { x: 30, z: 0.4, k: 'Studying now', t: 'Oracle AI Foundations', d: 'after Intro and Intermediate ML' },
  { x: -101, z: 17.5, k: 'ARROW Lite', t: 'Finds people, drives itself home', d: 'YOLOv8 and A*, team of four' },
  { x: 100.4, z: -6.5, k: 'B.Tech, AI and ML', t: 'RV University, Bengaluru', d: 'Minor in Robotics and Automation' },
];
