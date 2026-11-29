/**
 * 把 client-src.jsx 打成宿主可加载的 Client 模块：client.js。
 * 产物外壳固定为 window.__ModuleLoader__.load({ id, factory })，react 等由宿主运行时提供。
 */
import { readFile, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';

const ID = 'dsh-pc-almanac';

const result = await build({
	entryPoints: ['client-src.jsx'],
	bundle: true,
	format: 'cjs',
	jsx: 'automatic',
	external: ['react', 'react-dom', 'react/jsx-runtime'],
	write: false,
	outfile: `${ID}-bundle.js`,
});

const body = result.outputFiles[0].text;
await writeFile('client.js', `window.__ModuleLoader__.load({
\tid: ${JSON.stringify(ID)},
\tfactory: (require) => {
\t\tconst module = { exports: {} };
\t\tconst exports = module.exports;
${body}
\t\treturn module.exports;
\t},
});
`);
console.log('client.js written');
