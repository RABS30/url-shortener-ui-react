import { useEffect } from "react";

export default function AuthCallbackPage() {
  useEffect(() => {
    if (window.opener) {
      window.opener.location.href = "/dashboard";
    }
    
    window.close();
  }, []);



    return null
}