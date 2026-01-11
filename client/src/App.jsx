import Navbar from './components/Navbar';
import Home from './components/Home';
import Quality from './components/Quality';
import Collections from './components/Collections';
import Factory from './components/Factory';
// import Contact from './components/Contact';
import Footer from './components/Footer';
import Connect from './components/Connect';

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <Quality />
      <Collections />
      <Factory />
      {/* <Contact /> */}
      <Connect />
      <Footer />
    </>
  )
}

export default App