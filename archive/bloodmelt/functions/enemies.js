//
// Enemies
//
//

var enemies = {
	size: 48,
	sightMaxMeters: 8000,
	speed: player.speedMax * .6,
	count: 5,
	container: [],
	
	spawnPoints: [
		[-800, -800],
		[-800,  800],
		[ 800, -800],
		[ 800,  800]
	],
	
	enemy: function() {
		var spawnPoint = Math.round(Math.random() * (enemies.spawnPoints.length - 1));
		this.posX = enemies.spawnPoints[spawnPoint][0];
		this.posY = enemies.spawnPoints[spawnPoint][1];
		
		this.speedX = Math.round(Math.random() * (enemies.speed * 2)) - enemies.speed;
		this.speedY = Math.round(Math.random() * (enemies.speed * 2)) - enemies.speed;
		this.speedX = enemies.speed / 2;
		this.speedY = enemies.speed / 2;
		this.dir = 0;
		this.dirChangeEvery = Math.round(Math.random() * 100) + 50;
		this.dirChangeCounter = 0;
		this.distanceFromPlayer = 0;
		this.distanceFromPlayerMeters = 0;
		this.inSight = false;
		this.inDistance = false;
		
		this.hp = 50;
		this.damage = Math.round(20 * ((Math.round(Math.random() * 100) + 50) / 100));
		this.hitDelay = 50;
		this.hitDelayLeft = 0;
	},
	spawn: function(amount) {
		if (!amount) {
			var limit = enemies.count;
		} else {
			var limit = amount;
		}
		
		for (var xa = 0; xa < limit; xa++) {
			enemies.container.push(new enemies.enemy());
			// console.log(enemies.container[xa].damage);
		}
	},
	inSight: function(target) {
		
		// Get x1, y1 (player position - center of canvas) and x2, y2 (target position) and angle between those two points
		var x1 = canvas.width / 2,
			y1 = canvas.height / 2,
			x2 = Math.round(map.zeroX + target.posX) + .5,
			y2 = Math.round(map.zeroY + target.posY) + .5,
			angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
		
		var inSight = true,
			inDistance = false;
		
		
		// Calculate distance between player (center of canvas) and target by Pythagoras theorem
		var a = x1 - x2,
			b = y1 - y2,
			distance = Math.sqrt(a * a + b * b);
		
		// Update target's distance from player
		target.distanceFromPlayer = distance;
		target.distanceFromPlayerMeters = Math.round(distance * 1.5) / 100;
		
		// If distance is more than X then enemy cant see the player
		if (target.distanceFromPlayerMeters <= enemies.sightMaxMeters) {
			inDistance = true;
		}
			
			
		
		
		
		
		// Check every collider to check if in sight
		for (var xa = 0; xa < collision.colliders.length; xa++) {
			var collider = collision.colliders[xa];

			// Skip if opened doors
			if (collider[5]) {
				continue;
			}

			// Collider left border
			var x3 = (map.zeroX + collider[0]) + .5,
				y3 = (map.zeroY + collider[1]) + .5,
				x4 = (map.zeroX + collider[0]) + .5,
				y4 = (map.zeroY + collider[1] + collider[3]) + .5;

			var uA = ((x4 - x3) * (y1 - y3) - (y4 - y3) * (x1 - x3)) / ((y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1));
			var uB = ((x2 - x1) * (y1 - y3) - (y2 - y1) * (x1 - x3)) / ((y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1));

			if (uA >= 0 && uA <= 1 && uB >= 0 && uB <= 1) {

				// Calculate intersection point
				var intersectionX = x1 + (uA * (x2-x1));
				var intersectionY = y1 + (uA * (y2-y1));

				/*
				if (debug && inDistance) {
					// Draw circle at intersection point
					context.fillStyle = '#FF4040';
					context.beginPath();
					context.arc(Math.round(intersectionX) + .5, Math.round(intersectionY) + .5, 2, 0 * Math.PI, 2 * Math.PI);
					context.closePath();
					context.fill();
				}
				*/
				
				if (inSight) {
					inSight = false;
				}
			}


			// Collider top border
			x3 = (map.zeroX + collider[0]) + .5;
			y3 = (map.zeroY + collider[1]) + .5;
			x4 = (map.zeroX + collider[0] + collider[2]) + .5;
			y4 = (map.zeroY + collider[1]) + .5;

			uA = ((x4 - x3) * (y1 - y3) - (y4 - y3) * (x1 - x3)) / ((y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1));
			uB = ((x2 - x1) * (y1 - y3) - (y2 - y1) * (x1 - x3)) / ((y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1));

			if (uA >= 0 && uA <= 1 && uB >= 0 && uB <= 1) {

				// Calculate intersection point
				var intersectionX = x1 + (uA * (x2-x1));
				var intersectionY = y1 + (uA * (y2-y1));

				/*
				if (debug && inDistance) {
					// Draw circle at intersection point
					context.fillStyle = '#FF4040';
					context.beginPath();
					context.arc(Math.round(intersectionX) + .5, Math.round(intersectionY) + .5, 2, 0 * Math.PI, 2 * Math.PI);
					context.closePath();
					context.fill();
				}
				*/
				
				if (inSight) {
					inSight = false;
				}
			}


			// Collider right border
			x3 = (map.zeroX + collider[0] + collider[2]) + .5;
			y3 = (map.zeroY + collider[1]) + .5;
			x4 = (map.zeroX + collider[0] + collider[2]) + .5;
			y4 = (map.zeroY + collider[1] + collider[3]) + .5;

			uA = ((x4 - x3) * (y1 - y3) - (y4 - y3) * (x1 - x3)) / ((y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1));
			uB = ((x2 - x1) * (y1 - y3) - (y2 - y1) * (x1 - x3)) / ((y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1));

			if (uA >= 0 && uA <= 1 && uB >= 0 && uB <= 1) {

				// Calculate intersection point
				var intersectionX = x1 + (uA * (x2-x1));
				var intersectionY = y1 + (uA * (y2-y1));

				/*
				if (debug && inDistance) {
					// Draw circle at intersection point
					context.fillStyle = '#FF4040';
					context.beginPath();
					context.arc(Math.round(intersectionX) + .5, Math.round(intersectionY) + .5, 2, 0 * Math.PI, 2 * Math.PI);
					context.closePath();
					context.fill();
				}
				*/
				
				if (inSight) {
					inSight = false;
				}
			}


			// Collider bottom border
			x3 = (map.zeroX + collider[0]) + .5;
			y3 = (map.zeroY + collider[1] + collider[3]) + .5;
			x4 = (map.zeroX + collider[0] + collider[2]) + .5;
			y4 = (map.zeroY + collider[1] + collider[3]) + .5;

			uA = ((x4 - x3) * (y1 - y3) - (y4 - y3) * (x1 - x3)) / ((y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1));
			uB = ((x2 - x1) * (y1 - y3) - (y2 - y1) * (x1 - x3)) / ((y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1));

			if (uA >= 0 && uA <= 1 && uB >= 0 && uB <= 1) {

				// Calculate intersection point
				var intersectionX = x1 + (uA * (x2-x1));
				var intersectionY = y1 + (uA * (y2-y1));

				/*
				if (debug && inDistance) {
					// Draw circle at intersection point
					context.fillStyle = '#FF4040';
					context.beginPath();
					context.arc(Math.round(intersectionX) + .5, Math.round(intersectionY) + .5, 2, 0 * Math.PI, 2 * Math.PI);
					context.closePath();
					context.fill();
				}
				*/
				
				if (inSight) {
					inSight = false;
				}
			}
		}
		
		
		
		
		
		
		target.inSight = inSight;
		target.inDistance = inDistance;
	
		if (inSight) {
			return true;
		} else {
			return false;
		}
	},
	update: function() {
		for (var xa = 0; xa < enemies.container.length; xa++) {
			var enemy = enemies.container[xa];
			
			
			if (enemy.hitDelayLeft > 0) {
				enemy.hitDelayLeft--;
			}
			
			
			// Check for enemy collisions with all colliders
			for (var xb = 0; xb < collision.colliders.length; xb++) {

				// Get current collider data
				var collider = collision.colliders[xb];

				// Check for collisions
				// x = [0], y = [1], w = [2], h = [3]
				// Moving UP
				if (enemy.posX + (enemies.size / 2) > collider[0] && enemy.posX - (enemies.size / 2) < collider[0] + collider[2]) {
					if (enemy.posY > collider[1] && enemy.posY - enemy.speedY < collider[1] + collider[3]) {
						enemy.speedY *= -1;
					}
				}
				
				// Moving DOWN
				if (enemy.posX + (enemies.size / 2) > collider[0] && enemy.posX - (enemies.size / 2) < collider[0] + collider[2]) {
					if (enemy.posY + (enemies.size / 2) + enemy.speedY > collider[1] && enemy.posY - (enemies.size / 2) < collider[1] + collider[3]) {
						enemy.speedY *= -1;
					}
				}
				
				// Moving LEFT
				if (enemy.posY + (enemies.size / 2) > collider[1] && enemy.posY - (enemies.size / 2) < collider[1] + collider[3]) {
					if (enemy.posX > collider[0] && enemy.posX - enemy.speedX < collider[0] + collider[2]) {
						enemy.speedX *= -1;
					}
				}
				
				// Moving RIGHT
				if (enemy.posY + (enemies.size / 2) > collider[1] && enemy.posY - (enemies.size / 2) < collider[1] + collider[3]) {
					if (enemy.posX + (enemies.size / 2) + enemy.speedX > collider[0] && enemy.posX - (enemies.size / 2) < collider[0] + collider[2]) {
						enemy.speedX *= -1;
					}
				}
			}
			
			
			// Check if enemy is in sight
			enemies.inSight(enemy);
			
			// With '&& enemy.inDistance' enemies stops following player when not in sight
			// if (enemy.inSight && enemy.inDistance && enemy.distanceFromPlayerMeters > enemies.sightMaxMeters * .1) {
			if (enemy.inSight && enemy.inDistance && enemy.distanceFromPlayerMeters > .5) {
				
				if (enemy.posX < player.absolutePosX) {
					enemy.speedX = Math.abs(enemy.speedX);
					enemy.posX += enemies.speed;
					
				} else {
					enemy.speedX = Math.abs(enemy.speedX) * -1;
					enemy.posX -= enemies.speed;
				}
				
				if (enemy.posY < player.absolutePosY) {
					enemy.speedY = Math.abs(enemy.speedY);
					enemy.posY += enemies.speed;
					
				} else {
					enemy.speedY = Math.abs(enemy.speedY) * -1;
					enemy.posY -= enemies.speed;
				}
				
				enemy.dirChangeCounter = 0;
				enemy.dirChangeEvery = Math.round(Math.random() * 100) + 50;
				
			} else {
				
				// Enemy hits player there
				if (enemy.distanceFromPlayerMeters <= .5 && enemy.hitDelayLeft <= 0) {
					var damageMax = player.health + player.armor,
						damage = enemy.damage;
					
					if (player.armor > 0) {
						damage = Math.round(damage * .5);
					}
					
					if (damageMax <= damage) {
						
						// player dies
						player.health = 0;
						player.armor = 0;
						
					} else {
						if (player.armor >= damage) {
							player.armor -= damage;
						} else {
							damage -= player.armor;
							player.armor = 0;
							player.health -= damage;
						}
					}
					
					enemy.hitDelayLeft = enemy.hitDelay;
					
					hud.data.update();
				}
				
				// Change direction sometimes
				enemy.dirChangeCounter++;

				if (enemy.dirChangeCounter >= enemy.dirChangeEvery) {
					if (Math.round(Math.random() * 1) > 0) {
						enemy.speedX *= -1;
					}

					if (Math.round(Math.random() * 1) > 0) {
						enemy.speedY *= -1;
					}

					enemy.dirChangeCounter = 0;
				}
				
				enemy.posX += enemy.speedX;
				enemy.posY += enemy.speedY;
			}
		}
	},
	draw: function() {
		if (debug) {
			for (var xa = 0; xa < enemies.container.length; xa++) {
				var enemy = enemies.container[xa];
				
				// Draw circle around enemies
				if (!enemy.inSight || !enemy.inDistance) {
					context.strokeStyle = 'rgba(255, 64, 64, .0)';
				} else {
					context.strokeStyle = '#FF4040';
				}

				var mapZeroX = Math.round(canvas.width / 2) - (player.absolutePosX * display.zoom),
					mapZeroY = Math.round(canvas.height / 2) - (player.absolutePosY * display.zoom);
				
				context.lineWidth = 1;
				context.beginPath();
				context.arc(Math.round(mapZeroX + (enemy.posX * display.zoom)) + .5, Math.round(mapZeroY + (enemy.posY * display.zoom)) + .5, (enemies.size * display.zoom) / 2, 0 * Math.PI, 2 * Math.PI);
				context.closePath();
				context.stroke();
				
				
				
				// Draw line from enemy to player
				// Get x1, y1 (center of canvas) and x2, y2 (cursor position) and angle between those two points
				var x1 = canvas.width / 2,
					y1 = canvas.height / 2,
					x2 = Math.round(mapZeroX + (enemy.posX * display.zoom)) + .5,
					y2 = Math.round(mapZeroY + (enemy.posY * display.zoom)) + .5,				
					angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
				
				/*
				if (!enemy.inSight || !enemy.inDistance) {
					context.strokeStyle = 'rgba(255, 64, 64, .2)';
				} else {
					context.strokeStyle = '#FF4040';
				}

				context.translate(x1, y1);
				context.rotate(angle * Math.PI / 180);
				context.translate(-x1, -y1);

				context.beginPath();
				context.moveTo(x1, y1);
				context.lineTo((x1 + enemy.distanceFromPlayer), y1);
				context.closePath();
				context.stroke();

				context.translate(x1, y1);
				context.rotate(-angle * Math.PI / 180);
				context.translate(-x1, -y1);
				*/
					
				// Draw current distance from player
				context.font = '700 10px Roboto Slab';
				if (!enemy.inSight || !enemy.inDistance) {
					context.fillStyle = 'rgba(255, 64, 64, .0)';
				} else {
					context.fillStyle = '#FF4040';
				}

				context.fillText(enemy.distanceFromPlayerMeters + 'M', x2 - ((enemies.size * display.zoom) / 2), y2 + (enemies.size * display.zoom));
				context.fillText(enemy.hp + 'HP', x2 - ((enemies.size * display.zoom) / 2), y2 + (enemies.size * display.zoom) + 14);
			}
		}
	}
};