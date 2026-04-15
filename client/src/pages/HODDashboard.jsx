// import { useEffect, useState } from "react";
// import Navbar from "../components/Navbar";
// import GetUser from "../components/GetUser";
// import RequestsTable from "../components/RequestsTable";
// import ManageMentorAssignments from "../components/ManageMentorAssignments";
// import CustomViewRequestsButton from "../components/CustomViewRequestsButton";
// import api from "../services/api";

// export default function HODDashboard() {
//   const userId = localStorage.getItem("userId");

//   const [hod, setHod] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [showGetUser, setShowGetUser] = useState(false);
//   const [showMentorMgmt, setShowMentorMgmt] = useState(false);

//   /* ================= FETCH HOD ================= */
//   useEffect(() => {
//     const fetchHod = async () => {
//       if (!userId) {
//         setLoading(false);
//         return;
//       }
//       try {
//         const res = await api.get(`/faculty/${userId}`);
//         setHod(res.data?.data || null);
//       } catch (err) {
//         console.error("HOD fetch error:", err.response?.data || err.message);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchHod();
//   }, [userId]);

//   const deptLabel = hod?.courses?.join(", ") || "Loading...";


//   return (
//     <div className="min-h-screen bg-slate-50 dark:bg-gray-900">
//       <Navbar basePath="/hod" />

//       <div className="pt-14 px-6">
//         {/* HEADER */}
//         <div className="text-center mb-8">
//           <h2 className="text-3xl font-extrabold text-gray-800 dark:text-white">
//             Welcome!
//           </h2>
//           <p className="text-sm text-gray-500 dark:text-gray-300">
//             {loading
//               ? "Loading..."
//               : `HOD of ${deptLabel}${hod?.college ? ` @ ${hod.college}` : ""}`}
//           </p>
//         </div>

//         {/* GET USER BUTTON */}
//         <div className="flex justify-center gap-4 mb-8">
//           <button
//             onClick={() => setShowGetUser((v) => !v)}
//             className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border px-12 py-6 hover:shadow-2xl transition"
//           >
//             <div className="text-center">
//               <div className="text-blue-600 mb-2">
//                 <svg
//                   className="h-10 w-10 mx-auto"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M15 11a3 3 0 11-6 0 3 3 0 016 0zM5.121 17.804A13.937 13.937 0 0112 15c2.5 0 4.847.66 6.879 1.804"
//                   />
//                 </svg>
//               </div>
//               <h3 className="text-lg font-bold text-gray-800 dark:text-white">
//                 Get User Details
//               </h3>
//             </div>
//           </button>

//           <button
//             onClick={() => setShowMentorMgmt((v) => !v)}
//             className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border px-12 py-6 hover:shadow-2xl transition"
//           >
//             <div className="text-center">
//               <div className="text-indigo-600 mb-2">
//                 <svg
//                   className="h-10 w-10 mx-auto"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
//                   />
//                 </svg>
//               </div>
//               <h3 className="text-lg font-bold text-gray-800 dark:text-white">
//                 Manage Mentors
//               </h3>
//             </div>
//           </button>
//         </div>

//         {/* GET USER */}
//         {showGetUser && (
//           <div className="mb-12">
//             <GetUser />
//           </div>
//         )}

//         {/* MENTOR MANAGEMENT */}
//         {showMentorMgmt && (
//           <div className="mb-12">
//             <ManageMentorAssignments onClose={() => setShowMentorMgmt(false)}/>
//           </div>
//         )}

//         {/* Custom View Requests (filter modal) */}
//         <div className="flex justify-end mb-4">
//           <CustomViewRequestsButton role="HOD" />
//         </div>

//         {/* ✅ REQUESTS TABLE (REUSED COMPONENT) */}
//         <RequestsTable
//           title="Pending Leave Requests"
//           url={`/request/hod/pending/${userId}`}
//           mode="HOD"
//           hodInfo={{
//             id: userId,
//             name: hod?.name,
//           }}
//         />
//       </div>
//     </div>
//   );
// }

// import { useEffect, useState, useRef } from "react";
// import Navbar from "../components/Navbar";
// import GetUser from "../components/GetUser";
// import RequestsTable from "../components/RequestsTable";
// import ManageMentorAssignments from "../components/ManageMentorAssignments";
// import CustomViewRequestsButton from "../components/CustomViewRequestsButton";
// import api from "../services/api";

