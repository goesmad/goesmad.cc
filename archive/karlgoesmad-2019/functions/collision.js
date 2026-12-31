//
// Draw map
//
//

var collision = {
		colliders: [
			// x, y, width, height
			// map borders - walls
			[0, 0, 2106, 174],
			[2058, 0, 48, 2100],
			[0, 1926, 2106, 174],
			[0, 0, 48, 2100],
			
			// part
			[329, 402, 504, 540],
			[827, 402, 942, 174],
			[827, 768, 162, 174],
			[1109, 768, 360, 174],
			[1589, 768, 180, 174],
			[1265, 402, 48, 540],
			[1721, 402, 48, 540],
			
			// part
			[329, 1170, 180, 174],
			[629, 1170, 840, 174],
			[785, 1170, 528, 540],
			[1589, 1170, 180, 174],
			[329, 1170, 48, 540],
			[1721, 1170, 48, 540],
			[329, 1536, 1440, 174]
		],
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
			
			context.strokeStyle = "#00FF00";
			context.lineWidth = .5;
			for (var xa = 0; xa < collision.colliders.length; xa++) {
				context.beginPath();
				context.rect(Math.round(map.zeroX) + collision.colliders[xa][0], Math.round(map.zeroY) + collision.colliders[xa][1], collision.colliders[xa][2], collision.colliders[xa][3]);
				context.closePath();
				context.stroke();
			}
		}
};

// Load
map.load();