import { WellnessItem } from "../types";


interface Props{
 item: WellnessItem;
}


export default function WellnessCard({
 item
}:Props){


return(

<div className="rounded-xl border p-5 space-y-3">

<div className="text-3xl">
{item.icon}
</div>


<h2 className="font-semibold text-lg">
{item.title}
</h2>


<p className="text-sm text-muted-foreground">
{item.description}
</p>


<span className="text-xs">
{item.category}
</span>


</div>

)

}