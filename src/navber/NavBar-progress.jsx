import "../css/NavBar-progress.css"

export default function NavBarProgress(){
    return(
        <>
            <div className="NavBarProgress-container">
                <div className="NavBarProgress-ment-container">

                    <div className="NavBarProgress-div">
                        <div className="NavBarProgress-number">1</div>
                        <div className="NavBarProgress-text">포장/매장 선택</div>
                    </div>
                    <div className="NavBarProgress-next">•••••</div>

                    <div className="NavBarProgress-div">
                        <div className="NavBarProgress-number">2</div>
                        <div className="NavBarProgress-text">메뉴선택</div>
                    </div>
                    <div className="NavBarProgress-next">•••••</div>

                    <div className="NavBarProgress-div">
                        <div className="NavBarProgress-number">3</div>
                        <div className="NavBarProgress-text">주문확인</div>
                    </div>
                    <div className="NavBarProgress-next">•••••</div>

                    <div className="NavBarProgress-div">
                        <div className="NavBarProgress-number">4</div>
                        <div className="NavBarProgress-text">결제하기</div>
                    </div>
                    <div className="NavBarProgress-next">•••••</div>

                    <div className="NavBarProgress-div">
                        <div className="NavBarProgress-number">5</div>
                        <div className="NavBarProgress-text">결제완료</div>
                    </div>
                </div>
                <progress value="20" max="100" className="NavBarProgress"/>
            </div>
        </>
    )
}