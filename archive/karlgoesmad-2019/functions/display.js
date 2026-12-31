//
// Display, canvas, context
//
//

var canvas = kgm.querySelector('canvas'),
	context = kgm.querySelector('canvas').getContext('2d'),
	display = {
		width: 0,
		height: 0,
		load: function() {
			this.width = window.innerWidth;
			this.height = window.innerHeight;
			
			canvas.width = this.width;
			canvas.height = this.height;
		}
};

display.load();

window.addEventListener('resize', display.load);