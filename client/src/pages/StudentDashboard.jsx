

// import React, { useState, useEffect, lazy, Suspense } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../services/api";

// export default function StudentDashboard() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [requests, setRequests] = useState([]);
//   const [openProfile, setOpenProfile] = useState(false);
//   const [loading, setLoading] = useState(true);

//   // Lazy load Profile component
//   const Profile = lazy(() => import("./Profile"));

//   const userId = localStorage.getItem("userId");

//   useEffect(() => {
//     fetchInitialData();
//     // eslint-disable-next-line
//   }, []);

//   const fetchInitialData = async () => {
//     try {
//       // 1. Fetch Student Profile to get real name and face status
//       const profileRes = await api.get(`/student/${userId}`);
//       const studentData = profileRes.data.data;
//       setUser(studentData);

//       // 2. Fetch today's requests
//       const requestsRes = await api.get(`/request/student/today/${userId}`);
//       setRequests(requestsRes.data.data || []);
//     } catch (err) {
//       console.error("Dashboard Load Error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSendRequest = async () => {
//     if (!user?.face_id) {
//       alert("You must register your face before sending a Gate Pass request.");
//       navigate("/student/register-face");
//       return;
//     }

//     const reason = prompt("Enter reason for Gate Pass:");
//     if (!reason) return;

//     try {
//       const payload = {
//         student_id: user.id || userId,
//         reason,
//       };

//       await api.post("/request/create", payload);
//       alert("Request sent successfully!");
//       fetchInitialData();
//     } catch (err) {
//       alert("Failed to send request.");
//     }
//   };

//   if (loading) return <div className="p-10 text-center font-bold">Loading Dashboard...</div>;

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
//       {/* HEADER */}
//       <header className="bg-indigo-900 text-white px-8 py-4 flex justify-between items-center shadow-lg">
//         <h1 className="text-2xl font-black tracking-tighter uppercase">FaceSure</h1>
        
//         <div className="relative">
//           <button 
//             onClick={() => setOpenProfile(!openProfile)} 
//             className="flex items-center gap-4 bg-white/10 p-1 pr-4 rounded-full hover:bg-white/20 transition"
//           >
//             <img 
//               src={user?.student_face ? `data:image/jpeg;base64,${user.student_face}` : `https://ui-avatars.com/api/?name=${user?.name ? encodeURIComponent(user.name) : 'Student'}&background=random`} 
//               alt="profile" 
//               className="w-10 h-10 rounded-full border-2 border-indigo-400 object-cover" 
//               onError={e => {
//                 e.target.onerror = null;
//                 e.target.src = `https://ui-avatars.com/api/?name=${user?.name ? encodeURIComponent(user.name) : 'Student'}&background=random`;
//               }}
//             />
//             <span className="text-sm font-bold uppercase">{user?.name || "Student"}</span>
//           </button>

//           <Suspense fallback={<div className="absolute right-0 mt-3 w-56 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl z-50 border dark:border-gray-700 overflow-hidden p-4">Loading profile...</div>}>
//             {openProfile && (
//               <Profile user={user} onClose={() => setOpenProfile(false)} />
//             )}
//           </Suspense>
//         </div>
//       </header>

//       <main className="max-w-6xl mx-auto p-6 sm:p-10">
//         {/* WELCOME SECTION */}
//         <div className="mb-10">
//           <h2 className="text-3xl font-black text-gray-800 dark:text-white uppercase tracking-tight">
//             Welcome back, <span className="text-indigo-600">{user?.name?.split(' ')[0]}</span>!
//           </h2>
//           <p className="text-gray-500 mt-1">Manage your gate passes and account profile.</p>
//         </div>

//         {/* ACTION CARDS */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
//           {/* Card 1: New Request */}
//           <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border dark:border-gray-700 hover:shadow-md transition">
//             <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6">
//               <span className="text-2xl">🚀</span>
//             </div>
//             <h3 className="text-xl font-black text-gray-800 dark:text-white uppercase mb-2">Gate Pass</h3>
//             <p className="text-gray-500 text-sm mb-6">Need to leave the campus? Submit a request to your HOD for approval.</p>
//             <button 
//               onClick={handleSendRequest}
//               className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 shadow-indigo-200 shadow-lg transition active:scale-95"
//             >
//               Request Pass
//             </button>
//           </div>

//           {/* Card 2: History */}
//           <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border dark:border-gray-700 hover:shadow-md transition">
//             <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
//               <span className="text-2xl">📋</span>
//             </div>
//             <h3 className="text-xl font-black text-gray-800 dark:text-white uppercase mb-2">Pass History</h3>
//             <p className="text-gray-500 text-sm mb-6">View all your previous requests and their current approval status.</p>
//             <button 
//               onClick={() => navigate("/student/history")}
//               className="w-full py-4 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white rounded-2xl font-bold hover:bg-gray-200 transition"
//             >
//               View History
//             </button>
//           </div>
//         </div>

