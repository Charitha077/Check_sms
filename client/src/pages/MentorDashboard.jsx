// import { useEffect, useState } from "react";
// import Navbar from "../components/Navbar";
// import RequestsTable from "../components/RequestsTable";
// import CustomViewRequestsButton from "../components/CustomViewRequestsButton";
// import api from "../services/api";

// export default function MentorDashboard() {
//   const userId = localStorage.getItem("userId");

//   const [mentor, setMentor] = useState(null);
//   const [loading, setLoading] = useState(true);

//   /* ================= FETCH MENTOR ================= */
//   useEffect(() => {
//     const fetchMentor = async () => {
//       if (!userId) {
//         setLoading(false);
//         return;
//       }
//       try {
//         const res = await api.get(`/faculty/${userId}`);
//         setMentor(res.data?.data || null);
//       } catch (err) {
//         console.error("Mentor fetch error:", err.response?.data || err.message);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchMentor();
//   }, [userId]);

//   return (
//     <div className="min-h-screen bg-slate-50 dark:bg-gray-900">
//       <Navbar basePath="/mentor" />

//       <div className="pt-14 px-6">
//         {/* HEADER */}
//         <div className="text-center mb-8">
//           <h2 className="text-3xl font-extrabold text-gray-800 dark:text-white">
//             Welcome!
//           </h2>
//           <p className="text-sm text-gray-500 dark:text-gray-300">
//             {loading ? "Loading..." : `Mentor${mentor?.name ? ` - ${mentor.name}` : ""}`}
//           </p>
//         </div>

//         {/* Custom View Requests (filter modal) */}
//         <div className="flex justify-end mb-4">
//           <CustomViewRequestsButton role="MENTOR" />
//         </div>

//         {/* ✅ REQUESTS TABLE (REUSED COMPONENT) */}
//         <RequestsTable
//           title="Today's Pending Student Requests"
//           url={`/request/mentor/today/${userId}`}
//           mode="MENTOR"
//           mentorInfo={{
//             id: userId,
//             name: mentor?.name,
//           }}
//         />
//       </div>
//     </div>
//   );
// }

// import { useEffect, useState, useRef } from "react";
// import Navbar from "../components/Navbar";
// import RequestsTable from "../components/RequestsTable";
// import CustomViewRequestsButton from "../components/CustomViewRequestsButton";
// import api from "../services/api";

// /* ================= ICON WRAPPER ================= */
// const IconWrapper = ({ children, colorClass }) => (
//   <div
//     className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm ${colorClass}`}
//   >
//     {children}
//   </div>
// );

// export default function MentorDashboard() {
//   const userId = localStorage.getItem("userId");
//   const tableRef = useRef(null);

//   const [mentor, setMentor] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [showTable, setShowTable] = useState(false);

//   /* ================= FETCH MENTOR (BACKEND LOGIC UNCHANGED) ================= */
//   useEffect(() => {
//     const fetchMentor = async () => {
//       if (!userId) {
//         setLoading(false);
//         return;
//       }

//       try {
//         const res = await api.get(`/faculty/${userId}`);
//         setMentor(res.data?.data || null);
//       } catch (err) {
//         console.error("Mentor fetch error:", err.response?.data || err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchMentor();
//   }, [userId]);

//   /* ================= HANDLER ================= */
//   const handleTodayRequests = () => {
//     setShowTable(true);

//     setTimeout(() => {
//       tableRef.current?.scrollIntoView({ behavior: "smooth" });
//     }, 100);
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 dark:bg-gray-900">
//       <Navbar basePath="/mentor" />

//       <div className="pt-20 px-4 sm:px-6 max-w-7xl mx-auto pb-20">
        
//         {/* ================= HEADER ================= */}
//         <div className="mb-12">
//           <h2 className="text-4xl font-black text-gray-800 dark:text-white tracking-tight">
//             Dashboard
//           </h2>

