import mongoose, { Schema, model, models } from "mongoose";
import { AutoPaginatable, OrganizationMembership, User, WorkOS } from "@workos-inc/node";

export type Job = {
  _id: string;
  title: string;
  description: string;
  orgName?: string;
  remote: string;
  type: string;
  salary: number;
  country: string;
  state: string;
  city: string;
  countryId: string;   // may be ""
  stateId: string;     // may be ""
  cityId: string;      // may be ""
  jobIcon: string;
  contactPhoto: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  orgId: string;
  createdAt: string;
  updatedAt: string;
  isAdmin?: boolean;
};

const JobSchema = new Schema(
  {
    title:        { type: String, required: true },
    description:  { type: String, required: true },
    remote:       { type: String, required: true },
    type:         { type: String, required: true },
    salary:       { type: Number, required: true },

    // Display names (optional)
    country:      { type: String, required: false, default: "" },
    state:        { type: String, required: false, default: "" },
    city:         { type: String, required: false, default: "" },

    // IDs MUST BE OPTIONAL to allow creating a job without picking location
    countryId:    { type: String, required: false, default: "" },
    stateId:      { type: String, required: false, default: "" },
    cityId:       { type: String, required: false, default: "" },

    jobIcon:      { type: String },
    contactPhoto: { type: String },
    contactName:  { type: String, required: true },
    contactPhone: { type: String, required: true },
    contactEmail: { type: String, required: true },
    orgId:        { type: String, required: true },
  },
  { timestamps: true }
);

// --- IMPORTANT in dev: drop the old compiled model so schema changes take effect
// Mongoose v7+: deleteModel exists; fall back to deleting from models map.
try {
  if (mongoose.models.Job) {
    // @ts-ignore
    mongoose.deleteModel?.("Job");
    // Fallback for older versions:
    if (mongoose.models.Job) delete (mongoose.models as any).Job;
  }
} catch (_) {}

export const JobModel = models.Job || model("Job", JobSchema);

/** Add orgName + isAdmin (same as tutorial) */
export async function addOrgAndUserData(jobsDocs: Job[], user: User | null) {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGO_URI as string);
  }

  const workos = new WorkOS(process.env.WORKOS_API_KEY as string);

  let oms: AutoPaginatable<OrganizationMembership> | null = null;
  if (user) {
    oms = await workos.userManagement.listOrganizationMemberships({ userId: user.id });
  }

  for (const job of jobsDocs as any[]) {
    const org = await workos.organizations.getOrganization(job.orgId);
    job.orgName = org.name;
    if (oms && oms.data.length > 0) {
      job.isAdmin = !!oms.data.find((om) => om.organizationId === job.orgId);
    }
  }
  return jobsDocs;
}


// import mongoose, { model, models, Schema } from "mongoose";
// import { AutoPaginatable, OrganizationMembership, User, WorkOS } from "@workos-inc/node";

// export type Job = {
//   _id: string;
//   title: string;
//   description: string;
//   orgName?: string;
//   remote: string;
//   type: string;
//   salary: number;
//   country: string;
//   state: string;
//   city: string;
//   countryId: string;
//   stateId: string;
//   cityId: string;
//   jobIcon: string;
//   contactPhoto: string;
//   contactName: string;
//   contactPhone: string;
//   contactEmail: string;
//   orgId: string;
//   createdAt: string;
//   updatedAt: string;
//   isAdmin?: boolean;
// };

// const JobSchema = new Schema(
//   {
//     title:        { type: String, required: true },
//     description:  { type: String, required: true },
//     remote:       { type: String, required: true },
//     type:         { type: String, required: true },
//     salary:       { type: Number, required: true },

//     country:      { type: String, required: false, default: "" },
//     state:        { type: String, required: false, default: "" },
//     city:         { type: String, required: false, default: "" },

//     countryId:    { type: String, required: true },
//     stateId:      { type: String, required: true },
//     cityId:       { type: String, required: true },

//     jobIcon:      { type: String },
//     contactPhoto: { type: String },
//     contactName:  { type: String, required: true },
//     contactPhone: { type: String, required: true },
//     contactEmail: { type: String, required: true },
//     orgId:        { type: String, required: true },
//   },
//   { timestamps: true }
// );

// export const JobModel = models?.Job || model("Job", JobSchema);

// /** Enriches jobs with orgName + isAdmin (same as the tutorial) */
// export async function addOrgAndUserData(jobsDocs: Job[], user: User | null) {
//   if (mongoose.connection.readyState === 0) {
//     await mongoose.connect(process.env.MONGO_URI as string);
//   }

//   const workos = new WorkOS(process.env.WORKOS_API_KEY as string);

//   let oms: AutoPaginatable<OrganizationMembership> | null = null;
//   if (user) {
//     oms = await workos.userManagement.listOrganizationMemberships({
//       userId: user.id,
//     });
//   }

//   for (const job of jobsDocs as any[]) {
//     const org = await workos.organizations.getOrganization(job.orgId);
//     job.orgName = org.name;
//     if (oms && oms.data.length > 0) {
//       job.isAdmin = !!oms.data.find((om) => om.organizationId === job.orgId);
//     }
//   }

//   return jobsDocs;
// }

