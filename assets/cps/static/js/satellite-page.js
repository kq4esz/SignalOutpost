// SPDX-License-Identifier: MIT
// Copyright (c) 2026 The RadioFoundry Authors
// Offline satellite TLE import and radio transfer for the Signal Outpost CPS.

import { buildTleBundle, DEFAULT_SELECTED_IDS, filterFmSatellites, parseTleCatalog, SATELLITES,
	tleEpochMilliseconds } from "./satellite-tle.js";
import { pushSatelliteBundle } from "./satellite-radio.js";
import { releaseRadioForSatellite } from "./editor/app.js";
import { Link, LinkError, RFOUNDRY_USB, SerialStream, preferredRadioPort, probe } from "./flasher/link.js";

const MAX_FILE_BYTES = 1_000_000;
const MAX_SELECTED = 10;
const CABLES = [0x0403, 0x1A86, 0x10C4, 0x067B].map((usbVendorId) => ({ usbVendorId }));
const filters = [RFOUNDRY_USB, ...CABLES];
const fileInput = document.getElementById("tle-file");
const textInput = document.getElementById("tle-text");
const loadButton = document.getElementById("tle-load");
const searchInput = document.getElementById("tle-search");
const list = document.getElementById("tle-list");
const count = document.getElementById("tle-count");
const status = document.getElementById("tle-status");
const pushButton = document.getElementById("tle-push");
const BUNDLED_TLE_URL = new URL("../data/satellites-default.tle", import.meta.url);

const profilesById = new Map(SATELLITES.map((satellite) => [satellite.id, satellite]));
const selected = new Set(DEFAULT_SELECTED_IDS);
let catalog = null;
let fmRecords = [];
let busy = false;
let catalogLoading = true;

const el = (tag, className, text) => {
	const node = document.createElement(tag);
	if (className) node.className = className;
	if (text !== undefined) node.textContent = text;
	return node;
};

function setStatus(text, kind = "info") {
	status.textContent = text;
	status.dataset.kind = kind;
}

function checkedIds() {
	return [...selected].filter((id) => fmRecords.some((record) => record.catalog_id === id)).sort((a, b) => a - b);
}

function selectedBundle() {
	const ids = checkedIds();
	if (!catalog) throw new Error("Load a TLE catalog first.");
	if (!ids.length) throw new Error("Select at least one FM satellite.");
	if (ids.length > MAX_SELECTED) throw new Error(`Select no more than ${MAX_SELECTED} satellites.`);
	return buildTleBundle(catalog, ids);
}

function renderList() {
	list.replaceChildren();
	searchInput.disabled = busy || !catalog;
	if (!catalog) {
		list.append(el("p", "tle-empty", catalogLoading ? "Loading the included TLE catalog…" : "The included catalog could not be loaded. Choose a local file or paste TLE entries to continue."));
		count.textContent = "";
		pushButton.disabled = true;
		return;
	}
	const query = searchInput.value.trim().toLocaleLowerCase();
	const matches = fmRecords.filter((record) => `${record.name} ${record.catalog_id}`.toLocaleLowerCase().includes(query));
	for (const record of matches) {
		const profile = profilesById.get(record.catalog_id);
		const row = el("label", "tle-row");
		const check = document.createElement("input");
		check.type = "checkbox";
		check.value = String(record.catalog_id);
		check.checked = selected.has(record.catalog_id);
		check.disabled = busy;
		check.addEventListener("change", () => {
			if (check.checked && checkedIds().length >= MAX_SELECTED) {
				check.checked = false;
				setStatus(`The radio holds up to ${MAX_SELECTED} satellites.`, "bad");
				return;
			}
			if (check.checked) selected.add(record.catalog_id);
			else selected.delete(record.catalog_id);
			updateReadyState();
		});
		const name = el("span", "tle-name", record.name);
		const id = el("span", "tle-id", `NORAD ${record.catalog_id}`);
		const freqs = el("span", "tle-frequencies", `RX ${(profile.rxHz / 1e6).toFixed(3)} MHz · TX ${(profile.txHz / 1e6).toFixed(3)} MHz`);
		const epoch = new Date(tleEpochMilliseconds(record.line1, record.catalog_id));
		const meta = el("span", "tle-meta");
		meta.append(id, document.createTextNode(" · "), freqs);
		row.title = `TLE epoch ${epoch.toISOString().slice(0, 10)}`;
		row.append(check, name, meta);
		list.append(row);
	}
	if (!matches.length) list.append(el("p", "tle-empty", "No supported FM satellites match this filter."));
	const unsupported = catalog.length - fmRecords.length;
	count.textContent = `${fmRecords.length} supported FM satellite${fmRecords.length === 1 ? "" : "s"} found` +
		(unsupported ? ` · ${unsupported} other TLE object${unsupported === 1 ? "" : "s"} omitted` : "");
	updateReadyState();
}

