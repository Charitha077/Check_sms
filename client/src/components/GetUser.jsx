// import { useState, useEffect, useRef } from "react";
// import api from "../services/api";
// import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

// /* ===============================
//     TABLE ROW COMPONENT
//    =============================== */
// function Row({ label, value }) {
//   const displayValue = Array.isArray(value) ? value.join(", ") : value;
//   return (
//     <div className="grid grid-cols-2 border-b last:border-b-0 hover:bg-gray-50 transition">
//       <div className="px-6 py-4 bg-gray-50 font-medium text-gray-700">
//         {label}
//       </div>
//       <div className="px-6 py-4 text-indigo-600 font-semibold">
//         {displayValue || "—"}
//       </div>
//     </div>
//   );
// }

// export default function GetUser() {
//   const [role, setRole] = useState("");
//   const [searchId, setSearchId] = useState("");
//   const [result, setResult] = useState(null);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const loggedInRole = localStorage.getItem("role");
//   const topRef = useRef(null);

//   /* ===============================
//      FORCE ROLE FOR HOD
//      =============================== */
//   useEffect(() => {
//     if (loggedInRole === "HOD") {
//       setRole("STUDENT");
//     }
//   }, [loggedInRole]);

//   useEffect(() => {
//     setSearchId("");
//     setResult(null);
//     setError("");
//   }, [role]);

//   const getUser = async () => {
//     setError("");
//     setResult(null);

//     if (!role || !searchId.trim()) {
//       setError("Please enter User ID");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await api.get(`/${role.toLowerCase()}/${searchId}`);

//       // unwrap nested success responses safely
//       const finalData =
//         res.data?.data?.data ||
//         res.data?.data ||
//         res.data;

//       setResult(finalData);

//       setTimeout(() => {
//         window.scrollTo({
//           top: document.body.scrollHeight,
//           behavior: "smooth"
//         });
//       }, 100);
//     } catch (err) {
//       setError(err.response?.data?.message || "User not found");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-5xl mx-auto pb-20" ref={topRef}>
//       {error && (
//         <div className="flex justify-center mb-6">
//           <div className="inline-flex items-center px-4 py-2 rounded-md bg-red-100 text-red-700 border border-red-400 text-sm font-medium">
//             ❌ {error}
//           </div>
//         </div>
//       )}

//       <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8">
//         <div className="mb-8 bg-gray-500 rounded-lg py-3 text-center">
//           <h2 className="text-lg font-semibold text-white">
//             Get User Details
//           </h2>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {/* ROLE SELECT — HIDDEN FOR HOD */}
//           {loggedInRole !== "HOD" && (
//             <div>
//               <label className="block mb-2 font-medium">
//                 Role <span className="text-red-500">*</span>
//               </label>
//               <select
//                 value={role}
//                 onChange={(e) => setRole(e.target.value)}
//                 className="px-4 py-2 bg-gray-100 rounded text-gray-700 w-full outline-none focus:ring-2 focus:ring-blue-400"
//               >
//                 <option value="">Select Role</option>
//                 <option value="STUDENT">Student</option>
//                 <option value="Faculty">Faculty</option>
//                 <option value="GUARD">Guard</option>
//                 {loggedInRole === "SUPER_ADMIN" && (
//                   <option value="ADMIN">Admin</option>
//                 )}
//               </select>
//             </div>
//           )}

//           {/* USER ID */}
//           <div>
//             <label className="block mb-2 font-medium">
//               {loggedInRole === "HOD" ? "Student ID" : "User ID"}{" "}
//               <span className="text-red-500">*</span>
//             </label>
//             <input
//               value={searchId}
//               onChange={(e) => setSearchId(e.target.value)}
//               placeholder="Enter ID"
//               className="px-4 py-2 bg-gray-100 rounded text-gray-700 w-full outline-none focus:ring-2 focus:ring-blue-400"
//             />
//           </div>
//         </div>

//         <div className="flex justify-end mt-8">
//           <button
//             onClick={getUser}
//             disabled={loading}
//             className="flex items-center gap-2 px-8 py-2 rounded-lg bg-blue-800 text-white font-semibold hover:bg-blue-900 transition shadow-lg disabled:opacity-50"
//           >
//             <MagnifyingGlassIcon className="w-5 h-5" />
//             {loading ? "Searching..." : "Search User"}
//           </button>
//         </div>
//       </div>

//       {/* RESULT */}
//       {result && (
//         <div className="mt-10 bg-white dark:bg-gray-800 rounded-xl shadow-md p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
//             <div className="flex flex-col items-center">
//               <img
//                 src={
//                   result.student_face || result.face_id
//                     ? `data:image/jpeg;base64,${result.student_face || result.face_id}`
//                     : "https://placehold.co/220x280?text=No+Photo"
//                 }
//                 alt="Profile"
//                 className="w-56 h-72 object-cover rounded-lg border shadow-lg bg-gray-50"
//               />
//               <span className="mt-4 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold tracking-widest uppercase">
//                 {role}
//               </span>
//             </div>

