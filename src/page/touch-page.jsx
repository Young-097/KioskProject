import { Link } from 'react-router-dom'
import '../css/touch-page.css'
import icon from "../img/icon.png"

export default function TouchPage(){
    return(
        <>
        <Link to="/placeChoice">
            <div className="tochscreen-ment-container">

                <div className='tochscreen-ment1'>여기에서 <hr/>주문하세요!</div>


                <div className='tochscreen-ment2'>
                    <div className='tochscreen-ment2-icon'>👉🏻</div>
                    <div className='tochscreen-ment2-ment'>화면을 터치해주세요</div>
                </div>


            </div>


            <div className="tochscreen-picture-container">

                <img src={icon} className='tochscreen-picture'/>

            </div>
        </Link>
        </>
    )
}