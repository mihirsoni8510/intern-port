"use client";

import { useState } from "react";
import supabase from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"intern" | "admin">("intern");

  const router = useRouter();

  const handleSignup = async () => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) {
      console.error("Signup Error:", error.message);
      alert(error.message);
      return;
    } else {
      router.push("login");
    }

    // const userId = data.user?.id;
    // if (userId) {
    //   const { error: profileError } = await supabase.from('profiles').insert([
    //     {
    //       id: userId,
    //       email,
    //       role,
    //     },
    //   ]);
  };

  return (
    <div>
      <h2>Signup</h2>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleSignup}>Sign Up</button>
    </div>
  );
}
