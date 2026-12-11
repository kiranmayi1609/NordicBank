import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Layout  from './components/Layout';
import Dashboard from './pages/Dashboard';
import Register from "./pages/Register";

import './App.css'
import Login from './pages/Login';
import Transactions from "./pages/Transactions";
import Transfer from "./pages/Transfer";

function Accounts(){
  return <h1 className='text-2xl font-bold'>Accounts</h1>
}

// function Transactions(){
//   return <h1 className='text-2xl font-bold'>Transactions</h1>
// }

function Profile(){
  return <h1 className='text-2xl font-bold'>Profile</h1>
}

function App() {

  return (
    <BrowserRouter>
    <Routes>
      /*page without the dashboard layout */ */
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register />} />
      /**Pages with the dashboard layout */
      <Route element={<Layout/>}>
       <Route path ="/"element={<Dashboard/>}></Route>
        <Route path="/accounts" element={<Accounts/>}/>
          <Route path="/transactions" element={<Transactions/>}/>
          <Route path="/transfer" element={<Transfer />} />
         <Route path="/profile" element={<Profile/>}/>
        
      </Route>
    </Routes>
    </BrowserRouter>
    
  )
}

export default App;
