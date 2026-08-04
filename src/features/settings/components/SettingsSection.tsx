import SettingsCard from "./SettingsCard";
import { SettingItem } from "../types";


interface Props{
 settings:SettingItem[];
 onToggle:(id:string)=>void;
}


export default function SettingsSection({
 settings,
 onToggle
}:Props){

return(

<div className="space-y-4">

{
settings.map(item=>(

<SettingsCard
key={item.id}
setting={item}
onToggle={onToggle}
/>

))
}

</div>

)

}