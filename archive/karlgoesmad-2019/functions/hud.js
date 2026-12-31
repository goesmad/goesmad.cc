//
// Draw map
//
//

var hud = {
		timer: {
			timeFrom: 0,
			timeNow: 0,
			nowS: 0,
			nowM: 0,
			elementS: kgm.querySelector('.time-s'),
			elementM: kgm.querySelector('.time-m'),
			getTimeStamp: function() {
				hud.timer.timeFrom = Date.now();
			},
			update: function() {
				hud.timer.timeNow = Date.now();
				
				hud.timer.nowS = (hud.timer.timeNow - hud.timer.timeFrom) / 1000;
				hud.timer.nowM = Math.floor(hud.timer.nowS / 60);
				hud.timer.nowS = Math.floor(hud.timer.nowS - (hud.timer.nowM * 60));
				
				if (hud.timer.nowS.toString().length < 2) {
					hud.timer.elementS.innerText = '0' + hud.timer.nowS.toString();
				} else {
					hud.timer.elementS.innerText = hud.timer.nowS.toString();
				}
				
				hud.timer.elementM.innerText = hud.timer.nowM.toString();
			}
		}
};

hud.timer.getTimeStamp();