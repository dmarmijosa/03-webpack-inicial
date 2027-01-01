const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const projectRoot = path.resolve(__dirname, '..');

for (const mode of ['development', 'production']) {
    test(`compila ${mode} con HTML, CSS, JS y logotipo válidos`, async (context) => {
        const outputDirectory = await fs.mkdtemp(path.join(os.tmpdir(), 'webpack-demo-'));
        context.after(() => fs.rm(outputDirectory, { recursive: true, force: true }));
        await fs.writeFile(path.join(outputDirectory, 'obsoleto.txt'), 'no debe quedar');
        const buildScript = mode === 'production' ? 'build' : 'build:dev';
        execFileSync('npm', ['run', buildScript, '--', '--output-path', outputDirectory], {
            cwd: projectRoot,
            stdio: 'pipe',
        });
        await assert.rejects(fs.access(path.join(outputDirectory, 'obsoleto.txt')), { code: 'ENOENT' });

        const html = await fs.readFile(path.join(outputDirectory, 'index.html'), 'utf8');
        assert.match(html, /lang=["']?es(?:["']|\s|>)/);
        const references = [...html.matchAll(/\b(?:src|href)=(?:"([^"]+)"|'([^']+)'|([^\s>]+))/g)]
            .map((match) => match[1] ?? match[2] ?? match[3]);
        assert.equal(references.length, 4);

        const contents = new Map();
        for (const reference of references) {
            assert.match(reference, /^(assets|css|js)\/[\w.-]+$/);
            contents.set(reference, await fs.readFile(path.join(outputDirectory, reference)));
        }
        const imagePath = references.find((reference) => reference.endsWith('.png'));
        assert.ok(imagePath);
        assert.deepEqual(contents.get(imagePath), await fs.readFile(
            path.join(projectRoot, 'src/assets/img/webpack-logo.png')));
        const css = references.filter((reference) => reference.endsWith('.css'))
            .map((reference) => contents.get(reference).toString('utf8')).join('\n');
        assert.match(css, /color:\s*indigo/);
        assert.match(css, /width:\s*150px/);
        const scriptPath = references.find((reference) => reference.endsWith('.js'));
        assert.ok(scriptPath);
        assert.match(contents.get(scriptPath).toString('utf8'), /Fernando/);

        if (mode === 'production') {
            assert.ok(references.every((reference) => /\.[a-f0-9]{20}\.[a-z]+$/.test(reference)));
        } else {
            assert.equal(scriptPath, 'js/index.js');
        }
    });
}
