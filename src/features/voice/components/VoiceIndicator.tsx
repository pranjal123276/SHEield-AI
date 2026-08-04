interface Props{
active:boolean;
}


export default function VoiceIndicator({
active
}:Props){


return(

<div className="text-sm">

{
active
?
"🎙 Listening..."
:
"Voice inactive"
}

</div>

)

}