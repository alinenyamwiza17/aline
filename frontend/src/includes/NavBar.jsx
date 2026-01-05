import {Link} from 'react-router-dom'
const NavBar=()=>{
    return(
        <div>
            <nav>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/About">About</Link></li>
              <li><Link to="/Contact">contact</Link></li>  
            </ul>
            </nav>
        </div>
    )
}
export default NavBar;
