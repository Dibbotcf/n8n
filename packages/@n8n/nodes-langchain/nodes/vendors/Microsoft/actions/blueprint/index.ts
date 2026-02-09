import type { INodeProperties } from 'n8n-workflow';

import * as getAll from './getAll.operation';
import * as update from './update.operation';

export { getAll, update };

export const description: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many blueprints',
				action: 'Get many blueprints',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a blueprint',
				action: 'Update a blueprint',
			},
		],
		default: 'getAll',
		displayOptions: {
			show: {
				resource: ['blueprint'],
			},
		},
	},
	...getAll.description,
	...update.description,
];
