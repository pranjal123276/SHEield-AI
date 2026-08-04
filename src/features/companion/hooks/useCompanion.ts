"use client";


import { useState } from "react";
import { companionData } from "../data/companionData";


export default function useCompanion(){


const [active,setActive]=
useState(false);



const startSession=()=>{

setActive(true);

};



const stopSession=()=>{

setActive(false);

};



return{

session: companionData,

active,

startSession,

stopSession

};

}