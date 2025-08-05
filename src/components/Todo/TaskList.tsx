// src/components/Todo/TaskList.tsx
import { useModal } from "../../hooks/useModal";
import TaskModal from "./Modals/TaskModal";
import { useAppDispatch } from "../../hooks/reduxHooks";
import { deleteList, editList } from "../../store/slices/listSlice";
import Task from "./Task";

type Props = {
	list: {
		id: string;
		name: string;
		tasks: any[];
		shared?: boolean;
	};
};

const TaskList = ({ list }: Props) => {
	const { isOpen, open, close } = useModal();
	const dispatch = useAppDispatch();

	const handleDelete = () => {
		if (confirm("Ви впевнені, що хочете видалити список?")) {
			dispatch(deleteList(list.id));
		}
	};

	const handleRename = () => {
		const name = prompt("Нова назва списку", list.name);
		if (name) dispatch(editList({ id: list.id, name }));
	};

	return (
		<div className="relative pl-6 mb-10">
			<div className="absolute top-6 bottom-0 left-2 w-px bg-black" />
			<div className="flex items-center mb-4">
				<h3 className="text-xl font-semibold">{list.name}</h3>
				{!list.shared && (
					<div className="ml-auto flex gap-2">
						<button onClick={handleRename} className="text-blue-500 hover:underline cursor-pointer">
							Редагувати
						</button>
						<button onClick={handleDelete} className="text-red-500 hover:underline cursor-pointer">
							Видалити
						</button>
						<button onClick={open} className="text-green-500 hover:underline cursor-pointer">
							+ Завдання
						</button>
					</div>
				)}
			</div>

			{list.tasks.length === 0 && (
				<p className="text-gray-400 italic ml-6">Завдань поки немає</p>
			)}

			<div className="space-y-2">
				{list.tasks.map((task, index) => (
					<Task
						key={task.id}
						task={task}
						listId={list.id}
						shared={!!list.shared}
						isLast={index === list.tasks.length - 1}
					/>
				))}
			</div>

			{isOpen && <TaskModal listId={list.id} onClose={close} />}
		</div>
	);

};

export default TaskList;