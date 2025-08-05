import { useEffect } from "react";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { useAppDispatch } from "../hooks/reduxHooks";
import { setUser, removeUser } from "../store/slices/userSlice";

export const useAuthCheck = () => {
	const dispatch = useAppDispatch();

	useEffect(() => {
		const auth = getAuth();
		const unsubscribe = onAuthStateChanged(auth, async (user) => {
			if (user) {
				const token = await user.getIdToken();
				dispatch(setUser({
					email: user.email,
					id: user.uid,
					token: token,
				}));
			} else {
				dispatch(removeUser());
			}
		});

		return () => unsubscribe();
	}, [dispatch]);
};