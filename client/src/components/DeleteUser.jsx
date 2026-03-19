// import { useState, useEffect, useRef } from "react";
// import api from "../services/api";

// export default function DeleteUser() {
//   const [role, setRole] = useState("");
//   const [userId, setUserId] = useState("");
//   const [status, setStatus] = useState("");
//   const [success, setSuccess] = useState(false);
  
//   // States for retrieval and inline UI
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [targetName, setTargetName] = useState("");
//   const [loading, setLoading] = useState(false);

//   const alertRef = useRef(null);
//   const loggedInRole = localStorage.getItem("role");

//   /* ================= RESET ON ROLE CHANGE ================= */
//   useEffect(() => {
//     setUserId("");
//     setStatus("");
//     setSuccess(false);
//     setShowConfirm(false);
//     setTargetName("");
//   }, [role]);

//   /* ================= SCROLL HELPER ================= */
//   const scrollAlert = () => {
//     setTimeout(() => {
//       alertRef.current?.scrollIntoView({
//         behavior: "smooth",
//         block: "center",
//       });
//     }, 100);
//   };

//   /* ================= STEP 1: RETRIEVE NAME FROM DB ================= */
//   const initiateDelete = async () => {
//     setStatus("");
//     setSuccess(false);
//     const id = userId.trim();

//     if (!id) {
//       setStatus("Please enter User ID");
//       scrollAlert();
//       return;
//     }

//     // 🔒 ADMIN restrictions
//     if (loggedInRole === "ADMIN" && (role === "ADMIN" || role === "SUPER_ADMIN")) {
//       setStatus("Admins cannot delete Admin or Super Admin");
//       scrollAlert();
//       return;
//     }

//     setLoading(true);
//     try {
//       // Calls your GET endpoint: e.g., /student/2455E1
//       const fetchPath = `/${role.toLowerCase()}/${id}`;
//       const res = await api.get(fetchPath);
      
//       // Standardize data extraction based on typical FastAPI/Express responses
//       const userData = res.data.data || res.data;
      
//       if (userData && (userData.name || userData.username)) {
//         setTargetName(userData.name || userData.username);
//         setShowConfirm(true); // Switch to the YES/NO UI
//       } else {
//         setStatus(`USERID: ${id} FOUND BUT NAME NOT RETRIEVABLE`);
//         scrollAlert();
//       }
//     } catch (err) {
//       // If DB returns 404 or other error
//       setStatus(`USERID: ${id} DOESN'T EXIST`);
//       scrollAlert();
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ================= STEP 2: ACTUAL DELETE FROM DB ================= */
//   const confirmDelete = async () => {
//     try {
//       // Calls your DELETE endpoint: e.g., /student/delete/2455E1
//       await api.delete(`/${role.toLowerCase()}/delete/${userId}`);
      
//       setSuccess(true);
//       setStatus(`${role}: ${targetName.toUpperCase()} DELETED SUCCESSFULLY`);
//       setUserId("");
//       setShowConfirm(false);
//     } catch (err) {
//       setSuccess(false);
//       setStatus(err.response?.data?.message || "DELETE FAILED");
//       setShowConfirm(false);
//     }
//     scrollAlert();
//   };

//   /* ================= UI ================= */
//   return (
//     <div className="max-w-3xl mx-auto">
//       {/* ALERT BOX */}
//       {status && (
//         <div
//           ref={alertRef}
//           className={`mx-auto mb-6 flex items-center gap-3 px-6 py-4 rounded-lg border shadow-md text-base font-semibold max-w-xl justify-center ${
//             success
//               ? "bg-green-100 text-green-800 border-green-400 dark:bg-green-900/40 dark:text-green-200 dark:border-green-500"
//               : "bg-red-100 text-red-800 border-red-400 dark:bg-red-900/40 dark:text-red-200 dark:border-red-500"
//           }`}
//         >
//           <span className="text-xl">{success ? "✓" : "⚠️"}</span>
//           <span>{status}</span>
//         </div>
//       )}

