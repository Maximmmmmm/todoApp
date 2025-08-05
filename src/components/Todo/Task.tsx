// src/components/Todo/Task.tsx
import {
	deleteTask,
	editTask,
	toggleTask,
} from "../../store/slices/listSlice";
import { useAppDispatch } from "../../hooks/reduxHooks";
import CustomCheckbox from "./CustomCheckbox";

type Props = {
	task: {
		id: string;
		title: string;
		description: string;
		completed: boolean;
	};
	listId: string;
	shared?: boolean;
	isLast?: boolean;
};


const Task = ({ task, listId, shared, isLast }: Props) => {
	const dispatch = useAppDispatch();

	const handleToggle = () => {
		dispatch(toggleTask({ listId, taskId: task.id }));
	};

	const handleEdit = () => {
		const title = prompt("Нова назва", task.title);
		const description = prompt("Новий опис", task.description);
		if (title && description) {
			dispatch(editTask({ listId, taskId: task.id, title, description }));
		}
	};

	const handleDelete = () => {
		if (confirm("Ви впевнені, що хочете видалити завдання?")) {
			dispatch(deleteTask({ listId, taskId: task.id }));
		}
	};

	return (
		<div className="relative pl-6">
			<div className="absolute top-4 left-0 w-4 h-px bg-black" />
			{!isLast && (
				<div className="absolute top-4 left-2 w-px h-full bg-black" />
			)}

			<div className="flex justify-between items-center gap-2">
				<div>
					<h4 className={`font-bold ${task.completed ? "line-through text-gray-400" : ""}`}>
						{task.title}
					</h4>
					<p className={`text-sm ${task.completed ? "text-gray-400" : ""}`}>
						{task.description}
					</p>
				</div>
				<div className="flex grow shrink basis-full h-px bg-black"></div>
				<div className="flex gap-2 items-center">
					<CustomCheckbox
						id={`task-checkbox-${task.id}`}
						checked={task.completed}
						onChange={handleToggle}
					/>
					{!shared && (
						<>
							<button
								onClick={handleEdit}
								className="text-blue-500 text-sm hover:underline cursor-pointer"
							>
								Редагувати
							</button>
							<button
								onClick={handleDelete}
								className="text-red-500 text-sm hover:underline cursor-pointer"
							>
								Видалити
							</button>
						</>
					)}
				</div>
			</div>
		</div>
	);
};

export default Task;