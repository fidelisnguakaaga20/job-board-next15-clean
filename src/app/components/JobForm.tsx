'use client';

import { faEnvelope, faStar, faUser } from '@fortawesome/free-regular-svg-icons';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Theme, TextField, RadioGroup, TextArea, Button } from '@radix-ui/themes';
import '@radix-ui/themes/styles.css';

import { useRef, useState } from 'react';
import { CountrySelect, StateSelect, CitySelect } from 'react-country-state-city';
import 'react-country-state-city/dist/react-country-state-city.css';

import ImageUpload from './ImageUpload';
import { redirect } from 'next/navigation';
import { saveJobAction } from '@/app/actions/jobActions';
import type { Job } from '../models/Job';

type Props = { orgId: string; jobDoc?: Job };

export default function JobForm({ orgId, jobDoc }: Props) {
  const [countryId, setCountryId] = useState<number>(jobDoc?.countryId ? Number(jobDoc.countryId) : 0);
  const [stateId, setStateId]     = useState<number>(jobDoc?.stateId ? Number(jobDoc.stateId) : 0);
  const [cityId, setCityId]       = useState<number>(jobDoc?.cityId ? Number(jobDoc.cityId) : 0);

  const [countryName, setCountryName] = useState<string>(jobDoc?.country || '');
  const [stateName, setStateName]     = useState<string>(jobDoc?.state || '');
  const [cityName, setCityName]       = useState<string>(jobDoc?.city || '');

  const lastCountry = useRef(countryName);
  const lastState   = useRef(stateName);
  const lastCity    = useRef(cityName);

  async function handleSaveJob(data: FormData) {
    if (jobDoc?._id) data.set('id', String(jobDoc._id));
    data.set('orgId', orgId);

    const sal = data.get('salary');
    if (sal != null) data.set('salary', String(Number(sal)));

    const country = (data.get('country') as string) || countryName || lastCountry.current || '';
    const state   = (data.get('state') as string)   || stateName   || lastState.current   || '';
    const city    = (data.get('city') as string)    || cityName    || lastCity.current    || '';
    data.set('country', country);
    data.set('state', state);
    data.set('city', city);

    data.set('countryId', countryId ? String(countryId) : '');
    data.set('stateId',   stateId   ? String(stateId)   : '');
    data.set('cityId',    cityId    ? String(cityId)    : '');

    const saved = await saveJobAction(data);
    redirect(`/jobs/${saved.orgId}`);
  }

  return (
    <Theme>
      <form action={handleSaveJob} className="container mt-6 flex flex-col gap-4">
        {jobDoc && <input type="hidden" name="id" value={String(jobDoc._id)} />}

        <TextField.Root name="title" placeholder="job title" required defaultValue={jobDoc?.title || ''} />

        <div className="grid sm:grid-cols-3 gap-6 *:grow*">
          <div>
            <div className="mb-1 font-medium">Remote?</div>
            <RadioGroup.Root defaultValue={jobDoc?.remote || 'hybrid'} name="remote">
              <RadioGroup.Item value="onsite">On-site</RadioGroup.Item>
              <RadioGroup.Item value="hybrid">Hybrid-remote</RadioGroup.Item>
              <RadioGroup.Item value="fully-remote">Fully remote</RadioGroup.Item>
            </RadioGroup.Root>
          </div>

          <div>
            <div className="mb-1 font-medium">Full time?</div>
            <RadioGroup.Root defaultValue={jobDoc?.type || 'full'} name="type">
              <RadioGroup.Item value="project">Project</RadioGroup.Item>
              <RadioGroup.Item value="part">Part-time</RadioGroup.Item>
              <RadioGroup.Item value="full">Full time</RadioGroup.Item>
            </RadioGroup.Root>
          </div>

          <div>
            Salary
            <TextField.Root name="salary" required defaultValue={String(jobDoc?.salary ?? '')}>
              <TextField.Slot>$</TextField.Slot>
              <TextField.Slot>k/year</TextField.Slot>
            </TextField.Root>
          </div>
        </div>

        <div>
          <div className="mb-1 font-medium">
            Location
            <div className="flex flex-col sm:flex-row gap-4 *:grow*">
              <CountrySelect
                defaultValue={countryId ? { id: countryId, name: countryName || undefined } : undefined}
                onChange={(e: any) => {
                  const name = e?.name ?? e?.label ?? e?.country_name ?? '';
                  const id = e?.id ?? 0;
                  setCountryId(id);
                  setCountryName(name);
                  lastCountry.current = name;
                  setStateId(0); setStateName('');
                  setCityId(0);  setCityName('');
                }}
                placeHolder="Select Country"
              />
              <StateSelect
                countryid={countryId}
                defaultValue={stateId ? { id: stateId, name: stateName || undefined } : undefined}
                onChange={(e: any) => {
                  const name = e?.name ?? e?.label ?? e?.state_name ?? '';
                  const id = e?.id ?? 0;
                  setStateId(id);
                  setStateName(name);
                  lastState.current = name;
                  setCityId(0); setCityName('');
                }}
                placeHolder="Select State"
              />
              <CitySelect
                countryid={countryId}
                stateid={stateId}
                defaultValue={cityId ? { id: cityId, name: cityName || undefined } : undefined}
                onChange={(e: any) => {
                  const name = e?.name ?? e?.label ?? e?.city_name ?? '';
                  const id = e?.id ?? 0;
                  setCityId(id);
                  setCityName(name);
                  lastCity.current = name;
                }}
                placeHolder="Select City"
              />
            </div>
          </div>
        </div>

        {/* Always submit both names and ids */}
        <input type="hidden" name="country" value={countryName} />
        <input type="hidden" name="state"   value={stateName} />
        <input type="hidden" name="city"    value={cityName} />
        <input type="hidden" name="countryId" value={countryId ? String(countryId) : ''} />
        <input type="hidden" name="stateId"   value={stateId ? String(stateId) : ''} />
        <input type="hidden" name="cityId"    value={cityId ? String(cityId) : ''} />

        <div className="sm:flex">
          <div className="w-1/3">
            <h3>Job icon</h3>
            <ImageUpload name="jobIcon" icon={faStar} defaultValue={jobDoc?.jobIcon || ''} />
          </div>
          <div className="grow">
            <h3>Contact person</h3>
            <div className="flex gap-2">
              <div>
                <ImageUpload name="contactPhoto" icon={faUser} defaultValue={jobDoc?.contactPhoto || ''} />
              </div>
              <div className="grow flex flex-col gap-1">
                <TextField.Root placeholder="John Doe" name="contactName" required defaultValue={jobDoc?.contactName || ''}>
                  <TextField.Slot><FontAwesomeIcon icon={faUser} /></TextField.Slot>
                </TextField.Root>
                <TextField.Root placeholder="Phone" type="tel" name="contactPhone" required defaultValue={jobDoc?.contactPhone || ''}>
                  <TextField.Slot><FontAwesomeIcon icon={faPhone} /></TextField.Slot>
                </TextField.Root>
                <TextField.Root placeholder="Email" type="email" name="contactEmail" required defaultValue={jobDoc?.contactEmail || ''}>
                  <TextField.Slot><FontAwesomeIcon icon={faEnvelope} /></TextField.Slot>
                </TextField.Root>
              </div>
            </div>
          </div>
        </div>

        <TextArea name="description" placeholder="job description" resize="vertical" defaultValue={jobDoc?.description || ''} />

        <div className="flex justify-center">
          <Button size="3"><span className="px-8">Save</span></Button>
        </div>
      </form>
    </Theme>
  );
}




