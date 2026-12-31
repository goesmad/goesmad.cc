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
			E: false,
			R: false,
			SHIFT: false
		},
	
		hud: {
			W: kgm.querySelector('.key-w'),
			S: kgm.querySelector('.key-s'),
			A: kgm.querySelector('.key-a'),
			D: kgm.querySelector('.key-d'),
			E: kgm.querySelector('.key-e'),
			R: kgm.querySelector('.key-r'),
			SHIFT: kgm.querySelector('.key-shift')
		},
	
		down: function(event) {
			switch (event.keyCode) {
				case 87: keyboard.active.W = true; keyboard.hud.W.classList.add('active'); break;
				case 83: keyboard.active.S = true; keyboard.hud.S.classList.add('active'); break;
				case 65: keyboard.active.A = true; keyboard.hud.A.classList.add('active'); break;
				case 68: keyboard.active.D = true; keyboard.hud.D.classList.add('active'); break;
				case 69: keyboard.active.E = true; keyboard.hud.E.classList.add('active'); break;
				case 82: keyboard.active.R = true; keyboard.hud.R.classList.add('active'); break;
				case 16: keyboard.active.SHIFT = true; keyboard.hud.SHIFT.classList.add('active'); break;
			}
		},
		up: function(event) {
			switch (event.keyCode) {
				case 87: keyboard.active.W = false; keyboard.hud.W.classList.remove('active'); break;
				case 83: keyboard.active.S = false; keyboard.hud.S.classList.remove('active'); break;
				case 65: keyboard.active.A = false; keyboard.hud.A.classList.remove('active'); break;
				case 68: keyboard.active.D = false; keyboard.hud.D.classList.remove('active'); break;
					
				case 69:
					keyboard.active.E = false;
					keyboard.hud.E.classList.remove('active');
					player.doors.touchedAlready = false;
					break;
					
				case 82: keyboard.active.R = false; keyboard.hud.R.classList.remove('active'); break;
				case 16: keyboard.active.SHIFT = false; keyboard.hud.SHIFT.classList.remove('active'); break;
			}
		}
};

window.addEventListener('keydown', keyboard.down);
window.addEventListener('keyup', keyboard.up);

var mouse = {
		active: {
			LMB: false
		},
	
		hud: {
			LMB: kgm.querySelector('.key-lmb')
		},
	
		down: function(event) {
			if (event.target.closest('.loot-item')) {
				loot.table.pick(event.target.closest('.loot-item').getAttribute('id'));
				
				return false;
			}
			
			switch (event.button) {
				case 0:
					mouse.active.LMB = true;
					mouse.hud.LMB.classList.add('active');
					player.shoot.shooting = true;
					break;
			}
		},
		up: function(event) {
			switch (event.button) {
				case 0:
					mouse.active.LMB = false;
					mouse.hud.LMB.classList.remove('active');
					player.shoot.shooting = false;
					break;
			}
		}
};

window.addEventListener('mousedown', mouse.down);
window.addEventListener('mouseup', mouse.up);