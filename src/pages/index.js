"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

const IndexPage = () => {
  const router = useRouter();

  useEffect(() => {
    router.push("/showSchools");
  }, [router]); // router included in dependencies

  // Don't render anything while redirecting
  return null;
};

export default IndexPage;
