"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getProfile } from "@/services/authService";

export default function Dashboard() {
  const router = useRouter();

  useEffect(() => {
    const redirect = async () => {
      const res = await getProfile();
      const role = res.data.role;

      if (role === "admin") {
        router.push("/admin/dashboard");
      } else if (role === "cooperative") {
        router.push("/cooperative/dashboard");
      } else {
        router.push("/eleveur/dashboard");
      }
    };

    redirect();
  }, []);

  return <p>Redirection...</p>;
}