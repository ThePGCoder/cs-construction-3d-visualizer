"use client";

import { useEffect } from "react"; // Import useRef
import { useRouter } from "next/navigation";

const LoadingScreen: React.FC = () => {
  const router = useRouter();

  useEffect(() => {
    router.push("/home");
  }, [router]);

  return null;
};

export default LoadingScreen;
