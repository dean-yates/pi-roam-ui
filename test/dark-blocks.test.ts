// The two dark blocks of roam-ui.module.css hold the same tokens: the one for a device in dark mode and the one for
// Pi's own Dark choice. They are written out twice (see the comment in the stylesheet), so a node test keeps them from
// drifting apart.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { it } from "node:test";

const css = readFileSync(new URL("../roam-ui.module.css", import.meta.url), "utf8");

/** The `--name: value;` declarations between `open` and the next closing brace at `close`. */
function tokensIn(open: string, close: string): Map<string, string> {
	const from = css.indexOf(open);
	assert.ok(from >= 0, `found ${open}`);
	const start = from + open.length;
	const end = css.indexOf(close, start);
	assert.ok(end >= 0, `closed ${open}`);
	const tokens = new Map<string, string>();
	for (const line of css.slice(start, end).split("\n")) {
		const match = /^\s*(--[a-z0-9-]+):\s*([^;]+);\s*$/.exec(line);
		if (match !== null) tokens.set(match[1] as string, match[2] as string);
	}
	return tokens;
}

const light = tokensIn("html:root[data-roam-ui] {", "\n}");
const deviceDark = tokensIn("html:root[data-roam-ui]:not([data-color-scheme]) {", "\n\t}");
const choiceDark = tokensIn('html:root[data-roam-ui][data-color-scheme="dark"] {', "\n}");

it("the device-dark and choice-dark blocks declare the same tokens and values", () => {
	assert.deepEqual([...choiceDark], [...deviceDark]);
});

it("every dark token is declared in the light block too, and both dark blocks carry the selection colour", () => {
	for (const name of deviceDark.keys()) {
		assert.ok(light.has(name), `${name} is declared in the light block`);
	}
	for (const block of [deviceDark, choiceDark]) {
		assert.ok(block.has("--roam-ui-selection"), "--roam-ui-selection is in every dark block");
	}
	assert.ok(light.has("--roam-ui-selection"), "--roam-ui-selection is in the light block");
});
