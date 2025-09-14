import { Outlet } from "react-router-dom"
import Footer from "../UI/Footers"
import Header from "../UI/Header"


export const AppLayout=()=>{
    return(
        <>
        <Header/>
        
         <Outlet/>

        <Footer/>



        </>
    )
}