//             <div className="md:col-span-2">
//               <div className="mb-6 text-center md:text-left border-b pb-4">
//                 <h2 className="text-3xl font-bold text-gray-800">
//                   {result.name}
//                 </h2>
//                 <p className="text-gray-500 font-mono mt-1">
//                   {result._id || result.id}
//                 </p>
//               </div>

//               <div className="border rounded-lg overflow-hidden bg-white shadow-sm">
//                 {role === "STUDENT" && (
//                   <>
//                     <Row label="College" value={result.college} />
//                     <Row label="Year" value={result.year} />
//                     <Row label="Branch" value={result.course} />
//                     <Row label="Section" value={result.section} />
//                     <Row label="Phone Number" value={result.phone} />
//                     <Row label="Created By" value={result.created_by} />
//                   </>
//                 )}

//                 {role === "Faculty" && (
//                   <>
//                     <Row label="College" value={result.college} />
//                     <Row label="Managed Years" value={result.years} />
//                     <Row label="Branches" value={result.courses} />
//                   </>
//                 )}

//                 {(role === "ADMIN" || role === "GUARD") && (
//                   <>
//                     <Row label="College" value={result.college} />
//                     <Row label="Phone Number" value={result.phone} />
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


// import { useState, useEffect } from "react";
// import api from "../services/api";
// import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";

// /* ===============================
//     TABLE ROW COMPONENT
//    =============================== */
// function Row({ label, value }) {
//   const displayValue = Array.isArray(value) ? value.join(", ") : value;
//   return (
//     <div className="grid grid-cols-2 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition group">
//       <div className="px-4 py-3 bg-gray-50/50 font-bold text-[10px] uppercase tracking-widest text-gray-400 border-r border-gray-100 group-hover:text-black transition-colors">
//         {label}
//       </div>
//       <div className="px-4 py-3 text-black font-semibold text-xs sm:text-sm">
//         {displayValue || "—"}
//       </div>
//     </div>
//   );
// }

// export default function GetUser() {
//   const [role, setRole] = useState("");
//   const [searchId, setSearchId] = useState("");
//   const [result, setResult] = useState(null);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const loggedInRole = localStorage.getItem("role");

//   useEffect(() => {
//     if (loggedInRole === "HOD") {
//       setRole("STUDENT");
//     }
//   }, [loggedInRole]);

//   const handleClear = () => {
//     setSearchId("");
//     setResult(null);
//     setError("");
//   };

//   const getUser = async () => {
//     setError("");
//     setResult(null);

//     if (!role || !searchId.trim()) {
//       setError("Selection Required: Role and ID");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await api.get(`/${role.toLowerCase()}/${searchId}`);
//       const finalData = res.data?.data?.data || res.data?.data || res.data;
//       setResult(finalData);
//     } catch (err) {
//       setError(err.response?.data?.message || "User not found");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     /* Changed height logic: only use full calc height if result is present */
//     <div className={`max-w-5xl mx-auto p-4 flex flex-col gap-6 ${result ? "h-[calc(100vh-40px)]" : "h-auto"}`}>
      
//       {/* ENLARGED SEARCH SECTION */}
//       <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6 flex-shrink-0">
//         <h2 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em] mb-4 ml-1">
//           User Directory Search
//         </h2>
        
//         {/* THREE COLUMN LAYOUT */}
//         <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
          
//           {/* 1. SELECT ROLE */}
//           <div className="md:col-span-3">
//             <select
//               disabled={loggedInRole === "HOD"}
//               value={role}
//               onChange={(e) => { setRole(e.target.value); handleClear(); }}
//               className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-black font-bold outline-none focus:ring-2 focus:ring-black transition appearance-none disabled:opacity-60"
//             >
//               <option value="">Select Role</option>
//               <option value="STUDENT">Student</option>
//               <option value="FACULTY">Faculty</option>
//               <option value="GUARD">Guard</option>
//               {loggedInRole === "SUPER_ADMIN" && <option value="ADMIN">Admin</option>}
//             </select>
//           </div>

//           {/* 2. ENTER ID */}
//           <div className="md:col-span-6 relative group">
//             <input
//               value={searchId}
//               onChange={(e) => setSearchId(e.target.value)}
//               onKeyDown={(e) => e.key === 'Enter' && getUser()}
//               placeholder={`Enter ${role || "User"} ID...`}
//               className="w-full px-5 py-3 pr-12 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-black font-mono font-bold transition"
//             />
//             {searchId && (
//               <button 
//                 onClick={handleClear}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-200 rounded-full text-gray-400 transition"
//               >
//                 <XMarkIcon className="w-5 h-5 stroke-[2.5px]" />
//               </button>
//             )}
//             {error && <p className="absolute -bottom-5 left-2 text-[10px] text-red-600 font-bold uppercase">{error}</p>}
//           </div>

