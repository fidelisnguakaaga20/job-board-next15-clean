import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { JobModel } from "@/app/models/Job";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { WorkOS } from "@workos-inc/node";

export const runtime = "nodejs";

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }

    const { user } = await withAuth();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGO_URI as string);
    }

    const job = await JobModel.findById(id);
    if (!job) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    // Only members of the job's org can delete
    const workos = new WorkOS(process.env.WORKOS_API_KEY as string);
    const oms = await workos.userManagement.listOrganizationMemberships({
      userId: user.id,
      organizationId: job.orgId,
    });

    if (oms.data.length === 0) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await JobModel.deleteOne({ _id: id });
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Server error" }, { status: 500 });
  }
}


// import {JobModel} from "@/app/models/Job";
// import mongoose from "mongoose";
// import {NextRequest} from "next/server";

// export async function DELETE(req: NextRequest) {
//   const url = new URL(req.url);
//   const id = url.searchParams.get('id');
//   await mongoose.connect(process.env.MONGO_URI as string);
//   await JobModel.deleteOne({
//     _id: id,
//   });
//   return Response.json(true);
// }
