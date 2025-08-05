// src/components/Modals/ListModal.tsx
import { useState } from "react";
import { useAppDispatch } from "../../../hooks/reduxHooks";
import { addList } from "../../../store/slices/listSlice";

type Props = {
	onClose: () => void;
};

const ListModal = ({ onClose }: Props) => {
	const dispatch = useAppDispatch();
	const [name, setName] = useState("");

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (!name.trim()) return;
		dispatch(addList({ name }));
		onClose();
	};

	return (
		<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
			<div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
				<h2 className="text-xl font-semibold mb-4">Новий список</h2>
				<form onSubmit={handleSubmit}>
					<input
						type="text"
						placeholder="Назва списку"
						value={name}
						onChange={(e) => setName(e.target.value)}
						className="w-full border px-3 py-2 rounded mb-4 focus:outline-none"
					/>
					<div className="flex justify-end gap-2">
						<button
							type="button"
							onClick={onClose}
							className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
						>
							Скасувати
						</button>
						<button
							type="submit"
							className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
						>
							Додати
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default ListModal;