export const me = {
  name: 'Rishabh Gotawat', handle: 'TRG', email: 'rishig0407@gmail.com', place: 'Bengaluru, India',
  line: 'I build robots and the machine learning that runs them.',
  about: 'Second-year B.Tech Computer Science student in the AI and Machine Learning branch at RV University, Bengaluru, with a minor in Robotics and Industrial Automation. I like projects where hardware and software have to work together: rescue rovers, gesture gloves, networks that defend themselves.',
  links: [
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/rishabh-gotawat-294b60330/' },
    { id: 'github', label: 'GitHub', url: 'https://github.com/TRGCODES' },
    { id: 'kaggle', label: 'Kaggle', url: 'https://www.kaggle.com/rishabhgotawat' },
    { id: 'leetcode', label: 'LeetCode', url: 'https://leetcode.com/u/WFDDSZv9uA/' },
  ],
};
export const projects = [
  { id: 'arrow', ref: 'U1', name: 'ARROW Lite', tag: 'Search and rescue rover',
    short: 'A low-cost rover that enters unsafe places first, finds people with AI and drives itself home.',
    what: 'Rescue teams often enter smoky or collapsed spaces before anyone knows what is inside. ARROW Lite goes in first. It streams live video, detects people with YOLOv8 and ByteTrack, reads gas, light, GPS and battery, and plans its own route home with A* on a grid it builds as it drives.',
    facts: [['22 ms', 'direct control round trip'], ['41 × 41', 'grid built on board for A*'], ['1.5 s', 'to steer around an obstacle']],
    stack: ['ESP32', 'ESP32-CAM', 'C++', 'Python', 'YOLOv8', 'ByteTrack', 'Firebase', 'WebSocket', '3D-printed chassis'],
    role: 'Team of four, IoT project at RV University', repo: 'https://github.com/TRGCODES/ARROW-Lite', img: ['arrow-planner', 'Benchmark charts comparing the A* and Greedy route planners on cells checked, route length and unexplored cells'], demo: 'astar' },
  { id: 'net', ref: 'U2', name: 'NetSentinel', tag: 'Self-defending campus network',
    short: 'A simulated 24-device campus network where a Random Forest spots attacks and writes the firewall rule that stops them.',
    what: 'A normal firewall checks addresses and ports, so a flood of fake visitors to a website walks straight through. NetSentinel judges behaviour instead. A Random Forest on the core router watches every connection, and when it is sure, it writes the narrowest Cisco access rule that stops the attacker.',
    facts: [['98.3%', 'F1 score on 88,172 simulated connections'], ['305,102', 'labelled connections used for training'], ['0', 'innocent hosts blocked in 15 attack runs']],
    note: 'On the harder public KDDTest+ benchmark, which has 17 attack types it never saw, recall is 64.1%.',
    stack: ['Python', 'scikit-learn', 'Random Forest', 'NSL-KDD', 'Flask', 'JavaScript'],
    role: 'Team of four, Computer Networks project', repo: 'https://github.com/TRGCODES/NetSentinel', img: ['net-blocked', 'NetSentinel dashboard after the AI blocked a SYN flood'], demo: 'forest' },
  { id: 'orbit', ref: 'U3', name: 'Orbital Guardian', tag: 'Satellite collision risk',
    short: 'Finds satellites on course to pass too close, rates the risk with AI and plans the cheapest burn to avoid it.',
    what: 'Orbital Guardian screens real satellite tracking data for close approaches, rates each pair as safe, caution or high risk with a Random Forest, and plans an avoidance burn. The planner climbs with gradient ascent until the miss distance is safe, then uses gradient descent to spend as little fuel as possible.',
    facts: [['96.1%', 'accuracy on held-out pairs'], ['25,200', 'satellite pairs screened'], ['225', 'tracked objects']],
    stack: ['Python', 'SGP4', 'scikit-learn', 'NumPy', 'Pygame', 'Space-Track data'],
    role: 'Team of four, AI and ML project', demo: 'burn' },
  { id: 'gestro', ref: 'U4', name: 'GESTRO', tag: 'Hand-gesture rover',
    short: 'Tilt your hand and the rover follows. A sensor glove drives it over a direct radio link.',
    what: 'A glove with a motion sensor reads how your hand tilts and sends it to the rover over ESP-NOW, with no router in between. I calibrated the sensor from logged tilt readings. A smaller 3D-printed version with a camera and laser obstacle sensing is in development, and its body is the rover you are driving here.',
    facts: [['2', 'ESP32 boards, one on the hand and one on the rover'], ['ESP-NOW', 'direct link, no Wi-Fi router']],
    stack: ['ESP32-C3', 'MPU6050', 'ESP-NOW', 'C++', 'CadQuery', '3D printing'],
    role: 'Personal project', demo: 'tilt' },
  { id: 'omni', ref: 'U5', name: 'OmniStock', tag: 'Inventory management system',
    short: 'Stock, purchases and sales for four staff roles, with the rules enforced inside the database.',
    what: 'A full-stack inventory system with separate dashboards for admin, manager, sales and purchasing. Stock levels stay correct because triggers in the database update them, not the web page.',
    facts: [['7', 'normalised tables'], ['5', 'triggers that keep stock correct'], ['4', 'role dashboards']],
    stack: ['MySQL', 'Node.js', 'Express', 'JavaScript', 'Bootstrap'],
    role: 'Team of two, database course project', repo: 'https://github.com/TRGCODES/OmniStock-Inventory-Management', demo: 'trigger' },
  { id: 'voice', ref: 'U6', name: 'ARIA and NEXUS', tag: 'Voice AI assistants',
    short: 'Two assistants inspired by the ones in Iron Man: ARIA lives on a phone, NEXUS on a desktop.',
    what: 'ARIA listens through Whisper speech recognition, answers with Llama 3.3 and remembers past conversations in Firebase. NEXUS is the desktop version. Its second release adds a wake word, speaker verification and Spotify control, and is still in progress.',
    facts: [['Whisper', 'turns speech into text'], ['Llama 3.3', 'writes the reply'], ['Firebase', 'holds the memory']],
    stack: ['Python', 'Flask', 'Groq', 'Whisper', 'Llama 3.3', 'Firebase', 'Cloudflare Tunnel'],
    role: 'Personal project', demo: 'ask' },
];
export const workshop = [
  ['Robot kinematics simulator', 'Forward and inverse kinematics for a two-wheel robot and a two-joint arm, in Python and Pygame. Team of five.'],
  ['Industria', 'A factory game in React with conveyors, machines and a power system.'],
  ['Micro Swarm Robot', 'A 58 × 52 mm two-layer circuit board design for a small ESP32-C3 robot.'],
  ['Image compression with SVD', 'Shrinks colour photos using singular value decomposition, in Python.'],
  ['Billing application', 'Invoices, stock and GST for small shops, running fully in the browser.', 'https://github.com/TRGCODES/WEB-Based-Billing-Application'],
  ['Obstacle-avoiding robot', 'An Arduino robot that also senses flame and gas.'],
];
export const experience = [
  { t: 'President, IUCEE Student Chapter', w: 'RV University', d: 'Leading the chapter and organising core team recruitment for 2026–27.' },
  { t: 'Team lead, Smart India Hackathon 2026', w: 'Industrial fire detection, team of six', d: 'Led the design of a system that sorts heat spots seen by NASA satellites into wildfires, gas flares, coal-seam fires and industrial accidents, starting with map data for 13 regions of India.' },
  { t: 'Smart India Hackathon 2026', w: 'MARG, team of six', d: 'Proposed emergency routing that matches road-trauma patients to hospitals able to treat them, with Bengaluru Urban as the pilot region.' },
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
  { id: 'voice', x: 20, z: -33, pad: [20, -22], w: 15, d: 11 },
  { id: 'experience', ref: 'Q1', name: 'Experience tower', x: 0, z: -58, pad: [0, -48], w: 11, d: 11 },
  { id: 'skills', ref: 'RN1', name: 'Skills yard', x: -27, z: -58, pad: [-27, -48], w: 25, d: 12 },
  { id: 'certs', ref: 'J1', name: 'Certificate hall', x: 27, z: -58, pad: [27, -48], w: 19, d: 9 },
  { id: 'contact', ref: 'ANT1', name: 'Contact station', x: 20, z: 47, pad: [9, 47], w: 11, d: 11 },
  { id: 'plaza', ref: 'SW1', name: 'Visitor plaza', x: -21, z: 47, pad: [-9, 47], w: 0, d: 0 },
].map(p => { const q = projects.find(r => r.id === p.id); return { ...p, ref: p.ref || q.ref, name: p.name || q.name, tag: q?.tag }; });
