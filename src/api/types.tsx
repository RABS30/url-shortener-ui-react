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

export interface ChangePassword {
    current_password : string
    new_password1 : string
    new_password2 : string
}

export interface ResetPassword {
    new_password1 : string
    new_password2 : string
}


export interface CreateShortUrl {
    original_url : string
    custom_short_code : string
}

export interface TopShortUrl {
    Id: number;
    ShortCode: string;
    OriginalUrl: string;
    ExpiredAt: string;
    CreatedAt: string;
    ClickCount: number;
}


export interface Stats {
    TopShortUrls : TopShortUrl[],
    TotalClicks : number,
    TotalShortUrls : number,
    TotalActiveUrls : number
}

