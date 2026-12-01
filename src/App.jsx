import './App.css';
import Footer from './components/Footer';
import Header from './components/Header';
import ContactInformation from './views/ContactInformation';

const App = () => {
  return (
    <>
      <Header />
      <main>
        <ContactInformation />
      </main>
      <Footer />
    </>
  );
};
export default App;