//           <p className="text-lg text-gray-500 dark:text-gray-400 mt-2 font-medium">
//             {loading
//               ? "Loading..."
//               : `Welcome, Mentor ${mentor?.name ? mentor.name : ""}`}
//           </p>
//         </div>

//         {/* ================= DASHBOARD CARDS ================= */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          
//           {/* TODAY REQUEST CARD */}
//           <button
//             onClick={handleTodayRequests}
//             className="group flex flex-col items-center bg-white dark:bg-gray-800 rounded-[2rem] p-10 shadow-xl border border-transparent hover:border-emerald-500 transition-all duration-300 transform hover:-translate-y-2"
//           >
//             <IconWrapper colorClass="bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-8 w-8"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
//                 />
//               </svg>
//             </IconWrapper>

//             <h3 className="text-xl font-bold text-gray-800 dark:text-white">
//               Today's Requests
//             </h3>

//             <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
//               View pending approvals for today
//             </p>
//           </button>

//           {/* CUSTOM VIEW BUTTON */}
//           <CustomViewRequestsButton role="MENTOR" />
//         </div>

//         {/* ================= REQUEST TABLE ================= */}
//         {showTable && (
//           <div
//             ref={tableRef}
//             className="mt-12 animate-in slide-in-from-bottom-10 duration-500"
//           >
//             <div className="flex items-center justify-between mb-8">
//               <h4 className="text-3xl font-bold text-gray-800 dark:text-white">
//                 Today's Pending Requests
//               </h4>

//               <button
//                 onClick={() => setShowTable(false)}
//                 className="text-gray-400 hover:text-red-500 transition-colors font-bold text-xl"
//               >
//                 ✕
//               </button>
//             </div>

//             <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-xl border dark:border-gray-700">
//               <RequestsTable
//                 title=""
//                 url={`/request/mentor/today/${userId}`}
//                 mode="MENTOR"
//                 mentorInfo={{
//                   id: userId,
//                   name: mentor?.name,
//                 }}
//               />
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import RequestsTable from "../components/RequestsTable";
import CustomViewRequestsButton from "../components/CustomViewRequestsButton";
import api from "../services/api";

export default function MentorDashboard() {
  const userId = localStorage.getItem("userId");

  const [mentor, setMentor] = useState(null);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH MENTOR ================= */
  useEffect(() => {
    const fetchMentor = async () => {
      if (!userId) {
        setLoading(false);
        return;
      }

      try {
        const res = await api.get(`/faculty/${userId}`);
        setMentor(res.data?.data || null);
      } catch (err) {
        console.error("Mentor fetch error:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMentor();
  }, [userId]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900">
      <Navbar basePath="/mentor" />

      <div className="pt-20 px-4 sm:px-6 max-w-7xl mx-auto pb-20">
        
        {/* ================= HEADER ================= */}
        <div className="mb-12">
          <h2 className="text-4xl font-black text-gray-800 dark:text-white tracking-tight">
            Dashboard
          </h2>

          <p className="text-lg text-gray-500 dark:text-gray-400 mt-2 font-medium">
            {loading
              ? "Loading..."
              : `Welcome, Mentor ${mentor?.name ? mentor.name : ""}`}
          </p>
        </div>

        {/* ================= CUSTOM VIEW BUTTON =================
        <div className="mb-10">
          <CustomViewRequestsButton role="MENTOR" />
        </div> */}

        {/* ================= REQUEST TABLE (DIRECTLY SHOWN) ================= */}
        <div className="mt-6">
          <h4 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
            Today's Pending Requests
          </h4>

          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-xl border dark:border-gray-700">
            <RequestsTable
              title=""
              url={`/request/mentor/today/${userId}`}
              mode="MENTOR"
              mentorInfo={{
                id: userId,
                name: mentor?.name,
              }}
            />
          </div>
        </div>
      </div>
      <div className="mt-4 flex justify-left max-w-7xl mx-auto px-4 sm:px-6">
          <CustomViewRequestsButton role="MENTOR" />
        </div>
    </div>
  );
}