
import { Outlet } from "react-router-dom";
import Skon2Menu from "./Skon2Menu";

const Skon2 = () => {
    return(
        <div className="skon-layout">
            <aside className="left">
                <Skon2Menu />
            </aside>

            <section className="content">
                <Outlet />
            </section>
        </div>
    )
}

export default Skon2;