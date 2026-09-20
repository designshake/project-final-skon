import { NavLink } from "react-router-dom";


const Skon3Menu = () => {
    return(
        <nav className="skon-menu">
            <NavLink to='skon3_1'>앱</NavLink>
            <NavLink to='skon3_2'>앱 신청</NavLink>
            <NavLink to='skon3_3'>앱 승인</NavLink>
            <NavLink to='skon3_4'>앱 가이드</NavLink>
        </nav>
    )
}

export default Skon3Menu;