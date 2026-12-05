import { MONGODB_DB_NAME, MONGODB_URI } from '$app/env/private';
import { MongoClient, ObjectId, type Collection, type Db } from 'mongodb';

export type User = {
	id: string;
	email?: string;
	name?: string;
};

export type Todo = {
	id: string;
	text: string;
	completed: boolean;
	category: string | null;
	createdAt: string;
	updatedAt: string;
};

type TodoDocument = {
	_id: ObjectId;
	userId: string;
	text: string;
	completed: boolean;
	category?: string | null;
	createdAt: Date;
	updatedAt: Date;
};

type CategoryDocument = {
	_id: ObjectId;
	userId: string;
	name: string;
	createdAt: Date;
};

const globalForMongo = globalThis as typeof globalThis & {
	__hw2MongoClient?: MongoClient;
	__hw2MongoPromise?: Promise<MongoClient>;
};

async function getDb(): Promise<Db> {
	if (!MONGODB_URI) throw new Error('MONGODB_URI is not configured');
	if (!globalForMongo.__hw2MongoPromise) {
		globalForMongo.__hw2MongoClient ??= new MongoClient(MONGODB_URI);
		globalForMongo.__hw2MongoPromise = globalForMongo.__hw2MongoClient.connect();
	}
	const client = await globalForMongo.__hw2MongoPromise;
	return client.db(MONGODB_DB_NAME || 'csci5117-homework-2');
}

async function todoCollection(): Promise<Collection<TodoDocument>> {
	return (await getDb()).collection<TodoDocument>('todos');
}

async function categoryCollection(): Promise<Collection<CategoryDocument>> {
	return (await getDb()).collection<CategoryDocument>('categories');
}

function objectId(value: string): ObjectId | null {
	return ObjectId.isValid(value) ? new ObjectId(value) : null;
}

function todoView(todo: TodoDocument): Todo {
	return {
		id: todo._id.toHexString(),
		text: todo.text,
		completed: todo.completed,
		category: todo.category ?? null,
		createdAt: todo.createdAt.toISOString(),
		updatedAt: todo.updatedAt.toISOString()
	};
}

export async function listTodos(userId: string, completed: boolean, category?: string): Promise<Todo[]> {
	const filter: { userId: string; completed: boolean; category?: string } = { userId, completed };
	if (category) filter.category = category;
	const todos = await (await todoCollection()).find(filter).sort({ createdAt: -1 }).toArray();
	return todos.map(todoView);
}

export async function listCategories(userId: string): Promise<string[]> {
	const categories = await (await categoryCollection()).find({ userId }).sort({ name: 1 }).toArray();
	return categories.map((category) => category.name);
}

export async function categoryExists(userId: string, name: string): Promise<boolean> {
	return Boolean(await (await categoryCollection()).findOne({ userId, name }));
}

export async function createCategory(userId: string, name: string): Promise<boolean> {
	if (await categoryExists(userId, name)) return false;
	await (await categoryCollection()).insertOne({
		_id: new ObjectId(),
		userId,
		name,
		createdAt: new Date()
	});
	return true;
}

export async function deleteCategory(userId: string, name: string): Promise<boolean> {
	const result = await (await categoryCollection()).deleteOne({ userId, name });
	return result.deletedCount === 1;
}

export async function findTodo(userId: string, id: string): Promise<Todo | null> {
	const todoId = objectId(id);
	if (!todoId) return null;
	const todo = await (await todoCollection()).findOne({ _id: todoId, userId });
	return todo ? todoView(todo) : null;
}

export async function createTodo(userId: string, text: string, category?: string): Promise<void> {
	const now = new Date();
	await (await todoCollection()).insertOne({
		_id: new ObjectId(),
		userId,
		text,
		completed: false,
		category: category || null,
		createdAt: now,
		updatedAt: now
	});
}

export async function updateTodo(
	userId: string,
	id: string,
	text: string,
	completed: boolean,
	category: string | null = null
): Promise<boolean> {
	const todoId = objectId(id);
	if (!todoId) return false;
	const result = await (await todoCollection()).updateOne(
		{ _id: todoId, userId },
		{ $set: { text, completed, category, updatedAt: new Date() } }
	);
	return result.matchedCount === 1;
}

export async function completeTodo(userId: string, id: string): Promise<boolean> {
	const todoId = objectId(id);
	if (!todoId) return false;
	const result = await (await todoCollection()).updateOne(
		{ _id: todoId, userId },
		{ $set: { completed: true, updatedAt: new Date() } }
	);
	return result.matchedCount === 1;
}

export async function uncompleteTodo(userId: string, id: string): Promise<boolean> {
	const todoId = objectId(id);
	if (!todoId) return false;
	const result = await (await todoCollection()).updateOne(
		{ _id: todoId, userId },
		{ $set: { completed: false, updatedAt: new Date() } }
	);
	return result.matchedCount === 1;
}
