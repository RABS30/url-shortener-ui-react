import { useEffect, useState, type ReactNode } from "react";
import type { ApiResponse, UserDetails } from "../api/types";
import Loading from "../components/utils/Loading";
import api from "../config/api";
import { getErrorMessage } from "../api/helpers";
import { AuthContext } from "./AuthContext";





export default function AuthProvider({children}: {children:ReactNode} ){
    const [user, setUser] = useState<UserDetails | null>(null)
    const [isLoading, setIsLoading] =useState<boolean>(true)


    useEffect(()=> {    
        const verifyUser = async () => {
            try {
                const response = await api.get<ApiResponse<UserDetails>>("/user/verify")

                if (response.data.data) {
                    setUser({
                        user_id: response.data.data.user_id ?? 0,
                        email: response.data.data.email ?? ""
                    });
                } else {
                    setUser(null);
                }

            }catch(error){
                const errorMessage = getErrorMessage(error)
                console.log(errorMessage)
                
            }finally{
                setIsLoading(false)
            }
        }
        
        verifyUser()
    }, [])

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


