// import { useState, useEffect, useRef } from "react";
// import api from "../services/api";

// export default function ChangePassword() {
//   const [role, setRole] = useState("");

//   const [searchId, setSearchId] = useState("");
//   const [lockedId, setLockedId] = useState(null);

//   const [userData, setUserData] = useState(null);
//   const [password, setPassword] = useState("");

//   const [status, setStatus] = useState("");
//   const [success, setSuccess] = useState(false);

//   const alertRef = useRef(null);

//   const loggedInRole = localStorage.getItem("role");

//   /* ================= RESET ON ROLE CHANGE ================= */
//   useEffect(() => {
//     setSearchId("");
//     setLockedId(null);
//     setUserData(null);
//     setPassword("");
//     setStatus("");
//     setSuccess(false);
//   }, [role]);

//   /* ================= SCROLL ================= */
//   const scrollAlert = () => {
//     setTimeout(() => {
//       alertRef.current?.scrollIntoView({
//         behavior: "smooth",
//         block: "center",
//       });
//     }, 100);
//   };

//   /* ================= FIND USER ================= */
//   const findUser = async () => {
//     setStatus("");
//     setSuccess(false);

//     if (!searchId.trim()) {
//       setStatus("Please enter User ID");
//       scrollAlert();
//       return;
//     }

//     // 🔒 ADMIN restriction
//     if (loggedInRole === "ADMIN" && role === "ADMIN") {
//       setStatus("Admins cannot change Admin password");
//       scrollAlert();
//       return;
//     }

//     try {
//       const res = await api.get(`/${role.toLowerCase()}/${searchId}`);
//       const data = res.data.data || res.data;

//       const resolvedId = data._id || data.id || searchId;

//       setLockedId(resolvedId);
//       setSearchId(resolvedId);
//       setUserData(data);
//       setPassword("");

//       setSuccess(true);
//       setStatus("User found successfully");
//     } catch (err) {
//       setUserData(null);
//       setLockedId(null);
//       setSuccess(false);
//       setStatus(
//         err.response?.data?.message ||
//           err.response?.data?.detail ||
//           "User not found"
//       );
//     }

//     scrollAlert();
//   };

//   /* ================= UPDATE PASSWORD ================= */
//   const updatePassword = async () => {
//     setStatus("");
//     setSuccess(false);

//     if (!lockedId) {
//       setStatus("Find user first");
//       scrollAlert();
//       return;
//     }

//     if (searchId !== lockedId) {
//       setStatus("User ID changed. Password update blocked.");
//       scrollAlert();
//       return;
//     }

//     if (!password.trim()) {
//       setStatus("Please enter new password");
//       scrollAlert();
//       return;
//     }

//     try {
//       await api.put(`/${role.toLowerCase()}/update/${lockedId}`, {
//         password,
//       });

//       setPassword("");
//       setSuccess(true);
//       setStatus("Password updated successfully");
//     } catch (err) {
//       setSuccess(false);
//       setStatus(
//         err.response?.data?.message ||
//           err.response?.data?.detail ||
//           "Password update failed"
//       );
//     }

//     scrollAlert();
//   };

//   const idMismatch = lockedId && searchId !== lockedId;

//   /* ================= UI ================= */
//   return (
//     <div className="max-w-3xl mx-auto">

//       {/* ================= ALERT ================= */}
//       {status && (
//         <div
//           ref={alertRef}
//           className={`
//             mx-auto mb-6
//             flex items-center gap-3
//             px-6 py-4
//             rounded-lg
//             border
//             shadow-md
//             text-base font-semibold
//             max-w-xl
//             justify-center
//             ${
//               success
//                 ? "bg-green-100 text-green-800 border-green-400 dark:bg-green-900/40 dark:text-green-200 dark:border-green-500"
//                 : "bg-red-100 text-red-800 border-red-400 dark:bg-red-900/40 dark:text-red-200 dark:border-red-500"
//             }
//           `}
//           role="alert"
//         >
//           <span className="text-xl">{success ? "✓" : "⚠️"}</span>
//           <span>{status}</span>
//         </div>
//       )}

//       {/* ================= MAIN CARD ================= */}
//       <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8">

//         {/* TITLE */}
//         <div className="mb-8 bg-gray-500 rounded-lg py-3 text-center">
//           <h2 className="text-lg font-semibold text-white">
//             Change Password
//           </h2>
//         </div>

