import {places,skills} from '../src/content.js';import fs from 'fs';
fs.writeFileSync('../blender/places.json',JSON.stringify(places.map(({id,x,z,pad,w,d,side,flip})=>({id,x,z,pad,w,d,side,flip}))));fs.writeFileSync('../blender/skills.json',JSON.stringify(Object.entries(skills).flatMap(([k,v])=>v.map(s=>[s,k]))));
