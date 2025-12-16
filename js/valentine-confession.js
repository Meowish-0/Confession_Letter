document.addEventListener('DOMContentLoaded', () => {
	const messageState = document.getElementById('messageState');
	const container = document.querySelector('.container');

	const queryAll = selector => Array.from(document.querySelectorAll(selector));

	const setContainerBg = (color, durationMs = 2000) => {
		if (!container) return;
		container.style.transition = `background-color ${durationMs}ms`;
		container.style.backgroundColor = color;
	};

	const openMessages = () => {
		queryAll('.message').forEach(m => {
			m.classList.remove('closed', 'no-anim', 'openNor', 'closeNor');
			m.classList.add('openNor');
		});
		queryAll('.heart').forEach(h => {
			h.classList.remove('closeHer', 'openedHer');
			h.classList.add('openHer');
		});
		setContainerBg('#f48fb1');
		console.log('Abrindo');
	};

	const closeMessages = () => {
		queryAll('.message').forEach(m => {
			m.classList.remove('no-anim', 'openNor');
			m.classList.add('closeNor');
		});
		queryAll('.heart').forEach(h => {
			h.classList.remove('openHer', 'openedHer');
			h.classList.add('closeHer');
		});
		setContainerBg('#fce4ec');
		console.log('fechando');
	};

	if (messageState) {
		messageState.addEventListener('change', () => {
			// clear transient animation classes
			queryAll('.message').forEach(m => m.classList.remove('openNor', 'closeNor'));
			if (messageState.checked) openMessages();
			else closeMessages();
		});
	}

	const onMessageAnimationEnd = function () {
		// `this` is the animated `.message` element
		console.log('Message animation end');
		if (this.classList.contains('closeNor')) {
			this.classList.add('closed');
			// reset scroll to top when message is closed
			this.scrollTop = 0;
		}
		this.classList.remove('openNor', 'closeNor');
		this.classList.add('no-anim');
	};

	const onHeartAnimationEnd = function () {
		// `this` is the animated `.heart` element
		console.log('Heart animation end');
		if (!this.classList.contains('closeHer')) {
			this.classList.add('openedHer', 'beating');
		} else {
			this.classList.add('no-anim');
			this.classList.remove('beating');
		}
		this.classList.remove('openHer', 'closeHer');
	};

	// Attach animationend listeners to elements that may animate.
	queryAll('.message').forEach(el => el.addEventListener('animationend', onMessageAnimationEnd));
	queryAll('.heart').forEach(el => el.addEventListener('animationend', onHeartAnimationEnd));

	// Hide the black fade-out background after its animation completes
	const bgFade = document.querySelector('.bg-fade-out');
	if (bgFade) {
		bgFade.addEventListener('animationend', () => {
			bgFade.style.display = 'none';
		});
	}
});