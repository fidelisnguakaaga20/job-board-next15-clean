import JobForm from "@/app/components/JobForm";
import { JobModel } from "@/app/models/Job";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { WorkOS } from "@workos-inc/node";
import mongoose from "mongoose";

type PageProps = {
  // /// CHANGED: Next 15 → params is a Promise
  params: Promise<{ jobId: string }>;
};

export default async function EditJobPage({ params }: PageProps) {
  // /// CHANGED: await params before using
  const { jobId } = await params;

  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGO_URI as string, { bufferCommands: false });
  }

  const jobDoc = await JobModel.findById(jobId).lean();
  if (!jobDoc) return "Not found";

  const { user } = await withAuth();
  if (!user) return "You need to login";

  const workos = new WorkOS(process.env.WORKOS_API_KEY as string);
  const oms = await workos.userManagement.listOrganizationMemberships({
    userId: user.id,
    organizationId: jobDoc.orgId,
  });
  if (oms.data.length === 0) return "Access denied";

  return <JobForm orgId={jobDoc.orgId} jobDoc={JSON.parse(JSON.stringify(jobDoc))} />;
}



// import JobForm from "@/app/components/JobForm";
// import { JobModel } from "@/app/models/Job";
// import { withAuth } from "@workos-inc/authkit-nextjs";
// import { WorkOS } from "@workos-inc/node";
// import mongoose from "mongoose";

// type PageProps = { params: { jobId: string } };

// export default async function EditJobPage({ params }: PageProps) {
//   const { jobId } = params;

//   if (mongoose.connection.readyState === 0) {
//     await mongoose.connect(process.env.MONGO_URI as string, { bufferCommands: false });
//   }

//   const jobDoc = await JobModel.findById(jobId).lean();
//   if (!jobDoc) return "Not found";

//   const { user } = await withAuth();
//   if (!user) return "You need to login";

//   const workos = new WorkOS(process.env.WORKOS_API_KEY as string);
//   const oms = await workos.userManagement.listOrganizationMemberships({
//     userId: user.id,
//     organizationId: jobDoc.orgId,
//   });
//   if (oms.data.length === 0) return "Access denied";

//   return <JobForm orgId={jobDoc.orgId} jobDoc={JSON.parse(JSON.stringify(jobDoc))} />;
// }

