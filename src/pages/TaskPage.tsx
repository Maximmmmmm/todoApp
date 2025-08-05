import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuthCheck } from "../hooks/useAuth";
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import { removeUser } from "../store/slices/userSlice";
import Header from "../components/Header/Header";
import TodoList from "../components/Todo/TodoList";

const TaskPage = () => {

	useAuthCheck();

	const navigate = useNavigate();

	const isAuth = useAppSelector(state => Boolean(state.user));

	useEffect(() => {
		if (!isAuth) navigate("/login")
	}, [])

	return (
		<div>
			<Header />
			<TodoList shared={false} />
		</div>
	);
};

export default TaskPage;