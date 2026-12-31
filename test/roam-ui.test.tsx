// Roam UI in a real page of a real Pi (`componentPage`): the root carries `data-roam-ui`, the palette reaches the
// page's used colours in both device schemes and in Pi's own Light and Dark choices, and the reading tokens are the
// ones the stylesheet sets.
import assert from "node:assert/strict";
import { it } from "node:test";
import { componentPage } from "@earendil-works/pi-roam/v1/testing/component";
import { waitFor } from "@testing-library/dom";

/** The token's value on the page's root, trimmed. */
function token(name: string): string {
	return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/** The used text colour of the page's body (it inherits the primary text token). */
function ink(): string {
	return getComputedStyle(document.body).color;
}

it("paints the paper palette and the reading tokens, and obeys Pi's own Dark choice", async () => {
	const page = await componentPage({ as: "owner", colorScheme: "light" });
	page.render(null);
	await page.loaded();
	await waitFor(() => assert.equal(document.documentElement.dataset.roamUi, ""));
	assert.equal(getComputedStyle(document.body).backgroundColor, "rgb(255, 252, 240)", "canvas is Flexoki paper");
	assert.equal(ink(), "rgb(16, 15, 15)", "ink");
	assert.equal(token("--semantic-dimension-size-max-width-content-medium"), "38rem");
	assert.equal(token("--semantic-dimension-size-max-width-text"), "38rem");
	assert.equal(token("--semantic-typography-prose-primary-font-size"), "1.0625rem");
	// pi.coding's own width variable: if Pi renames it, the rail returns to Pi's default width and nothing else changes.
	assert.equal(token("--rail-width"), "16.5rem");
	// The person's own Dark choice (data-color-scheme="dark") puts the dark block in.
	document.documentElement.dataset.colorScheme = "dark";
	await waitFor(() => assert.equal(ink(), "rgb(206, 205, 195)"));
	assert.equal(token("--roam-ui-selection"), "#403e3c");
});

it("follows the device into dark: the canvas is Flexoki ink", async () => {
	const page = await componentPage({ as: "owner", colorScheme: "dark" });
	page.render(null);
	await page.loaded();
	await waitFor(() => assert.equal(document.documentElement.dataset.roamUi, ""));
	assert.equal(getComputedStyle(document.body).backgroundColor, "rgb(16, 15, 15)", "canvas is Flexoki ink");
	assert.equal(ink(), "rgb(206, 205, 195)", "soft paper");
});

it("lets Pi's own Light choice win on a device in dark mode", async () => {
	const page = await componentPage({ as: "owner", colorScheme: "dark" });
	page.render(null);
	await page.loaded();
	await waitFor(() => assert.equal(document.documentElement.dataset.roamUi, ""));
	assert.equal(ink(), "rgb(206, 205, 195)", "device dark first");
	document.documentElement.dataset.colorScheme = "light";
	await waitFor(() => assert.equal(ink(), "rgb(16, 15, 15)"));
	assert.equal(getComputedStyle(document.body).backgroundColor, "rgb(255, 252, 240)");
});
