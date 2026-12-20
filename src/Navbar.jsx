import './App.css'
import {Link} from 'react-router-dom'
const Navbar=()=>{
    return(
        <div className="Nav">
        <ul>
            <Link to="/Rakshi">
                <li>Mens</li>
            </Link>
{/*             <li>Mens</li> */}
<Link to="/Rakshi2">
    <li>Womens</li>
    </Link>

            <li>Kids</li>

        </ul>
        </div>

        )
    }
    export default Navbar