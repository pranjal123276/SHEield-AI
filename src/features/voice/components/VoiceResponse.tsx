interface Props{
response:string;
}


export default function VoiceResponse({
response
}:Props){


return(

response &&

<div className="rounded-xl border p-4">

{response}

</div>

)

}