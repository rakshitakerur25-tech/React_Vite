import Two from './Two.jsx'
import One from './One.jsx'
import {Route,Routes} from 'react-router-dom'
import Navbar from './Navbar.jsx'
const App=()=>{
    return(
        <div>
            <Navbar/>
            <Routes>
                <Route path="/Rakshi"  element={<One/>}/>
                <Route path="/Rakshi2"  element={<Two/>}/>
            </Routes>

        </div>
        )
    }
export default App