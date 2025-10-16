import Jobs from "@/app/components/Jobs";
import { JobModel, addOrgAndUserData } from "@/app/models/Job";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { WorkOS } from "@workos-inc/node";
import mongoose from "mongoose";

type PageProps = {
  // /// CHANGED: Next 15 → params is a Promise
  params: Promise<{ orgId: string }>;
};

export default async function CompanyJobsPage({ params }: PageProps) {
  // /// CHANGED: await params before using
  const { orgId } = await params;

  const workos = new WorkOS(process.env.WORKOS_API_KEY as string);
  const org = await workos.organizations.getOrganization(orgId);
  const { user } = await withAuth();

  // connect before query (no-op if already connected)
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGO_URI as string, { bufferCommands: false });
  }

  let jobDocs = await JobModel.find({ orgId: org.id }).lean();
  jobDocs = await addOrgAndUserData(jobDocs, user);

  return (
    <div>
      <div className="container">
        <h1 className="text-xl my-6">{org.name} Jobs</h1>
      </div>
      <Jobs jobs={JSON.parse(JSON.stringify(jobDocs))} header={`Jobs posted by ${org.name}`} />
    </div>
  );
}



// import Jobs from "@/app/components/Jobs";
// import { JobModel, addOrgAndUserData } from "@/app/models/Job";
// import { withAuth } from "@workos-inc/authkit-nextjs";
// import { WorkOS } from "@workos-inc/node";
// import mongoose from "mongoose"; // ➜ add

// type PageProps = { params: { orgId: string } };

// export default async function CompanyJobsPage({ params }: PageProps) {
//   const workos = new WorkOS(process.env.WORKOS_API_KEY);
//   const org = await workos.organizations.getOrganization(params.orgId);
//   const { user } = await withAuth();

//   // ➜ connect before query
//   if (mongoose.connection.readyState === 0) {
//     await mongoose.connect(process.env.MONGO_URI as string, { bufferCommands: false });
//   }

//   let jobDocs = await JobModel.find({ orgId: org.id }).lean();
//   jobDocs = await addOrgAndUserData(jobDocs, user);

//   return (
//     <div>
//       <div className="container">
//         <h1 className="text-xl my-6">{org.name} Jobs</h1>
//       </div>
//       <Jobs jobs={JSON.parse(JSON.stringify(jobDocs))} header={`Jobs posted by ${org.name}`} />
//     </div>
//   );
// }

