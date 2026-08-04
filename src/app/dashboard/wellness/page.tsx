import Hero from "@/features/wellness/components/Hero";
import WellnessGrid from "@/features/wellness/components/WellnessGrid";
import HealthTips from "@/features/wellness/components/HealthTips";


export default function WellnessPage(){

return(

<div className="max-w-5xl mx-auto p-6 space-y-8">


<Hero/>


<WellnessGrid/>


<HealthTips/>


</div>

)

}