export interface UserCredentials {
    email: string
    password: string
}

export interface ApiResponse<T=null> {
    message : string
    data : T | null
}
