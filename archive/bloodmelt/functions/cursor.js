//
// Cursor controller
//
//

var cursor = {
		posX: 0,
		posY: 0,
		element: kgm.querySelector('.cursor'),
		size: kgm.querySelector('.cursor').offsetWidth,
		update: function(event) {
			cursor.posX = event.clientX;
			cursor.posY = event.clientY;
			
			cursor.element.style.left = cursor.posX + 'px';
			cursor.element.style.top = cursor.posY + 'px';
		},
		draw: function(event) {
			if (debug) {
				
				// Get x1, y1 (center of canvas) and x2, y2 (cursor position) and angle between those two points
				var x1 = canvas.width / 2,
					y1 = canvas.height / 2,
					x2 = cursor.posX,
					y2 = cursor.posY,				
					angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
				
				
				// Draw player look angle line
				context.strokeStyle = "#FFFFFF";
				context.lineWidth = 1;
				
				context.translate(x1, y1);
				context.rotate(angle * Math.PI / 180);
				context.translate(-x1, -y1);
				
				context.beginPath();
				context.moveTo(x1, y1);
				context.lineTo(x1 + ((player.size / 2) * display.zoom), y1);
				context.closePath();
				context.stroke();
     			
				context.translate(x1, y1);
				context.rotate(-angle * Math.PI / 180);
				context.translate(-x1, -y1);
				
				
				// Draw line from player to cursor
				var style = context.createLinearGradient(x1, y1, x1 + 500, y1);
				style.addColorStop(0,   'rgba(255, 255, 255, 0)');
				style.addColorStop(.25, 'rgba(255, 255, 255, 0)');
				style.addColorStop(1,   'rgba(255, 255, 255, .2)');
				context.strokeStyle = style;
				context.lineWidth = 1;
				
				// Calculate distance between center and cursor by Pythagoras theorem
				var a = x1 - x2,
					b = y1 - y2,
					distance = Math.sqrt(a * a + b * b);
				
				context.translate(x1, y1);
				context.rotate(angle * Math.PI / 180);
				context.translate(-x1, -y1);
				
				context.beginPath();
				context.moveTo(x1, y1);
				context.lineTo((x1 + distance) - ((cursor.size / 2) - 2), y1);
				context.closePath();
				context.stroke();
     			
				context.translate(x1, y1);
				context.rotate(-angle * Math.PI / 180);
				context.translate(-x1, -y1);
			}
		}
};

window.addEventListener('mousemove', cursor.update);