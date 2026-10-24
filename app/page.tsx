"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useConnection } from "wagmi";

export default function Home() {
  const router = useRouter();
  const { isConnected } = useConnection();

  useEffect(() => {
    if (isConnected) {
      router.push("/dashboard");
    } else {
      router.push("/search");
    }
  }, [isConnected, router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    </div>
  );
}
