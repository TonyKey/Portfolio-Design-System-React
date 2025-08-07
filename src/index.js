import React from 'react'
import ReactDOM from 'react-dom'
import {
  BrowserRouter as Router,
  Route,
  Switch,
  Redirect,
} from 'react-router-dom'

import './style.css'
import Home1 from './views/home1'
import Components from './views/components'
import InnerpageTemplate from './views/innerpage-template'
import Recruitment from './views/recruitment'
import NotFound from './views/not-found'

const App = () => {
  return (
    <Router>
      <Switch>
        <Route component={Home1} exact path="/" />
        <Route component={Components} exact path="/components" />
        <Route component={InnerpageTemplate} exact path="/innerpage-template" />
        <Route component={Recruitment} exact path="/recruitment" />
        <Route component={NotFound} path="**" />
        <Redirect to="**" />
      </Switch>
    </Router>
  )
}

ReactDOM.render(<App />, document.getElementById('app'))
