"use client";


interface Props{
onStart:()=>void;
}


export default function VoiceButton({
onStart
}:Props){


return(

<button

onClick={onStart}

className="rounded-full bg-primary px-6 py-3 text-primary-foreground"

>

🎙 Start Voice

</button>

)

}