// const IconWrapper = ({ children, colorClass }) => (
//   <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm ${colorClass}`}>
//     {children}
//   </div>
// );

// export default function HODDashboard() {
//   const userId = localStorage.getItem("userId");
//   const tableRef = useRef(null);

//   const [hod, setHod] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [showGetUser, setShowGetUser] = useState(false);
//   const [showMentorMgmt, setShowMentorMgmt] = useState(false);
//   const [showTable, setShowTable] = useState(false);

//   /* ================= FETCH HOD (UNCHANGED BACKEND LOGIC) ================= */
//   useEffect(() => {
//     const fetchHod = async () => {
//       if (!userId) {
//         setLoading(false);
//         return;
//       }

//       try {
//         const res = await api.get(`/faculty/${userId}`);
//         setHod(res.data?.data || null);
//       } catch (err) {
//         console.error("HOD fetch error:", err.response?.data || err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchHod();
//   }, [userId]);

//   const deptLabel = hod?.courses?.join(", ") || "Loading...";

//   const handleRequests = () => {
//     setShowTable(true);
//     setTimeout(() => {
//       tableRef.current?.scrollIntoView({ behavior: "smooth" });
//     }, 100);
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 dark:bg-gray-900">
//       <Navbar basePath="/hod" />

//       <div className="pt-20 px-4 sm:px-6 max-w-7xl mx-auto pb-20">

//         {/* HEADER */}
//         <div className="mb-12">
//           <h2 className="text-4xl font-black text-gray-800 dark:text-white tracking-tight">
//             Dashboard
//           </h2>

//           <p className="text-lg text-gray-500 dark:text-gray-400 mt-2 font-medium">
//             {loading
//               ? "Loading..."
//               : `HOD of ${deptLabel}${hod?.college ? ` @ ${hod.college}` : ""}`}
//           </p>
//         </div>

//         {/* ================= DASHBOARD CARDS ================= */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          
//           {/* VIEW REQUESTS */}
//           <button
//             onClick={handleRequests}
//             className="group flex flex-col items-center bg-white dark:bg-gray-800 rounded-[2rem] p-10 shadow-xl border border-transparent hover:border-emerald-500 transition-all duration-300 transform hover:-translate-y-2"
//           >
//             <IconWrapper colorClass="bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600">
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
//               </svg>
//             </IconWrapper>

//             <h3 className="text-xl font-bold text-gray-800 dark:text-white">
//               Pending Requests
//             </h3>
//           </button>

          

//           {/* ASSIGN MENTORS */}
//           <button
//             onClick={() => setShowMentorMgmt(true)}
//             className="group flex flex-col items-center bg-white dark:bg-gray-800 rounded-[2rem] p-10 shadow-xl border border-transparent hover:border-indigo-500 transition-all duration-300 transform hover:-translate-y-2"
//           >
//             <IconWrapper colorClass="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600">
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
//               </svg>
//             </IconWrapper>

//             <h3 className="text-xl font-bold text-gray-800 dark:text-white">
//               Assign Mentors
//             </h3>
//           </button>
//           {/* STUDENT DETAILS */}
//           <button
//             onClick={() => setShowGetUser(true)}
//             className="group flex flex-col items-center bg-white dark:bg-gray-800 rounded-[2rem] p-10 shadow-xl border border-transparent hover:border-blue-500 transition-all duration-300 transform hover:-translate-y-2"
//           >
//             <IconWrapper colorClass="bg-blue-50 dark:bg-blue-900/30 text-blue-600">
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
//               </svg>
//             </IconWrapper>

//             <h3 className="text-xl font-bold text-gray-800 dark:text-white">
//               Student Details
//             </h3>
//           </button>


//           {/* CUSTOM VIEW */}
//           <CustomViewRequestsButton role="HOD" />
//         </div>

//         {/* ================= MODALS ================= */}

//         {showGetUser && (
//           <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
//             <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-4xl p-8 relative">
//               <button
//                 onClick={() => setShowGetUser(false)}
//                 className="absolute top-6 right-6 text-gray-400 text-2xl"
//               >
//                 ✕
//               </button>

//               <GetUser />
//             </div>
//           </div>
//         )}

