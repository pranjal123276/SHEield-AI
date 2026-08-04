"use client";


import useVoice from "@/features/voice/hooks/useVoice";
import VoiceButton from "@/features/voice/components/VoiceButton";
import VoiceIndicator from "@/features/voice/components/VoiceIndicator";
import VoiceResponse from "@/features/voice/components/VoiceResponse";


export default function VoicePage(){


const {
listening,
response,
startListening,
stopListening
}
=
useVoice();



return(

<div className="max-w-3xl mx-auto p-6 space-y-6">


<h1 className="text-3xl font-bold">
Voice Emergency Assistant
</h1>


<VoiceIndicator
active={listening}
/>


<VoiceButton
onStart={startListening}
/>


<button

onClick={()=>
stopListening("help me")
}

className="rounded-lg border px-4 py-2"

>

Test Emergency Voice

</button>


<VoiceResponse
response={response}
/>


</div>

)

}