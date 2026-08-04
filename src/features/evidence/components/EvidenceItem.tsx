import { Evidence } from "../types";


interface Props{
 evidence:Evidence;
 onDelete:(id:string)=>void;
}


export default function EvidenceItem({
 evidence,
 onDelete
}:Props){


return (

<div className="rounded-xl border p-4 flex justify-between items-center">


<div className="space-y-1">

<h3 className="font-semibold">
{evidence.name}
</h3>


<p className="text-sm text-muted-foreground">
{evidence.type}
</p>


<p className="text-sm text-muted-foreground">
{evidence.size}
</p>


</div>



<div className="flex gap-3 items-center">


<span className="text-sm">
{evidence.uploadedAt}
</span>


<button
onClick={()=>onDelete(evidence.id)}
className="text-red-500 hover:underline"
>
Delete
</button>


</div>


</div>

);

}