//
// Keyboard controls
//
//

var keyboard = {
		active: {
			W: false,
			S: false,
			A: false,
			D: false,
			SHIFT: false
		},
		down: function(event) {
			switch (event.keyCode) {
				case 87: keyboard.active.W = true; break;
				case 83: keyboard.active.S = true; break;
				case 65: keyboard.active.A = true; break;
				case 68: keyboard.active.D = true; break;
				case 16: keyboard.active.SHIFT = true; break;
			}
		},
		up: function(event) {
			switch (event.keyCode) {
				case 87: keyboard.active.W = false; break;
				case 83: keyboard.active.S = false; break;
				case 65: keyboard.active.A = false; break;
				case 68: keyboard.active.D = false; break;
				case 16: keyboard.active.SHIFT = false; break;
			}
		}
};

window.addEventListener('keydown', keyboard.down);
window.addEventListener('keyup', keyboard.up);