function updateReadyState(prefix = "") {
	const ids = checkedIds();
	pushButton.disabled = busy || !catalog || ids.length < 1 || ids.length > MAX_SELECTED;
	if (!catalog) return;
	if (!ids.length) {
		setStatus(prefix ? `${prefix} Select one or more supported FM satellites.` : "Select one or more supported FM satellites.");
		return;
	}
	try {
		selectedBundle();
		setStatus(`${prefix ? `${prefix} ` : ""}${ids.length} satellite${ids.length === 1 ? "" : "s"} ready. The local TLE data will be written directly to the radio.`);
	} catch (error) {
		pushButton.disabled = true;
		setStatus(`${prefix ? `${prefix} ` : ""}${error.message || String(error)}`, "bad");
	}
}

function loadText(text, sourceName) {
	if (new TextEncoder().encode(text).length > MAX_FILE_BYTES) throw new Error("TLE input exceeds the 1 MB limit.");
	const parsed = parseTleCatalog(text);
	const fm = filterFmSatellites(parsed);
	if (!fm.length) throw new Error("The input has no satellites with supported FM frequency profiles.");
	catalog = parsed;
	fmRecords = fm;
	const available = new Set(fm.map((record) => record.catalog_id));
	for (const id of selected) if (!available.has(id)) selected.delete(id);
	searchInput.value = "";
	renderList();
	updateReadyState(`${sourceName}: loaded ${parsed.length} valid TLE record${parsed.length === 1 ? "" : "s"}.`);
}

fileInput.addEventListener("change", async () => {
	const file = fileInput.files?.[0];
	if (!file) return;
	fileInput.value = "";
	try {
		if (file.size > MAX_FILE_BYTES) throw new Error("TLE file exceeds the 1 MB limit.");
		const text = await file.text();
		textInput.value = text;
		loadText(text, file.name);
	} catch (error) {
		if (!catalog) renderList();
		setStatus(error.message || String(error), "bad");
	}
});

loadButton.addEventListener("click", () => {
	try {
		loadText(textInput.value, "Pasted TLE data");
	} catch (error) {
		if (!catalog) renderList();
		setStatus(error.message || String(error), "bad");
	}
});

async function loadBundledCatalog() {
	try {
		const response = await fetch(BUNDLED_TLE_URL);
		if (!response.ok) throw new Error(`HTTP ${response.status}`);
		const text = await response.text();
		catalogLoading = false;
		textInput.value = text;
		loadText(text, "Included TLE catalog (2026-11-28 snapshot)");
	} catch (error) {
		catalogLoading = false;
		renderList();
		setStatus(`Could not load the included TLE catalog: ${error.message || String(error)}. You can load a local file or paste TLEs.`, "bad");
	}
}

searchInput.addEventListener("input", renderList);

function setBusy(value) {
	busy = value;
	fileInput.disabled = value;
	textInput.disabled = value;
	loadButton.disabled = value;
	searchInput.disabled = value;
	for (const checkbox of list.querySelectorAll("input[type=checkbox]")) checkbox.disabled = value;
	pushButton.disabled = value || !catalog;
	if (!value) {
		try { selectedBundle(); } catch { pushButton.disabled = true; }
	}
}

pushButton.addEventListener("click", async () => {
	let stream = null;
	setBusy(true);
	try {
		const bundle = selectedBundle();
		const names = bundle.records.map((record) => record.name).join(", ");
		if (!window.confirm(`Replace the radio's satellite TLE inventory with these ${bundle.records.length} satellites?\n\n${names}\n\nOther installed satellites will be removed. The codeplug channels and zones will not change.`)) return;
		const port = preferredRadioPort(filters);
		if (!port) throw new Error("Choose the radio's serial port with the button at the top of the CPS, then try again.");
		await releaseRadioForSatellite();
		if (port.__signalOutpostNativeSerial === true ? port.isOpen : !!port.readable)
			throw new Error("This serial port is still open in the Firmware tool or another program. Finish that radio operation before programming satellites.");
		setStatus("Connecting to the selected radio…");
		stream = await SerialStream.open(port);
		const link = new Link(stream);
		const radio = await probe(link);
		if (!radio) throw new Error("The selected port did not answer as a RadioFoundry radio. Check the cable and make sure the radio is on.");
		if (radio.features && !radio.features.split(",").includes("SATELLITE_TLE"))
			throw new Error(`${radio.board || "This radio"} firmware does not include the SATELLITE_TLE feature. Update the firmware, then retry.`);
		setStatus(`Connected to ${radio.board || "radio"}. Writing selected TLEs…`);
		await pushSatelliteBundle(link, bundle, (step) => {
			const labels = { writing: "Writing TLE and frequency data…", committing: "Committing satellite data…",
				verifying: "Reading back installed satellites…", done: "TLE data installed and verified." };
			setStatus(labels[step] || "Working with the radio…", step === "done" ? "ok" : "info");
		});
	} catch (error) {
		let message = error.message || String(error);
		if (error instanceof LinkError && error.status === 4) message = "The radio firmware does not provide satellite TLE storage. Install a build with SATELLITE_TLE support.";
		setStatus(`Could not program TLE data: ${message}`, "bad");
	} finally {
		if (stream) await stream.close();
		setBusy(false);
	}
});

renderList();
loadBundledCatalog();
