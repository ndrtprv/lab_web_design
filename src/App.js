import './App.css';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import Landing from './components/landing/Landing';
import {Route, Routes} from 'react-router-dom';

function App() {
  return (
      <div className='App'>
        <Routes>
          <Route exact path='/'
            element={
              <>
                <Header />
                <Landing />
                <Footer />
              </>
            }
          >
          </Route>
          <Route path='/about'
            element={
              <>
                <Header />
                <Landing />
                <Footer />
              </>
            }
          >
          </Route>
          <Route path='/staff'
            element={
              <>
                <Header />
                <Landing />
                <Footer />
              </>
            }
          >
          </Route>
          <Route path='/fundraisings'
            element={
              <>
                <Header />
                <Landing />
                <Footer />
              </>
            }
          >
          </Route>
          <Route path='/results'
            element={
              <>
                <Header />
                <Landing />
                <Footer />
              </>
            }
          >
          </Route>
          <Route path='/contacts'
            element={
              <>
                <Header />
                <Landing />
                <Footer />
              </>
            }
          >
          </Route>
          <Route path='/faq'
            element={
              <>
                <Header />
                <Landing />
                <Footer />
              </>
            }
          >
          </Route>
          <Route path='/login'
            element={
              <>
                <Landing />
                <Footer />
              </>
            }
          >
          </Route>
          <Route path='/signup'
            element={
              <>
                <Landing />
                <Footer />
              </>
            }
          >
          </Route>
        </Routes>
      </div>
  );
}

export default App;