// 'use client';

// import { faEnvelope, faStar, faUser } from '@fortawesome/free-regular-svg-icons';
// import { faPhone } from '@fortawesome/free-solid-svg-icons';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { Theme, TextField, RadioGroup, TextArea, Button } from '@radix-ui/themes';
// import '@radix-ui/themes/styles.css';

// import { useRef, useState } from 'react';
// import { CountrySelect, StateSelect, CitySelect } from 'react-country-state-city';
// import 'react-country-state-city/dist/react-country-state-city.css';

// import ImageUpload from './ImageUpload';
// import { redirect } from 'next/navigation';
// import { saveJobAction } from '@/app/actions/jobActions';
// import type { Job } from '../models/Job';

// type Props = { orgId: string; jobDoc?: Job };

// export default function JobForm({ orgId, jobDoc }: Props) {
//   // seed from jobDoc
//   const [countryId, setCountryId] = useState<number>(
//     jobDoc?.countryId ? Number(jobDoc.countryId) : 0
//   );
//   const [stateId, setStateId] = useState<number>(
//     jobDoc?.stateId ? Number(jobDoc.stateId) : 0
//   );
//   const [cityId, setCityId] = useState<number>(
//     jobDoc?.cityId ? Number(jobDoc.cityId) : 0
//   );

