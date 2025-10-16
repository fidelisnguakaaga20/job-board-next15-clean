'use server';

import { WorkOS } from '@workos-inc/node';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

const workos = new WorkOS(process.env.WORKOS_API_KEY!);

// (video) create company/org and add the user
export async function createCompany(companyName: string, userId: string) {
  const org = await workos.organizations.createOrganization({ name: companyName });

  await workos.userManagement.createOrganizationMembership({
    userId,
    organizationId: org.id,
    // roleSlug: 'admin', // keep/comment exactly as in the video
  });

  revalidatePath('/new-listing');
  redirect('/new-listing');
}

/**
 * (video) server action called by the form submit.
 * Keep the signature simple and return { orgId } because
 * JobForm redirects to /jobs/{orgId} right after.
 * Replace the TODO with the DB write exactly when the video does it.
 */
export async function saveJobAction(data: FormData) {
  const orgId = String(data.get('orgId') ?? '');

  // TODO (same step as in video): insert the job into your DB and
  // return at least the orgId. Keep this stub until that point.
  // Example minimal shape that JobForm expects:
  return { orgId };
}

// 'use server';

// import { WorkOS } from '@workos-inc/node';
// import { revalidatePath } from 'next/cache';
// import { redirect } from 'next/navigation';

// const workos = new WorkOS(process.env.WORKOS_API_KEY!);

// // exactly like the video: pass plain strings, not FormData
// export async function createCompany(companyName: string, userId: string) {
//   // 1) Create the organization
//   const org = await workos.organizations.createOrganization({ name: companyName });

//   // 2) Add the current user to the org
//   await workos.userManagement.createOrganizationMembership({
//     userId,
//     organizationId: org.id,
//     // roleSlug: 'admin', // include if your tutorial uses roles
//   });

//   // 3) Refresh the list page and navigate back
//   revalidatePath('/new-listing');
//   redirect('/new-listing');
// }
// import { WorkOS } from '@workos-inc/node';
// import { withAuth } from '@workos-inc/authkit-nextjs';
// import { revalidatePath } from 'next/cache';
// import { redirect } from 'next/navigation';

// const workos = new WorkOS(process.env.WORKOS_API_KEY!);

// export async function createCompany(formData: FormData) {
//   // Must be signed in
//   const { user } = await withAuth();
//   if (!user) {
//     throw new Error('You must be signed in to create a company.');
//   }

//   // Get and validate the name
//   const name = (formData.get('newCompanyName') || '').toString().trim();
//   if (!name) {
//     throw new Error('Company name is required.');
//   }

//   // 1) Create the organization
//   const org = await workos.organizations.createOrganization({ name });

//   // 2) Attach the current user to the org (this is what needs user_id)
//   await workos.userManagement.createOrganizationMembership({
//     organizationId: org.id,
//     userId: String(user.id),   // <- make sure it’s a string
//     // roleSlug: 'admin',       // optional, if you use roles
//   });

//   revalidatePath('/new-listing');
//   redirect('/new-listing');
// }
