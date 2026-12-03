import { NavLink } from "react-router-dom";
import "../styles/global.css";

function Sidebar(){
    return(
        <aside className="sidebar">
            <div className="brand">
                <h2>NordicBank</h2>
                <span>Digital Banking </span>
            </div>
            <nav className="navigation">
                <NavLink to="/" end>
                Dashboard 
                </NavLink>

                <NavLink to="/accounts" end>
                Accounts 
                </NavLink>
                <NavLink to="/transactions" end>
                Transactions 
                </NavLink>

                  <NavLink to="/profile" end>
                Profile 
                </NavLink>
            </nav>
            <div className="sidebar-footer">
                <p>NordicBank @2026</p>

            </div>
        </aside>
    );
}
export default Sidebar;