import { Profile } from "../types";


interface Props{
 profile:Profile;
}


export default function ProfileCard({
 profile
}:Props){

return(

<div className="rounded-xl border p-6 space-y-3">

<h2 className="text-xl font-semibold">
{profile.name}
</h2>


<p>Email: {profile.email}</p>

<p>Phone: {profile.phone}</p>

<p>
Emergency Contact: {profile.emergencyContact}
</p>

<p>
Location: {profile.location}
</p>

<p>
Blood Group: {profile.bloodGroup}
</p>


</div>

)

}