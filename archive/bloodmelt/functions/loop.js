//
// requestAnimationFrame Loop
//	
//

function live() {
	
	// Clear canvas
	context.clearRect(0, 0, canvas.width, canvas.height);
	
	// Loop
	// hud.timer.update();
	display.update();
	map.update();
	map.draw();
	map.corpses.draw();
	loot.update();
	loot.draw();
	player.update();
	player.doors.check();
	player.shoot.shoot();
	player.draw();
	enemies.update();
	enemies.draw();
	
	if (debug) {
		fps.calculate();
		collision.draw();
		cursor.draw();
	}
	
	requestAnimationFrame(live);
}


// Load functions
display.load();
hud.load();

hud.data.update();
collision.load();
map.load();
enemies.spawn();


// Start the loop
requestAnimationFrame(live);