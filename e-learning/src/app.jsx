import Home from './Home' 
import About from './Abouts'
import Placement from './Placement'
import { useState } from 'react';
function App() {
  const [page, setPage] = useState("home");
  return (
    <>
      <div className="container">
        <div className="navbar">
          <div className="brand-name">
            <h1>E-learning.com</h1>
          </div>

          <ul className="navbar nav">
            <li className="nav-items btn btn-dark p-0 m-2">
              <button onClick={() => setPage("about")}>About us</button>
            </li>
            <li className="nav-items btn btn-dark p-0 m-2">
              <button onClick={() => setPage("placement")}>Placements</button>
            </li>
            <li className="nav-items btn btn-dark p-0 m-2">
              <a href="" className="nav-link text-light">
                courses
              </a>
            </li>
            <li className="nav-items btn btn-dark p-0 m-2">
              <a href="" className="nav-link text-light">
                help
              </a>
            </li>
            <li className="nav-items btn btn-dark p-0 m-2">
              <a href="" className="nav-link text-light">
                login
              </a>
            </li>
          </ul>
        </div>
      </div>



      <div className='container'>
        {page =='home' && <Home/>}
        {page =='about' && <About/>}
        {page =='placement' && <Placement/>}
      </div>
    </>
  );
}



export default App;