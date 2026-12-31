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
	speedAcc: .5,
	runMultiplier: 1.5,
	
	
	health: 100,
	armor: 0,
	
	
	kills: 0,
	
	
	shoot: {
		shooting: false,
		wasShooting: false,
		weaponName: 'MP5A3',
		weaponClass: 3,
		ammo: 30,
		ammoMax: 30,
		fireDelay: 8,
		fireDelayLeft: 0,
		reloadTime: 60,
		reloadTimeLeft: 0,
		damage: 25,
		
		
		switchWeapon: function(weaponName, weaponClass, ammoMax, fireDelay, reloadTime, damage, reload) {
			
			this.weaponName  = weaponName;
			this.weaponClass = weaponClass;
			this.ammoMax 	 = ammoMax;
			this.fireDelayLeft = 0;
						
			if (reload) {
				this.reloadTimeLeft = reloadTime;
				this.ammo = 0;
			} else {
				this.reloadTimeLeft = 0;
				this.ammo = ammoMax;
			}
			
			hud.data.update();
			hud.data.weaponNameElement.innerText = weaponName;
			
			if (weaponClass === 0) {
				this.weaponClassName = 'Factory';
				this.fireDelay = fireDelay;
				this.damage = damage;
				this.reloadTime = reloadTime;
				
			} else if (weaponClass === 1) {
				this.weaponClassName = 'Extended';
				this.fireDelay = Math.round(fireDelay * .9);
				this.damage = Math.round(damage * 1.1);
				this.reloadTime = Math.round(reloadTime * .9);
				
			} else if (weaponClass === 2) {
				this.weaponClassName = 'Forced';
				this.fireDelay = Math.round(fireDelay * .8);
				this.damage = Math.round(damage * 1.25);
				this.reloadTime = Math.round(reloadTime * .8);
				
			} else if (weaponClass === 3) {
				this.weaponClassName = 'Prime';
				this.fireDelay = Math.round(fireDelay * .7);
				this.damage = Math.round(damage * 1.5);
				this.reloadTime = Math.round(reloadTime * .7);
			}
			
			hud.data.weaponClassElement.innerText = this.weaponClassName;
			hud.data.weaponClassElement.setAttribute('weaponClass', this.weaponClass);
		},
		
		
		shoot: function() {
			
			if (keyboard.active.R) {
				this.reload();
			}
			
			// If not reloading and no delay between bullets
			if (this.fireDelayLeft <= 0 && this.reloadTimeLeft <= 0) {
				
				// If mouse is pressed and player wants to shoot
				if (this.shooting) {
					
					if (this.ammo > 0) {

						// Actual shoot moment
						this.wasShooting = true;
						
						// Get x1, y1 (player position - center of canvas) and x2, y2 (target position) and angle between those two points
						var x1 = canvas.width / 2,
							y1 = canvas.height / 2,
							x2 = cursor.posX,
							y2 = cursor.posY,
							angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

						// Calculate end point of the line between player (center of canvas) and window's edge
						var windowEdgeX = x1 + (x1 * 1.5) * Math.cos(angle * Math.PI / 180),
							windowEdgeY = y1 + (x1 * 1.5) * Math.sin(angle * Math.PI / 180);
						
						// Debug line
						/*
						if (debug) {
							context.strokeStyle = '#46e6ff';
							context.beginPath();
							context.moveTo(x1, y1);
							context.lineTo(windowEdgeX, windowEdgeY);
							context.closePath();
							context.stroke();
						}
						*/
						
						
						// Sprawdzmy wszystkie kolizje ze scianami, aby obliczyc jak najdalej moze doleciec pocisk
						// Nastepnie sprawdzamy kolizje z przeciwnikami - mozna im dac kwadratowy hitbox o wielkosci np. 80% bazowej i sprawdzic tak samo jak kolizje ze scianami
						//
						// Tylko jesli przeciwnik jest w POLU WIDZENIA - nie da się go trafic jesli nie jest
						//
						// Nie da się trafic sciany ani przeciwnika, ktorego posX jest mniejsze od centerX jesli angle linii strzalu jest wieksze od 90* lub mneijsze od -90*
						// Analogicznie z innymi. Nie wiem czy warto to sprawdzac czy od razu liczyc
						// 
						// Moze warto dodac atrybut inSight rowniez scianom czyli obliczac czy sa widoczne na ekranie
						//
						// Sprawdz, ktory z trafionych przeciwnikow jest najblizej (distance meters)
						//
						// Namaluj X w miejscu trafienia pocisku
						
						
						// Bullet line ends at window's edge - not on cursor's position
						x2 = windowEdgeX;
						y2 = windowEdgeY;
						
						
						// Define hit position, distance and object that has been hit
						var hitX = 0,
							hitY = 0,
							hitDistance = 9999,
							hitObject = null,
							hitArrayIndex = 0;
						
						
						// Check every collider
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

								// Calculate distance between player (center of canvas) and target by Pythagoras theorem
								var a = x1 - intersectionX,
									b = y1 - intersectionY,
									distance = Math.sqrt(a * a + b * b);
								
								// Update hit data
								if (hitDistance > distance) {
									hitX = intersectionX;
									hitY = intersectionY;
									hitDistance = distance;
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

								// Calculate distance between player (center of canvas) and target by Pythagoras theorem
								var a = x1 - intersectionX,
									b = y1 - intersectionY,
									distance = Math.sqrt(a * a + b * b);

								// Update hit data
								if (hitDistance > distance) {
									hitX = intersectionX;
									hitY = intersectionY;
									hitDistance = distance;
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

								// Calculate distance between player (center of canvas) and target by Pythagoras theorem
								var a = x1 - intersectionX,
									b = y1 - intersectionY,
									distance = Math.sqrt(a * a + b * b);

								// Update hit data
								if (hitDistance > distance) {
									hitX = intersectionX;
									hitY = intersectionY;
									hitDistance = distance;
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

								// Calculate distance between player (center of canvas) and target by Pythagoras theorem
								var a = x1 - intersectionX,
									b = y1 - intersectionY,
									distance = Math.sqrt(a * a + b * b);

								// Update hit data
								if (hitDistance > distance) {
									hitX = intersectionX;
									hitY = intersectionY;
									hitDistance = distance;
								}
							}
						}
						
						
						// Check every enemy
						var hitboxScale = .75;
						
						for (var xa = 0; xa < enemies.container.length; xa++) {
							var enemy = enemies.container[xa];
							
							if (!enemy.inSight || !enemy.inDistance) {
								continue;
							}
							
							var enemyPosX = enemy.posX - ((enemies.size * hitboxScale) / 2),
								enemyPosY = enemy.posY - ((enemies.size * hitboxScale) / 2),
								enemyWidth = (enemies.size * hitboxScale),
								enemyHeight = (enemies.size * hitboxScale);


							// Collider left border
							var x3 = (map.zeroX + enemyPosX) + .5,
								y3 = (map.zeroY + enemyPosY) + .5,
								x4 = (map.zeroX + enemyPosX) + .5,
								y4 = (map.zeroY + enemyPosY + enemyWidth) + .5;

							var uA = ((x4 - x3) * (y1 - y3) - (y4 - y3) * (x1 - x3)) / ((y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1));
							var uB = ((x2 - x1) * (y1 - y3) - (y2 - y1) * (x1 - x3)) / ((y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1));

							if (uA >= 0 && uA <= 1 && uB >= 0 && uB <= 1) {

								// Calculate intersection point
								var intersectionX = x1 + (uA * (x2-x1));
								var intersectionY = y1 + (uA * (y2-y1));

								// Calculate distance between player (center of canvas) and target by Pythagoras theorem
								var a = x1 - intersectionX,
									b = y1 - intersectionY,
									distance = Math.sqrt(a * a + b * b);
								
								// Update hit data
								if (hitDistance > distance) {
									hitX = intersectionX;
									hitY = intersectionY;
									hitDistance = distance;
									hitObject = enemy;
									hitArrayIndex = xa;
								}
							}
						
						
							// Collider top border
							x3 = (map.zeroX + enemyPosX) + .5;
							y3 = (map.zeroY + enemyPosY) + .5;
							x4 = (map.zeroX + enemyPosX + enemyHeight) + .5;
							y4 = (map.zeroY + enemyPosY) + .5;

							uA = ((x4 - x3) * (y1 - y3) - (y4 - y3) * (x1 - x3)) / ((y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1));
							uB = ((x2 - x1) * (y1 - y3) - (y2 - y1) * (x1 - x3)) / ((y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1));

							if (uA >= 0 && uA <= 1 && uB >= 0 && uB <= 1) {

								// Calculate intersection point
								var intersectionX = x1 + (uA * (x2-x1));
								var intersectionY = y1 + (uA * (y2-y1));

								// Calculate distance between player (center of canvas) and target by Pythagoras theorem
								var a = x1 - intersectionX,
									b = y1 - intersectionY,
									distance = Math.sqrt(a * a + b * b);

								// Update hit data
								if (hitDistance > distance) {
									hitX = intersectionX;
									hitY = intersectionY;
									hitDistance = distance;
									hitObject = enemy;
									hitArrayIndex = xa;
								}
							}


							// Collider right border
							x3 = (map.zeroX + enemyPosX + enemyHeight) + .5;
							y3 = (map.zeroY + enemyPosY) + .5;
							x4 = (map.zeroX + enemyPosX + enemyHeight) + .5;
							y4 = (map.zeroY + enemyPosY + enemyWidth) + .5;

							uA = ((x4 - x3) * (y1 - y3) - (y4 - y3) * (x1 - x3)) / ((y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1));
							uB = ((x2 - x1) * (y1 - y3) - (y2 - y1) * (x1 - x3)) / ((y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1));

							if (uA >= 0 && uA <= 1 && uB >= 0 && uB <= 1) {

								// Calculate intersection point
								var intersectionX = x1 + (uA * (x2-x1));
								var intersectionY = y1 + (uA * (y2-y1));

								// Calculate distance between player (center of canvas) and target by Pythagoras theorem
								var a = x1 - intersectionX,
									b = y1 - intersectionY,
									distance = Math.sqrt(a * a + b * b);

								// Update hit data
								if (hitDistance > distance) {
									hitX = intersectionX;
									hitY = intersectionY;
									hitDistance = distance;
									hitObject = enemy;
									hitArrayIndex = xa;
								}
							}


							// Collider bottom border
							x3 = (map.zeroX + enemyPosX) + .5;
							y3 = (map.zeroY + enemyPosY + enemyWidth) + .5;
							x4 = (map.zeroX + enemyPosX + enemyHeight) + .5;
							y4 = (map.zeroY + enemyPosY + enemyWidth) + .5;

							uA = ((x4 - x3) * (y1 - y3) - (y4 - y3) * (x1 - x3)) / ((y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1));
							uB = ((x2 - x1) * (y1 - y3) - (y2 - y1) * (x1 - x3)) / ((y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1));

							if (uA >= 0 && uA <= 1 && uB >= 0 && uB <= 1) {

								// Calculate intersection point
								var intersectionX = x1 + (uA * (x2-x1));
								var intersectionY = y1 + (uA * (y2-y1));

								// Calculate distance between player (center of canvas) and target by Pythagoras theorem
								var a = x1 - intersectionX,
									b = y1 - intersectionY,
									distance = Math.sqrt(a * a + b * b);

								// Update hit data
								if (hitDistance > distance) {
									hitX = intersectionX;
									hitY = intersectionY;
									hitDistance = distance;
									hitObject = enemy;
									hitArrayIndex = xa;
								}
							}
						}
						
						
						// Hit result
						// console.log(hitObject);
						
						if (hitObject) {
							hitObject.hp -= this.damage;
							
							if (hitObject.hp <= 0) {
								
								// Enemy dies now
								enemies.container.splice(hitArrayIndex, 1);
								enemies.count--;
								
								player.kills++;
								hud.data.update();
								
								enemies.spawn(1);
								
								// Spawn corpse
								map.corpses.container.push([hitObject.posX, hitObject.posY]);
								
								// Spawn random loot
								if (Math.round(Math.random() * 100) <= loot.chance) {
									loot.drop(hitObject.posX, hitObject.posY);
								}
							}
						}
						
						
						if (debug) {
							
							// Recalculate hit points keeping display.zoom in mind
							hitX = ((hitX - (canvas.width / 2)) * display.zoom) + (canvas.width / 2);
							hitY = ((hitY - (canvas.height / 2)) * display.zoom) + (canvas.height / 2);
							
							// Draw a cross at intersection point
							context.strokeStyle = '#FFFFFF';
							context.beginPath();
							context.moveTo(Math.round(hitX - 5), Math.round(hitY - 5));
							context.lineTo(Math.round(hitX + 5), Math.round(hitY + 5));
							context.moveTo(Math.round(hitX - 5), Math.round(hitY + 5));
							context.lineTo(Math.round(hitX + 5), Math.round(hitY - 5));
							context.closePath();
							context.stroke();
						}
						
						
						// Just after the shoot
						this.fireDelayLeft = this.fireDelay;
						this.ammo--;
						hud.data.update();
						
						// Check ammo after shoot
						if (this.ammo <= 0) {
							this.reloadTimeLeft = this.reloadTime;
						}
					}
				}
				
				
			// If cant shoot - decrease delay time left or reloading time left
			} else {
				if (this.fireDelayLeft > 0) {
					this.fireDelayLeft--;
				}
				
				if (this.reloadTimeLeft > 0) {
					this.reloadTimeLeft--;
					
					if (this.reloadTimeLeft <= 0) {
						this.ammo = this.ammoMax;
						hud.data.update();
					}
				}
			}
		},
		
		
		reload: function() {
			if (this.ammo < this.ammoMax) {
				this.ammo = 0;
				this.reloadTimeLeft = this.reloadTime;
				hud.data.update();
			}
		}
	},
	
	
	doors: {
		touchRange: 20,
		touching: false,
		touchedId: 0,
		touchedAlready: false,
		check: function() {
			
			if (this.touching && !this.touchedAlready && keyboard.active.E) {
				
				// Add IF player is not standing on the door
				
				collision.colliders[this.touchedId][5] = !collision.colliders[this.touchedId][5];
				this.touchedAlready = true;
				return false;
			}
			
			this.touching = false;
			this.touchedId = 0;
			
			// Check if player is near the doors
			for (var xb = 0; xb < collision.colliders.length; xb++) {

				// Get current collider data as a door
				if (collision.colliders[xb][4]) {
					var door = collision.colliders[xb];
				} else {
					continue;
				}
				
				// Check if door in range
				// x = [0], y = [1], w = [2], h = [3], isDoor = [4], isDoorOpened = [5]
				if (player.absolutePosX + (player.size / 2) + this.touchRange > door[0] && player.absolutePosX - (player.size / 2) - this.touchRange < door[0] + door[2]) {
					if (player.absolutePosY + (player.size / 2) + this.touchRange > door[1] && player.absolutePosY - (player.size / 2) - this.touchRange < door[1] + door[3]) {
						
						// Door can be opened or closed now in the next loop
						this.touching = true;
						this.touchedId = xb;
					}
				}
			}
		}
	},
	
	
	update: function() {
		
		// Check if moving
		if (keyboard.active.W ||
		    keyboard.active.S ||
		    keyboard.active.A ||
		    keyboard.active.D) {
			
			player.moving = true;
			
			if (player.speed < player.speedMax) {
				player.speed += player.speedAcc;
			}
			
		// If not moving
		} else {
			player.moving = false;
			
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
				
				// Skip if opened doors
				if (collider[5]) {
					continue;
				}

				// Check for collisions
				// x = [0], y = [1], w = [2], h = [3]
				if (player.absolutePosX + (player.size / 2) > collider[0] && player.absolutePosX - (player.size / 2) < collider[0] + collider[2]) {
					if (player.absolutePosY + (player.size / 2) > collider[1] && player.absolutePosY - (player.size / 2) - speedNow < collider[1] + collider[3]) {
						collides = true;
						
						// Glue player position to collider element
						player.posY = ((collider[1] + collider[3]) * -1) - (player.size / 2);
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

				// Skip if opened doors
				if (collider[5]) {
					continue;
				}
				
				// Check for collisions
				// x = [0], y = [1], w = [2], h = [3]
				if (player.absolutePosX + (player.size / 2) > collider[0] && player.absolutePosX - (player.size / 2) < collider[0] + collider[2]) {
					if (player.absolutePosY + (player.size / 2) + speedNow > collider[1] && player.absolutePosY - (player.size / 2) < collider[1] + collider[3]) {
						collides = true;
						
						// Glue player position to collider element
						player.posY = ((collider[1]) * -1) + (player.size / 2);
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

				// Skip if opened doors
				if (collider[5]) {
					continue;
				}
				
				// Check for collisions
				// x = [0], y = [1], w = [2], h = [3]
				if (player.absolutePosY + (player.size / 2) > collider[1] && player.absolutePosY - (player.size / 2) < collider[1] + collider[3]) {
					if (player.absolutePosX + (player.size / 2) > collider[0] && player.absolutePosX - (player.size / 2) - speedNow < collider[0] + collider[2]) {
						collides = true;
						
						// Glue player position to collider element
						player.posX = ((collider[0] + collider[2]) * -1) - (player.size / 2);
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

				// Skip if opened doors
				if (collider[5]) {
					continue;
				}
				
				// Check for collisions
				// x = [0], y = [1], w = [2], h = [3]
				if (player.absolutePosY + (player.size / 2) > collider[1] && player.absolutePosY - (player.size / 2) < collider[1] + collider[3]) {
					if (player.absolutePosX + (player.size / 2) + speedNow > collider[0] && player.absolutePosX - (player.size / 2) < collider[0] + collider[2]) {
						collides = true;
						
						// Glue player position to collider element
						player.posX = ((collider[0]) * -1) + (player.size / 2);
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
			context.strokeStyle = "#FFFFFF";
			context.lineWidth = 1;
			
			context.beginPath();
			context.arc(Math.round(canvas.width / 2) + .5, Math.round(canvas.height / 2) + .5, (player.size * display.zoom) / 2, 0 * Math.PI, 2 * Math.PI);
			context.closePath();
			context.stroke();
		}
	}
};