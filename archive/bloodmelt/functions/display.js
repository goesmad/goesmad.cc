//
// Display, canvas, context
//
//

var canvas = kgm.querySelector('canvas'),
	context = kgm.querySelector('canvas').getContext('2d'),
	display = {
		width: 0,
		height: 0,
		scale: 1.25,

		zoom: 1,
		zoomMin: 1,
		zoomMax: 1.1,
		zoomChangeBy: .02,
		
		load: function() {
			this.width = window.innerWidth;
			this.height = window.innerHeight;
			
			canvas.width = this.width;
			canvas.height = this.height;
			
			this.zoom *= this.scale;
			this.zoomMin *= this.scale;
			this.zoomMax *= this.scale;
			this.zoomChangeBy *= this.scale;
		},
		
		update: function() {
			
			// Update zoom
			if (player.moving) {
				if (this.zoom < this.zoomMax) {
					this.zoom += this.zoomChangeBy;
					
				} else if (this.zoom > this.zoomMax) {
					this.zoom -= this.zoomChangeBy;
				}
				
			} else if (this.zoom > this.zoomMin) {
				this.zoom -= this.zoomChangeBy;
				
			}
			
			if (player.shoot.wasShooting) {
				this.zoom += this.zoomChangeBy;
				player.shoot.wasShooting = false;
			}
			
			this.zoom = Math.round(this.zoom * 1000) / 1000;
			// console.log(this.zoom);
		}
	};

window.addEventListener('resize', display.load);