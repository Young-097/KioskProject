import { Link } from "react-router-dom"
import "../css/NavBar-Translation.css"

export default function NavBarTranslation(){
    return(
        <>
            <div className="NavBarTranslation-container">

                <Link to="/placeChoice">
                    <button className="NavBarTranslation-firstButton">처음으로</button>
                </Link>

                <div className="NavBarTranslation-button-container">

                    <div className="NavBarTranslation-time">시간</div>

                    <button className="NavBarTranslation-button">한국어</button>
                    <button className="NavBarTranslation-button">영어</button>
                    <button className="NavBarTranslation-button">중국어</button>
                    <button className="NavBarTranslation-button">일본어</button>
                </div>

            </div>
        </>
    )
}