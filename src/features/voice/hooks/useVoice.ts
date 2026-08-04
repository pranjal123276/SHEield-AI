"use client";


import { useState } from "react";
import { processVoiceCommand } from "../services/voiceService";


export default function useVoice(){


const [listening,setListening]
=
useState(false);


const [response,setResponse]
=
useState("");



const startListening = ()=>{

setListening(true);

};



const stopListening = (
text:string
)=>{

setListening(false);


const result =
processVoiceCommand(text);


setResponse(result.response);


return result;

};



return {

listening,

response,

startListening,

stopListening

};

}