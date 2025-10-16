import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { NextRequest } from "next/server";
import crypto from "crypto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function makeKey(originalName: string) {
  const ext = originalName.includes(".") ? "." + originalName.split(".").pop() : "";
  return `${Date.now()}-${crypto.randomUUID()}${ext}`;
}

export async function POST(req: NextRequest) {
  try {
    // 1) form-data
    const data = await req.formData();
    const file = data.get("file") as File | null;
    if (!file) {
      return Response.json({ error: "No file provided" }, { status: 400 });
    }

    // 2) env
    const region = process.env.AWS_REGION!;
    const bucket = process.env.S3_BUCKET!;
    const accessKeyId = process.env.S3_ACCESS_KEY_ID!;
    const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY!;

    if (!region || !bucket || !accessKeyId || !secretAccessKey) {
      console.error("Missing S3 env vars", { region: !!region, bucket: !!bucket, accessKeyId: !!accessKeyId, secretAccessKey: !!secretAccessKey });
      return Response.json({ error: "Server not configured for S3" }, { status: 500 });
    }

    // 3) client
    const s3 = new S3Client({
      region,
      credentials: { accessKeyId, secretAccessKey },
    });

    // 4) buffer
    const key = makeKey(file.name);
    const buffer = Buffer.from(await file.arrayBuffer());

    // 5) upload
    await s3.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: buffer,
        ACL: "public-read", // requires s3:PutObjectAcl on the policy
        ContentType: file.type || "application/octet-stream",
      })
    );

    // 6) respond
    return Response.json({
      key,
      url: `https://${bucket}.s3.${region}.amazonaws.com/${key}`,
    });
  } catch (err: any) {
    // This shows the real reason in your terminal
    console.error("Upload failed:", err);
    return Response.json(
      { error: err?.name || "UploadFailed", message: err?.message || "Unknown error" },
      { status: 500 }
    );
  }
}


// import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
// import { NextRequest } from "next/server";
// import uniqid from "uniqid";

// export async function POST(req: NextRequest) {
//   const data = await req.formData();
//   const file = data.get('file') as File;

//   const s3Client = new S3Client({
//     region: 'us-east-1',
//     credentials: {
//       accessKeyId: process.env.S3_ACCESS_KEY as string,
//       secretAccessKey: process.env.S3_SECRET_ACCESS_KEY as string,
//     },
//   });

//   //name 34S234523-test.jpg
//   const newFilename = `${uniqid()}-${file.name}`;

//   // blob data of our file
//   const chunks = [];
//   for await (const chunk of file.stream()) {
//     chunks.push(chunk);
//   }
// }

// const bucketName = 'nguakaaaga-job-board';
// await s3Client.send(new PutObjectCommand({
//   Bucket: bucketName,
//   Key: newFilename,
//   ACL: 'public-read',
//   Body: buffer,
//   ContentType: file.type,
// }));

// return Response.json({
//   newFilename,
//   url: `https://${bucketName}.s3.amazonaws.com/${newFilename}`,
// });

