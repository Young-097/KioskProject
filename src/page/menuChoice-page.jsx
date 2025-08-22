import { Link } from "react-router-dom"
import "../css/menuChoice-page.css"

export default function MenuChoice(){
    return(
        <>
            <div className="MenuChoice-container">

                {/* -------------------- 메뉴 title ------------------------------ */}
                <div className="MenuChoice-title-container">

                    <div className="MenuChoice-recommend">추천메뉴</div>
                    <div className="MenuChoice-title">버거</div>
                    <div className="MenuChoice-title">디저트/치킨</div>
                    <div className="MenuChoice-title">음료/커피</div>

                </div>

                <div className="MenuChoice-menu-container"></div>

            </div>

            {/* --------------------------- 장바구니 버튼 -------------------------- */}

            <div className="MenuChoice-cartBtn-container">

                <div className="MenuChoice-cartBtn">장바구니</div>

            </div>

            {/* ----------------- 장바구니 화면 / 쿠폰 / 결제 ----------------------- */}


            <div className="MenuChoice-cart-container">

                <div className="MenuChoice-cart-amount-container">

                    <div className="MenuChoice-cart-number">주문수  
                        <div className="MenuChoice-cart-num1">0</div>
                    </div>

                    <div className="MenuChoice-cart-pay">
                        <div className="MenuChoice-cart-num2">0</div>
                    원</div>
                </div>

                <div className="MenuChoice-cart-screen-container"></div>

                <div className="MenuChoice-cart-payment-container">
                    <div className="MenuChoice-cart-btn MenuChoice1">원바코드</div>
                    <div className="MenuChoice-cart-btn MenuChoice2">쿠폰•교환권</div>
                    <Link to="/orderCheck">
                        <div className="MenuChoice-cart-btn MenuChoice3">결제</div>
                    </Link>
                </div>
            </div>
        </>
    )
}