//   const [countryName, setCountryName] = useState<string>(jobDoc?.country || '');
//   const [stateName, setStateName] = useState<string>(jobDoc?.state || '');
//   const [cityName, setCityName] = useState<string>(jobDoc?.city || '');

//   // fallbacks in case the widget emits only names
//   const lastCountry = useRef(countryName);
//   const lastState = useRef(stateName);
//   const lastCity = useRef(cityName);

//   async function handleSaveJob(data: FormData) {
//     if (jobDoc?._id) data.set('id', String(jobDoc._id));
//     data.set('orgId', orgId);

//     const sal = data.get('salary');
//     if (sal != null) data.set('salary', String(Number(sal)));

//     // ensure names present
//     const country = (data.get('country') as string) || countryName || lastCountry.current || '';
//     const state = (data.get('state') as string) || stateName || lastState.current || '';
//     const city = (data.get('city') as string) || cityName || lastCity.current || '';
//     data.set('country', country);
//     data.set('state', state);
//     data.set('city', city);

//     // ensure numeric IDs present
//     data.set('countryId', countryId ? String(countryId) : '');
//     data.set('stateId', stateId ? String(stateId) : '');
//     data.set('cityId', cityId ? String(cityId) : '');

//     const saved = await saveJobAction(data);
//     redirect(`/jobs/${saved.orgId}`);
//   }

//   return (
//     <Theme>
//       <form action={handleSaveJob} className="container mt-6 flex flex-col gap-4">
//         {jobDoc && <input type="hidden" name="id" value={String(jobDoc._id)} />}

//         <TextField.Root
//           name="title"
//           placeholder="job title"
//           required
//           defaultValue={jobDoc?.title || ''}
//         />

//         <div className="grid sm:grid-cols-3 gap-6 *:grow*">
//           <div>
//             <div className="mb-1 font-medium">Remote?</div>
//             <RadioGroup.Root defaultValue={jobDoc?.remote || 'hybrid'} name="remote">
//               <RadioGroup.Item value="onsite">On-site</RadioGroup.Item>
//               <RadioGroup.Item value="hybrid">Hybrid-remote</RadioGroup.Item>
//               <RadioGroup.Item value="fully-remote">Fully remote</RadioGroup.Item>
//             </RadioGroup.Root>
//           </div>

//           <div>
//             <div className="mb-1 font-medium">Full time?</div>
//             <RadioGroup.Root defaultValue={jobDoc?.type || 'full'} name="type">
//               <RadioGroup.Item value="project">Project</RadioGroup.Item>
//               <RadioGroup.Item value="part">Part-time</RadioGroup.Item>
//               <RadioGroup.Item value="full">Full time</RadioGroup.Item>
//             </RadioGroup.Root>
//           </div>

//           <div>
//             Salary
//             <TextField.Root name="salary" required defaultValue={String(jobDoc?.salary ?? '')}>
//               <TextField.Slot>$</TextField.Slot>
//               <TextField.Slot>k/year</TextField.Slot>
//             </TextField.Root>
//           </div>
//         </div>

