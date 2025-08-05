import { useAppSelector } from "../../hooks/reduxHooks";
import TaskList from "./TaskList";
import { useModal } from "../../hooks/useModal";
import ListModal from "./Modals/ListModal";
import type { TodoList as TodoListType } from "../../types/todo";

type Props = {
  shared: boolean;
};

const TodoList = ({ shared }: Props) => {
  const { open, close, isOpen } = useModal();
  const lists = useAppSelector((state): TodoListType[] =>
    state.lists.lists.filter((list) => Boolean(list.shared) === shared)
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">
          {shared ? "Спільні завдання" : "Мої завдання"}
        </h2>
        {!shared && (
          <button
            onClick={open}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition cursor-pointer"
          >
            Додати список
          </button>
        )}
      </div>

      {lists.map((list) => (
        <TaskList key={list.id} list={list} />
      ))}

      {!shared && isOpen && <ListModal onClose={close} />}
    </div>
  );
};

export default TodoList;
