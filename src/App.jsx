import './App.css';
import Footer from './components/Footer';
import Header from './components/Header';
import MenuView from './components/Menu';

const App = () => {
  return (
    <>
      <Header />
      <main>
        <MenuView />
      </main>
      <Footer />
    </>
  );
};
export default App;
