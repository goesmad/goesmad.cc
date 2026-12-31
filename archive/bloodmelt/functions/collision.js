//
// Draw map
//
//

var collision = {
		colliderSize: 64,
		colliders: [
			// X     Y     W    H    isDoor   isDoorOpened
			
			// PRISON - LEFT TOP CAGE
			[  -4,   -8,   8,   1,   false,   false ],
			[  -4,   -8,   1,   6,   false,   false ],
			[   3,   -8,   1,   2,   false,   false ],
			[   3,   -4,   1,   2,   false,   false ],
			[   3,   -6,   1,   2,   true,    false ],
			
			// PRISON - LEFT MIDDLE CAGE
			[  -4,   -3,   8,   1,   false,   false ],
			[  -4,    2,   8,   1,   false,   false ],
			[  -4,   -3,   1,   6,   false,   false ],
			[   3,   -3,   1,   2,   false,   false ],
			[   3,    1,   1,   2,   false,   false ],
			[   3,   -1,   1,   2,   true,    false ],
			
			// PRISON - LEFT BOTTOM CAGE
			[  -4,    7,   8,   1,   false,   false ],
			[  -4,    2,   1,   6,   false,   false ],
			[   3,    2,   1,   2,   false,   false ],
			[   3,    6,   1,   2,   false,   false ],
			[   3,    4,   1,   2,   true,    false ],
			
			// PRISON - HALL AT THE STARTING CAGE
			[   8,   -8,   1,   16,  false,   false ],
			
			// PRISON - ROOM UNDER THE CAGES
			[  -4,    12,   13,   1,   false,   false ],
			[  -4,    7,   1,   6,   false,   false ],
		],
	
		load: function() {
			for (var xa = 0; xa < this.colliders.length; xa++) {
				var collider = this.colliders[xa];
				
				for (var xb = 0; xb < collider.length; xb++) {
					collider[xb] *= this.colliderSize;
				}
			}
		},
	
		doorOffset: 32,
		draw: function() {
			
			// Draw map border
			/*
			context.strokeStyle = "#00FF00";
			context.lineWidth = 1;
			context.beginPath();
			context.rect(Math.round(map.zeroX) + .5, Math.round(map.zeroY) + .5, Math.round(map.layer.naturalWidth), Math.round(map.layer.naturalHeight));
			context.closePath();
			context.stroke();
			*/
			
			var mapZeroX = Math.round(canvas.width / 2) - (player.absolutePosX * display.zoom),
				mapZeroY = Math.round(canvas.height / 2) - (player.absolutePosY * display.zoom);
			
			context.strokeStyle = "#606070";
			context.lineWidth = 1;
			
			for (var xa = 0; xa < collision.colliders.length; xa++) {
				var collider = collision.colliders[xa],
					widthOffset = 0;
				
				context.strokeStyle = "#606070";
				
				if (collider[4]) {
					context.strokeStyle = "#ffaa14";
					
					if (collider[5]) {
						var widthOffset = this.doorOffset;
					}
				}
				
				context.beginPath();
				context.rect(Math.round(mapZeroX + (collider[0] * display.zoom) + widthOffset) + .5, Math.round(mapZeroY + (collider[1] * display.zoom)) + .5, (collider[2] * display.zoom) - (widthOffset * 2), collider[3] * display.zoom);
				context.closePath();
				context.stroke();
			}
		}
};