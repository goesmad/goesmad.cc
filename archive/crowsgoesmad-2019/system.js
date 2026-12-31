function main() {
    // 'use strict';
    
    // Main wrapper.
    var cgm = document.getElementById('crowsgoesmad');

    
    // Display, canvas, context.
    var canvas = cgm.getElementsByTagName('canvas')[0],
        context = cgm.getElementsByTagName('canvas')[0].getContext('2d'),
        display = {
		width: window.innerWidth,
		height: window.innerHeight,
		tileBaseSize: 160,
		tile: 160,
		tilesX: 0,
		tilesY: 0,
		baseResX: 2160,
		baseResY: 1080,
		mediaPoint: 1280,
		type: 'unknown',
		scale: window.devicePixelRatio,
		load: function() {
			// Calculate tile size
			display.tile = display.tileBaseSize;
			var times = Math.ceil((Math.floor(display.tile / (display.baseResX / window.innerWidth))) / 16);
			display.tile = times * 16;
			
			if (window.innerWidth >= display.mediaPoint) {
				display.tile = display.tileBaseSize;
			} else {
				display.tile = display.tileBaseSize / 2;
			}
			
			if (game.debug) {
				console.log('#crowsgoesmad : tile size is: ' + display.tile + 'px');
			}
			
			
			// Device type class
			if (display.scale > 1) {
				display.type = 'mobile';
				cgm.setAttribute('device-type', 'mobile');
				
				// Insert mobile css stylesheet
				var head  = document.getElementsByTagName('head')[0],
					link  = document.createElement('link');
				link.rel  = 'stylesheet';
				link.type = 'text/css';
				link.href = 'mobile.css';
				head.appendChild(link);
			} else {
				display.type = 'desktop';
				cgm.setAttribute('device-type', 'desktop');
			}

			
			// Set main wrapper size.
			cgm.style.width = window.innerWidth + 'px';
			cgm.style.height = window.innerHeight + 'px';


			// Calculate how many tiles we need.
			// X value must be odd. Y must be even.
			display.tilesX = Math.ceil(window.innerWidth / display.tile);
			display.tilesY = Math.ceil(window.innerHeight / display.tile);

			if (display.tilesX % 2 === 0) {	display.tilesX++; }
			if (display.tilesY % 2 !== 0) { display.tilesY++; }

			if (game.debug) {
				console.log('#crowsgoesmad : tiles count ' + display.tilesX + ':' + display.tilesY);
			}


			// DOM elements sizing.
			dom.scene.style.width = (display.tilesX * display.tile) + 'px';
			dom.scene.style.height = (display.tilesY * display.tile) + 'px';

			dom.foreground.style.height = (display.tile * 3) + 'px';
			dom.ground.style.top = display.tile + 'px';
			dom.fill.style.height = (display.tile * 2) + 'px';
			dom.plants.style.height = dom.plants.style.backgroundSize = dom.ground.style.height = dom.ground.style.backgroundSize = dom.scarecrow.style.width = dom.scarecrow.style.height = dom.scarecrow.style.backgroundSize = dom.grid.style.backgroundSize = dom.crosshair.style.backgroundSize = display.tile + 'px';
			dom.glow.style.height = (display.tile / 2) + 'px';
			
			dom.scarecrow.style.bottom = (display.tile * 2) + 'px';
			dom.cloudFrontA.style.width = dom.cloudFrontA.style.backgroundSize = dom.cloudFrontB.style.width = dom.cloudFrontB.style.backgroundSize = dom.cloudBackA.style.width = dom.cloudBackA.style.backgroundSize = dom.cloudBackB.style.width = dom.cloudBackB.style.backgroundSize = (display.tile * 2) + 'px';
			dom.cloudFrontC.style.width = dom.cloudFrontC.style.backgroundSize = dom.cloudBackC.style.width = dom.cloudBackC.style.backgroundSize = dom.cloudFrontA.style.height = dom.cloudFrontB.style.height = dom.cloudFrontC.style.height = dom.cloudBackA.style.height = dom.cloudBackB.style.height = dom.cloudBackC.style.height = display.tile + 'px';

			dom.background.style.width =  window.innerWidth + 'px';
			dom.background.style.height = ((display.tilesY * display.tile) - (display.tile * 2)) + 'px';

			dom.cloudFrontA.style.top = (display.tile * 2) + 'px';
			dom.cloudFrontB.style.top = (display.tile * 4) + 'px';
			dom.cloudFrontC.style.top = (display.tile * 1) + 'px';
			dom.cloudBackA.style.top = (display.tile * 3) + 'px';
			dom.cloudBackB.style.top = (display.tile * 3) + 'px';
			dom.cloudBackC.style.top = (display.tile * 4) + 'px';

			dom.sunWrapper.style.top = display.tile + 'px';
			dom.sun.style.width = dom.sun.style.height = dom.sun.style.backgroundSize = (display.tile * 4) + 'px';
			
			dom.btnAgain.style.width = dom.lostStatWrap.offsetWidth + 'px';
			
			if (game.debug) {
				dom.grid.style.display = 'block';
			}

			
			// Reload label
			game.score.label.load();
			

			// Canvas size
			canvas.width = window.innerWidth;
			canvas.height = (display.tilesY * display.tile) - (display.tile * 2);
			
			
			// Nav
			dom.navHome.style.width = dom.navLost.style.width = window.innerWidth + 'px';
			dom.navHome.style.height = dom.navLost.style.height = canvas.height - (((display.tilesY * display.tile) - window.innerHeight) / 2) + 'px';
			

			window.addEventListener('resize', display.load);
		}
	};
	
	
    // Audio
    var audio = {
			enabled: false,
			logo: new Audio('sfx/logo.wav'),
			button: new Audio('sfx/button.wav'),
            scarecrow: {
                shoot: new Audio('sfx/shoot.wav'),
				combo: new Audio('sfx/combo.wav'),
                noammo: new Audio('sfx/noammo.wav'),
                reloaded: new Audio('sfx/reloaded.wav'),
				hit: new Audio('sfx/wounded.wav'),
            },
            crows: {
                hit: new Audio('sfx/hit.wav'),
				crashed: new Audio('sfx/crashed.wav')
            },
			lost: new Audio('sfx/lost.wav'),
			play: function(a) {
				if (audio.enabled) {
					if (a.length > 1) {
						var random = Math.round(Math.random() * (a.length - 1));
						a[random].currentTime = 0;
						a[random].play();
					} else {
						a.currentTime = 0;
						a.play();
					}
				}
			},
			music: new Audio('music/track.wav'),
            load: function() {
				audio.logo.volume = .3;
				audio.button.volume = .3;
                audio.scarecrow.shoot.volume = .2;
				audio.scarecrow.combo.volume = .4;
				audio.scarecrow.noammo.volume = .3;
				audio.scarecrow.reloaded.volume = .4;
				audio.scarecrow.hit.volume = .4;
				audio.crows.hit.volume = .4;
				audio.crows.crashed.volume = .3;
				audio.lost.volume = .3;
				audio.music.volume = .1;
				
				// Logo sound effect trigger
				dom.logoTrigger.addEventListener('animationend', function() {
					audio.play(audio.logo);
				});
				
				// Music controllers
				// Play before logo animations (triggered with .music-trigger dom element)
				// After end event - play again
				function beginMusic() {
					audio.music.play();
				}
				dom.musicTrigger.addEventListener('animationend', beginMusic);
				audio.music.addEventListener('ended', function() {
					audio.music.play();
				});
            }
        };
	
	
	// Game variables
	var game = {
		debug: false,
		stage: 1,
		round: 1,
		score: {
			now: 0,
			top: 0,
			update: function(victims) {
				var added = 0;
				if (victims > 0) {
					switch (victims) {
						case 1: added = 200; break;
						case 2: added = 800; break;
						case 3: added = 1800; break;
						case 4: added = 3200; break;
						case 5: added = 5000; break;
					}
					if (victims > 5) {
						added = 5000;
					}
					game.score.now += added;
					if (game.debug) {
						console.log('#crowsgoesmad : score added = ' + added);
					}
					
					if (victims > 1) {
						audio.play(audio.scarecrow.combo);
					}
					
					scarecrow.shots.hits++;
					if (game.debug) {
						console.log('#crowsgoesmad : fired = ' + scarecrow.shots.fired);
						console.log('#crowsgoesmad : hits = ' + scarecrow.shots.hits);
						console.log('#crowsgoesmad : aim = ' + Math.round((scarecrow.shots.hits / scarecrow.shots.fired) * 100) + '%');
					}
				} else {
					if (game.debug) {
						console.log('#crowsgoesmad : score updated = ' + game.score.now);
					}
				}
				
				
				// Update score value numbers
				var strSource = game.score.now;
                if (strSource < 0) {
                    strSource = (0).toString();
                } else {
                    strSource = strSource.toString();
                }
				
                var elIndex = dom.score.length - 1;
                var strIndex = strSource.length - 1;
                var char = '';
				
                for (var xl = 0; xl < dom.score.length; xl++) {
                    char = strSource.charAt(strIndex);
                    if (char === '') { char = '0'; }
                    dom.score[elIndex].setAttribute('value', char);
                    elIndex--;
                    strIndex--;
                }
			},
			label: {
				sprite: new Image(),
				width: 190,
				height: 60,
				offset: 0,
				scale: 1,
				lifetime: 49,
				speed: 1,
				container: [],
				load: function() {
					/*
					game.score.label.sprite.src = 'images/large/points.png';
					if (window.innerWidth <= 767) {
						game.score.label.scale = .25;
					} else if (window.innerWidth <= 1000) {
						game.score.label.scale = .5;
					} else if (window.innerWidth <= 1639) {
						game.score.label.scale = .75;
					} else {
						game.score.label.scale = 1;
					}
					*/
					if (window.innerWidth >= display.mediaPoint) {
						game.score.label.sprite.src = 'images/large/points.png';
						game.score.label.width = 190;
						game.score.label.height = 60;
					} else {
						game.score.label.sprite.src = 'images/small/points.png';
						game.score.label.width = 95;
						game.score.label.height = 30;
					}
				},
				element: function(posX, posY, offset) {
					this.posX = posX - (game.score.label.width / 2);
					this.posY = posY;
					this.offset = offset;
					this.lifetime = game.score.label.lifetime;
				},
				spawn: function(posX, posY, victims) {
					game.score.label.container.push(new game.score.label.element(posX, posY, victims - 1));
				},
				update: function() {
					for (var xm = 0; xm < game.score.label.container.length; xm++) {
						game.score.label.container[xm].posY -= game.score.label.speed;
						game.score.label.container[xm].lifetime -= 1;
						if (game.score.label.container[xm].lifetime < 0) {
							game.score.label.container.splice(xm, 1);
						}
					}
				},
				draw: function() {
					var label = null;
					for (var xn = 0; xn < game.score.label.container.length; xn++) {
						label = game.score.label.container[xn];
						context.drawImage(game.score.label.sprite, 0, (game.score.label.height * label.offset), game.score.label.width, game.score.label.height, Math.round(label.posX), Math.round(label.posY), game.score.label.width * game.score.label.scale, game.score.label.height * game.score.label.scale);
					}
				}
			}
		},
		nextRound: function() {
			game.round++;
			crows.count = Math.floor(game.round / 2) + 2 + game.stage;
			
			if (game.round > 10) {
				game.stage++;
				game.round = 1;

				dom.plants.setAttribute('growth', 0);

				crows.container = [];
				crows.alive = 0;
				
				gift.container = [];

			} else if (game.round > 8) {
				dom.plants.setAttribute('growth', 4);
			} else if (game.round > 6) {
				dom.plants.setAttribute('growth', 3);
			} else if (game.round > 4) {
				dom.plants.setAttribute('growth', 2);
			} else if (game.round > 2) {
				dom.plants.setAttribute('growth', 1);
			} else if (game.round > 0) {
				dom.plants.setAttribute('growth', 0);
			}
			
			dom.stageNum[0].setAttribute('value', game.stage);
			dom.stageNum[1].setAttribute('value', game.round);
			if (game.round >= 10) {
				dom.stageNum[1].setAttribute('value', 1);
				// dom.stageNum[2].style.opacity = 1;
				dom.stageNum[2].style.display = 'block';
			} else {
				// dom.stageNum[2].style.opacity = 0;
				dom.stageNum[2].style.display = 'none';
			}
			if (game.debug) {
				console.log('#crowsgoesmad : stage ' + game.stage + '-' + game.round);
			}

			// Finish reloading
			if (scarecrow.bullets <= 0) {
				scarecrow.bullets = scarecrow.bulletsMax;
				scarecrow.reloadProgress = scarecrow.reload;
				scarecrow.delayProgress = scarecrow.delay;
				dom.bullets.setAttribute('value', scarecrow.bullets);
				dom.bullets.setAttribute('max', scarecrow.bulletsMax);
				if (game.debug) {
					console.log('#crowsgoesmad : reloaded.');
				}
			}

			crows.speed += crows.speedIncrease;
			crows.spawn();
			
			gift.spawned = false;
		},
		paused: true,
		start: function() {
			game.paused = false;
			
			if (!hud.visible) {
				hud.toggle();
			}
			
			if (menu.visible) {
				menu.toggle();
			}
			
			game.stage = 1;
			game.round = 1;
			dom.stageNum[0].setAttribute('value', game.stage);
			dom.stageNum[1].setAttribute('value', game.round);
			// dom.stageNum[2].style.opacity = 0;
			dom.stageNum[2].style.display = 'none';
			
			game.score.now = 0;
			game.score.update(0);
			
			scarecrow.shots.fired = 0;
			scarecrow.shots.hits = 0;
			
			dom.plants.setAttribute('growth', 0);
			
			crows.alive = 0;
			crows.container = [];
			crows.spawn();
			
			// Finish reloading
			if (scarecrow.bullets < scarecrow.bulletsMax) {
				scarecrow.bullets = scarecrow.bulletsMax;
				scarecrow.reloadProgress = scarecrow.reload;
				scarecrow.delayProgress = scarecrow.delay;
				dom.bullets.setAttribute('value', scarecrow.bullets);
				dom.bullets.setAttribute('max', scarecrow.bulletsMax);
				if (game.debug) {
					console.log('#crowsgoesmad : reloaded.');
				}
			}
			
			cgm.setAttribute('nav', 'playing');
			
			if (game.debug) {
				console.log('#crowsgoesmad : game started.');
			}
		},
		lost: function() {
			game.paused = true;
			if (activity.userActiveTime !== 0) {
				activity.userActiveTime = 0;
				activity.check();
			}
			if (!menu.visible) {
				audio.play(audio.lost);
				menu.toggle('lost');
			}
			if (hud.visible) {
				hud.toggle();
			}
			
			if (game.score.now > game.score.top) {
				game.score.top = game.score.now;
				if (game.debug) {
					console.log('#crowsgoesmad : new high score = ' + game.score.top);
				}
			}
			
			
			// Stage
			dom.lostStatStage.innerHTML = '';
			dom.lostStatStage.insertAdjacentHTML('afterbegin', cgm.getElementsByClassName('stage')[0].getElementsByClassName('value')[0].outerHTML);
			
			// Hits
			dom.lostStatHits.innerHTML = '';
			for (var xo = 0; xo < scarecrow.shots.hits.toString().length; xo++) {
				dom.lostStatHits.insertAdjacentHTML('beforeend', '<div class="num" value="' + scarecrow.shots.hits.toString().charAt(xo) + '"></div>');
			}
			
			// Aim
			dom.lostStatAim.innerHTML = '';
			if (scarecrow.shots.fired > 0) {
				var aimNow = Math.round((scarecrow.shots.hits / scarecrow.shots.fired) * 100);
				for (var xp = 0; xp < aimNow.toString().length; xp++) {
					dom.lostStatAim.insertAdjacentHTML('beforeend', '<div class="num" value="' + aimNow.toString().charAt(xp) + '"></div>');
				}
			} else {
				dom.lostStatAim.insertAdjacentHTML('beforeend', '<div class="num" value="0"></div>');
			}
			dom.lostStatAim.insertAdjacentHTML('beforeend', '<div class="num" value="%"></div>');
			
			// Score
			dom.lostStatScore.innerHTML = '';
			for (var xr = 0; xr < game.score.now.toString().length; xr++) {
				dom.lostStatScore.insertAdjacentHTML('beforeend', '<div class="num" value="' + game.score.now.toString().charAt(xr) + '"></div>');
			}
			
			// Best
			dom.lostStatBest.innerHTML = '';
			for (var xs = 0; xs < game.score.top.toString().length; xs++) {
				dom.lostStatBest.insertAdjacentHTML('beforeend', '<div class="num" value="' + game.score.top.toString().charAt(xs) + '"></div>');
			}
			
			dom.btnAgain.style.width = dom.lostStatWrap.offsetWidth + 'px';
			
			crows.count = 3;
			crows.load(true);
			
			if (game.debug) {
				console.log('#crowsgoesmad : you have lost.');
			}
		},
		DOMready: false,
		JSready: false,
		DOMload: function() {
			window.cgmTimeStamp = Date.now();
			window.addEventListener('load', function() {
				game.DOMready = true;
				if (game.debug) {
					console.log('#crowsgoesmad : DOM has been loaded.');
					if (game.JSready) {
						console.log("#crowsgoesmad : game loaded in " + (Date.now() - window.cgmTimeStamp) + 'ms');
					}
				}
			});
		}
	};
	
	
	// HUD
	var hud = {
		visible: false,
		toggle: function() {
			if (!hud.visible) {
				hud.visible = true;
				dom.hud.style.opacity = '1';
			} else {
				hud.visible = false;
				dom.hud.style.opacity = '0';
			}
		}
	};
	
	
	// Menus
	var menu = {
		visible: true,
		load: function() {
			if (display.type === 'desktop' || display.type === 'unknown') {
				dom.navHome.addEventListener('animationend', function() {
					dom.btnStart.addEventListener('click', function() {
						audio.play(audio.button);
						game.start();
					});
					dom.btnAgain.addEventListener('click', function() {
						audio.play(audio.button);
						game.start();
					});
				});
				dom.enableSoundBtn.addEventListener('click', function() {
					dom.soundAsk.classList.add('sound-ask-faded');
					dom.soundAsk.addEventListener('animationend', function() {
						audio.load();
						audio.enabled = true;
						cgm.classList = 'intro';
					});
				});
				dom.disableSoundBtn.addEventListener('click', function() {
					dom.soundAsk.classList.add('sound-ask-faded');
					dom.soundAsk.addEventListener('animationend', function() {
						cgm.classList = 'intro';
					});
				});
			}
			
			// Touch device menu controlling
			if (display.type === 'mobile' || display.type === 'unknown') {
				var enableMobileInput = false;
				dom.navHome.addEventListener('animationend', function() {
					enableMobileInput = true;
				});
				
				cgm.addEventListener('touchstart', function(e) {
					// e.preventDefault();

					switch (e.touches[0].target) {
						case dom.btnStart:
							if (enableMobileInput) {
								audio.play(audio.button);
								game.start();
							}
							break;
							
						case dom.btnAgain:
							if (enableMobileInput) {
								audio.play(audio.button);
								game.start();
							}
							break;
							
						case dom.enableSoundBtn:
							dom.soundAsk.classList.add('sound-ask-faded');
							dom.soundAsk.addEventListener('animationend', function() {
								audio.load();
								audio.enabled = true;
								cgm.classList = 'intro';
							});
							break;
							
						case dom.disableSoundBtn:
							dom.soundAsk.classList.add('sound-ask-faded');
							dom.soundAsk.addEventListener('animationend', function() {
								cgm.classList = 'intro';
							});
							break;
					}
				}, {passive: true});
			}
		},
		toggle: function(nav) {
			if (!menu.visible) {
				menu.visible = true;
				dom.nav.style.opacity = '1';
				dom.nav.style.pointerEvents = 'visible';
			} else {
				menu.visible = false;
				dom.nav.style.opacity = '0';
				dom.nav.style.pointerEvents = 'none';
			}
			if (nav) {
				cgm.setAttribute('nav', nav);
			}
		}
	};
	
	
	// User activity
	var activity = {
		userActive: false,
		userActiveTime: 100,
		active: function() {
			if (!game.paused) {
				activity.userActiveTime = 100;
				if (!activity.userActive) {
					activity.userActive = true;
					dom.scarecrow.setAttribute('activity', activity.userActive);
					if (game.debug) {
						console.log('#crowsgoesmad : user active');
					}
				}
			}
		},
		check: function() {
			if (activity.userActive) {
				if (activity.userActiveTime-- <= 0) {
					activity.userActive = false;
					activity.userActiveTime = 100;
					dom.scarecrow.setAttribute('activity', activity.userActive);
					if (game.debug) {
						console.log('#crowsgoesmad : user inactive');
					}
				}
			}
		}
	};
	
	
	// Scarecrow controller
	var scarecrow = {
		dir: 'left',
		look: function(x, y) {
			if (x <= window.innerWidth / 2) {
				if (y <= window.innerHeight / 3) {
					if (scarecrow.dir !== 'top-left') {
						scarecrow.dir = 'top-left';
					}
				} else {
					if (scarecrow.dir !== 'left') {
						scarecrow.dir = 'left';
					}
				}
			} else if (x > window.innerWidth / 2) {
				if (y <= window.innerHeight / 3) {
					if (scarecrow.dir !== 'top-right') {
						scarecrow.dir = 'top-right';
					}
				} else {
					if (scarecrow.dir !== 'right') {
						scarecrow.dir = 'right';
					}
				}
			}
			dom.scarecrow.setAttribute('dir', scarecrow.dir);
		},
		load: function() {
			dom.bullets.setAttribute('value', scarecrow.bullets);
			dom.bullets.setAttribute('max', scarecrow.bulletsMax);
		},
		bullets: 2,
		bulletsMax: 2,
		delay: 0,
		delayProgress: 0,
		reload: 100,
		reloadProgress: 100,
		shots: {
			fired: 0,
			hits: 0
		},
		shoot: function(x, y) {
			if (scarecrow.bullets > 0 && scarecrow.delayProgress === scarecrow.delay) {
				audio.play(audio.scarecrow.shoot);
				scarecrow.smoke.spawn();
				scarecrow.bullets--;
				scarecrow.delayProgress--;
				if (game.debug) {
					console.log('#crowsgoesmad : shoot!');
				}
				
				scarecrow.shots.fired++;
				
				// One trace at a time
				scarecrow.tracer.container = [];
				scarecrow.tracer.container.push(new scarecrow.tracer.tracer(x, y));
				
				// Count victims
				var victims = 0,
					crow = null;
				for (var xd = 0; xd < crows.container.length; xd++) {
					crow = crows.container[xd];
					
					if (x > crow.posX - display.tile / 4 &&
						x < crow.posX + display.tile / 4 &&
						y > crow.posY - display.tile / 4 &&
						y < crow.posY + display.tile / 4) {
						audio.play(audio.crows.hit);
						crows.dust.spawn(x, y);
						
						if (!crow.dead) {
							crows.hit(xd);
							victims++;
							xd = 0;
						}
					}
				}
				
				// Check for gift boxes!
				for (var xw = 0; xw < gift.container.length; xw++) {
					var that = gift.container[xw];
					
					if (x > that.posX - display.tile / 4 &&
						x < that.posX + display.tile / 4 &&
						y > that.posY - display.tile / 4 &&
						y < that.posY + display.tile / 4) {
						// audio.play(audio.crows.hit);
						crows.dust.spawn(x, y);
						
						if (!that.crashed) {
							if (scarecrow.bulletsMax < 5) {
								scarecrow.bulletsMax++
								dom.bullets.setAttribute('max', scarecrow.bulletsMax);

								if (game.debug) {
									console.log('#crowsgoesmad : max ammo added!');
								}
							} else {
								game.score.update(5);
								game.score.label.spawn(x, y, 5);

								if (game.debug) {
									console.log('#crowsgoesmad : score added = 5000');
								}
							}
							
							gift.container.splice(xw, 1);
						}
					}
				}
				
				if (x > (display.width / 2) - (display.tile / 2) &&
				    x < (display.width / 2) + (display.tile / 2) &&
				    y > display.height - display.tile) {
					
					audio.play(audio.scarecrow.hit);
					crows.dust.spawn(x, y);
					
					game.score.now -= 2000;
					if (game.score.now < 0) {
						game.score.now = 0;
					}
					game.score.update(0);
					
					if (game.debug) {
						console.log('#crowsgoesmad : scarecrow got hit!');
						console.log('#crowsgoesmad : score subtracted = 2000');
					}
				}
				
				if (victims > 0) {
					game.score.update(victims);
					game.score.label.spawn(x, y, victims);
					if (game.debug) {
						console.log('#crowsgoesmad : victims: ' + victims);
					}
				}
			} else {
				audio.play(audio.scarecrow.noammo);
			}
			
			if (scarecrow.bullets <= 0 && scarecrow.reloadProgress === scarecrow.reload) {
				scarecrow.reloadProgress--;
				if (game.debug) {
					console.log('#crowsgoesmad : reloading...');
				}
			}
			
			dom.bullets.setAttribute('value', scarecrow.bullets);
			dom.bullets.setAttribute('max', scarecrow.bulletsMax);
		},
		shootController: function() {
			if (scarecrow.bullets > 0) {
				
				// Calculate delay
				if (scarecrow.delayProgress > 0 && scarecrow.delayProgress < scarecrow.delay) {
					scarecrow.delayProgress--;
				} else if (scarecrow.delayProgress <= 0) {
					scarecrow.delayProgress = scarecrow.delay;
				}
			} else {
				
				// Reloading
				if (scarecrow.reloadProgress > 0 && scarecrow.reloadProgress < scarecrow.reload) {
					scarecrow.reloadProgress--;
				} else if (scarecrow.reloadProgress <= 0) {
					audio.play(audio.scarecrow.reloaded);
					scarecrow.bullets = scarecrow.bulletsMax;
					scarecrow.reloadProgress = scarecrow.reload;
					scarecrow.delayProgress = scarecrow.delay;
					dom.bullets.setAttribute('value', scarecrow.bullets);
					dom.bullets.setAttribute('max', scarecrow.bulletsMax);
					if (game.debug) {
						console.log('#crowsgoesmad : reloaded.');
					}
				}
			}
		},
		smoke: {
			count: 99,
			lifetime: 4,
			boostX: 4,
			boostY: .5,
			tone: ['#7f656f', '#3a333e', '#feca41'],
			container: [],
			particle: function() {
				this.width = this.height = display.tile / 16;
				
				// Get smoke positions based on scarecrow's look direction
				this.posX = (canvas.width / 2) + (display.tile / 2) - (display.tile / 16);
				this.posY = canvas.height - (display.tile / 2);
				
				// Get random speed for scarecrow's right direction
				this.speedX = (((Math.random() * 3) + 1) * scarecrow.smoke.boostX);
				this.speedY = (((Math.random() * 8) - 4) * scarecrow.smoke.boostY);
				
				// Change pos and speed for other look directions
				if (scarecrow.dir === 'left') {
					this.posX -= display.tile - (display.tile / 16);
					this.speedX *= -1;
				} else if (scarecrow.dir === 'top-right' || scarecrow.dir === 'top-left') {
					this.posY -= (display.tile / 2) + (display.tile / 16);
					if (scarecrow.dir === 'top-right') {
						this.posX -= (display.tile / 16) * 6;
					} else if (scarecrow.dir === 'top-left') {
						this.posX -= (display.tile / 16) * 9;
					}
					var speedXcopy = this.speedX;
					this.speedX = this.speedY;
					this.speedY = -speedXcopy;
				}
				this.lifetime = Math.round((Math.random() * scarecrow.smoke.lifetime));
				if (Math.round(Math.random() * 10) < 1) {
					this.speedX *= 2;
					this.speedY *= 2;
				}
				this.tone = scarecrow.smoke.tone[Math.round(Math.random() * 2)];
			},
			spawn: function(posX, posY) {
				for (var xi = 0; xi < scarecrow.smoke.count; xi++) {
					scarecrow.smoke.container.push(new scarecrow.smoke.particle());
				}
			},
			update: function() {
				var particle = null;
				for (var xj = 0; xj < scarecrow.smoke.container.length; xj++) {
					particle = scarecrow.smoke.container[xj];
					
					particle.lifetime -= 1;
					if (particle.lifetime < 0) {
						scarecrow.smoke.container.splice(xj, 1);
						continue;
					}
					
					particle.posX += particle.speedX;
					particle.posY += particle.speedY;
					if (particle.posY >= canvas.height - particle.height) {
						particle.speedY *= -1;
					}
				}
			},
			draw: function() {
				var particle = null;
				for (var xk = 0; xk < scarecrow.smoke.container.length; xk++) {
					particle = scarecrow.smoke.container[xk];
					context.fillStyle = particle.tone;
					context.fillRect(Math.round(particle.posX), Math.round(particle.posY), particle.width, particle.height);
				}
			}
		},
		tracer: {
			container: [],
			tracer: function(x, y) {
				this.posX = x;
				this.posY = y;
			},
			draw: function() {
				if (scarecrow.tracer.container.length > 0 && game.debug) {
					context.globalAlpha = 1;
					context.lineWidth = 1 / (display.tileBaseSize / display.tile);
					context.strokeStyle = '#ff00ff';

					var tracer = null;
					for (var xe = 0; xe < scarecrow.tracer.container.length; xe++) {
						tracer = scarecrow.tracer.container[xe];
						context.beginPath();
						context.moveTo(tracer.posX, 0);
						context.lineTo(tracer.posX, canvas.height);
						context.moveTo(0, tracer.posY);
						context.lineTo(canvas.width, tracer.posY);
						context.stroke();
					}
				}
			}
		}
	};
	
	
	// Crows
	var crows = {
		sprite: new Image(),
		aStep: 0,
		aSteps: 5,
		aCount: 0,
		aEvery: 5,
		aDir: 1,
		aOffset: 0,
		width: display.tile,
		height: display.tile,
		posX: 0,
		posY: 0,
		speed: 1,
		speedDiffuse: .2,
		speedIncrease: .015,
		count: 3,
		alive: 0,
		container: [],
		crow: function() {
			this.posX = Math.round(Math.random() * (canvas.width - display.tile)) + (display.tile / 2);
			this.posY = -display.tile;
			this.speedX = crows.speed + (crows.speed * ((Math.round((Math.random() * (crows.speedDiffuse * 2)) * 10) / 10) - crows.speedDiffuse));
			this.speedY = crows.speed + (crows.speed * ((Math.round((Math.random() * (crows.speedDiffuse * 2)) * 10) / 10) - crows.speedDiffuse));
			this.dir = 0;
			this.dirChangeEvery = Math.round(Math.random() * 300) + 100;
			this.eating = false;
			this.dead = false;
			this.crashed = false;
		},
		spawn: function() {
			for (var xa = 0; xa < crows.count; xa++) {
				crows.container.push(new crows.crow());
				crows.alive++;
			}
		},
		load: function(reload) {
			if (!reload) {
				if (window.innerWidth >= display.mediaPoint) {
					crows.sprite.src = 'images/large/crows.png';
				} else {
					crows.sprite.src = 'images/small/crows.png';
				}
				crows.width = crows.height = display.tile;
			}
			
			// Crows speed based on distance to travel
			// Travel time must be the same for all lengths of distance
			crows.speed = ((1 / (display.tileBaseSize / display.tile)) / (6 / (display.tilesY - 2))) * 1.5;
			
			if (!reload) {
				crows.speedDiffuse = crows.speedDiffuse * crows.speed;
				crows.speedIncrease = Math.round((crows.speedIncrease * crows.speed) * 10000) / 10000;
				if (game.debug) {
					console.log('#crowsgoesmad : crows speed = ' + crows.speed);
					console.log('#crowsgoesmad : crows speed diffuse = ' + crows.speedDiffuse);
					console.log('#crowsgoesmad : crows speed increase = ' + crows.speedIncrease);
				}
			}
		},
		hit: function(index) {
			/* backup
			crows.container.splice(index, 1);
			crows.alive--
			*/
			
			// Random gift spawn!
			if (!gift.spawned) {
				var random = Math.round(Math.random() * 99);
				if (game.debug) {
					console.log('#crowsgoesmad : random gift value: ' + random + ' (chance: ' + (gift.chance + 100) + '%)');
				}

				// Bigger chance when not lucky
				if (scarecrow.bulletsMax < game.stage) {
					random *= 10;
					if (game.debug) {
						console.log('#crowsgoesmad : random gift value: ' + random + ' (chance: ' + (gift.chance + 100) + '%)');
					}
				}
				
				if (random < Math.round(gift.chance * 100)) {
					gift.spawn();
				}
			}
			
			// Make them fall!
			crows.container[index].speedX = 0;
			crows.container[index].speedY = crows.speed * 7;
			crows.container[index].dead = true;
			
			// Limit amount of corpses
			// Removes only one corpse so it's not perfect if more than one crow got hit
			if (crows.container.length > crows.count * 8) {
				crows.container.splice(0, 1);
			}
			
			// How many crows left?
			crows.alive--
			if (crows.alive === 0) {
				game.nextRound();
			}
		},
		dust: {
			count: 99,
			lifetime: 29,
			boost: 1,
			tone: ['#7f656f', '#3a333e', '#312e38'],
			container: [],
			particle: function(posX, posY, toneIn) {
				this.width = this.height = display.tile / 16;
				this.posX = posX - (this.width / 2);
				this.posY = posY - (this.width / 2);
				this.speedX = (((Math.random() * 4) - 2) * crows.dust.boost);
				this.speedY = (((Math.random() * 4) - 2) * crows.dust.boost);
				this.lifetime = Math.round((Math.random() * crows.dust.lifetime));
				if (Math.round(Math.random() * 10) < 1) {
					this.speedX *= 4;
					this.speedY *= 4;
					this.lifetime *= 2;
				}
				if (!toneIn) {
					this.tone = crows.dust.tone[Math.round(Math.random() * 2)];
				} else {
					this.tone = toneIn[Math.round(Math.random() * 2)];
				}
			},
			spawn: function(posX, posY, toneIn) {
				for (var xf = 0; xf < crows.dust.count; xf++) {
					crows.dust.container.push(new crows.dust.particle(posX, posY, toneIn));
				}
			},
			update: function() {
				var particle = null;
				for (var xg = 0; xg < crows.dust.container.length; xg++) {
					particle = crows.dust.container[xg];
					
					particle.lifetime -= 1;
					if (particle.lifetime < 0) {
						crows.dust.container.splice(xg, 1);
						continue;
					}
					
					particle.posX += particle.speedX;
					particle.posY += particle.speedY;
					if (particle.posY >= canvas.height - particle.height) {
						particle.speedY *= -1;
					}
				}
			},
			draw: function() {
				var particle = null;
				for (var xh = 0; xh < crows.dust.container.length; xh++) {
					particle = crows.dust.container[xh];
					context.fillStyle = particle.tone;
					context.fillRect(Math.round(particle.posX), Math.round(particle.posY), particle.width, particle.height);
				}
			}
		},
		animate: function() {
			if (crows.aCount++ > (crows.aEvery)) {
				crows.aCount = 0;
				if (crows.aDir === 1) {
					if (crows.aStep++ >= crows.aSteps - 1) {
						crows.aDir *= -1;
					}
				} else {
					if (crows.aStep-- <= 1) {
						crows.aDir *= -1;
					}
				}
			}
		},
		update: function() {
			if (crows.alive > 0) {
				for (var xb = 0; xb < crows.container.length; xb++) {
					
					var crow = crows.container[xb];
					if (!crow.eating) {

						crow.posX += crow.speedX;
						crow.posY += crow.speedY;

						if (crow.posX <= display.tile / 2 || crow.posX >= canvas.width - (display.tile / 2)) {
							crow.speedX *= -1;
							crow.dirChangeEvery = Math.round(Math.random() * 300) + 100;
						} else if (crow.dirChangeEvery-- <= 0) {
							crow.speedX *= -1;
							crow.dirChangeEvery = Math.round(Math.random() * 300) + 100;
						}

						if (!crow.eating && crow.speedX >= 0) {
							crow.dir = 1;
						} else if (!crow.eating && crow.speedX < 0) {
							crow.dir = -1;
						}

						if (crow.posY >= canvas.height - (display.tile / 4)) {
							crow.posY = canvas.height - (display.tile / 4);
							crow.speedX = crow.speedY = 0;
							if (!crow.dead) {
								crow.eating = true;
								if (!game.paused) {
									game.lost();
									audio.play(audio.crows.hit);
								}
							} else if (!crow.crashed) {
								audio.play(audio.crows.crashed);
								crow.crashed = true;
								crows.dust.spawn(crow.posX, canvas.height - (display.tile / 16));
							}
						}
					}
				}
				
				crows.animate();
			}
		},
		draw: function() {
			context.globalAlpha = 1;
			for (var xc = 0; xc < crows.container.length; xc++) {
				
				// Animation sequence
				crows.aOffset = 0;
				
				if (window.innerWidth >= display.mediaPoint) {
					if (crows.container[xc].dir === 1) {
						crows.aOffset += 160;
					}
					if (crows.container[xc].eating) {
						crows.aOffset += 320;
					}
					if (crows.container[xc].dead) {
						crows.aOffset = 640;
					}
					if (crows.container[xc].crashed) {
						crows.aOffset = 800;
					}
				} else {
					if (crows.container[xc].dir === 1) {
						crows.aOffset += 80;
					}
					if (crows.container[xc].eating) {
						crows.aOffset += 160;
					}
					if (crows.container[xc].dead) {
						crows.aOffset = 320;
					}
					if (crows.container[xc].crashed) {
						crows.aOffset = 400;
					}
				}
				
				context.drawImage(crows.sprite, crows.width * crows.aStep, crows.aOffset, crows.width, crows.height, Math.round(crows.container[xc].posX - (display.tile / 2)), Math.round(crows.container[xc].posY - (display.tile / 2)), display.tile, display.tile);
				
				// Draw grid
				if (game.debug) {
					context.beginPath();
					context.arc(crows.container[xc].posX, crows.container[xc].posY, display.tile / 4, 0, 2 * Math.PI, false);
					context.lineWidth = 1 / (display.tileBaseSize / display.tile);
					context.strokeStyle = '#00ffff';
					context.stroke();
				}
			}
		}
	};
	
	
	// Gift box!
	var gift = {
		sprite: new Image(),
		width: display.tile / 2,
		height: display.tile / 2,
		speed: 0,
		chance: .2,
		spawned: false,
		count: 0,
		container: [],
		gift: function() {
			this.posX = Math.round(Math.random() * (canvas.width - display.tile)) + (display.tile / 2);
			this.posY = -display.tile;
			this.speedY = crows.speed * 5;
			this.crashed = false;
		},
		spawn: function() {
			gift.container.push(new gift.gift());
			gift.spawned = true;
			gift.count++;
		},
		load: function() {
			if (window.innerWidth >= display.mediaPoint) {
				gift.sprite.src = 'images/large/gift.png';
			} else {
				gift.sprite.src = 'images/small/gift.png';
			}
			gift.width = gift.height = display.tile / 2;
			
			// gift speed based on actual crows speed
			gift.speed = crows.speed * 5;
		},
		update: function() {
			if (gift.container.length > -1) {
				for (var xt = 0; xt < gift.container.length; xt++) {
					var that = gift.container[xt];
					
					if (!that.crashed) {
						that.posY += that.speedY;

						if (that.posY >= canvas.height - (display.tile / 4)) {
							that.posY = canvas.height - (display.tile / 4);
							that.speedY = 0;
							if (!that.crashed) {
								// audio.play(audio.crows.crashed);
								that.crashed = true;
								crows.dust.spawn(that.posX, canvas.height - (display.tile / 16), ['#cda07c', '#be8d68', '#3f353b']);
							}
						}
					}
				}
			}
		},
		draw: function() {
			context.globalAlpha = 1;
			for (var xu = 0; xu < gift.container.length; xu++) {
				if (!gift.container[xu].crashed) {
					context.drawImage(gift.sprite, 0, 0, gift.width, gift.height, Math.round(gift.container[xu].posX - (display.tile / 4)), Math.round(gift.container[xu].posY - (display.tile / 4)), display.tile / 2, display.tile / 2);
				} else {
					context.drawImage(gift.sprite, 0, gift.height, gift.width, gift.height, Math.round(gift.container[xu].posX - (display.tile / 4)), Math.round(gift.container[xu].posY - (display.tile / 4)), display.tile / 2, display.tile / 2);
				}
			}
		}
	};
	
	
	// Mouse and touch events
	var controller = {
		load: function() {
			if (display.type === 'desktop' || display.type === 'unknown') {
				cgm.oncontextmenu = function() { return false; }
				
				cgm.addEventListener('mousemove', function(e) {
					scarecrow.look(e.clientX, e.clientY);
					activity.active();
					dom.crosshair.style.left = e.clientX + 'px';
					dom.crosshair.style.top = e.clientY + 'px';
				});
				
				cgm.addEventListener('mousedown', function(e) {
					if (!game.paused) {
						scarecrow.shoot(e.clientX, e.clientY + ((dom.scene.offsetHeight - cgm.offsetHeight) / 2));
						activity.active();
					}
				});
			}
			
			// Touch device shooting
			if (display.type === 'mobile' || display.type === 'unknown') {
				cgm.addEventListener('touchstart', function(e) {
					// e.preventDefault();
					
					if (!game.paused) {
						scarecrow.look(e.touches[0].clientX, e.touches[0].clientY);
						scarecrow.shoot(e.touches[0].clientX, e.touches[0].clientY + ((dom.scene.offsetHeight - cgm.offsetHeight) / 2));
						activity.active();
					}
				}, {passive: true});
			}
		}
	};
	
	
	// Get DOM elements.
	var dom = {
		scene: cgm.getElementsByClassName('scene')[0],
		hud: cgm.getElementsByClassName('hud')[0],
		foreground: cgm.getElementsByClassName('foreground')[0],
		plants: cgm.getElementsByClassName('plants')[0],
		ground: cgm.getElementsByClassName('ground')[0],
		fill: cgm.getElementsByClassName('fill')[0],
		scarecrow: cgm.getElementsByClassName('scarecrow')[0],
		background: cgm.getElementsByClassName('background')[0],
		cloudFrontA: cgm.getElementsByClassName('cloud-front-a')[0],
		cloudFrontB: cgm.getElementsByClassName('cloud-front-b')[0],
		cloudFrontC: cgm.getElementsByClassName('cloud-front-c')[0],
		cloudBackA: cgm.getElementsByClassName('cloud-back-a')[0],
		cloudBackB: cgm.getElementsByClassName('cloud-back-b')[0],
		cloudBackC: cgm.getElementsByClassName('cloud-back-c')[0],
		sunWrapper: cgm.getElementsByClassName('sun-wrapper')[0],
		sun: cgm.getElementsByClassName('sun')[0],
		glow: cgm.getElementsByClassName('glow')[0],
		bullets: cgm.getElementsByClassName('bullets')[0],
		stageNum: cgm.getElementsByClassName('stage')[0].getElementsByClassName('num'),
		grid: cgm.getElementsByClassName('grid')[0],
		crosshair: cgm.getElementsByClassName('crosshair')[0],
		nav: cgm.getElementsByClassName('nav')[0],
		navHome: cgm.getElementsByClassName('nav-home')[0],
		navLost: cgm.getElementsByClassName('nav-lost')[0],
		btnStart: cgm.getElementsByClassName('nav-button-start')[0],
		btnAgain: cgm.getElementsByClassName('nav-button-again')[0],
		score: cgm.getElementsByClassName('score')[0].getElementsByClassName('value')[0].getElementsByClassName('num'),
		logoTrigger: cgm.getElementsByClassName('logo-trigger')[0],
		musicTrigger: cgm.getElementsByClassName('music-trigger')[0],
		soundAsk: cgm.getElementsByClassName('sound-ask')[0],
		enableSoundBtn: cgm.getElementsByClassName('enable-sound-button')[0],
		disableSoundBtn: cgm.getElementsByClassName('disable-sound-button')[0],
		lostStatWrap: cgm.getElementsByClassName('nav-lost-stat-wrap')[0],
		lostStatStage: cgm.getElementsByClassName('nav-lost-stat-value-stage')[0],
		lostStatHits: cgm.getElementsByClassName('nav-lost-stat-value-hits')[0],
		lostStatAim: cgm.getElementsByClassName('nav-lost-stat-value-aim')[0],
		lostStatScore: cgm.getElementsByClassName('nav-lost-stat-value-score')[0],
		lostStatBest: cgm.getElementsByClassName('nav-lost-stat-value-best')[0]
	};
	
	
    // FPS Counter.
    var fps = {
		timeLast: 0,
		timeNow: 0,
		timeIndex: 0,
		timePeriod: 0,
		fpsAverageCount: 20,
		fpsCalculated: 0,
		element: null,
		load: function() {
			cgm.insertAdjacentHTML('afterbegin', '<div class="fps"></div>');
			fps.element = cgm.getElementsByClassName('fps')[0];
		},
		calculate: function() {
			if (fps.timeIndex === 0) {
				fps.timeLast = performance.now();
				fps.timeIndex++;
			} else if (fps.timeIndex < fps.fpsAverageCount) {
				fps.timeNow = performance.now();
				fps.timePeriod = fps.timePeriod + (fps.timeNow - fps.timeLast);
				fps.timeLast = fps.timeNow;
				fps.timeIndex++;
			} else if (fps.timeIndex === fps.fpsAverageCount) {
				fps.timeNow = performance.now();
				fps.timePeriod = fps.timePeriod + (fps.timeNow - fps.timeLast);
				fps.timeLast = fps.timeNow;
				fps.fpsCalculated = (1000 / (fps.timePeriod / fps.fpsAverageCount)).toFixed(0);
				fps.timePeriod = 0;
				fps.timeIndex = 1;
			}
			fps.element.innerText = fps.fpsCalculated;
		}
	};


    // Main loop.
    function live() {
		if (game.DOMready && game.JSready) {

			// Clear canvas
			context.clearRect(0, 0, canvas.width, canvas.height);

			// Debug updates
			// if (game.debug) {
				fps.calculate();
			// }

			// Controllers
			if (!game.paused) {
				activity.check();
			}
			scarecrow.shootController();

			// Updates
			scarecrow.smoke.update();
			crows.update();
			gift.update();
			crows.dust.update();
			game.score.label.update();

			// Drawing
			scarecrow.smoke.draw();
			crows.draw();
			gift.draw();
			crows.dust.draw();
			game.score.label.draw();
			scarecrow.tracer.draw();
		}
		
		// Request next frame
		requestAnimationFrame(live);
    }


    // Load everything.
    function load() {
		game.DOMload();
        display.load();
		// if (game.debug) {
			fps.load();
		// }
		// audio.load();
		menu.load();
		controller.load();
		scarecrow.load();
		crows.load();
		gift.load();
		// game.score.label.load();
		// Label load moved to display.load() in case of resizing.
		game.JSready = true;
		
		if (game.debug) {
			console.log('#crowsgoesmad : JS has been loaded.');
			if (game.DOMready) {
				console.log("#crowsgoesmad : game loaded in " + (Date.now() - window.cgmTimeStamp) + 'ms');
			}
		}
		
    	// Live! Start the loop.
		requestAnimationFrame(live);
    }

	// Force load.
    load();
    

}

main();