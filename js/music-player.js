class musicPlayer {
	constructor() {
		this.play = this.play.bind(this);
		this.playBtn = document.getElementById('play');
		if (this.playBtn) this.playBtn.addEventListener('click', this.play);
		this.controlPanel = document.getElementById('control-panel');
		this.infoBar = document.getElementById('info');
		this.playerEl = document.querySelector('.music-player');
		this.audioEl = document.querySelector('.music-player audio');
	}

	play() {
		// start audio playback
		if (this.audioEl) {
			this.audioEl.play().catch(err => console.warn('Playback failed:', err));
		}

		// fade out the music player UI
		if (this.playerEl) this.playerEl.classList.add('fade-out');

		// trigger main background fade-out animation
		const bgFade = document.querySelector('.bg-fade-out');
		if (bgFade) bgFade.classList.add('hide');

		// also hide the blurred overlay when playing
		const bgBlur = document.querySelector('.bg-blur');
		if (bgBlur) {
			bgBlur.classList.add('hide');
			bgBlur.addEventListener('animationend', () => {
				bgBlur.style.display = 'none';
			});
		}

		// reveal floating hearts, instruction, and the heart button inside the container
		// but wait 0.2s to let the player fade begin so the reveal feels smooth
		const container = document.querySelector('.container');
		if (container) {
			setTimeout(() => {
				const floatin = container.querySelector('.floatin-heart');
				const instruction = container.querySelector('.instruction');
				const heart = container.querySelector('.heart');
				if (floatin) floatin.classList.remove('hide');
				if (instruction) instruction.classList.remove('hide');
				if (heart) heart.classList.remove('hide');
			}, 1000);
		}

		// preserve existing toggle behavior for control panel / info bar
		if (this.controlPanel) {
			if (this.controlPanel.classList.contains('active')) this.controlPanel.classList.remove('active');
			else this.controlPanel.classList.add('active');
		}
		if (this.infoBar) {
			if (this.infoBar.classList.contains('active')) this.infoBar.classList.remove('active');
			else this.infoBar.classList.add('active');
		}
	}
}

const newMusicplayer = new musicPlayer();