//       {/* MAIN CARD */}
//       <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8">
//         <div className="mb-8 bg-gray-500 rounded-lg py-3 text-center">
//           <h2 className="text-lg font-semibold text-white">Delete User</h2>
//         </div>

//         {!showConfirm ? (
//           /* --- VIEW 1: ID ENTRY --- */
//           <>
//             <div className="mb-6">
//               <label className="block mb-2 font-medium">Role <span className="text-red-500">*</span></label>
//               <select
//                 value={role}
//                 onChange={(e) => setRole(e.target.value)}
//                 className="px-4 py-2 bg-gray-100 rounded text-gray-700 w-full"
//               >
//                 <option value="">Select Role</option>
//                 <option value="STUDENT">Student</option>
//                 <option value="HOD">HOD</option>
//                 <option value="GUARD">Guard</option>
//                 {loggedInRole === "SUPER_ADMIN" && <option value="ADMIN">Admin</option>}
//               </select>
//             </div>

//             <div className="mb-8">
//               <label className="block mb-2 font-medium">User ID <span className="text-red-500">*</span></label>
//               <input
//                 value={userId}
//                 onChange={(e) => setUserId(e.target.value)}
//                 placeholder="Enter User ID"
//                 className="px-4 py-2 bg-gray-100 rounded text-gray-700 w-full"
//               />
//             </div>

//             <div className="flex justify-end">
//               <button
//                 onClick={initiateDelete}
//                 disabled={loading}
//                 className="px-6 py-2 rounded-lg bg-red-700 text-white font-semibold hover:bg-red-800 transition disabled:opacity-50"
//               >
//                 {loading ? "SEARCHING DB..." : "Delete User"}
//               </button>
//             </div>
//           </>
//         ) : (
//           /* --- VIEW 2: INLINE CONFIRMATION --- */
//           <div className="text-center py-6">
//             <p className="text-xl font-bold text-gray-800 dark:text-white mb-8">
//               ARE YOU SURE TO DELETE <span className="text-red-600 underline">{targetName.toUpperCase()}'S</span> DATA?
//             </p>
//             <div className="flex justify-center gap-6">
//               <button
//                 onClick={confirmDelete}
//                 className="px-12 py-3 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition shadow-lg"
//               >
//                 YES
//               </button>
//               <button
//                 onClick={() => setShowConfirm(false)}
//                 className="px-12 py-3 bg-gray-300 text-gray-800 rounded-lg font-bold hover:bg-gray-400 transition"
//               >
//                 NO
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

import { useState, useEffect, useRef } from "react";
import api from "../services/api";
import { 
  UserMinusIcon, 
  ExclamationTriangleIcon, 
  TrashIcon, 
  ChevronLeftIcon,
  CheckBadgeIcon
} from "@heroicons/react/24/outline";

