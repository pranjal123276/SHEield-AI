"use client";


import Hero from "@/features/evidence/components/Hero";
import UploadCard from "@/features/evidence/components/UploadCard";
import EvidenceList from "@/features/evidence/components/EvidenceList";
import useEvidence from "@/features/evidence/hooks/useEvidence";


export default function EvidenceVaultPage(){


const {
 evidences,
 addEvidence,
 deleteEvidence
}
=
useEvidence();



return (

<div className="max-w-4xl mx-auto space-y-8 p-6">


<Hero/>


<UploadCard
onUpload={addEvidence}
/>


<EvidenceList
evidences={evidences}
onDelete={deleteEvidence}
/>


</div>

);

}