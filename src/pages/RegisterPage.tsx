import { Link } from 'react-router';
import SignUp from '../components/Form/SignUp';

const RegisterPage = () => {
	return (
		<div>
			<h1 className=''>Register</h1>
			<SignUp/>
			<p>
				Alredy have an account? <Link to={"/login"}>Sign in</Link>
			</p>
		</div>
	);
};

export default RegisterPage;