//         {/* RECENT REQUESTS TABLE */}
//         <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border dark:border-gray-700 overflow-hidden">
//           <div className="px-8 py-6 border-b dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 flex justify-between items-center">
//             <h3 className="font-black text-gray-700 dark:text-gray-300 uppercase tracking-widest text-xs">Today's Activity</h3>
//             {user && !user.face_id && (
//               <span className="bg-red-100 text-red-600 text-[10px] font-bold px-3 py-1 rounded-full animate-pulse">
//                 FACE NOT REGISTERED
//               </span>
//             )}
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full text-left border-collapse">
//               <thead>
//                 <tr className="text-gray-400 text-[10px] uppercase font-bold tracking-widest border-b dark:border-gray-700">
//                   <th className="px-8 py-4">Reason</th>
//                   <th className="px-8 py-4">Time</th>
//                   <th className="px-8 py-4">Status</th>
//                   <th className="px-8 py-4 text-right">Control</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y dark:divide-gray-700">
//                 {requests.length > 0 ? requests.map((r) => (
//                   <tr key={r.request_id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition">
//                     <td className="px-8 py-5 text-sm font-semibold text-gray-700 dark:text-gray-200">{r.reason}</td>
//                     <td className="px-8 py-5 text-sm text-gray-500">{new Date(r.request_time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
//                     <td className="px-8 py-5">
//                       <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
//                         r.status === "PENDING" ? "bg-yellow-100 text-yellow-700" : 
//                         r.status === "APPROVED" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
//                       }`}>
//                         {r.status}
//                       </span>
//                     </td>
//                     <td className="px-8 py-5 text-right">
//                       {r.status === "PENDING" && (
//                         <button className="text-red-500 hover:text-red-700 text-xs font-bold uppercase">Cancel</button>
//                       )}
//                     </td>
//                   </tr>
//                 )) : (
//                   <tr>
//                     <td colSpan="4" className="text-center py-20 text-gray-400 italic text-sm">No activity recorded for today</td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }


