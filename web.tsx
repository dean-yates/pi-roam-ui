// Roam UI: marks the page's root with `data-roam-ui` while the plugin is on. Every rule in roam-ui.module.css
// is keyed on that attribute, so the look applies to the whole page and leaves with the plugin.
import { defineFacet } from "@earendil-works/pi-roam/v1";
import { pageHold } from "@earendil-works/pi-roam/v1/web";
import { useLayoutEffect } from "react";
import "./roam-ui.module.css";

export default defineFacet((_host, self) => {
	pageHold(self, RoamUi);
});

/** Holds the page for the plugin's life, setting the attribute the stylesheet reads. */
function RoamUi(): null {
	useLayoutEffect(() => {
		const root = document.documentElement;
		root.dataset.roamUi = "";
		return () => {
			delete root.dataset.roamUi;
		};
	}, []);
	return null;
}
