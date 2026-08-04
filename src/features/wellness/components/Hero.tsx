import {
 WELLNESS_TITLE,
 WELLNESS_DESCRIPTION
} from "../constants";


export default function Hero(){

return(

<section className="space-y-3">

<h1 className="text-3xl font-bold">
{WELLNESS_TITLE}
</h1>


<p className="text-muted-foreground">
{WELLNESS_DESCRIPTION}
</p>


</section>

)

}