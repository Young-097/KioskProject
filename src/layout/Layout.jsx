import { Outlet } from "react-router-dom";
import NavBar from "../navber/NavBar";

export default function Layout() {
    return(
        <>
            <main>
                <Outlet/>
            </main>
            <NavBar/>
        </>
    )
}