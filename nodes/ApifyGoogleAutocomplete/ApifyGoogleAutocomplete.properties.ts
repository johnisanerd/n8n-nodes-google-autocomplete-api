import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';

/**
 * Build the Apify Actor input from node parameters.
 * Only the real Actor inputs are sent; the Output / Fields parameters shape the
 * data we return, they are not part of the Actor input.
 */
export function buildActorInput(
	context: IExecuteFunctions,
	itemIndex: number,
	defaultInput: Record<string, any>,
): Record<string, any> {
	return {
		...defaultInput,
		queries: [context.getNodeParameter('query', itemIndex)],
		gl: context.getNodeParameter('gl', itemIndex),
		hl: context.getNodeParameter('hl', itemIndex),
	};
}

const resourceProperties: INodeProperties[] = [
	{
		displayName: 'Resource',
		name: 'resource',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Suggestion',
				value: 'suggestion',
			},
		],
		default: 'suggestion',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['suggestion'],
			},
		},
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get autocomplete suggestions',
				description: 'Get search autocomplete suggestions for a query',
			},
		],
		default: 'get',
	},
];

const actorProperties: INodeProperties[] = [
	{
		displayName: 'Search Query',
		name: 'query',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. coffee near',
		description: 'The partial query to get autocomplete suggestions for',
		displayOptions: { show: { resource: ['suggestion'], operation: ['get'] } },
	},
	{
		displayName: 'Country Code',
		name: 'gl',
		type: 'string',
		default: 'us',
		placeholder: 'e.g. us',
		description: 'Two-letter country code the suggestions are localized for',
		displayOptions: { show: { resource: ['suggestion'], operation: ['get'] } },
	},
	{
		displayName: 'Language Code',
		name: 'hl',
		type: 'string',
		default: 'en',
		placeholder: 'e.g. en',
		description: 'Two-letter language code for the suggestions',
		displayOptions: { show: { resource: ['suggestion'], operation: ['get'] } },
	},
];

const outputProperties: INodeProperties[] = [
	{
		displayName: 'Output',
		name: 'output',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['suggestion'], operation: ['get'] } },
		options: [
			{
				name: 'Raw',
				value: 'raw',
				description: 'Return every field the API produces for each suggestion',
			},
			{
				name: 'Selected Fields',
				value: 'selected',
				description: 'Choose exactly which fields to return',
			},
			{
				name: 'Simplified',
				value: 'simplified',
				description: 'Return a compact set of the most useful suggestion fields',
			},
		],
		default: 'simplified',
		description: 'How much data to return for each suggestion',
	},
	{
		displayName: 'Fields to Include',
		name: 'fields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['suggestion'], operation: ['get'], output: ['selected'] },
		},
		options: [
			{ name: 'Position', value: 'position' },
			{ name: 'Query', value: 'query' },
			{ name: 'Result Type', value: 'result_type' },
			{ name: 'Value', value: 'value' },
		],
		default: ['value', 'query', 'position'],
		description: 'Which fields to return when Output is set to Selected Fields',
	},
];

const authenticationProperties: INodeProperties[] = [
	{
		displayName: 'Authentication',
		name: 'authentication',
		type: 'options',
		options: [
			{
				name: 'API Key',
				value: 'apifyApi',
			},
			{
				name: 'OAuth2',
				value: 'apifyOAuth2Api',
			},
		],
		default: 'apifyApi',
		description: 'Choose which authentication method to use',
	},
];

export const properties: INodeProperties[] = [
	...resourceProperties,
	...actorProperties,
	...outputProperties,
	...authenticationProperties,
];
