import { Link } from 'react-router';
import Header from '../components/Header/Header';
import Login from '../components/Form/Login';

const LoginPage = () => {
	return (
		<div>
			<h1 className=''>Login</h1>
			<Login/>
			<p>
				Or <Link to={"/register"}>register</Link>
			</p>
		</div>
	);
};

export default LoginPage;