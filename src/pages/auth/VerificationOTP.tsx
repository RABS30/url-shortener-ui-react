import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../config/api";
import LoadingPage from "../../components/utils/Loading";
import { getErrorMessage } from "../../api/helpers";
import useToast from "../../hooks/useToast";
import type { ApiResponse } from "../../api/types";
import { VerifySessionAPI } from "../../api/auth";

interface SessionData {
  email: string;
  otp_type: string;
}

export default function VerifyOTPPage() {
  const navigate = useNavigate();
  const {showToast} = useToast();
  const [otp, setOtp] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  const [sessionData, setSessionData] = useState<SessionData | null>(null);
  
  const inputRefs = useRef<HTMLInputElement[]>([]);

  useEffect(() => {
    const verifySessionOtpPage = async () => {
      try {
        const response = await VerifySessionAPI()
        
        setSessionData(response.data.data);
        setIsLoading(false);
      } catch {
        navigate("/login");
      }
    };
    
    verifySessionOtpPage();
  }, [navigate]);

  useEffect(() => {
    if (!isLoading && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [isLoading]);

  const handleChange = (element: HTMLInputElement, index: number) => {
    const value = element.value;

    if (value && !/^[a-zA-Z0-9]+$/.test(value)) return;

    // Update karakter string OTP berdasarkan indeks kotak
    const otpArray = otp.split("");
    otpArray[index] = value.substring(value.length - 1);
    const newOtpString = otpArray.join("");
    
    setOtp(newOtpString);

    // Pindah fokus ke kotak kanan jika ada digit yang diinput
    if (value && index < 5 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();

    if (otp.length < 6 || !sessionData) {
      return;
    }

    setIsLoading(true);
    try {
      const response = await api.post<ApiResponse>("/verify-otp", {
        email: sessionData.email,
        otp_type: sessionData.otp_type,
        otp_code: otp 
      });
      
      showToast(response.data.message, "success")
      
      
      setTimeout(() => {
        navigate("/login");
      }, 3000);
      
    } catch (error) {
      const errorMessage = getErrorMessage(error)
      showToast(errorMessage, "error")

      setIsLoading(false); 
    }
  };

  return (
    <>
      {isLoading ? (
        <LoadingPage />
      ) : (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
          <div className="w-full max-w-sm rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
            <h1 className="mb-1 text-center text-2xl font-semibold text-gray-800">
              Verifikasi Akun
            </h1>

            <p className="mb-6 text-center text-sm text-gray-500">
              Masukkan 6 digit kode keamanan yang dikirim ke email kamu
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex justify-between gap-1.5">

                {new Array(6).fill("").map((_, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength={1}
                    value={otp[index] || ""}
                    ref={(el) => { inputRefs.current[index] = el!; }}
                    onChange={(e) => handleChange(e.target, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="w-11 h-12 text-center text-lg font-semibold rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                ))}
              </div>

              <button
                type="submit"
                className="w-full rounded-md cursor-pointer bg-blue-600 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                Verifikasi Kode
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-500">
              Tidak menerima kode?{" "}
              <button
                type="button"
                className="font-medium text-blue-600 hover:underline cursor-pointer"
              >
                Kirim Ulang
              </button>
            </p>
          </div>
        </div>
      )}
    </>
  );
}