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

type SessionDocument = {
	_id: string;
	user: User;
	expiresAt: Date;
};

const globalForMongo = globalThis as typeof globalThis & {
	__hw2MongoClient?: MongoClient;
	__hw2MongoPromise?: Promise<MongoClient>;
};

function randomToken(): string {
	const bytes = new Uint8Array(32);
	crypto.getRandomValues(bytes);
	return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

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

async function sessionCollection(): Promise<Collection<SessionDocument>> {
	return (await getDb()).collection<SessionDocument>('sessions');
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

export async function createSession(user: User, expiresAt: Date): Promise<string> {
	const token = randomToken();
	await (await sessionCollection()).insertOne({ _id: token, user, expiresAt });
	return token;
}

export async function getSession(token: string): Promise<User | null> {
	const session = await (await sessionCollection()).findOne({ _id: token });
	if (!session) return null;
	if (session.expiresAt <= new Date()) {
		await (await sessionCollection()).deleteOne({ _id: token });
		return null;
	}
	return session.user;
}

export async function deleteSession(token: string): Promise<void> {
	await (await sessionCollection()).deleteOne({ _id: token });
}

export async function listTodos(userId: string, completed: boolean, category?: string): Promise<Todo[]> {
	const filter: { userId: string; completed: boolean; category?: string } = { userId, completed };
	if (category) filter.category = category;
	const todos = await (await todoCollection()).find(filter).sort({ createdAt: -1 }).toArray();
	return todos.map(todoView);
}

export async function listCategories(userId: string): Promise<string[]> {
	const todos = await (await todoCollection())
		.find({ userId, category: { $exists: true, $nin: [null, ''] } }, { projection: { category: 1 } })
		.toArray();
	return [...new Set(todos.map((todo) => todo.category).filter((category): category is string => Boolean(category)))].sort();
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
	completed: boolean
): Promise<boolean> {
	const todoId = objectId(id);
	if (!todoId) return false;
	const result = await (await todoCollection()).updateOne(
		{ _id: todoId, userId },
		{ $set: { text, completed, updatedAt: new Date() } }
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
