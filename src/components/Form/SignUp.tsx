import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { useAppDispatch } from '../../hooks/reduxHooks';
import { setUser } from '../../store/slices/userSlice';
import Form from "./Form";
import { useNavigate } from "react-router";
import { useState } from "react";

const SignUp = () => {
	const dispathc = useAppDispatch();
	const navigate = useNavigate();

	const [errorText, setErrorText] = useState("");

	const handleRegister = (email: string, password: string) => {
		const auth = getAuth();
		createUserWithEmailAndPassword(auth, email, password)
			.then(async (userCredential) => {
				console.log("200 succeed");
				const user = userCredential.user;
				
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
				console.log(errorCode + " " + errorMessage);
				setErrorText("There an issue with creating an account")
			});
	}

	return (
		<Form title="register" errorText={errorText} handleClick={handleRegister}></Form>
	);
};

export default SignUp;