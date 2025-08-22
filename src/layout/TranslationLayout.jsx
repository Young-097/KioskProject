import { Outlet } from "react-router-dom"
import NavBarTranslation from "../navber/NavBar-Translation"
import NavBarProgress from "../navber/NavBar-progress"

export default function TranslationLayout() {
    return(
        <>
            <NavBarTranslation/>
            <NavBarProgress/>
            <main>
                <Outlet/>
            </main>
        </>
    )
}