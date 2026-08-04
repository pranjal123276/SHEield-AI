import { EMERGENCY_WORDS } from "../constants";


export const detectEmergency = (
  text:string
)=>{

const message=text.toLowerCase();


return EMERGENCY_WORDS.some(word =>
 message.includes(word)
);

};



export const processVoiceCommand = (
text:string
)=>{


const emergency =
detectEmergency(text);



return {

command:text,

emergency,

response: emergency

?
"Emergency detected. Activating safety assistance."

:
"Command received."

};


};