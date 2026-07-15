export interface UserCredentials {
    email: string
    password: string
}

export interface UserDetails {
    user_id : number 
    email : string
}

export interface ApiResponse<T=null> {
    message : string
    data : T | null
}
