import { NavLink } from "react-router-dom"


//replace 을 바꿔도 이전 서브메뉴 주소가 계속 쌓이지 않습니다.
const Skon1Menu = () => {
    return (
        <nav className="skon-menu">
            <NavLink to='skon1_1'>커뮤니티</NavLink>
            <NavLink to='skon1_2'>VOC</NavLink>
            <NavLink to='skon1_3'>대시보드</NavLink>
            <NavLink to='skon1_4'>마이페이지</NavLink>
        </nav>
    )
}

export default Skon1Menu;