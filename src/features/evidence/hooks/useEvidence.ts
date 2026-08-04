"use client";

import { useState } from "react";
import { Evidence } from "../types";
import { evidenceData } from "../data/evidenceData";
import { deleteEvidence as removeEvidence } from "../services/evidenceService";


export default function useEvidence(){

const [evidences,setEvidences]
=
useState<Evidence[]>(evidenceData);



const addEvidence = (
 evidence:Evidence
)=>{
 setEvidences(prev=>[
  ...prev,
  evidence
 ]);
};



const deleteEvidence = async(
 id:string
)=>{

 await removeEvidence(id);


 setEvidences(prev =>
  prev.filter(
   item=>item.id!==id
  )
 );

};



return {
 evidences,
 addEvidence,
 deleteEvidence
};

}