//         {showMentorMgmt && (
//           <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
//             <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-5xl p-8 relative">
//               <ManageMentorAssignments onClose={() => setShowMentorMgmt(false)} />
//             </div>
//           </div>
//         )}

//         {/* ================= REQUESTS TABLE ================= */}

//         {showTable && (
//           <div ref={tableRef} className="mt-12 animate-in slide-in-from-bottom-10 duration-500">
//             <div className="flex items-center justify-between mb-8">
//               <h4 className="text-3xl font-bold text-gray-800 dark:text-white">
//                 Pending Leave Requests
//               </h4>

//               <button
//                 onClick={() => setShowTable(false)}
//                 className="text-blue-600 font-semibold"
//               >
//                 X
//               </button>
//             </div>

//             <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-xl border dark:border-gray-700">
//               <RequestsTable
//                 title=""
//                 url={`/request/hod/pending/${userId}`}
//                 mode="HOD"
//                 hodInfo={{
//                   id: userId,
//                   name: hod?.name,
//                 }}
//               />
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// import { useEffect, useState } from "react";
// import Navbar from "../components/Navbar";
// import GetUser from "../components/GetUser";
// import RequestsTable from "../components/RequestsTable";
// import ManageMentorAssignments from "../components/ManageMentorAssignments";
// import CustomViewRequestsButton from "../components/CustomViewRequestsButton";
// import api from "../services/api";

// export default function HODDashboard() {
//   const userId = localStorage.getItem("userId");

//   const [hod, setHod] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [showGetUser, setShowGetUser] = useState(false);
//   const [showMentorMgmt, setShowMentorMgmt] = useState(false);

//   /* ================= FETCH HOD ================= */
//   useEffect(() => {
//     const fetchHod = async () => {
//       if (!userId) {
//         setLoading(false);
//         return;
//       }
//       try {
//         const res = await api.get(`/faculty/${userId}`);
//         setHod(res.data?.data || null);
//       } catch (err) {
//         console.error("HOD fetch error:", err.response?.data || err.message);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchHod();
//   }, [userId]);

//   const deptLabel = hod?.courses?.join(", ") || "Loading...";


//   return (
//     <div className="min-h-screen bg-slate-50 dark:bg-gray-900">
//       <Navbar basePath="/hod" />

//       <div className="pt-14 px-6">
//         {/* HEADER */}
//         <div className="text-center mb-8">
//           <h2 className="text-3xl font-extrabold text-gray-800 dark:text-white">
//             Welcome!
//           </h2>
//           <p className="text-sm text-gray-500 dark:text-gray-300">
//             {loading
//               ? "Loading..."
//               : `HOD of ${deptLabel}${hod?.college ? ` @ ${hod.college}` : ""}`}
//           </p>
//         </div>

//         {/* GET USER BUTTON */}
//         <div className="flex justify-center gap-4 mb-8">
//           <button
//             onClick={() => setShowGetUser((v) => !v)}
//             className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border px-12 py-6 hover:shadow-2xl transition"
//           >
//             <div className="text-center">
//               <div className="text-blue-600 mb-2">
//                 <svg
//                   className="h-10 w-10 mx-auto"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M15 11a3 3 0 11-6 0 3 3 0 016 0zM5.121 17.804A13.937 13.937 0 0112 15c2.5 0 4.847.66 6.879 1.804"
//                   />
//                 </svg>
//               </div>
//               <h3 className="text-lg font-bold text-gray-800 dark:text-white">
//                 Get User Details
//               </h3>
//             </div>
//           </button>

//           <button
//             onClick={() => setShowMentorMgmt((v) => !v)}
//             className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border px-12 py-6 hover:shadow-2xl transition"
//           >
//             <div className="text-center">
//               <div className="text-indigo-600 mb-2">
//                 <svg
//                   className="h-10 w-10 mx-auto"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
//                   />
//                 </svg>
//               </div>
//               <h3 className="text-lg font-bold text-gray-800 dark:text-white">
//                 Manage Mentors
//               </h3>
//             </div>
//           </button>
//         </div>

//         {/* GET USER */}
//         {showGetUser && (
//           <div className="mb-12">
//             <GetUser />
//           </div>
//         )}

//         {/* MENTOR MANAGEMENT */}
//         {showMentorMgmt && (
//           <div className="mb-12">
//             <ManageMentorAssignments onClose={() => setShowMentorMgmt(false)}/>
//           </div>
//         )}

