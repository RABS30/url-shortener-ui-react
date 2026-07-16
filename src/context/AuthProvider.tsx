import { useEffect, useState, type ReactNode } from "react";
import type { ApiResponse, UserDetails } from "../api/types";
import Loading from "../components/utils/Loading";
import api from "../config/api";
import { getErrorMessage } from "../api/helpers";
import { AuthContext } from "./AuthContext";
import useToast from "../hooks/useToast";





export default function AuthProvider({children}: {children:ReactNode} ){
    const [user, setUser] = useState<UserDetails | null>(null)
    const [isLoading, setIsLoading] =useState<boolean>(true)

    const {showToast} = useToast()

    useEffect(()=> {    
        const verifyUser = async () => {
            try {
                const response = await api.get<ApiResponse<UserDetails>>("/user/verify")

                if (response.data.data) {
                    setUser({
                        user_id: response.data.data.user_id ?? 0,
                        email: response.data.data.email ?? ""
                    });
                    showToast("verify success", "success")
                }

            }catch(error){
                const errorMessage = getErrorMessage(error)
                console.log(errorMessage)
                showToast("silahkah login terlebih dahulu", "warning")
                
            }finally{
                setIsLoading(false)
            }
        }
        
        verifyUser()
    }, [showToast])



    if (isLoading) {
        return (
            <Loading/>
        )
    }

        return (
    
        <AuthContext.Provider value={{user, setUser, isLoading}}>
                {children}
            </AuthContext.Provider>
        )
}


