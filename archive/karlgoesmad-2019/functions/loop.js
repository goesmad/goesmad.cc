//
// requestAnimationFrame Loop
//	
//

function live() {
	
	// Clear canvas
	context.clearRect(0, 0, canvas.width, canvas.height);
	
	// Loop
	hud.timer.update();
	map.update();
	map.draw();
	player.update();
	player.draw();
	
	if (debug) {
		fps.calculate();
		collision.draw();
		cursor.draw();
	}
	
	requestAnimationFrame(live);
}

requestAnimationFrame(live);