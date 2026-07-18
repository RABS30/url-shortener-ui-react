export interface UserCredentials {
    email: string
    password: string
}

export interface UserDetails {
    user_id : number 
    email : string
    is_verified : boolean
    created_at : string
}

export interface ApiResponse<T=null> {
    message : string
    data : T | null
}
