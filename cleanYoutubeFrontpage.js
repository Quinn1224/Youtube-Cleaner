// Titel von Regalen, die komplett ausgeblendet werden sollen
const BLOCKED_SHELF_TITLES = [
	'Shorts',
	'Playables',
	'Von YouTube empfohlen',
	'Aktuelle Nachrichten'
];

function removeUnwantedElements() {
	// Oberstes Werbebanner
	document.querySelectorAll('#masterhead-ad, #masthead-ad').forEach((banner) => {
		console.log('[YT-Clean] Oberstes Werbebanner entfernt');
		banner.remove();
	});
	
	// Ads & Mix-Playlists
	document.querySelectorAll('ytd-rich-item-renderer').forEach((item) => {
		// Werbung
		if (item.querySelector('ytd-ad-slot-renderer')) {
			console.log('[YT-Clean] Ad entfernt');
			item.remove();
			return;
		}

		// Mix-Playlists
		if (item.querySelector('a[href*="list=RD"]')) {
			console.log('[YT-Clean] Mix-Playlist entfernt');
			item.remove();
			return;
		}
	});

	// Shorts, Playables, Empfehlungen
	document.querySelectorAll('ytd-rich-shelf-renderer').forEach((shelf) => {
		const isShorts = shelf.hasAttribute('is-shorts');
		const titleEl = shelf.querySelector('#title');
		const titleText = titleEl ? titleEl.textContent.trim() : '';

		const isBlockedTitle = BLOCKED_SHELF_TITLES.some((blocked) =>
			titleText.includes(blocked)
		);

		if (isShorts || isBlockedTitle) {
			const section = shelf.closest('ytd-rich-section-renderer') || shelf;
			console.log(`[YT-Clean] Regal entfernt: ${titleText || 'Shorts'}`);
			section.remove();
		}
	});
}

// Initialer Aufruf
if (document.body) {
	removeUnwantedElements();
}

// Nachgeladene Elemente abfangen
const observer = new MutationObserver(() => {
	removeUnwantedElements();
});

observer.observe(document.body || document.documentElement, {
	childList: true,
	subtree: true
});