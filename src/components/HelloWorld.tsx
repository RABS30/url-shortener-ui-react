import { useEffect } from "react"
import api from "../config/api"
import useToast from "../hooks/useToast"


export interface responseBody {
    message: string
    data: {
        head:string
        code:number
    }
}

export default function HelloWorld(){
    const {showToast}  = useToast()

    useEffect(() => {

        const request = async () => {
            try {
                const response = await api.get<responseBody>("/")
                console.log(response)
                console.log(response.data)
                console.log("ini adalah response data", response.data.message)
                console.log("ini adalah response data", response.data.data)
                console.log("ini adalah response data", response.data.data.head)
                console.log("ini adalah response data", response.data.data.code)
                console.log("ini adalah response data", typeof(response.data.data.code))
                console.log("ini tipe data dari response data", typeof(response))
            }catch(error){
                console.log(error)
            }
            // showToast("Selamat datang", "success")
            //     setTimeout(()=> {
            //         showToast("Selamat datang kedua", "warning")
            //         setTimeout(()=>{
            //             showToast("Selamat datang ketiga", "error")
            //             setTimeout(()=>{
            //                 showToast("Selamat datang ketiga", "info")
            //             }, 1500)
            //         }, 1500)
            //     }, 1500)
        }
        
        request()
        
    }, [showToast])



    return (
    <>

    <h1 className="text-3xl font-bold underline">
        This is hello world page
    </h1>
    </>
)
}