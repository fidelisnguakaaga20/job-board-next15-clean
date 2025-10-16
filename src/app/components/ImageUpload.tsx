// src/app/components/ImageUpload.tsx
"use client";

import { IconDefinition } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button } from "@radix-ui/themes";
import { useRef, useState } from "react";
import axios from "axios";
import Image from "next/image";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";

type Props = { icon: IconDefinition };

export default function ImageUpload({
  name, icon, defaultValue='',
}: {
  name: string; 
  icon: IconDefinition;
  defaultValue: string;
}) {
  const fileInRef = useRef<HTMLInputElement>(null);

  const [isUploading, setIsUploading] = useState(false);

  const [isImageLoading, setIsImageLoading] = useState(false);

  const [url, setUrl] = useState(defaultValue);

  async function upload(ev:ChangeEvent<HTMLInputElement>) {
    const input = ev.target as HTMLInputElement;
    if (input && input.files?.length && input.files.length > 0) {
        setIsUploading(true);
        const file = input.files[0];
        const data = new FormData;
        data.set('file', file);
        const response = await axios.post('/api/upload', data);
        if (response.data.url) {
          setUrl(response.data.url);
          setIsUploading(false);
          setIsImageLoading(true);
        
        }
    }
  }

  const imgLoading = (isUploading || isImageLoading);

  return (
    <div>
      <div className="bg-gray-100 size-24 rounded-md inline-flex items-center justify-center">
        {imgLoading && (
          <FontAwesomeIcon icon={faSpinner} className="text-gray-400 animate-spin" />
        )}
        {!isUploading && url && (
          <Image src={url} alt={'uploaded image'} width={1024} height={1024} 
          onLoadingComplete={() => setIsImageLoading(false)}
          className="w-auto h-auto max-w-24 max-h-24" />
        )}
        {!imgLoading && !url && (
          <FontAwesomeIcon icon={icon} className="text-gray-400" />
        )}
        
      </div>
      <input type="hidden" value={url} name={name} />
      <div className="mt-2">
        <input 
            onChange={ev => upload(ev)}
            ref={fileInRef} type="file" className="hidden" />
        <Button
          type="button"
          variant="soft"
          onClick={() => fileInRef.current?.click()}
        >
          Select file
        </Button>
      </div>
    </div>
  );
}


// "use client";
// import { faUser, IconDefinition } from "@fortawesome/free-regular-svg-icons";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { Button } from "@radix-ui/themes";
// import { useRef } from "react";

// export default function ImageUpload({icon}:{icon:IconDefinition}) {
//     const fileInRef = useRef<HTMLInputElement>(null);
//     return (
//         <>
//             <div className='bg-gray-100 size-24 rounded-md inline-flex items-center content-center justify-center'>
//                 <FontAwesomeIcon icon={icon} className='text-gray-400'/>
//             </div>
//                 <div className='mt-2'>
//                     <input ref={fileInRef} type="file" className="hidden" />
//                     <Button 
//                         type="button"
//                         onClick={() => fileInRef.current?.click()}
//                         variant='soft'>
//                         Select file
//                     </Button>
//                 </div>
//             </>
//         );
//     }