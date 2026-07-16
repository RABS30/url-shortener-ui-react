import { useState, type ChangeEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import LoginWithGoogle from "../../components/auth/LoginWithGoogleButton";
import {useNavigate } from "react-router-dom";
import Loading from "../../components/utils/Loading";
import { getErrorMessage } from "../../api/helpers";
import { LoginAPI, RegisterAPI } from "../../api/auth";
import { useAuth } from "../../hooks/useAuth";
import useToast from "../../hooks/useToast";

interface LoginForm {
  email: string;
  password: string;
}

export default function LoginPage() {
  const {setUser} = useAuth()
  const {showToast} = useToast()
  const navigate = useNavigate()

  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false)

  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
  });


  const handleChange = ({ target }: ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({
      ...prev,
      [target.name]: target.value,
    }));
  };


  const loginSubmit = async () => {
    setIsLoading(true);

    try {
      const response = await LoginAPI({
        email: form.email,
        password: form.password
      });

      if (response.data.data) {
        setUser(response.data.data);
        
        showToast(response.data.message, "info")
        navigate("/dashboard");
      }

    } catch (error) {
      const errorMessage = getErrorMessage(error);
      console.log(errorMessage);
      showToast(errorMessage, "error")

    } finally {
      setIsLoading(false); 
    }
  };

  const registerSubmit = async () => {
    setIsLoading(true)

    try {
      const response = await RegisterAPI({
        email: form.email,
        password: form.password
      })

      showToast(response.data.message, "info")
      await new Promise((resolve) => setTimeout(resolve, 3000))
    
    }catch(error){
      const errorMessage  = getErrorMessage(error)
      showToast(errorMessage, "error")
      
      setIsLoading(false)
      navigate("/login")
      return
    } 

    setIsLoading(false)
    navigate("/verify");
  }


  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (isRegister) {
      console.log("Register:", form)
      registerSubmit()
      
      return
    }
    
    console.log("Login:", form)
    loginSubmit()
    
    return 
  };


  return (
  <>
    {isLoading ? (
      <Loading />
    ) : (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-sm rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
          <h1 className="mb-1 text-center text-2xl font-semibold text-gray-800">
            {isRegister ? "Buat Akun" : "Masuk"}
          </h1>

          <p className="mb-6 text-center text-sm text-gray-500">
            {isRegister
              ? "Daftar untuk mulai mempersingkat URL kamu"
              : "Masuk untuk melanjutkan ke akunmu"}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="mb-1 block text-sm text-gray-700"
              >
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Masukkan email"
                autoComplete="email"
                required
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm text-gray-700"
                >
                  Password
                </label>

                {!isRegister && (
                  <button
                    type="button"
                    className="text-xs text-blue-600 hover:underline cursor-pointer"
                  >
                    Lupa password?
                  </button>
                )}
              </div>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Masukkan password"
                  autoComplete={
                    isRegister ? "new-password" : "current-password"
                  }
                  required
                  className="w-full rounded-md border border-gray-300 px-3 py-2 pr-10 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute cursor-pointer top-1/2 right-2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-md cursor-pointer bg-blue-600 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              {isRegister ? "Daftar" : "Masuk"}
            </button>
          </form>

          <div className="my-5 flex items-center">
            <div className="flex-grow border-t border-gray-200" />
            <span className="mx-3 text-xs text-gray-400">atau</span>
            <div className="flex-grow border-t border-gray-200" />
          </div>

          <LoginWithGoogle />

          <p className="mt-6 text-center text-sm text-gray-500">
            {isRegister ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
            <button
              type="button"
              onClick={() => setIsRegister((prev) => !prev)}
              className="font-medium text-blue-600 hover:underline cursor-pointer"
            >
              {isRegister ? "Masuk" : "Daftar"}
            </button>
          </p>
        </div>
    </div>
    )}
  </>
)

}