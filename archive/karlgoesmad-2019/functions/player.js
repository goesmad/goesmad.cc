//
// Player
//
//

var player = {
	posX: 0,
	posY: 0,
	absolutePosX: 0,
	absolutePosY: 0,
	elementPosX: kgm.querySelector('.playerPosX'),
	elementPosY: kgm.querySelector('.playerPosY'),
	elementAbsolutePosX: kgm.querySelector('.playerAbsolutePosX'),
	elementAbsolutePosY: kgm.querySelector('.playerAbsolutePosY'),
	size: 48,
	moving: false,
	speed: 0,
	speedMax: 4,
	speedAcc: 4,
	runMultiplier: 1.5,
	update: function() {
		
		// Check if moving
		if (keyboard.active.W ||
		    keyboard.active.S ||
		    keyboard.active.A ||
		    keyboard.active.D) {
			
			if (player.speed < player.speedMax) {
				player.speed += player.speedAcc;
			}
			
		// If not moving
		} else {
			if (player.speed > 0) {
				player.speed = 0;
			}
		}
		
	
		// Running
		var speedNow = player.speed;
		if (keyboard.active.SHIFT) {
			speedNow *= player.runMultiplier;
		}
		

		// Update player position if not colliding
		var collides = false;

		if (keyboard.active.W) {
			
			// Check player collisions with all colliders
			for (var xb = 0; xb < collision.colliders.length; xb++) {

				// Get current collider data
				var collider = collision.colliders[xb];

				// Check for collisions
				// x = [0], y = [1], w = [2], h = [3]
				if (player.absolutePosX + (player.size / 2) > collider[0] && player.absolutePosX - (player.size / 2) < collider[0] + collider[2]) {
					if (player.absolutePosY + (player.size / 2) > collider[1] && player.absolutePosY - (player.size / 2) - speedNow < collider[1] + collider[3]) {
						collides = true;
					}
				}
			}
			
			if (!collides) {
				player.posY += speedNow;
			} else {
				collides = false;
			}
		}

		if (keyboard.active.S) {
			
			// Check player collisions with all colliders
			for (var xb = 0; xb < collision.colliders.length; xb++) {

				// Get current collider data
				var collider = collision.colliders[xb];

				// Check for collisions
				// x = [0], y = [1], w = [2], h = [3]
				if (player.absolutePosX + (player.size / 2) > collider[0] && player.absolutePosX - (player.size / 2) < collider[0] + collider[2]) {
					if (player.absolutePosY + (player.size / 2) + speedNow > collider[1] && player.absolutePosY - (player.size / 2) < collider[1] + collider[3]) {
						collides = true;
					}
				}
			}
			
			if (!collides) {
				player.posY -= speedNow;
			} else {
				collides = false;
			}
		}

		if (keyboard.active.A) {
			
			// Check player collisions with all colliders
			for (var xb = 0; xb < collision.colliders.length; xb++) {

				// Get current collider data
				var collider = collision.colliders[xb];

				// Check for collisions
				// x = [0], y = [1], w = [2], h = [3]
				if (player.absolutePosY + (player.size / 2) > collider[1] && player.absolutePosY - (player.size / 2) < collider[1] + collider[3]) {
					if (player.absolutePosX + (player.size / 2) > collider[0] && player.absolutePosX - (player.size / 2) - speedNow < collider[0] + collider[2]) {
						collides = true;
					}
				}
			}
			
			if (!collides) {
				player.posX += speedNow;
			} else {
				collides = false;
			}
		}

		if (keyboard.active.D) {
			
			// Check player collisions with all colliders
			for (var xb = 0; xb < collision.colliders.length; xb++) {

				// Get current collider data
				var collider = collision.colliders[xb];

				// Check for collisions
				// x = [0], y = [1], w = [2], h = [3]
				if (player.absolutePosY + (player.size / 2) > collider[1] && player.absolutePosY - (player.size / 2) < collider[1] + collider[3]) {
					if (player.absolutePosX + (player.size / 2) + speedNow > collider[0] && player.absolutePosX - (player.size / 2) < collider[0] + collider[2]) {
						collides = true;
					}
				}
			}
			
			if (!collides) {
				player.posX -= speedNow;
			} else {
				collides = false;
			}
		}
		
		
		// Calculate player absolute position on map
		player.absolutePosX = map.posX - player.posX;
		player.absolutePosY = map.posY - player.posY;
		

		if (debug) {
			player.elementPosX.innerText = Math.round(player.posX * -1);
			player.elementPosY.innerText = Math.round(player.posY);
			player.elementAbsolutePosX.innerText = Math.round(player.absolutePosX);
			player.elementAbsolutePosY.innerText = Math.round(player.absolutePosY);
		}
	},
	draw: function() {
		if (debug) {
			
			// Draw circle around player
			context.strokeStyle = "#FF00FF";
			context.lineWidth = 1;
			
			context.beginPath();
			context.arc(Math.round(canvas.width / 2) + .5, Math.round(canvas.height / 2) + .5, player.size / 2, 0 * Math.PI, 2 * Math.PI);
			context.closePath();
			context.stroke();
		}
	}
};