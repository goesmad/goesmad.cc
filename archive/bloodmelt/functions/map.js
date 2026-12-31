//
// Draw map
//
//

var map = {
		layer: new Image(),
		posX: 0,
		posY: 0,
		zeroX: 0,
		zeroY: 0,
		load: function() {
			map.layer.src = '';
		},
		update: function() {
			map.zeroX = Math.round(canvas.width / 2) - player.absolutePosX;
			map.zeroY = Math.round(canvas.height / 2) - player.absolutePosY;
		},
		draw: function() {
			
			// Draw map
			/*
			context.drawImage(map.layer,
							  Math.round(((canvas.width / 2) - (map.layer.naturalWidth / 2)) + player.posX),
							  Math.round(((canvas.height / 2) - (map.layer.naturalHeight / 2)) + player.posY),
							  Math.round(map.layer.naturalWidth),
							  Math.round(map.layer.naturalHeight));
			*/
			
			// If map position not defined (first loop)
			if (map.posX === 0 || map.posY === 0) {
				// map.posX = map.layer.naturalWidth / 2;
				// map.posY = map.layer.naturalHeight / 2;
				map.posX = 0;
				map.posY = 0;
			}
		},
	
		corpses: {
			container: [],
			draw: function() {
				if (debug) {
					for (var xa = 0; xa < this.container.length; xa++) {
						var corpse = this.container[xa];

						// Draw cross on corpse position
						context.strokeStyle = '#606070';
						context.lineWidth = 1;
						
						var mapZeroX = Math.round(canvas.width / 2) - (player.absolutePosX * display.zoom),
							mapZeroY = Math.round(canvas.height / 2) - (player.absolutePosY * display.zoom);

						context.beginPath();
						context.moveTo(mapZeroX + (corpse[0] * display.zoom) - 5, mapZeroY + (corpse[1] * display.zoom) - 5);
						context.lineTo(mapZeroX + (corpse[0] * display.zoom) + 5, mapZeroY + (corpse[1] * display.zoom) - 5);
						context.moveTo(mapZeroX + (corpse[0] * display.zoom), mapZeroY + (corpse[1] * display.zoom) - 10);
						context.lineTo(mapZeroX + (corpse[0] * display.zoom), mapZeroY + (corpse[1] * display.zoom) + 10);
						context.closePath();
						context.stroke();
					}
				}
			}
		}
};