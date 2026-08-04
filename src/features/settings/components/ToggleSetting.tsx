interface Props{
 enabled:boolean;
 onChange:()=>void;
}


export default function ToggleSetting({
 enabled,
 onChange
}:Props){

return(

<button
onClick={onChange}
className={`h-6 w-12 rounded-full ${
enabled
? "bg-primary"
: "bg-gray-300"
}`}
>

<div
className={`h-5 w-5 rounded-full bg-white transition ${
enabled
? "translate-x-6"
: "translate-x-1"
}`}
/>

</button>

)

}