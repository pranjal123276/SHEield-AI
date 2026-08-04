import WellnessCard from "./WellnessCard";
import { wellnessData } from "../data/WellnessData";


export default function WellnessGrid(){

return(

<div className="grid gap-5 md:grid-cols-2">

{
wellnessData.map(item=>(

<WellnessCard
key={item.id}
item={item}
/>

))
}

</div>

)

}