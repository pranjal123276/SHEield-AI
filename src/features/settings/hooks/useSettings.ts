"use client";

import { useState } from "react";
import { settingsData } from "../data/settingsData";


export default function useSettings(){

const [settings,setSettings]=
useState(settingsData);



const toggleSetting=(id:string)=>{

setSettings(prev=>

prev.map(item=>

item.id===id

?
{
...item,
enabled:!item.enabled
}

:
item

)

);

};


return{
settings,
toggleSetting
};

}