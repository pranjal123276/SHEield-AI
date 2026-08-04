"use client";


import Hero from "@/features/profile/components/Hero";
import ProfileCard from "@/features/profile/components/ProfileCard";
import ProfileForm from "@/features/profile/components/ProfileForm";
import useProfile from "@/features/profile/hooks/useProfile";


export default function ProfilePage(){


const {
profile,
updateProfileData
}=useProfile();



return(

<div className="max-w-4xl mx-auto p-6 space-y-8">


<Hero/>


<ProfileCard
profile={profile}
/>


<ProfileForm

profile={profile}

onSave={updateProfileData}

/>


</div>

)

}