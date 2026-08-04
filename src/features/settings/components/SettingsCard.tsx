import { SettingItem } from "../types";
import ToggleSetting from "./ToggleSetting";


interface Props{
 setting:SettingItem;
 onToggle:(id:string)=>void;
}


export default function SettingsCard({
 setting,
 onToggle
}:Props){

return(

<div className="flex justify-between items-center rounded-xl border p-5">


<div>

<h2 className="font-semibold">
{setting.title}
</h2>


<p className="text-sm text-muted-foreground">
{setting.description}
</p>


<span className="text-xs">
{setting.category}
</span>


</div>


<ToggleSetting

enabled={setting.enabled}

onChange={()=>onToggle(setting.id)}

/>


</div>

)

}