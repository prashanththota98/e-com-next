// "use client";

// import { useState } from "react";

// function LoginClient() {
//   const [username, setName] = useState<string>("");
//   const [password, setPassowrd] = useState<string | number>("");

//   const onSubmitForm = async (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     const data = await LoginUser(username, password);
//     console.log("Username:", username, "Password:", password, "data:", data);
//   };

//   return (
//     <div className="h-screen flex items-center justify-center">
//       <div className="bg-gray-200 flex flex-col p-7 items-center rounded-2xl">
//         <h1 className="text-black mb-6">e-com</h1>
//         <form className="flex flex-col" onSubmit={onSubmitForm}>
//           <label htmlFor="username" className="mb-1">
//             Username
//           </label>
//           <input
//             type="text"
//             id="username"
//             placeholder="Enter username"
//             className="outline-0 mb-4 bg-gray-100 p-1"
//             onChange={(e) => setName(e.target.value)}
//             value={username}
//           />
//           <label htmlFor="password" className="mb-1">
//             Password
//           </label>
//           <input
//             type="password"
//             id="password"
//             placeholder="Enter password"
//             className="outline-0  bg-gray-100 p-1"
//             onChange={(e) => setPassowrd(e.target.value)}
//             value={password}
//           />
//           <button
//             type="submit"
//             className="bg-red-400 text-white mt-2 rounded-2xl"
//           >
//             Login
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default LoginClient;

"use client";

import { useState } from "react";

function LoginClient() {
  const [username, setName] = useState<string>("");
  const [password, setPassword] = useState<string | number>("");

  const onSubmitForm = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Call API route instead of LoginUser
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();
    console.log("Username:", username, "Password:", password, "data:", data);
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="bg-gray-200 flex flex-col p-7 items-center rounded-2xl">
        <h1 className="text-black mb-6">e-com</h1>
        <form className="flex flex-col" onSubmit={onSubmitForm}>
          <label htmlFor="username" className="mb-1">
            Username
          </label>
          <input
            type="text"
            id="username"
            placeholder="Enter username"
            className="outline-0 mb-4 bg-gray-100 p-1"
            onChange={(e) => setName(e.target.value)}
            value={username}
          />
          <label htmlFor="password" className="mb-1">
            Password
          </label>
          <input
            type="password"
            id="password"
            placeholder="Enter password"
            className="outline-0 bg-gray-100 p-1"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
          <button
            type="submit"
            className="bg-red-400 text-white mt-2 rounded-2xl"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginClient;
