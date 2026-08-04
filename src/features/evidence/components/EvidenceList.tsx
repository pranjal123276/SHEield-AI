import EvidenceItem from "./EvidenceItem";
import { Evidence } from "../types";


interface Props{
 evidences:Evidence[];
 onDelete:(id:string)=>void;
}



export default function EvidenceList({
 evidences,
 onDelete
}:Props){


if(evidences.length===0){

return(
<p className="text-muted-foreground">
No evidence uploaded yet.
</p>
)

}



return(

<div className="space-y-4">

{
evidences.map(item=>(

<EvidenceItem
key={item.id}
evidence={item}
onDelete={onDelete}
/>

))
}

</div>

)

}