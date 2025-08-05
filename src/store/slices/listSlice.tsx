import { createSlice, nanoid } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface Task {
	id: string;
	title: string;
	description: string;
	completed: boolean;
}

interface TodoList {
	id: string;
	name: string;
	tasks: Task[];
	shared?: boolean;
}

interface ListsState {
	lists: TodoList[];
}

const initialState: ListsState = {
	lists: [
		{
			id: "1",
			name: "List",
			shared: true,
			tasks: [
				{ id: "1", title: "Shared Task 1", description: "Test", completed: false },
			],
		},
	],
};

const listsSlice = createSlice({
	name: "lists",
	initialState,
	reducers: {
		addList: (state, action: PayloadAction<{ name: string }>) => {
			state.lists.push({ id: nanoid(), name: action.payload.name, tasks: [] });
		},
		editList: (state, action: PayloadAction<{ id: string; name: string }>) => {
			const list = state.lists.find((l) => l.id === action.payload.id);
			if (list) list.name = action.payload.name;
		},
		deleteList: (state, action: PayloadAction<string>) => {
			state.lists = state.lists.filter((l) => l.id !== action.payload);
		},
		addTask: (
			state,
			action: PayloadAction<{ listId: string; title: string; description: string }>
		) => {
			const list = state.lists.find((l) => l.id === action.payload.listId);
			if (list) {
				list.tasks.push({
					id: nanoid(),
					title: action.payload.title,
					description: action.payload.description,
					completed: false,
				});
			}
		},
		editTask: (
			state,
			action: PayloadAction<{
				listId: string;
				taskId: string;
				title: string;
				description: string;
			}>
		) => {
			const list = state.lists.find((l) => l.id === action.payload.listId);
			const task = list?.tasks.find((t) => t.id === action.payload.taskId);
			if (task) {
				task.title = action.payload.title;
				task.description = action.payload.description;
			}
		},
		deleteTask: (state, action: PayloadAction<{ listId: string; taskId: string }>) => {
			const list = state.lists.find((l) => l.id === action.payload.listId);
			if (list) {
				list.tasks = list.tasks.filter((t) => t.id !== action.payload.taskId);
			}
		},
		toggleTask: (state, action: PayloadAction<{ listId: string; taskId: string }>) => {
			const list = state.lists.find((l) => l.id === action.payload.listId);
			const task = list?.tasks.find((t) => t.id === action.payload.taskId);
			if (task) task.completed = !task.completed;
		},
	},
});

export const {
	addList,
	editList,
	deleteList,
	addTask,
	editTask,
	deleteTask,
	toggleTask,
} = listsSlice.actions;
export default listsSlice.reducer;