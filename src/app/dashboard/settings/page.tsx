"use client";


import Hero from "@/features/settings/components/Hero";
import SettingsSection from "@/features/settings/components/SettingsSection";
import useSettings from "@/features/settings/hooks/useSettings";


export default function SettingsPage(){


const {
settings,
toggleSetting
}=useSettings();



return(

<div className="max-w-4xl mx-auto p-6 space-y-8">


<Hero/>


<SettingsSection

settings={settings}

onToggle={toggleSetting}

/>


</div>

)

}