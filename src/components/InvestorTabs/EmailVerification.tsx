// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function EmailVerification() {
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const urlParams = new URLSearchParams(window.location.search);
//     const token = urlParams.get("token");
//     const uid = urlParams.get("uid");

//     if (!token || !uid) {
//       alert("Invalid verification link");
//       setLoading(false);
//       return;
//     }

//     // Correct backend API URL
//     const apiURL = `http://127.0.0.1:8000/api/investor/verify-email/?uid=${uid}&token=${token}`;

//     fetch(apiURL)
//       .then(async (res) => {
//         const data = await res.json();

//         if (res.ok) {
//           // Save JWT tokens
//           localStorage.setItem("access_token", data.access_token);
//           localStorage.setItem("refresh_token", data.refresh_token);
//           localStorage.setItem("token_type", data.token_type);

//           alert("Email verified successfully!");

//           // Redirect directly to Validation Tab
//           navigate("/investor-registration?tab=validation");
//         } else {
//           alert(data.error || "Verification failed");
//         }
//       })
//       .catch(() => {
//         alert("Something went wrong");
//       })
//       .finally(() => setLoading(false));
//   }, [navigate]);

//   return (
//     <div className="flex justify-center items-center h-screen">
//       {loading && (
//         <p className="text-lg font-medium text-gray-700">
//           Verifying your email, please wait...
//         </p>
//       )}
//     </div>
//   );
// }
