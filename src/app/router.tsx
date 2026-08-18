import { Route, Routes } from 'react-router'
import App from '../App'

function AppRouter(){
    return(
    <Routes>
        <Route path="/" element={<App />} />
    </Routes>
    )
}

export default AppRouter