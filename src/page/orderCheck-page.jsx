import "../css/orderCheck-page.css"

export default function OrderCheck(){
    return(
        <>
            <div className="OrderCheck-container">
                <h1 className="OrderCheck-title">주문 내역을 확인해 주세요!</h1>


                <div className="OrderCheck-main-container">
                    <div className="OrderCheck-main"></div>
                </div>


                <div className="OrderCheck-payment-container">
                    <div className="OrderCheck-amount">총결제금액
                        <div className="OrderCheck-amount-number">0</div>
                    </div>
                    <div className="OrderCheck-payment">
                        <div className="OrderCheck-payment-Btn1 OrderCheckBtn1 btnOll">기타 결제</div>
                        <div className="OrderCheck-payment-Btn2 OrderCheckBtn1 btnOll">할인</div>
                        <div className="OrderCheck-payment-Btn3 OrderCheckBtn1 btnOll">포인트 적립</div>
                        <div className="OrderCheck-payment-Btn2 OrderCheckBtn2 btnOll">현금</div>
                        <div className="OrderCheck-payment-Btn3 OrderCheckBtn3 btnOll">신용카드</div>
                    </div>
                </div>
            </div>
        </>
    )
}