const sentence = document.querySelector("[data-npm-weekly-downloads]");

async function showWeeklyDownloads() {
	try {
		const response = await fetch("https://api.npmjs.org/downloads/point/last-week/ytsave");
		if (!response.ok) return;

		const { downloads } = await response.json();
		if (!Number.isSafeInteger(downloads) || downloads < 0) return;

		const count = sentence.querySelector("[data-npm-download-count]");
		count.textContent = new Intl.NumberFormat(document.documentElement.lang).format(downloads);
		sentence.hidden = false;
	} catch {
		// Keep the sentence hidden if npm data is unavailable.
	}
}

if (sentence) showWeeklyDownloads();
