import useAction from './hooks/useAction';
import useAppState from './hooks/useAppState';
import {useEffect} from 'react';
import Navbar from './components/Navbar';
import ShoppingForm from './components/ShoppingForm';
import ShoppingList from './components/ShoppingList';
import {Route,Routes,Navigate} from 'react-router';
import LoginPage from './components/LoginPage';
function App() {
  
	const {getList} = useAction();
	const {loading,error,isLogged,token} = useAppState();
	
	useEffect(() => {
		if(isLogged) {
			getList(token);
		}
	},[isLogged])
  
	let messageArea = <h4 style={{"height":"20px","textAlign":"center"}}></h4>
	if(loading) {
		messageArea = <h4 style={{"height":"20px","textAlign":"center"}}>Loading...</h4>
	}
	if(error) {
		messageArea = <h4 style={{"height":"20px","textAlign":"center"}}>{error}</h4>
	}
	if(isLogged) {
		return (
			<>
				<Navbar />
				{messageArea}
				<Routes>
					<Route path="/" element={<ShoppingList />}/>
					<Route path="/form" element={<ShoppingForm />}/>
					<Route path="*" element={<Navigate to="/"/>}/>
				</Routes>
			</>
		)
	} else {
		return(
			<>
				<Navbar />
				{messageArea}
				<Routes>
					<Route path="/" element={<LoginPage />}/>
					<Route path="*" element={<Navigate to="/"/>}/>
				</Routes>
			</>
		)
	}
}

export default App
