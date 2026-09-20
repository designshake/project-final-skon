import { NavLink } from "react-router-dom";

const Skon2Menu = () => {
    return(
        <div className="skon-menu">
            <NavLink to='skon2_1'>데이타맵</NavLink>
            <NavLink to='skon2_2'>데이타 카달로그</NavLink>
        </div>
    )
};

export default Skon2Menu;