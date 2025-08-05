// src/components/Modals/TaskModal.tsx
import { useState } from "react";
import { useAppDispatch } from "../../../hooks/reduxHooks";
import { addTask } from "../../../store/slices/listSlice";

type Props = {
	onClose: () => void;
	listId: string;
};

const TaskModal = ({ onClose, listId }: Props) => {
	const dispatch = useAppDispatch();
	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (!title.trim() || !description.trim()) return;
		dispatch(addTask({ listId, title, description }));
		onClose();
	};

	return (
		<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
			<div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
				<h2 className="text-xl font-semibold mb-4">Нове завдання</h2>
				<form onSubmit={handleSubmit}>
					<input
						type="text"
						placeholder="Назва"
						value={title}
						onChange={(e) => setTitle(e.target.value)}
						className="w-full border px-3 py-2 rounded mb-3 focus:outline-none"
					/>
					<textarea
						placeholder="Опис"
						value={description}
						onChange={(e) => setDescription(e.target.value)}
						className="w-full border px-3 py-2 rounded mb-4 focus:outline-none resize-none h-24"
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
							className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
						>
							Додати
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default TaskModal;