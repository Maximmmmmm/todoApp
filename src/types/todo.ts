export interface Task {
	id: string;
	title: string;
	description: string;
	completed: boolean;
}

export interface TodoList {
	id: string;
	name: string;
	tasks: Task[];
	shared?: boolean;
}
