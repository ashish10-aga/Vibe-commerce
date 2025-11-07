import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { Container } from '@material-ui/core';
import Navbar from './components/Navbar';
import Products from './components/Products';
import Cart from './components/Cart';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Container>
          <Switch>
            <Route exact path="/" component={Products} />
            <Route path="/cart" component={Cart} />
          </Switch>
        </Container>
      </div>
    </Router>
  );
}

export default App;
