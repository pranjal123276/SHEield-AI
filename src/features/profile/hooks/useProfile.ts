"use client";

import { useState } from "react";
import { Profile } from "../types";
import { profileData } from "../data/profileData";


export default function useProfile(){

const [profile,setProfile]=
useState<Profile>(profileData);


const updateProfileData=(data:Profile)=>{

setProfile(data);

};


return{
profile,
updateProfileData
};

}