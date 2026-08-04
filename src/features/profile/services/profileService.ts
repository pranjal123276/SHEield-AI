import { Profile } from "../types";


export const updateProfile = async(
 profile:Profile
)=>{

 console.log(
  "Updating profile",
  profile
 );


 return profile;

};