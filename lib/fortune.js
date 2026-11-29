/**
 * 程序员老黄历的运势生成。
 *
 * 逻辑逐条移植自 leizongmin/programmer-calendar（MIT）的 `lib/calendar.js`：
 * 以「年*10000 + 月*100 + 日」为种子做平方取中式的伪随机，因此同一天的
 * 宜 / 忌 / 朝向 / 饮品完全可复现，换了时间、换了机器都一样。
 * 只去掉了两处原版副作用：启动时联网拉 `define.json`、把结果 append 进
 * ToDoList。节日（`specials`）原版写死在 2015 年前后，这里保留数据结构不生效。
 */

import { readFile } from 'node:fs/promises';

const SOURCE = new URL('./define.json', import.meta.url);

let cache;

/** @returns {Promise<object>} */
async function load() {
	if (cache !== undefined) return cache;
	cache = JSON.parse(await readFile(SOURCE, 'utf8'));
	return cache;
}

const ENTRY = '程序员老黄历';
const WEEKEND_NOTE = '周末版';
const LABELS = { seal: '宜忌', good: '宜', bad: '忌', direction: '座位朝向', drink: '今日宜饮' };
/** 按星级给的一句运势。 */
const FORTUNE = [
	'宜 coding，忌摸鱼',
	'平稳开发，适合写测试；稳中求进，稍安勿躁',
	'略有波动，改 bug 前先备份',
	'运势低走，别急着重构',
];

/**
 * 原版 `random(dayseed, indexseed)`：迭代平方取模，11117 是质数。
 * @param {number} dayseed
 * @param {number} indexseed
 */
function random(dayseed, indexseed) {
	let n = dayseed % 11117;
	for (let i = 0; i < 100 + indexseed; i += 1) {
		n = n * n;
		n %= 11117;
	}
	return n;
}

/** 从数组中等概率挑一个。 */
function pick(arr, seed) {
	return arr[random(seed, 2) % arr.length];
}

function pad(n) {
	return String(n).padStart(2, '0');
}

/**
 * 某一天的完整运势。
 * @param {Date} [date] - 取哪一天，默认今天（宿主本地时区）
 * @returns {Promise<{ date: string, iday: number, isWeekend: boolean, heading: string,
 *   fortune: string, direction: string, drink: string, star: number, entry: string,
 *   weekendNote: string, labels: object,
 *   good: Array<{ name: string, reason: string }>, bad: Array<{ name: string, reason: string }> }>}
 */
export async function almanac(date = new Date()) {
	const define = await load();
	const y = date.getFullYear();
	const m = date.getMonth() + 1;
	const d = date.getDate();
	const iday = y * 10000 + m * 100 + d;
	const day = date.getDay();
	const weekend = day === 0 || day === 6;

	const pool = weekend ? define.activities.filter((item) => item.weekend) : define.activities;
	const numGood = random(iday, 98) % 3 + 2;
	const numBad = random(iday, 87) % 3 + 2;

	// 原版 pickRandom：从副本里逐个删到只剩 size 个，删的落点也由当天种子决定。
	const remain = pool.slice();
	for (let j = 0; j < pool.length - (numGood + numBad); j += 1) {
		remain.splice(random(iday, j) % remain.length, 1);
	}
	const events = remain.map((item) => parse(item, iday, define));

	const stars = random(iday, 6) % 5 + 1;

	return {
		date: `${y}-${pad(m)}-${pad(d)}`,
		iday,
		isWeekend: weekend,
		heading: `今天是 ${y} 年 ${m} 月 ${d} 日 星期${define.weeks[day]}`,
		fortune: FORTUNE[stars >= 4 ? 0 : stars >= 3 ? 1 : stars >= 2 ? 2 : 3],
		entry: ENTRY,
		weekendNote: WEEKEND_NOTE,
		labels: LABELS,
		direction: pick(define.directions, iday),
		drink: pickRandom(define.drinks, 2, iday).join('，'),
		star: stars,
		good: events.slice(0, numGood).map((item) => ({ name: item.name, reason: item.good })),
		bad: events.slice(numGood, numGood + numBad).map((item) => ({ name: item.name, reason: item.bad })),
	};
}

/** 替换事件名里的 `%v` 变量名、`%t` 工具、`%l` 行数。 */
function parse(event, iday, define) {
	let name = event.name;
	if (name.includes('%v')) name = name.replace('%v', define.varNames[random(iday, 12) % define.varNames.length]);
	if (name.includes('%t')) name = name.replace('%t', define.tools[random(iday, 11) % define.tools.length]);
	if (name.includes('%l')) name = name.replace('%l', String((random(iday, 12) % 247) + 30));
	return { name, good: event.good, bad: event.bad };
}

/** 原版 `pickRandom(array, size)`：依赖当日种子。 */
function pickRandom(array, size, iday) {
	const result = array.slice();
	for (let j = 0; j < array.length - size; j += 1) {
		result.splice(random(iday, j) % result.length, 1);
	}
	return result;
}
