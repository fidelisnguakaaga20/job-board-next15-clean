import { withAuth } from "@workos-inc/authkit-nextjs";
import { WorkOS } from "@workos-inc/node";
import JobForm from "@/app/components/JobForm";

 


type Params = { orgId: string };

export default async function NewListingForOrgPage({
  params,
}: {
  params: Promise<Params>;
}) {
  // Next 15: params is a Promise
  const { orgId } = await params;

  const { user } = await withAuth();
  if (!user) {
    return <div className="container mt-6">Please log in</div>;
  }

  const workos = new WorkOS(process.env.WORKOS_API_KEY!);

  // Verify the signed-in user belongs to this org (like in the video)
  const memberships = await workos.userManagement.listOrganizationMemberships({
    userId: String(user.id),
    organizationId: orgId,
  });

  const hasAccess = memberships.data.some((m) => m.status === "active");
  if (!hasAccess) {
    return <div className="container mt-6">no access</div>;
  }


  return (
    <JobForm orgId={orgId} />
  );
}
