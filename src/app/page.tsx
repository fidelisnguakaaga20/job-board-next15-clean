import Hero from "./components/Hero";
import Jobs from "./components/Jobs";
import { getSignInUrl, getSignUpUrl, withAuth } from "@workos-inc/authkit-nextjs";
import { addOrgAndUserData, JobModel } from "./models/Job";
import mongoose from "mongoose"; // ➜ add this

export default async function Home() {
  const { user } = await withAuth();
  await getSignInUrl();
  await getSignUpUrl();

  // ➜ connect before using JobModel
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGO_URI as string, { bufferCommands: false });
  }

  const latestJobs = await addOrgAndUserData(
    await JobModel.find({}, {}, { limit: 5, sort: "-createdAt" }).lean(),
    user
  );

  return (
    <>
      <Hero />
      <Jobs header={""} jobs={JSON.parse(JSON.stringify(latestJobs))} />
    </>
  );
}


// import Hero from "./components/Hero";
// import Jobs from "./components/Jobs";

// import {
//   getSignInUrl,
//   getSignUpUrl,
//   withAuth
// } from '@workos-inc/authkit-nextjs';
// import { addOrgAndUserData, JobModel } from "./models/Job";

// export default async function Home() {
//   const { user } = await withAuth(); 
//   const signInUrl = await getSignInUrl();

  
//   const signUpUrl = await getSignUpUrl();
//    const latestJobs = await addOrgAndUserData(
//     await JobModel.find({}, {}, {limit: 5, sort: '-createdAt'}),
//     user,
//   );


//   return (
//     <>
//       <Hero />
//       <Jobs header={''} jobs={latestJobs} />
//     </>
//   );
// }




// trigger vercel deploy
