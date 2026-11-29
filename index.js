/**
 * 程序员老黄历 Host 半边：注册 `pc_almanac` 工具，并提供面板取数的同源路由。
 * 面板本身由 client.js 渲染。
 */

import { almanac } from './lib/fortune.js';

/** 面板与工具共用路由前缀。 */
const ROUTE = '/dsh-pc-almanac';

/**
 * 解析 ISO 日期（YYYY-MM-DD）为宿主本地时间的当天零点；非法或缺省取今天。
 * @param {string | null | undefined} value
 * @returns {Date}
 */
function resolveDate(value) {
	if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
		const [y, m, d] = value.split('-').map(Number);
		const date = new Date(y, m - 1, d);
		if (date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d) return date;
	}
	return new Date();
}

/** 页面可直接复用的纯文本版黄历。 */
function renderPage(data) {
	const stars = '★'.repeat(data.star) + '☆'.repeat(5 - data.star);
	const list = (items) => items.map((item) => `· ${item.name}${item.reason ? `：${item.reason}` : ''}`);
	const lines = [
		data.heading,
		`运势：${data.fortune}  ${stars}`,
		`${data.labels.direction}：${data.direction}`,
		`${data.labels.drink}：${data.drink}`,
		'',
		`[ ${data.labels.good} ]`,
		...list(data.good),
		'',
		`[ ${data.labels.bad} ]`,
		...list(data.bad),
	];
	return lines.join('\n');
}

/** `locale` 是 Client 半边的能力，Host 侧不依赖它，只声明 `tools`。 */
export const inject = ['tools'];

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx
 */
export function apply(ctx) {
	ctx.effect(() => ctx.tools.register({
		name: 'pc_almanac',
		description: 'Show the programmer fortune almanac (程序员老黄历) for a date: today\'s luck rating, lucky/unlucky activities, seat direction worth facing and drinks to have. The result is deterministic per date.',
		parameters: {
			type: 'object',
			properties: {
				date: { type: 'string', description: 'Date in YYYY-MM-DD; omit for today (host local time)' },
			},
			additionalProperties: false,
		},
		output: {
			schema: {
				type: 'object',
				properties: {
					date: { type: 'string', description: 'Calendar date in YYYY-MM-DD' },
					page: { type: 'string', description: 'Plain-text almanac page' },
				},
				required: ['date', 'page'],
			},
			render: (_args, value) => [{ type: 'text', text: value.page }],
		},
		isConcurrencySafe: () => true,
		execute: async (args) => {
			const data = await almanac(resolveDate(args && args.date));
			return { date: data.date, page: renderPage(data) };
		},
	}), 'dsh-pc-almanac: almanac tool');

	const webServer = ctx.get('webServer', false);
	if (webServer === undefined) return;
	ctx.effect(() => webServer.register({
		kind: 'prefix',
		path: ROUTE,
		handler: async (req, res) => {
			const { pathname, searchParams } = new URL(req.url ?? '/', 'http://localhost');
			if (req.method !== 'GET' || pathname !== `${ROUTE}/today`) {
				send(res, 404, { error: 'not-found' });
				return;
			}
			try {
				send(res, 200, await almanac(resolveDate(searchParams.get('date'))));
			} catch (error) {
				send(res, 500, { error: error instanceof Error ? error.message : String(error) });
			}
		},
	}), 'dsh-pc-almanac: almanac route');
}

function send(res, status, body) {
	res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
	res.end(body === undefined ? '' : JSON.stringify(body));
}
