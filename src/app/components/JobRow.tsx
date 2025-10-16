"use client";

import { faHeart } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import TimeAgo from "react-timeago";
import Link from "next/link";
import axios from "axios";
import type { Job } from "../models/Job";

export default function JobRow({ jobDoc }: { jobDoc: Job }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm relative">
      <div className="absolute cursor-pointer top-4 right-4">
        <FontAwesomeIcon className="size-4 text-gray-300" icon={faHeart} />
      </div>

      <div className="flex grow gap-4">
        <div className="content-center">
          <img
            className="size-12"
            src="https://upload.wikimedia.org/wikipedia/commons/8/84/Spotify_icon.svg"
            alt=""
          />
        </div>

        <div className="grow sm:flex">
          <div className="grow">
            <div>
              <Link
                href={`/jobs/${jobDoc.orgId}`}
                className="hover:underline text-gray-500 text-sm"
              >
                {jobDoc.orgName || "?"}
              </Link>
            </div>

            <div className="font-bold text-lg mb-1">
              {/* ABSOLUTE path so it works from anywhere */}
              <Link className="hover:underline" href={`/show/${jobDoc._id}`}>
                {jobDoc.title}
              </Link>
            </div>

            <div className="text-gray-400 text-sm capitalize">
              {jobDoc.remote}
              {" "}&middot;{" "}
              {jobDoc.city}, {jobDoc.country}
              {" "}&middot;{" "}
              {jobDoc.type}-time
              {jobDoc.isAdmin && (
                <>
                  {" "}&middot;{" "}
                  <Link 
                  className="bg-blue-900"
                  href={`/jobs/edit/${jobDoc._id}`}>Edit</Link>
                  {" "}&middot;{" "}
                  <button
                  className="bg-red-900"
                    type="button"
                    onClick={async () => {
                      if (!confirm("Delete this job?")) return;
                      await axios.delete(`/api/jobs?id=${jobDoc._id}`);
                      window.location.reload();
                    }}
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>

          {jobDoc.createdAt && (
            <div className="content-end text-gray-500 text-sm">
              <TimeAgo date={new Date(jobDoc.createdAt)} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


// "use client";

// import { faHeart } from "@fortawesome/free-regular-svg-icons";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import TimeAgo from "react-timeago";
// import Link from "next/link";
// import axios from "axios";
// import type { Job } from "../models/Job";

// export default function JobRow({ jobDoc }: { jobDoc: Job }) {
//   return (
//     <div className="bg-white p-4 rounded-lg shadow-sm relative">
//       <div className="absolute cursor-pointer top-4 right-4">
//         <FontAwesomeIcon className="size-4 text-gray-300" icon={faHeart} />
//       </div>

//       <div className="flex grow gap-4">
//         <div className="content-center">
//           <img
//             className="size-12"
//             src="https://upload.wikimedia.org/wikipedia/commons/8/84/Spotify_icon.svg"
//             alt=""
//           />
//         </div>

//         <div className="grow sm:flex">
//           <div className="grow">
//             <div>
//               <Link href={`/jobs/${jobDoc.orgId}`} className=" hover:underline text-gray-500 text-sm">{jobDoc.orgName || "?"}</Link>
//             </div>
//             <div className="font-bold text-lg mb-1">
//               <Link className="hover:underline" href={'show/'+jobDoc._id}>{jobDoc.title}</Link>
//             </div>
//             <div className="text-gray-400 text-sm capitalize">
//               {jobDoc.remote}
//               {" "}&middot;{" "}
//               {jobDoc.city}, {jobDoc.country}
//               {" "}&middot;{" "}
//               {jobDoc.type}-time
//               {jobDoc.isAdmin && (
//                 <>
//                   {" "}&middot;{" "}
//                   <Link href={`/jobs/edit/${jobDoc._id}`}>Edit</Link>
//                   {" "}&middot;{" "}
//                   <button
//                     type="button"
//                     onClick={async () => {
//                       if (!confirm("Delete this job?")) return;
//                       await axios.delete(`/api/jobs?id=${jobDoc._id}`);
//                       window.location.reload();
//                     }}
//                   >
//                     Delete
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>

//           {jobDoc.createdAt && (
//             <div className="content-end text-gray-500 text-sm">
//               <TimeAgo date={new Date(jobDoc.createdAt)} />
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }
