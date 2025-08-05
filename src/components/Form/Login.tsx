import Form from './Form';
import { useAppDispatch } from '../../hooks/reduxHooks';
import { setUser } from '../../store/slices/userSlice';
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from 'react-router';
import { useState } from 'react';

const Login = () => {
	const dispathc = useAppDispatch();
	const navigate = useNavigate();

	const [errorText, setErrorText] = useState("");

	const handleLogin = (email: string, password: string) => {
		const auth = getAuth();
		signInWithEmailAndPassword(auth, email, password)
			.then(async (userCredential) => {
				const user = userCredential.user

				const token = await user.getIdToken();

				dispathc(setUser({
					email: user.email,
					id: user.uid,
					token: token,
				}))

				navigate('/', { replace: true });
			})
			.catch((error) => {
				const errorCode = error.code;
				const errorMessage = error.message;
				console.log(errorCode);
				console.log(errorMessage);
				setErrorText("Password or Email is incorrect")
			});
	}


	return (
		<Form title='sign in' errorText={errorText} handleClick={handleLogin}></Form>
	);
};

export default Login;