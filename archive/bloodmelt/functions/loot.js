//
// Loot library
//
//

var loot = {
		data: {
			types: ['weapons', 'others'],
			weapons: 
				[   // weaponName,     ammoMax, fireDelay, reloadTime, damage
					[ 'HK USP',        8,       20,        40,         15  ],
					[ 'MP5A3',         25,      4,         60,         8   ],
					[ 'M4A1-S',        30,      8,         80,         10  ],
					[ 'SPAS-12',       1,       20,        30,         60  ],
					[ 'M24',           10,      80,        120,        500 ]
				],
			others: [ 'Bandage', 'Armor', 'Stamina Shot', 'Kevlar Fragments', 'Energy Cell' ]
		},
		
	
		chance: 40,
	
	
		container: [],
		item: function(posX, posY, lootType, lootItem, lootClass, itemLevel) {
			this.posX = Math.round(posX);
			this.posY = Math.round(posY);
			this.lootType = lootType;
			this.lootItem = lootItem;
			this.lootClass = lootClass;
			this.itemLevel = itemLevel;
			this.inRange = false;
			this.inTable = false;
		},
	
	
		inRangeDistance: 100,
	
	
		markSize: enemies.size / 4,
		markSizeMin: enemies.size / 4,
		markSizeMax: enemies.size / 2,
		markSizeDir: 0,
		markSizeStep: .25,
	
	
		drop: function(posX, posY) {
			
			// Random loot type
			var lootType = loot.data.types[Math.round(Math.random() * (loot.data.types.length - 1))];
			// console.log(lootType);

			if (lootType === 'weapons') {
				
				// Random weapon and weaponClass
				var item = loot.data.weapons[Math.round(Math.random() * (loot.data.weapons.length - 1))],
					weaponClass = Math.round(Math.random() * 3);
				
				// Add to loot container
				loot.container.push(new loot.item(posX, posY, lootType, item, weaponClass, null));
				// console.log(this.container);
				
			} else if (lootType === 'others') {
				
				// Random item and level
				var item = loot.data.others[Math.round(Math.random() * (loot.data.others.length - 1))],
					itemLevel = Math.round(Math.random() * 2);
				
				// Add to loot container
				loot.container.push(new loot.item(posX, posY, lootType, item, null, itemLevel));
				// console.log(this.container);
			}
		},
	
	
		table: {
			element: kgm.querySelector('.loot'),
			add: function(id) {
				var item = loot.container[id];
				
				if (!item.inTable) {
					if (item.lootType === 'weapons') {
						if (item.lootClass === 0) {
							var level = ' Factory';

						} else if (item.lootClass === 1) {
							var level = ' Extended';

						} else if (item.lootClass === 2) {
							var level = ' Forced';

						} else if (item.lootClass === 3) {
							var level = ' Prime';
						}
						
						var html = '<div class="loot-item loot-item-weapon" id="' + id + '" level="' + item.lootClass + '"><div class="loot-item-name">' + item.lootItem[0] + ' <span class="loot-item-level">' + level + '</span></div>';

					} else if (item.lootType === 'others') {
						var level = ' (level ' + (item.itemLevel + 1) + ')';
						
						var html = '<div class="loot-item loot-item-others" id="' + id + '" level="' + item.itemLevel + '"><div class="loot-item-name">' + item.lootItem + ' <span class="loot-item-level">' + level + '</span></div>';
					}

					if (item.lootType === 'weapons') {
						var differenceClipSize = item.lootItem[1] - player.shoot.ammoMax,
							differenceFireDelay = item.lootItem[2] - player.shoot.fireDelay,
							differenceReloadTime = item.lootItem[3] - player.shoot.reloadTime,
							differenceDamage = item.lootItem[4] - player.shoot.damage;
						
						if (differenceClipSize > 0) { differenceClipSize = '+' + differenceClipSize; }
						if (differenceFireDelay > 0) { differenceFireDelay = '+' + differenceFireDelay; }
						if (differenceReloadTime > 0) { differenceReloadTime = '+' + differenceReloadTime; }
						if (differenceDamage > 0) { differenceDamage = '+' + differenceDamage; }
						
						// Difference not including weapon class = need to be fixed
						
						html += '<div class="loot-item-data"><div class="loot-item-data-item"><div class="loot-item-data-item-name">Clip Size</div><div class="loot-item-data-item-value">25 <span class="loot-item-data-item-value-difference">(' + differenceClipSize + ')</span></div></div><div class="loot-item-data-item"><div class="loot-item-data-item-name">Fire Delay</div><div class="loot-item-data-item-value">4 <span class="loot-item-data-item-value-difference">(' + differenceFireDelay + ')</span></div></div><div class="loot-item-data-item"><div class="loot-item-data-item-name">Reload Time</div><div class="loot-item-data-item-value">60 <span class="loot-item-data-item-value-difference">(' + differenceReloadTime + ')</span></div></div><div class="loot-item-data-item"><div class="loot-item-data-item-name">Damage</div><div class="loot-item-data-item-value">25 <span class="loot-item-data-item-value-difference">(' + differenceDamage + ')</span></div></div></div>';
					}

					html += '</div>';
					
					this.element.insertAdjacentHTML('beforeend', html);
					item.inTable = true;
				}
			},
			
			
			// Need to update table weapon value differences on switching the weapon
			
			
			remove: function(id) {
				
				var element = this.element.querySelector('.loot-item[id="' + id + '"]');
				element.parentNode.removeChild(element);
				loot.container[id].inTable = false;
			},
			
			
			pick: function(id) {
				
				var item = loot.container[id];
				
				if (item.lootType === 'weapons') {
					player.shoot.switchWeapon(item.lootItem[0], item.lootClass, item.lootItem[1], item.lootItem[2], item.lootItem[3], item.lootItem[4], true);
					
				} else if (item.lootType === 'others') {
					if (item.lootItem === 'Bandage') {
						if (player.health === 100) {
							return false;
						}
						
						if (item.itemLevel === 0) {
							player.health += 25;
							if (player.health > 100) {
								player.health = 100;
							}
							
						} else if (item.itemLevel === 1) {
							player.health += 50;
							if (player.health > 100) {
								player.health = 100;
							}
							
						} else if (item.itemLevel === 2) {
							player.health += 100;
							if (player.health > 100) {
								player.health = 100;
							}
						}
						
					} else if (item.lootItem === 'Armor') {
						if (player.armor === 100) {
							return false;
						}
						
						if (item.itemLevel === 0) {
							player.armor += 25;
							if (player.armor > 100) {
								player.armor = 100;
							}
							
						} else if (item.itemLevel === 1) {
							player.armor += 50;
							if (player.armor > 100) {
								player.armor = 100;
							}
							
						} else if (item.itemLevel === 2) {
							player.armor += 100;
							if (player.armor > 100) {
								player.armor = 100;
							}
						}
					}
				}
				
				hud.data.update();
				this.remove(id);
				loot.container[id] = null;
			}
		},
	
	
		update: function() {
			var inRangeDistance = this.inRangeDistance * display.zoom;
			
			for (var xa = 0; xa < this.container.length; xa++) {
				var lootItem = this.container[xa];
				
				if (!lootItem) {
					continue;
				}
				
				lootItem.inRange = false;

				if (player.absolutePosX > lootItem.posX - inRangeDistance && player.absolutePosX < lootItem.posX + inRangeDistance) {
					if (player.absolutePosY > lootItem.posY - inRangeDistance && player.absolutePosY < lootItem.posY + inRangeDistance) {
						lootItem.inRange = true;
					}
				}

				if (lootItem.inRange && !lootItem.inTable) {
					loot.table.add(xa);
				} else if (!lootItem.inRange && lootItem.inTable) {
					loot.table.remove(xa);
				}
			}
		},
	
	
		draw: function() {
			
			if (debug) {
				// Update mark size
				if (this.markSizeDir === 0) {
					if (this.markSize >= this.markSizeMin) {
						this.markSize -= this.markSizeStep;
					} else {
						this.markSizeDir = 1;
					}
				} else {
					if (this.markSize <= this.markSizeMax) {
						this.markSize += this.markSizeStep;
					} else {
						this.markSizeDir = 0;
					}
				}
				
				for (var xa = 0; xa < this.container.length; xa++) {
					var lootItem = this.container[xa];
					
					if (!lootItem) {
						continue;
					}

					// Draw loot mark on map
					var mapZeroX = Math.round(canvas.width / 2) - (player.absolutePosX * display.zoom),
						mapZeroY = Math.round(canvas.height / 2) - (player.absolutePosY * display.zoom);

					if (lootItem.lootType === 'weapons') {
						switch (lootItem.lootClass) {
							case 0: context.strokeStyle = '#606070'; context.fillStyle = '#606070'; break;
							case 1: context.strokeStyle = '#14AAFF'; context.fillStyle = '#14AAFF'; break;
							case 2: context.strokeStyle = '#C828FF'; context.fillStyle = '#C828FF'; break;
							case 3: context.strokeStyle = '#FFAA14'; context.fillStyle = '#FFAA14'; break;
						}
					} else {
						context.strokeStyle = '#FFFFFF';
						context.fillStyle = '#FFFFFF';
					}
					
					context.lineWidth = 1;
					context.beginPath();
					context.arc(Math.round(mapZeroX + (lootItem.posX * display.zoom)) + .5, Math.round(mapZeroY + (lootItem.posY * display.zoom)) + .5, (this.markSize * display.zoom) / 2, 0 * Math.PI, 2 * Math.PI);
					context.closePath();
					context.stroke();
				}
			}
		}
	};


// Get starting weapon
var weaponIndex = 0,
	weaponClass = 0;

player.shoot.switchWeapon(loot.data.weapons[weaponIndex][0], weaponClass, loot.data.weapons[weaponIndex][1], loot.data.weapons[weaponIndex][2], loot.data.weapons[weaponIndex][3], loot.data.weapons[weaponIndex][4], false);