import { Routes, Route} from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import RegistrationPage from './pages/RegistrationPage';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      {/*Public routes*/}
      <Route path='/login' element={<LoginPage/>}/>
      <Route path='/register' element={<RegistrationPage/>}/>

      {/*Protected Routes */}
      <Route element={<ProtectedRoute/>}>
        <Route path="/" element={<DashboardPage/>}/>
      </Route>
    </Routes>
  )
}

export default App;