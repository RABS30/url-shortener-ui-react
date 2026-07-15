import { createContext, type Dispatch, type SetStateAction } from "react";
import type { UserDetails } from "../api/types";

interface authContextData {
    user: UserDetails | null,
    setUser: Dispatch<SetStateAction<UserDetails | null>>,
    isLoading: boolean;
}

export const AuthContext = createContext<authContextData | undefined>(undefined)