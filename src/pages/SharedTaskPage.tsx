import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAppSelector } from '../hooks/reduxHooks';
import { useAuthCheck } from '../hooks/useAuth';
import Header from '../components/Header/Header';
import TodoList from '../components/Todo/TodoList';

const SharedTaskPage = () => {

	useAuthCheck();

	const navigate = useNavigate();

	const isAuth = useAppSelector(state => Boolean(state.user));

	useEffect(() => {
		if (!isAuth) navigate("/login")
	}, [])

	return (
		<div>
			<Header />
			<TodoList shared={true} />
		</div>
	);
};

export default SharedTaskPage;