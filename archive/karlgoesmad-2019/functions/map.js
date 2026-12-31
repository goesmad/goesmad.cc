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
			map.layer.src = 'images/map/map.png';
		},
		update: function() {
			map.zeroX = (canvas.width / 2) - player.absolutePosX;
			map.zeroY = (canvas.height / 2) - player.absolutePosY;
		},
		draw: function() {
			
			// Draw map
			context.drawImage(map.layer,
							  Math.round(((canvas.width / 2) - (map.layer.naturalWidth / 2)) + player.posX),
							  Math.round(((canvas.height / 2) - (map.layer.naturalHeight / 2)) + player.posY),
							  Math.round(map.layer.naturalWidth),
							  Math.round(map.layer.naturalHeight));
			
			// If map position not defined (first loop)
			if (map.posX === 0 || map.posY === 0) {
				map.posX = map.layer.naturalWidth / 2;
				map.posY = map.layer.naturalHeight / 2;
			}
		}
};

// Load
map.load();