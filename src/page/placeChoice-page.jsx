import { Link } from 'react-router-dom'
import '../css/placeChoice-page.css'
import picture from "../img/홍보영상.png"

export default function PlaceChoice(){
    return(
        <>
            <div className="placeChoice-picture-container">
                <img src= {picture} className='placeChoice-picture'/>
            </div>

            <div className="placeChoice-pictureConversion-container">
                <div className='placeChoice-circle'></div>
                <div className='placeChoice-circle'></div>
                <div className='placeChoice-circle'></div>
            </div>


            <div className="placeChoice-container">
                <Link to="/menuChoice">
                    <div className='placeChoice'>
                        <div className='placeChoice-touchpicture'></div>
                        <div className='placeChoice-ment'>매장식사</div>
                    </div>
                </Link>
                <Link to="/menuChoice">
                    <div className='placeChoice'>
                        <div className='placeChoice-touchpicture'></div>
                        <div className='placeChoice-ment'>포장주문</div>
                    </div>
                </Link>
            </div>


            <div className="placeChoice-translation-container">
                <button className='placeChoice-translation'>한국어</button>
                <button className='placeChoice-translation'>영어</button>
                <button className='placeChoice-translation'>중국어</button>
                <button className='placeChoice-translation'>일본어</button>
            </div>
        </>
    )
}