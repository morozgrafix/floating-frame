import {defaults,calculate,rabbetFor} from './geometry.js';

export const MAX_CONFIGURATION_BYTES=64*1024;
const dimensionKeys=Object.keys(defaults).filter(key=>key!=='rabbetWidth');
const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);

function validateConfiguration(data){
  if(!object(data)||data.format!=='floating-frame')throw new Error('Choose a Floating Frame configuration JSON file.');
  if(data.schemaVersion!==1)throw new Error('This configuration file uses an unsupported format version.');
  if(data.dimensionUnit!=='mm')throw new Error('Configuration dimensions must be stored in millimeters.');
  if(!['in','mm'].includes(data.displayUnit))throw new Error('The display unit must be inches or millimeters.');
  if(!['portrait','landscape'].includes(data.orientation))throw new Error('The canvas orientation is invalid.');
  if(typeof data.name!=='string'||data.name.length>120)throw new Error('The configuration name must be text of 120 characters or fewer.');
  if(!object(data.parameters))throw new Error('The configuration is missing its dimensions.');
  const params={...defaults};
  for(const key of dimensionKeys){const value=data.parameters[key];if(typeof value!=='number'||!Number.isFinite(value))throw new Error(`The ${key} dimension must be a finite number.`);params[key]=value;}
  params.rabbetWidth=rabbetFor(params.face);
  const result=calculate(params);
  if(result.errors.length)throw new Error(result.errors.join(' '));
  if(Object.values(result).some(value=>typeof value==='number'&&!Number.isFinite(value)))throw new Error('The dimensions are too large to calculate.');
  const view=data.view??'front';
  if(!['front','section','isometric'].includes(view))throw new Error('The saved drawing view is invalid.');
  const visibility={frame:true,strainer:true,canvas:true};
  if(data.visibility!==undefined){if(!object(data.visibility))throw new Error('The part visibility settings are invalid.');for(const key of Object.keys(visibility)){if(typeof data.visibility[key]!=='boolean')throw new Error(`The ${key} visibility must be true or false.`);visibility[key]=data.visibility[key];}}
  const orientation=params.width===params.height?data.orientation:params.width>params.height?'landscape':'portrait';
  return {params,unit:data.displayUnit,orientation,name:data.name.trim(),view,visibility};
}

export function serializeConfiguration({params,unit,orientation,name='',view='front',visibility={frame:true,strainer:true,canvas:true}}){
  const data={format:'floating-frame',schemaVersion:1,name:name.trim(),dimensionUnit:'mm',displayUnit:unit,orientation,parameters:Object.fromEntries(dimensionKeys.map(key=>[key,params[key]])),view,visibility:{...visibility}};
  const valid=validateConfiguration(data);
  data.orientation=valid.orientation;
  return JSON.stringify(data,null,2)+'\n';
}

export function parseConfiguration(text){
  if(typeof text!=='string'||text.length>MAX_CONFIGURATION_BYTES)throw new Error('Choose a configuration file smaller than 64 KB.');
  let data;
  try{data=JSON.parse(text);}catch{throw new Error('This file is not valid JSON. Choose a configuration exported by Floating Frame.');}
  return validateConfiguration(data);
}
