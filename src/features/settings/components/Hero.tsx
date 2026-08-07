
import {
 SETTINGS_TITLE,
 SETTINGS_DESCRIPTION
} from "../constants";


export default function Hero(){

return(

<section className="space-y-3">

<h1 className="text-3xl font-bold">
{SETTINGS_TITLE}
</h1>


<p className="text-muted-foreground">
{SETTINGS_DESCRIPTION}
</p>


</section>

)

}