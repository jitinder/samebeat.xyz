import { createRoute, OpenAPIHono, z } from '@hono/zod-openapi';
import { Scalar } from '@scalar/hono-api-reference'

const app = new OpenAPIHono();

app.get('/docs', Scalar({ url: '/spec' }))

const rootRoute = createRoute({
	method: 'get',
	path: '/healthz',
	responses: {
		200: {
			description: 'Health check',
			content: {
				'text/plain': {
					example: 'OK',
					schema: z.string(),
				},
			},
		},
	},
});

app.openapi(rootRoute, (c) => {
	return c.text('OK');
});

app.doc('/spec', {
	openapi: '3.0.0',
	info: {
		title: 'SameBeat API',
		description: 'API for the SameBeat project',
		version: '0.0.1',
	},
});

export default app;
