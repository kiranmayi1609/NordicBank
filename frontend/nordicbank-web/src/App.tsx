import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Layout  from './components/Layout';
import Dashboard from './pages/Dashboard';

import './App.css'

function Accounts(){
  return <h1>Accounts</h1>
}

function Transactions(){
  return <h1>Transactions</h1>
}

function Profile(){
  return <h1>Profile</h1>
}

function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path ="/"element={<Layout/>}>
        <Route path="/accounts" element={<Accounts/>}/>
          <Route path="/transactions" element={<Transactions/>}/>
         <Route path="/profile" element={<Profile/>}/>
        
      </Route>
    </Routes>
    </BrowserRouter>
    
  )
}

export default App;
