import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	AUTH0_DOMAIN: {},
	AUTH0_CLIENT_ID: {},
	AUTH0_CLIENT_SECRET: {},
	AUTH0_BASE_URL: {},
	MONGODB_URI: {},
	MONGODB_DB_NAME: {}
});
