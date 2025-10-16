import { withAuth } from '@workos-inc/authkit-nextjs';
import { createCompany } from '@/app/actions/workosActions';  

export default async function NewCompanyPage() {
  const { user } = await withAuth();

  // Return a message (or redirect) if not signed in
  if (!user) {
    return (
      <div className="container">
        You need to be logged in to create a company.
      </div>
    );
  }

  // Server action wrapper that adapts FormData -> (name, userId)
  async function handleNewCompanyFormSubmit(data: FormData) { 
    'use server';
    const name = String(data.get('newCompanyName') || '').trim();
    if (!name) return; // or throw new Error('Company name is required');
    await createCompany(name, String(user.id)); // matches the video signature
  }

  return (
    <div className="container">
      <h2 className="text-lg mt-6">Create a new company</h2>
      <p className="text-gray-500 text-sm mb-2">
        To create a job listing you first need a company.
      </p>

      <form action={handleNewCompanyFormSubmit} className="flex gap-2">
        <input
          name="newCompanyName"
          className="p-2 border border-gray-400 rounded-md"
          type="text"
          placeholder="company name"
          required
        />
        <button
          type="submit"
          className="flex items-center gap-2 rounded-md bg-gray-200 px-4 py-2"
        >
          Create company
        </button>
      </form>
    </div>
  );
}
// import { withAuth } from '@workos-inc/authkit-nextjs';
// import { createCompany } from '@/app/actions/workosActions';  

// export default async function NewCompanyPage() {
//     const { user } = await withAuth();

//     async function handleNewCompanyFormSubmit(data: FormData) { 
//         'use server'  
        
//         if (user) { await createCompany(data.get('newCompanyName') as string, user.id); 
//         } 
//     }

//     if (!user) {
//         'login to use this page';
//     }

//     return (
//         <div className="container">
//             <h2 className="text-lg mt-6">Create a new company</h2>
//       <p className="text-gray-500 text-sm mb-2">
//         To create a job listing you first need a company.
//       </p>

//       {/* Post directly to the server action */}
//       <form action={createCompany} className="flex gap-2">
//         <input
//           name="newCompanyName"
//           className="p-2 border border-gray-400 rounded-md"
//           type="text"
//           placeholder="company name"
//           required
//         />
//         <button
//           type="submit"
//           className="flex items-center gap-2 rounded-md bg-gray-200 px-4 py-2"
//         >
//           Create company
//         </button>
//       </form>
//         </div>
//     );
// }