export default function DeleteUser() {
  const [role, setRole] = useState("");
  const [userId, setUserId] = useState("");
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);
  
  const [showConfirm, setShowConfirm] = useState(false);
  const [targetName, setTargetName] = useState("");
  const [loading, setLoading] = useState(false);

  const alertRef = useRef(null);
  const loggedInRole = localStorage.getItem("role");

  useEffect(() => {
    setUserId("");
    setStatus("");
    setSuccess(false);
    setShowConfirm(false);
    setTargetName("");
  }, [role]);

  const scrollAlert = () => {
    setTimeout(() => {
      alertRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  const initiateDelete = async () => {
    setStatus("");
    setSuccess(false);
    const id = userId.trim();

    if (!id || !role) {
      setStatus("Select a role and enter User ID");
      scrollAlert();
      return;
    }

    setLoading(true);
    try {
      const fetchPath = `/${role.toLowerCase()}/${id}`;
      const res = await api.get(fetchPath);
      const userData = res.data.data || res.data;
      
      if (userData && (userData.name || userData.username)) {
        setTargetName(userData.name || userData.username);
        setShowConfirm(true);
      } else {
        setStatus(`USER: ${id} FOUND BUT NAME HIDDEN`);
        scrollAlert();
      }
    } catch (err) {
      setStatus(`USER ID: ${id} NOT FOUND IN ${role}S`);
      scrollAlert();
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    try {
      await api.delete(`/${role.toLowerCase()}/delete/${userId}`);
      setSuccess(true);
      setStatus(`DELETED: ${targetName.toUpperCase()}`);
      setUserId("");
      setShowConfirm(false);
    } catch (err) {
      setSuccess(false);
      setStatus(err.response?.data?.message || "ACTION FAILED");
    }
    scrollAlert();
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {status && (
        <div
          ref={alertRef}
          className={`mb-8 flex items-center gap-4 px-6 py-4 rounded-2xl border-2 shadow-xl animate-bounce-in ${
            success
              ? "bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:text-green-200"
              : "bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:text-red-200"
          }`}
        >
          {success ? <CheckBadgeIcon className="w-8 h-8" /> : <ExclamationTriangleIcon className="w-8 h-8" />}
          <span className="font-black text-sm uppercase tracking-wider">{status}</span>
        </div>
      )}

      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
        
        <div className={`px-8 py-6 text-white flex items-center justify-between transition-colors ${showConfirm ? 'bg-red-700' : 'bg-indigo-900'}`}>
          <div className="flex items-center gap-3">
            {showConfirm ? <TrashIcon className="w-6 h-6" /> : <UserMinusIcon className="w-6 h-6" />}
            <h2 className="text-xl font-black uppercase tracking-tighter">
              {showConfirm ? "Confirm Permanent Deletion" : "Delete User Account"}
            </h2>
          </div>
        </div>

        <div className="p-10">
          {!showConfirm ? (
            <div className="animate-fade-in">
              <div className="mb-6">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-3 block ml-1">Select Role</label>
                <div className="grid grid-cols-3 gap-3">
                  {["STUDENT", "FACULTY", "GUARD"].map((r) => (
                    <button
                      key={r}
                      onClick={() => setRole(r)}
                      className={`py-3 rounded-xl text-xs font-black transition-all border-2 ${
                        role === r 
                        ? "bg-indigo-600 border-indigo-600 text-white shadow-lg" 
                        : "bg-gray-50 dark:bg-gray-900 border-transparent text-gray-500 hover:border-gray-200"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-10">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-3 block ml-1">Unique User ID</label>
                <input
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  // placeholder="Ex: 2455"
                  className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:border-indigo-500 text-gray-800 dark:text-white font-bold outline-none transition-all placeholder:text-gray-400"
                />
              </div>

              {/* UPDATED RED BUTTON */}
              <button
                onClick={initiateDelete}
                disabled={loading}
                className="w-full py-5 rounded-2xl bg-red-600 text-white font-black uppercase tracking-widest hover:bg-red-700 shadow-lg shadow-red-100 dark:shadow-none transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Searching...</span>
                  </>
                ) : (
                  <>
                    <TrashIcon className="w-5 h-5" />
                    <span>Proceed to Deletion</span>
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="text-center py-4 animate-zoom-in">
              <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-red-600">
                <ExclamationTriangleIcon className="w-10 h-10" />
              </div>
              <h3 className="text-gray-500 font-bold uppercase text-xs tracking-[0.1em] mb-2">Confirm removal of</h3>
              <p className="text-3xl font-black text-gray-900 dark:text-white mb-8 tracking-tighter">
                {targetName.toUpperCase()}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setShowConfirm(false)} className="py-4 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white rounded-2xl font-black uppercase tracking-widest hover:bg-gray-200 transition">No, Cancel</button>
                <button onClick={confirmDelete} className="py-4 bg-red-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-red-700 shadow-xl shadow-red-200 dark:shadow-none transition active:scale-95">Yes, Delete</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}