//           {/* 3. SEARCH BUTTON */}
//           <div className="md:col-span-3">
//             <button
//               onClick={getUser}
//               disabled={loading}
//               className="w-full bg-black hover:bg-gray-800 text-white px-4 py-3 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition disabled:opacity-50 shadow-md active:scale-[0.98]"
//             >
//               <MagnifyingGlassIcon className="w-4 h-4 stroke-[3px]" />
//               {loading ? "FETCHING..." : "SEARCH"}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* RESULT CARD - Only renders when result exists */}
//       {result && (
//         <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300 flex flex-col md:flex-row flex-grow min-h-0">
          
//           {/* PHOTO SIDE */}
//           <div className="md:w-1/3 bg-gray-50 p-8 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-gray-100 flex-shrink-0">
//             <div className="relative">
//               <img
//                 src={
//                   result.student_face || result.face_id
//                     ? `data:image/jpeg;base64,${result.student_face || result.face_id}`
//                     : `https://ui-avatars.com/api/?name=${encodeURIComponent(result.name)}&background=000&color=fff&size=256`
//                 }
//                 alt="Profile"
//                 className="w-40 h-48 sm:w-48 sm:h-56 object-cover rounded-[2rem] shadow-xl border-4 border-white transition-all duration-500"
//               />
//             </div>
//             <div className="mt-4 text-center">
//               <span className="text-[10px] font-black text-white uppercase tracking-[0.2em] bg-black px-3 py-1 rounded-full">
//                 {role}
//               </span>
//               <h3 className="text-xl font-black text-black leading-tight mt-3 uppercase tracking-tight">{result.name}</h3>
//             </div>
//           </div>

//           {/* DETAILS SIDE */}
//           <div className="md:w-2/3 flex flex-col h-full overflow-hidden">
//             <div className="p-4 bg-black border-b border-black px-8 flex-shrink-0">
//                <p className="text-xs font-bold text-gray-400 font-mono tracking-tighter italic">UID: {result._id || result.id}</p>
//             </div>
            
//             <div className="overflow-y-auto p-6 space-y-4 custom-scrollbar flex-grow">
//               <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm bg-white">
//                 <Row label="Full Name" value={result.name} />
//                 <Row label="College" value={result.college} />

//                 {role === "STUDENT" && (
//                   <>
//                     <Row label="Year" value={result.year} />
//                     <Row label="Branch" value={result.course} />
//                     <Row label="Section" value={result.section} />
//                     <Row label="Phone" value={result.phone} />
//                     <Row label="Created By" value={result.created_by} />
//                   </>
//                 )}

//                 {role === "HOD" && (
//                   <>
//                     <Row label="Managed Years" value={result.years} />
//                     <Row label="Branches" value={result.courses} />
//                   </>
//                 )}

//                 {(role === "FACULTY" || role === "GUARD" || role === "ADMIN") && (
//                   <>
//                     <Row label="Phone" value={result.phone} />
//                     {result.department && <Row label="Department" value={result.department} />}
//                     {result.gate_no && <Row label="Gate No" value={result.gate_no} />}
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import api from "../services/api";
import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";

/* ===============================
    TABLE ROW COMPONENT
   =============================== */
function Row({ label, value }) {
  const displayValue = Array.isArray(value) ? value.join(", ") : value;
  return (
    <div className="grid grid-cols-2 border-b border-indigo-100 last:border-b-0 hover:bg-indigo-50 transition group">
      <div className="px-4 py-3 bg-indigo-50/50 font-bold text-[10px] uppercase tracking-widest text-indigo-400 border-r border-indigo-100 group-hover:text-indigo-700 transition-colors">
        {label}
      </div>
      <div className="px-4 py-3 text-indigo-900 font-semibold text-xs sm:text-sm">
        {displayValue || "—"}
      </div>
    </div>
  );
}

