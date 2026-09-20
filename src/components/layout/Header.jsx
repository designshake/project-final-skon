import { NavLink } from "react-router-dom";


const Header = () => {
    return (
        <div className="headerList">
            <h1 className="logo">로고</h1>
            <div className="menuArea">
                <NavLink to='/skon1'>공통</NavLink>
                <NavLink to='/skon2'>데이타</NavLink>
                <NavLink to='/skon3'>분석</NavLink>
                <NavLink to='/skon4'>앱가상화</NavLink>
            </div>
            <div className="infoArea">
                인포정보
            </div>
        </div>
    )
}

export default Header;

{/* 
    <NavLink to="/skon1">SKON1</NavLink>
    <NavLink to="/skon2">SKON2</NavLink>
    <NavLink to="/skon3">SKON3</NavLink>
    <NavLink to="/skon4">SKON4</NavLink>
*/}