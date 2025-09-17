import { Button } from "@maham/ui";
import Link from "next/link";
import React from "react";

const Login = () => {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center gap-4">
      <Link href="/login">
        <Button>Login</Button>
      </Link>
      <Link href="/m/dashboard">
        <Button>Get Start</Button>
      </Link>
    </div>
  );
};

export default Login;
