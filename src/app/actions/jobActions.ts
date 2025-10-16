'use server';

import mongoose from 'mongoose';
import { JobModel } from '@/app/models/Job';

export async function saveJobAction(form: FormData) {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGO_URI as string, { bufferCommands: false });
  }

  const id = form.get('id')?.toString() || undefined;

  const payload = {
    title:        form.get('title')?.toString() ?? '',
    description:  form.get('description')?.toString() ?? '',
    remote:       form.get('remote')?.toString() ?? 'hybrid',
    type:         form.get('type')?.toString() ?? 'full',
    salary:       Number(form.get('salary') || 0),

    country:      form.get('country')?.toString() ?? '',
    state:        form.get('state')?.toString() ?? '',
    city:         form.get('city')?.toString() ?? '',

    // may be '' when user didn’t pick a location
    countryId:    form.get('countryId')?.toString() ?? '',
    stateId:      form.get('stateId')?.toString() ?? '',
    cityId:       form.get('cityId')?.toString() ?? '',

    jobIcon:      form.get('jobIcon')?.toString() ?? '',
    contactPhoto: form.get('contactPhoto')?.toString() ?? '',
    contactName:  form.get('contactName')?.toString() ?? '',
    contactPhone: form.get('contactPhone')?.toString() ?? '',
    contactEmail: form.get('contactEmail')?.toString() ?? '',
    orgId:        form.get('orgId')?.toString() ?? '',
  };

  if (id) {
    await JobModel.updateOne({ _id: id }, payload);
    const doc = await JobModel.findById(id).lean();
    return JSON.parse(JSON.stringify(doc));
  } else {
    const doc = await JobModel.create(payload);
    return JSON.parse(JSON.stringify(doc));
  }
}




// 'use server';

// import mongoose from 'mongoose';
// import { JobModel } from '@/app/models/Job';

// export async function saveJobAction(form: FormData) {
//   if (mongoose.connection.readyState === 0) {
//     await mongoose.connect(process.env.MONGO_URI as string, { bufferCommands: false });
//   }

//   const id = form.get('id')?.toString() || undefined;

//   const payload = {
//     // basics
//     title:        form.get('title')?.toString() ?? '',
//     description:  form.get('description')?.toString() ?? '',
//     remote:       form.get('remote')?.toString() ?? 'hybrid',
//     type:         form.get('type')?.toString() ?? 'full',
//     salary:       Number(form.get('salary') || 0),

//     // names (shown in UI)
//     country:      form.get('country')?.toString() ?? '',
//     state:        form.get('state')?.toString() ?? '',
//     city:         form.get('city')?.toString() ?? '',

//     // ✅ IDs (required for the selects to prefill on Edit)
//     countryId:    (form.get('countryId')?.toString() ?? ''),
//     stateId:      (form.get('stateId')?.toString() ?? ''),
//     cityId:       (form.get('cityId')?.toString() ?? ''),

//     // media + contact
//     jobIcon:      form.get('jobIcon')?.toString() ?? '',
//     contactPhoto: form.get('contactPhoto')?.toString() ?? '',
//     contactName:  form.get('contactName')?.toString() ?? '',
//     contactPhone: form.get('contactPhone')?.toString() ?? '',
//     contactEmail: form.get('contactEmail')?.toString() ?? '',

//     // org linkage
//     orgId:        form.get('orgId')?.toString() ?? '',
//   };

//   if (id) {
//     await JobModel.updateOne({ _id: id }, payload);
//     const doc = await JobModel.findById(id).lean();
//     return JSON.parse(JSON.stringify(doc));
//   } else {
//     const doc = await JobModel.create(payload);
//     return JSON.parse(JSON.stringify(doc));
//   }
// }