//         {/* Custom View Requests (filter modal) */}
//         <div className="flex justify-end mb-4">
//           <CustomViewRequestsButton role="HOD" />
//         </div>

//         {/* ✅ REQUESTS TABLE (REUSED COMPONENT) */}
//         <RequestsTable
//           title="Pending Leave Requests"
//           url={`/request/hod/pending/${userId}`}
//           mode="HOD"
//           hodInfo={{
//             id: userId,
//             name: hod?.name,
//           }}
//         />
//       </div>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import GetUser from "../components/GetUser";
import RequestsTable from "../components/RequestsTable";
import ManageMentorAssignments from "../components/ManageMentorAssignments";
import CustomViewRequestsButton from "../components/CustomViewRequestsButton";
import api from "../services/api";

const IconWrapper = ({ children, colorClass }) => (
  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm ${colorClass}`}>
    {children}
  </div>
);

export default function HODDashboard() {
  const userId = localStorage.getItem("userId");

  const [hod, setHod] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showGetUser, setShowGetUser] = useState(false);
  const [showMentorMgmt, setShowMentorMgmt] = useState(false);

  useEffect(() => {
    const fetchHod = async () => {
      if (!userId) {
        setLoading(false);
        return;
      }

      try {
        const res = await api.get(`/faculty/${userId}`);
        setHod(res.data?.data || null);
      } catch (err) {
        console.error("HOD fetch error:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHod();
  }, [userId]);

  const deptLabel = hod?.courses?.join(", ") || "Loading...";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900">
      <Navbar basePath="/hod" />

      <div className="pt-20 px-4 sm:px-6 max-w-7xl mx-auto pb-20">

        {/* HEADER */}
        <div className="mb-12">
          <h2 className="text-4xl font-black text-gray-800 dark:text-white tracking-tight">
            Dashboard
          </h2>

          <p className="text-lg text-gray-500 dark:text-gray-400 mt-2 font-medium">
            {loading
              ? "Loading..."
              : `HOD of ${deptLabel}${hod?.college ? ` @ ${hod.college}` : ""}`}
          </p>
        </div>

        {/* ================= REQUEST TABLE (DIRECTLY SHOWN) ================= */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl pt-6 px-6 pb-3 shadow-xl border dark:border-gray-700">
          
          <h4 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
            Pending Leave Requests
          </h4>

          <RequestsTable
            title=""
            url={`/request/hod/pending/${userId}`}
            mode="HOD"
            hodInfo={{
              id: userId,
              name: hod?.name,
            }}
          />
        </div>

        {/* ================= ACTION CARDS BELOW TABLE ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">

          {/* ASSIGN MENTORS */}
          <button
            onClick={() => setShowMentorMgmt(true)}
            className="group flex flex-col items-center bg-white dark:bg-gray-800 rounded-[2rem] p-10 shadow-xl hover:border-indigo-500 border transition-all duration-300 transform hover:-translate-y-2"
          >
             <IconWrapper colorClass="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
               </svg>
             </IconWrapper>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">
              Assign Mentors
            </h3>
          </button>

          {/* STUDENT DETAILS */}
          <button
            onClick={() => setShowGetUser(true)}
            className="group flex flex-col items-center bg-white dark:bg-gray-800 rounded-[2rem] p-10 shadow-xl hover:border-blue-500 border transition-all duration-300 transform hover:-translate-y-2"
          >
            <IconWrapper colorClass="bg-blue-50 dark:bg-blue-900/30 text-blue-600">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
               </svg>
             </IconWrapper>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">
              Student Details
            </h3>
          </button>

          {/* CUSTOM VIEW */}
          <CustomViewRequestsButton role="HOD" />

        </div>

        {/* ================= MODALS ================= */}

        {showGetUser && (
          <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-4xl p-8 relative">
              <button
                onClick={() => setShowGetUser(false)}
                className="absolute top-6 right-6 text-gray-400 text-2xl"
              >
                ✕
              </button>
              <GetUser />
            </div>
          </div>
        )}

        {showMentorMgmt && (
          <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-5xl p-8 relative">
              <ManageMentorAssignments onClose={() => setShowMentorMgmt(false)} />
            </div>
          </div>
        )}

      </div>
    </div>
  );
}