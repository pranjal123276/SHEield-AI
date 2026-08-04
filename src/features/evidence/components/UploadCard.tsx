"use client";

import { useRef, useState } from "react";
import { uploadEvidence } from "../services/evidenceService";
import { Evidence } from "../types";


interface Props{
 onUpload:(evidence:Evidence)=>void;
}



export default function UploadCard({
 onUpload
}:Props){


const inputRef=
useRef<HTMLInputElement>(null);


const [error,setError]=useState("");



const handleUpload=async(
e:React.ChangeEvent<HTMLInputElement>
)=>{


try{

setError("");

const file=e.target.files?.[0];


if(!file)
return;


const evidence=
await uploadEvidence(file);


onUpload(evidence);


}

catch{

 setError(
  "Unable to upload this file"
 );

}


};



return(

<div className="rounded-xl border border-dashed p-6 text-center">


<h2 className="font-semibold">
Upload Evidence
</h2>


<input
ref={inputRef}
type="file"
hidden
onChange={handleUpload}
/>


<button
onClick={()=>
inputRef.current?.click()
}
className="mt-4 rounded-lg bg-primary px-5 py-2 text-primary-foreground"
>
Upload File
</button>


{
error &&
<p className="mt-3 text-red-500">
{error}
</p>
}


</div>

)

}