//         {/* ROLE */}
//         <div className="mb-6">
//           <label className="block mb-2 font-medium">
//             Role <span className="text-red-500">*</span>
//           </label>
//           <select
//             value={role}
//             onChange={(e) => setRole(e.target.value)}
//             className="px-4 py-2 bg-gray-100 rounded text-gray-700 w-full"
//           >
//             <option value="">Select Role</option>
//             <option value="STUDENT">Student</option>
//             <option value="HOD">HOD</option>
//             <option value="GUARD">Guard</option>
//             {loggedInRole === "SUPER_ADMIN" && (
//               <option value="ADMIN">Admin</option>
//             )}
//           </select>
//         </div>

//         {/* USER ID */}
//         <div className="mb-4">
//           <label className="block mb-2 font-medium">
//             User ID <span className="text-red-500">*</span>
//           </label>
//           <input
//             value={searchId}
//             onChange={(e) => setSearchId(e.target.value)}
//             className={`px-4 py-2 bg-gray-100 rounded w-full ${
//               idMismatch ? "border border-red-500" : ""
//             }`}
//           />
//         </div>

//         <button
//           onClick={findUser}
//           className="px-6 py-2 rounded-lg bg-gray-600 text-white hover:bg-gray-700"
//         >
//           Find User
//         </button>

//         {/* USER DETAILS */}
//         {userData && (
//           <div className="mt-6 p-4 rounded-lg bg-gray-100 dark:bg-gray-700 text-sm">
//             <p><b>ID:</b> {lockedId}</p>
//             <p><b>Name:</b> {userData.name}</p>
//             <p><b>Phone:</b> {userData.phone}</p>
//             <p><b>Role:</b> {role}</p>
//           </div>
//         )}

//         {/* PASSWORD */}
//         <div className="mt-6">
//           <label className="block mb-2 font-medium">
//             New Password <span className="text-red-500">*</span>
//           </label>
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="px-4 py-2 bg-gray-100 rounded w-full"
//           />
//         </div>

//         {/* SUBMIT */}
//         <div className="flex justify-end">
//           <button
//             onClick={updatePassword}
//             disabled={!lockedId || idMismatch}
//             className="
//               mt-6 px-6 py-2
//               rounded-lg
//               bg-blue-800 text-white
//               font-semibold
//               hover:bg-blue-900
//               transition
//               disabled:opacity-50
//             "
//           >
//             Update Password
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState, useEffect, useRef } from "react";
import api from "../services/api";
import { 
  KeyIcon, 
  MagnifyingGlassIcon, 
  ShieldCheckIcon, 
  UserCircleIcon,
  PhoneIcon,
  CheckCircleIcon,
  ExclamationCircleIcon
} from "@heroicons/react/24/outline";

