import React, { useState } from 'react';

type FormProps = {
	title: string;
	errorText: string;
	handleClick: (email: string, pass: string) => void;
}

const Form: React.FC<FormProps> = ({ title, handleClick, errorText }) => {
	const [email, setEmail] = useState('');
	const [pass, setPass] = useState('');

	return (
		<div>
			<input type="email" placeholder='email' value={email} onChange={(e) => setEmail(e.target.value)} />
			<input type="password" placeholder='password' value={pass} onChange={(e) => setPass(e.target.value)} />
			<button
				onClick={() => handleClick(email, pass)}
				className='cursor-pointer'
			>
				{title}
			</button>
			<p>{errorText}</p>
		</div>
	);
};

export default Form;