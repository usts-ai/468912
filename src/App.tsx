import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <HomePage />
      </main>
      <Footer />
    </div>
  );
}

export default App;
