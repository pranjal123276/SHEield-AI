import { SettingItem } from "../types";


export const settingsData: SettingItem[] = [

{
 id:"1",
 title:"SOS Alerts",
 description:
 "Allow emergency alerts and quick SOS actions.",
 enabled:true,
 category:"Safety"
},


{
 id:"2",
 title:"Location Sharing",
 description:
 "Share your location during emergencies.",
 enabled:true,
 category:"Safety"
},


{
 id:"3",
 title:"Voice Activation",
 description:
 "Enable voice trigger for emergency assistance.",
 enabled:false,
 category:"AI"
},


{
 id:"4",
 title:"Notifications",
 description:
 "Receive safety updates and reminders.",
 enabled:true,
 category:"General"
},


{
 id:"5",
 title:"Dark Mode",
 description:
 "Use dark theme for better experience.",
 enabled:false,
 category:"Appearance"
}

];