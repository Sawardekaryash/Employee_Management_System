import logo from './logo.svg';
import './App.css';
import {BrowserRouter,Routes,Route} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import AddNew from './Employee/AddNew';
import UpdateById from './Employee/UpdateById';
import DeleteById from './Employee/DeleteById';
import ViewAll from './Employee/ViewAll';

function App() {
  return (
    <div className="App">
      <header> Employee Crud App</header>

          <nav class="navbar navbar-expand-lg navbar-light bg-info">
        <a class="navbar-brand" href="/">
          Employee
      
        </a>
      
        <button 
          class="navbar-toggler" 
          type="button" 
          data-toggle="collapse" 
          data-target="#navbarNavAltMarkup"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
      
        <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div class="navbar-nav">
            <a class="nav-item nav-link" href="/create">New</a>
            <a class="nav-item nav-link" href="/up"> Update</a>
            <a class="nav-item nav-link" href="/remove">Delete</a>
          </div>
        </div>
      </nav>

      <BrowserRouter>
       <Routes>
        <Route path="/" element={<ViewAll></ViewAll>}> </Route>
        <Route path="/create" element={<AddNew></AddNew>}> </Route>
        <Route path="/up" element={<UpdateById></UpdateById>}> </Route>
        <Route path="/remove" element={<DeleteById></DeleteById>}> </Route>


       </Routes>
      
      
      </BrowserRouter>

      
    </div>
  );
}

export default App;
