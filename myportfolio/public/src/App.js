import logo from './logo.svg';
import './App.css';
import'bootstrap/dist/css/bootstrap.css';
import'bootstrap/dist/js/bootstrap.bundle.min';
import{Home} from'./components/Home/home';
import {About} from './components/About/about';
import{Navbar} from'./components/Navbar/navbar';
function App() {
  return (
  <>
  <Navbar/>
  <Home/>
  <About/>
  </>
  );
}

export default App;