import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { XMarkIcon, CheckCircleIcon, ExclamationCircleIcon } from "@heroicons/react/24/outline";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [requests, setRequests] = useState([]);
  const [openProfile, setOpenProfile] = useState(false);
  const [loading, setLoading] = useState(true);

  // New UI States
  const [showModal, setShowModal] = useState(false);
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ show: false, success: false, msg: "" });

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      const profileRes = await api.get(`/student/${userId}`);
      setUser(profileRes.data.data);
      const requestsRes = await api.get(`/request/student/today/${userId}`);
      setRequests(requestsRes.data.data || []);
    } catch (err) {
      console.error("Dashboard Load Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSendRequest = async (e) => {
    e.preventDefault();
    if (!user?.face_id) {
      setFeedback({ show: true, success: false, msg: "Face registration required!" });
      setTimeout(() => navigate("/student/register-face"), 2000);
      return;
    }

    setSubmitting(true);
    try {
      await api.post("/request/create", { student_id: user.id || userId, reason });
      setFeedback({ show: true, success: true, msg: "Gate Pass request sent successfully!" });
      setReason("");
      setShowModal(false);
      fetchInitialData();
    } catch (err) {
      setFeedback({ show: true, success: false, msg: "Failed to send request. Try again." });
    } finally {
      setSubmitting(false);
      // Auto-hide feedback after 4 seconds
      setTimeout(() => setFeedback({ ...feedback, show: false }), 4000);
    }
  };

  if (loading) return <div className="p-10 text-center font-bold dark:text-white">Loading Dashboard...</div>;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors relative overflow-x-hidden">
      
      {/* FLOATING FEEDBACK TOAST */}
      {feedback.show && (
        <div className={`fixed top-24 right-6 z-[60] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl border animate-bounce-in ${
          feedback.success ? "bg-green-50 border-green-200 text-green-800" : "bg-red-50 border-red-200 text-red-800"
        }`}>
          {feedback.success ? <CheckCircleIcon className="w-6 h-6 text-green-500" /> : <ExclamationCircleIcon className="w-6 h-6 text-red-500" />}
          <span className="font-bold text-sm">{feedback.msg}</span>
        </div>
      )}

      {/* HEADER (Navbar) */}
      <header className="bg-indigo-900 text-white px-8 py-4 flex justify-between items-center shadow-lg sticky top-0 z-50">
        <h1 className="text-2xl font-black tracking-tighter uppercase">FaceSure</h1>
        <div className="relative">
          <button onClick={() => setOpenProfile(!openProfile)} className="flex items-center gap-4 bg-white/10 p-1 pr-4 rounded-full hover:bg-white/20 transition">
            <img
              src={user?.student_face?.length > 50 ? `data:image/jpeg;base64,${user.student_face}` : `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || "Student")}&background=random`}
              alt="profile" className="w-10 h-10 rounded-full border-2 border-indigo-400 object-cover"
            />
            <span className="text-sm font-bold uppercase">{user?.name || "Student"}</span>
          </button>
          {openProfile && (
            <div className="absolute right-0 mt-3 w-56 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl z-50 border dark:border-gray-700 overflow-hidden">
              <div className="p-4 border-b dark:border-gray-700 text-gray-800 dark:text-white">
                <p className="text-xs text-gray-500 uppercase font-bold">Logged in as</p>
                <p className="text-sm font-black text-indigo-600 truncate">{userId}</p>
              </div>
              <button onClick={() => navigate("/student/profile")} className="block w-full text-left px-5 py-3 text-gray-800 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 text-sm font-semibold">My Profile</button>
              <button onClick={() => { localStorage.clear(); navigate("/login"); }} className="block w-full text-left px-5 py-3 hover:bg-red-50 text-red-600 text-sm font-bold">Logout</button>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 sm:p-10">
        {/* WELCOME SECTION */}
        <div className="mb-10">
          <h2 className="text-3xl font-black text-gray-800 dark:text-white uppercase tracking-tight">
            Welcome back, <span className="text-indigo-600">{user?.name?.split(' ')[0]}</span>!
          </h2>
          <p className="text-gray-500 mt-1">Manage your gate passes and account profile.</p>
        </div>

        {/* ACTION CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border dark:border-gray-700 hover:shadow-md transition">
            <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6 text-2xl">🚀</div>
            <h3 className="text-xl font-black text-gray-800 dark:text-white uppercase mb-2">Gate Pass</h3>
            <p className="text-gray-500 text-sm mb-6">Need to leave the campus? Submit a request to your HOD for approval.</p>
            <button 
              onClick={() => setShowModal(true)}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 shadow-indigo-200 shadow-lg transition active:scale-95"
            >
              Request Pass
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border dark:border-gray-700 hover:shadow-md transition">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mb-6 text-2xl">📋</div>
            <h3 className="text-xl font-black text-gray-800 dark:text-white uppercase mb-2">Pass History</h3>
            <p className="text-gray-500 text-sm mb-6">View all your previous requests and their current approval status.</p>
            <button onClick={() => navigate("/student/history")} className="w-full py-4 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white rounded-2xl font-bold hover:bg-gray-200 transition">View History</button>
          </div>
        </div>

        {/* RECENT TABLE */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border dark:border-gray-700 overflow-hidden">
          <div className="px-8 py-6 border-b dark:border-gray-700 flex justify-between items-center">
            <h3 className="font-black text-gray-700 dark:text-gray-300 uppercase tracking-widest text-xs">Today's Activity</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-gray-400 text-[10px] uppercase font-bold tracking-widest border-b dark:border-gray-700">
                  <th className="px-8 py-4">Reason</th>
                  <th className="px-8 py-4">Time</th>
                  <th className="px-8 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-gray-700">
                {requests.length > 0 ? requests.map((r) => (
                  <tr key={r.request_id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition">
                    <td className="px-8 py-5 text-sm font-semibold text-gray-700 dark:text-gray-200">{r.reason}</td>
                    <td className="px-8 py-5 text-sm text-gray-500">{new Date(r.request_time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                        r.status === "PENDING" ? "bg-yellow-100 text-yellow-700" : 
                        r.status === "APPROVED" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                      }`}>{r.status}</span>
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan="3" className="text-center py-20 text-gray-400 italic text-sm">No activity recorded for today</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* NEW REQUEST MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-indigo-950/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-[2.5rem] shadow-2xl border border-white/20 overflow-hidden animate-zoom-in">
            <div className="px-8 py-6 bg-indigo-900 text-white flex justify-between items-center">
              <h3 className="text-xl font-black uppercase tracking-tight">New Gate Pass</h3>
              <button onClick={() => setShowModal(false)} className="hover:rotate-90 transition-transform p-1">
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleSendRequest} className="p-8">
              <label className="block text-xs font-black uppercase text-gray-400 tracking-widest mb-3">Reason for Leaving</label>
              <textarea 
                required
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full h-32 p-4 bg-gray-50 dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-700 rounded-2xl text-gray-800 dark:text-white font-semibold focus:border-indigo-500 outline-none transition-all resize-none mb-6"
              />
              <div className="flex gap-4">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-4 text-gray-400 font-bold hover:text-gray-600 transition"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={submitting}
                  className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-wider hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition disabled:opacity-50"
                >
                  {submitting ? "Sending..." : "Submit Request"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}