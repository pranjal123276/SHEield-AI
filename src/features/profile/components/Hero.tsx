import { PROFILE_DESCRIPTION, PROFILE_TITLE } from "../constants";

export default function Hero(){

return(
<section className="space-y-2">

<h1 className="text-3xl font-bold">
{PROFILE_TITLE}
</h1>

<p className="text-muted-foreground">
{PROFILE_DESCRIPTION}
</p>

</section>
)

}