export default function GetUser() {
  const [role, setRole] = useState("");
  const [searchId, setSearchId] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loggedInRole = localStorage.getItem("role");

  useEffect(() => {
    if (loggedInRole === "HOD") {
      setRole("STUDENT");
    }
  }, [loggedInRole]);

  const handleClear = () => {
    setSearchId("");
    setResult(null);
    setError("");
  };

  const getUser = async () => {
    setError("");
    setResult(null);

    if (!role || !searchId.trim()) {
      setError("Selection Required: Role and ID");
      return;
    }

    setLoading(true);
    try {
      const res = await api.get(`/${role.toLowerCase()}/${searchId}`);
      const finalData = res.data?.data?.data || res.data?.data || res.data;
      setResult(finalData);
    } catch (err) {
      setError(err.response?.data?.message || "User not found");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`max-w-5xl mx-auto p-4 flex flex-col gap-6 ${result ? "h-[calc(100vh-40px)]" : "h-auto"}`}>
      
      {/* SEARCH SECTION */}
      <div className="bg-white rounded-3xl shadow-xl border border-indigo-200 p-6 flex-shrink-0">
        <h2 className="text-sm font-black text-indigo-800 uppercase tracking-[0.2em] mb-4 ml-1">
          User Directory Search
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
          
          {/* ROLE */}
          <div className="md:col-span-3">
            <select
              disabled={loggedInRole === "HOD"}
              value={role}
              onChange={(e) => { setRole(e.target.value); handleClear(); }}
              className="w-full px-4 py-3 bg-indigo-50 border border-indigo-200 rounded-2xl text-indigo-900 font-bold outline-none focus:ring-2 focus:ring-indigo-500 transition appearance-none disabled:opacity-60"
            >
              <option value="">Select Role</option>
              <option value="STUDENT">Student</option>
              <option value="FACULTY">Faculty</option>
              <option value="GUARD">Guard</option>
              {loggedInRole === "SUPER_ADMIN" && <option value="ADMIN">Admin</option>}
            </select>
          </div>

          {/* INPUT */}
          <div className="md:col-span-6 relative group">
            <input
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && getUser()}
              placeholder={`Enter ${role || "User"} ID...`}
              className="w-full px-5 py-3 pr-12 bg-indigo-50 border border-indigo-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 font-mono font-bold transition text-indigo-900"
            />
            {searchId && (
              <button 
                onClick={handleClear}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-indigo-200 rounded-full text-indigo-400 transition"
              >
                <XMarkIcon className="w-5 h-5 stroke-[2.5px]" />
              </button>
            )}
            {error && <p className="absolute -bottom-5 left-2 text-[10px] text-red-600 font-bold uppercase">{error}</p>}
          </div>

          {/* BUTTON */}
          <div className="md:col-span-3">
            <button
              onClick={getUser}
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition disabled:opacity-50 shadow-md active:scale-[0.98]"
            >
              <MagnifyingGlassIcon className="w-4 h-4 stroke-[3px]" />
              {loading ? "FETCHING..." : "SEARCH"}
            </button>
          </div>
        </div>
      </div>

      {/* RESULT */}
      {result && (
        <div className="bg-white rounded-[2.5rem] shadow-2xl border border-indigo-100 overflow-hidden flex flex-col md:flex-row flex-grow min-h-0">
          
          {/* PHOTO */}
          <div className="md:w-1/3 bg-indigo-50 p-8 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-indigo-100 flex-shrink-0">
            <img
              src={
                result.student_face || result.face_id
                  ? `data:image/jpeg;base64,${result.student_face || result.face_id}`
                  : `https://ui-avatars.com/api/?name=${encodeURIComponent(result.name)}&background=4f46e5&color=fff&size=256`
              }
              alt="Profile"
              className="w-40 h-48 sm:w-48 sm:h-56 object-cover rounded-[2rem] shadow-xl border-4 border-white"
            />
            <div className="mt-4 text-center">
              <span className="text-[10px] font-black text-white uppercase tracking-[0.2em] bg-indigo-600 px-3 py-1 rounded-full">
                {role}
              </span>
              <h3 className="text-xl font-black text-indigo-900 mt-3 uppercase tracking-tight">
                {result.name}
              </h3>
            </div>
          </div>

          {/* DETAILS */}
          
          <div className="md:w-2/3 flex flex-col h-full overflow-hidden">
            <div className="p-4 bg-indigo-600 border-b border-indigo-400 px-8 flex-shrink-0">
              <h3 className="text-xl font-bold text-black-900 font uppercase tracking-tight">
                {result.name}
              </h3>
              <p className="text-xs font-bold text-indigo-100 font-mono italic">
                {result._id || result.id}
              </p>
            </div>
            
            <div className="overflow-y-auto p-6 space-y-4 flex-grow">
              <div className="border border-indigo-100 rounded-2xl overflow-hidden shadow-sm bg-white">
                <Row label="Full Name" value={result.name} />
                <Row label="College" value={result.college} />

                {role === "STUDENT" && (
                  <>
                    <Row label="Year" value={result.year} />
                    <Row label="Branch" value={result.course} />
                    <Row label="Section" value={result.section} />
                    <Row label="Phone" value={result.phone} />
                    <Row label="Created By" value={result.created_by} />
                  </>
                )}

                {(role === "FACULTY" || role === "GUARD" || role === "ADMIN") && (
                  <>
                    <Row label="Phone" value={result.phone} />
                    {result.department && <Row label="Department" value={result.department} />}
                    {result.gate_no && <Row label="Gate No" value={result.gate_no} />}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}