//         {/* Location */}
//         <div>
//           <div className="mb-1 font-medium">
//             Location
//             <div className="flex flex-col sm:flex-row gap-4 *:grow*">
//               <CountrySelect
//                 value={
//                   countryId
//                     ? { id: countryId, name: countryName || undefined }
//                     : undefined
//                 }
//                 onChange={(e: any) => {
//                   const name = e?.name ?? e?.label ?? e?.country_name ?? '';
//                   const id = e?.id ?? 0;
//                   setCountryId(id);
//                   setCountryName(name);
//                   lastCountry.current = name;

//                   // reset lower levels
//                   setStateId(0);
//                   setStateName('');
//                   setCityId(0);
//                   setCityName('');
//                 }}
//                 placeHolder="Select Country"
//               />

//               <StateSelect
//                 countryid={countryId}
//                 value={
//                   stateId ? { id: stateId, name: stateName || undefined } : undefined
//                 }
//                 onChange={(e: any) => {
//                   const name = e?.name ?? e?.label ?? e?.state_name ?? '';
//                   const id = e?.id ?? 0;
//                   setStateId(id);
//                   setStateName(name);
//                   lastState.current = name;

//                   setCityId(0);
//                   setCityName('');
//                 }}
//                 placeHolder="Select State"
//               />

//               <CitySelect
//                 countryid={countryId}
//                 stateid={stateId}
//                 value={
//                   cityId ? { id: cityId, name: cityName || undefined } : undefined
//                 }
//                 onChange={(e: any) => {
//                   const name = e?.name ?? e?.label ?? e?.city_name ?? '';
//                   const id = e?.id ?? 0;
//                   setCityId(id);
//                   setCityName(name);
//                   lastCity.current = name;
//                 }}
//                 placeHolder="Select City"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Hidden fields to always submit names & ids */}
//         <input type="hidden" name="country" value={countryName} />
//         <input type="hidden" name="state" value={stateName} />
//         <input type="hidden" name="city" value={cityName} />
//         <input type="hidden" name="countryId" value={countryId ? String(countryId) : ''} />
//         <input type="hidden" name="stateId" value={stateId ? String(stateId) : ''} />
//         <input type="hidden" name="cityId" value={cityId ? String(cityId) : ''} />

//         <div className="sm:flex">
//           <div className="w-1/3">
//             <h3>Job icon</h3>
//             <ImageUpload name="jobIcon" icon={faStar} defaultValue={jobDoc?.jobIcon || ''} />
//           </div>
//           <div className="grow">
//             <h3>Contact person</h3>
//             <div className="flex gap-2">
//               <div>
//                 <ImageUpload
//                   name="contactPhoto"
//                   icon={faUser}
//                   defaultValue={jobDoc?.contactPhoto || ''}
//                 />
//               </div>
//               <div className="grow flex flex-col gap-1">
//                 <TextField.Root
//                   placeholder="John Doe"
//                   name="contactName"
//                   required
//                   defaultValue={jobDoc?.contactName || ''}
//                 >
//                   <TextField.Slot><FontAwesomeIcon icon={faUser} /></TextField.Slot>
//                 </TextField.Root>
//                 <TextField.Root
//                   placeholder="Phone"
//                   type="tel"
//                   name="contactPhone"
//                   required
//                   defaultValue={jobDoc?.contactPhone || ''}
//                 >
//                   <TextField.Slot><FontAwesomeIcon icon={faPhone} /></TextField.Slot>
//                 </TextField.Root>
//                 <TextField.Root
//                   placeholder="Email"
//                   type="email"
//                   name="contactEmail"
//                   required
//                   defaultValue={jobDoc?.contactEmail || ''}
//                 >
//                   <TextField.Slot><FontAwesomeIcon icon={faEnvelope} /></TextField.Slot>
//                 </TextField.Root>
//               </div>
//             </div>
//           </div>
//         </div>

//         <TextArea
//           name="description"
//           placeholder="job description"
//           resize="vertical"
//           defaultValue={jobDoc?.description || ''}
//         />

//         <div className="flex justify-center">
//           <Button size="3"><span className="px-8">Save</span></Button>
//         </div>
//       </form>
//     </Theme>
//   );
// }

