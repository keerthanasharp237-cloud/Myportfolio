import logo from './logo.svg';
import './App.css';
import'bootstrap/dist/css/bootstrap.css';
import'bootstrap/dist/js/bootstrap.bundle.min';
import{Home} from'./components/Home/home';
import {About} from './components/About/about';
import{Navbar} from'./components/Navbar/navbar';
import { Contact } from './components/Contact/contact';
import { Skills } from './components/Skills/skills';
import { Footer } from './components/Footer/footer';
function App() {
  return (
  <>
  <div className='main'>
  <Navbar/>
  <Home/>
  <About/>
  <Skills/>
  <Contact/>
  <Footer/>
  </div>
  </>
  );
}

export default App;
