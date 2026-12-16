// Opens a figure's image in a full-window dialog. Shared by Figure and Screenshot.

let dialog: HTMLDialogElement | undefined;

function lightbox(): HTMLDialogElement {
	if (dialog) return dialog;
	dialog = document.createElement('dialog');
	dialog.className = 'phx-lightbox';
	dialog.setAttribute('aria-label', 'Enlarged image');
	dialog.innerHTML = '<button type="button" class="phx-lightbox-close" aria-label="Close">✕</button><img alt="" />';
	dialog.addEventListener('click', () => dialog?.close());
	document.body.append(dialog);
	return dialog;
}

export function attachZoom(): void {
	for (const button of document.querySelectorAll<HTMLButtonElement>('.phx-zoom:not([data-zoom])')) {
		button.dataset.zoom = '';
		button.addEventListener('click', () => {
			// The visible image: for diagrams, the one for the current theme.
			const image = [...button.querySelectorAll('img')].find((img) => img.offsetParent !== null);
			if (!image) return;
			const box = lightbox();
			const big = box.querySelector('img') as HTMLImageElement;
			big.src = image.currentSrc || image.src;
			big.alt = image.alt;
			box.showModal();
		});
	}
}