export default function ChangePassword() {
  const [role, setRole] = useState("");
  const [searchId, setSearchId] = useState("");
  const [lockedId, setLockedId] = useState(null);
  const [userData, setUserData] = useState(null);
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const alertRef = useRef(null);
  const loggedInRole = localStorage.getItem("role");

  useEffect(() => {
    setSearchId("");
    setLockedId(null);
    setUserData(null);
    setPassword("");
    setStatus("");
    setSuccess(false);
  }, [role]);

  const scrollAlert = () => {
    setTimeout(() => {
      alertRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  const findUser = async () => {
    setStatus("");
    setSuccess(false);
    if (!searchId.trim() || !role) {
      setStatus("Select role and enter User ID");
      scrollAlert();
      return;
    }
    if (loggedInRole === "ADMIN" && role === "ADMIN") {
      setStatus("Security Restriction: Admins cannot modify other Admins");
      scrollAlert();
      return;
    }

    setLoading(true);
    try {
      const res = await api.get(`/${role.toLowerCase()}/${searchId}`);
      const data = res.data.data || res.data;
      const resolvedId = data._id || data.id || searchId;

      setLockedId(resolvedId);
      setSearchId(resolvedId);
      setUserData(data);
      setPassword("");
      setSuccess(true);
      setStatus("Account identified successfully");
    } catch (err) {
      setUserData(null);
      setLockedId(null);
      setStatus(err.response?.data?.message || "Account not found");
    } finally {
      setLoading(false);
    }
    scrollAlert();
  };

  const updatePassword = async () => {
    setStatus("");
    setSuccess(false);
    if (!lockedId || searchId !== lockedId) {
      setStatus("Identification mismatch. Re-verify user.");
      scrollAlert();
      return;
    }
    if (!password.trim()) {
      setStatus("New password cannot be empty");
      scrollAlert();
      return;
    }

    try {
      await api.put(`/${role.toLowerCase()}/update/${lockedId}`, { password });
      setPassword("");
      setSuccess(true);
      setStatus("Security credentials updated successfully");
    } catch (err) {
      setStatus(err.response?.data?.detail || "Credential update failed");
    }
    scrollAlert();
  };

  const idMismatch = lockedId && searchId !== lockedId;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 animate-fade-in">
      {/* ALERT TOAST */}
      {status && (
        <div
          ref={alertRef}
          className={`mb-8 flex items-center gap-4 px-6 py-4 rounded-2xl border-2 shadow-xl ${
            success
              ? "bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:text-green-200"
              : "bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:text-red-200"
          }`}
        >
          {success ? <CheckCircleIcon className="w-6 h-6" /> : <ExclamationCircleIcon className="w-6 h-6" />}
          <span className="font-black text-xs uppercase tracking-widest">{status}</span>
        </div>
      )}

      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
        {/* HEADER */}
        <div className="bg-indigo-900 px-8 py-6 text-white flex items-center gap-3">
          <KeyIcon className="w-6 h-6 text-indigo-300" />
          <h2 className="text-xl font-black uppercase tracking-tighter">Security Credentials</h2>
        </div>

        <div className="p-8 lg:p-10">
          {/* ROLE SELECT */}
          <div className="mb-6">
            <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-2 block ml-1">Target Account Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:border-indigo-500 text-gray-800 dark:text-white font-bold outline-none transition-all"
            >
              <option value="">Select Role</option>
              <option value="STUDENT">Student</option>
              <option value="HOD">HOD</option>
              <option value="GUARD">Guard</option>
              {loggedInRole === "SUPER_ADMIN" && <option value="ADMIN">Admin</option>}
            </select>
          </div>

          {/* SEARCH BAR */}
          <div className="mb-8">
            <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-2 block ml-1">User Identification</label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder="Enter User ID (e.g., 2455E1)"
                className={`flex-grow px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-2 outline-none transition-all font-bold ${
                  idMismatch ? "border-red-500 text-red-600" : "border-transparent focus:border-indigo-500 text-gray-800 dark:text-white"
                }`}
              />
              <button
                onClick={findUser}
                disabled={loading}
                className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-lg shadow-indigo-100 dark:shadow-none transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <MagnifyingGlassIcon className="w-4 h-4" />}
                Verify
              </button>
            </div>
          </div>

          {/* USER DATA DISPLAY */}
          {userData && (
            <div className="mb-8 p-6 rounded-3xl bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-800 animate-zoom-in">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-white dark:bg-gray-800 rounded-2xl shadow-sm">
                  <UserCircleIcon className="w-8 h-8 text-indigo-600" />
                </div>
                <div>
                  <h4 className="font-black text-gray-900 dark:text-white uppercase tracking-tight">{userData.name}</h4>
                  <p className="text-xs font-bold text-indigo-600">ID: {lockedId}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                    <PhoneIcon className="w-4 h-4" />
                    <span className="text-xs font-bold">{userData.phone || 'N/A'}</span>
                 </div>
                 <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                    <ShieldCheckIcon className="w-4 h-4" />
                    <span className="text-xs font-bold">{role}</span>
                 </div>
              </div>
            </div>
          )}

          {/* PASSWORD RESET SECTION */}
          <div className={`transition-all duration-500 ${userData ? "opacity-100 translate-y-0" : "opacity-30 pointer-events-none translate-y-4"}`}>
            <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-2 block ml-1">New Security Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:border-green-500 text-gray-800 dark:text-white font-bold outline-none transition-all mb-8"
            />

            <button
              onClick={updatePassword}
              disabled={!lockedId || idMismatch}
              className="w-full py-5 rounded-2xl bg-gray-900 dark:bg-white dark:text-gray-900 text-white font-black uppercase tracking-[0.2em] text-xs hover:bg-black transition-all active:scale-95 disabled:opacity-20 shadow-xl"
            >
              Commit Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}