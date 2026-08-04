import { Evidence } from "../types";


export const uploadEvidence = async (
  file: File
): Promise<Evidence> => {

  const allowedTypes = [
    "image/",
    "video/",
    "audio/",
    "application/pdf",
  ];


  const isValid = allowedTypes.some(type =>
    file.type.startsWith(type)
  );


  if(!isValid){
    throw new Error(
      "Unsupported file type"
    );
  }


  return {
    id: crypto.randomUUID(),
    name: file.name,
    type: file.type,
    size: `${(
      file.size /
      1024 /
      1024
    ).toFixed(2)} MB`,
    uploadedAt: "Just now",
    url: typeof window !== "undefined"
  ? URL.createObjectURL(file)
  : "",
  };

};



export const deleteEvidence = async(
 id:string
)=>{

 console.log(
  "Deleting evidence:",
  id
 );

 return true;

};