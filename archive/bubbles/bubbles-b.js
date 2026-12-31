var bb_container = document.getElementById('bubbles-b');
var bb_amount = parseInt(bb_container.getAttribute('amount'));
var bb_step_min = parseInt(bb_container.getAttribute('step_min'));
var bb_step_max = parseInt(bb_container.getAttribute('step_max'));
var bb_update_time = parseInt(bb_container.getAttribute('update_time'));
var bb_element = "<div class='bubble'></div>";
var bb_init = 1;

for (a = 0; a < bb_amount; a++) {
    bb_container.insertAdjacentHTML('afterbegin', bb_element);
}

var bb_bubbles = bb_container.getElementsByClassName('bubble');

var bb_move = function() {
    for (c = 0; c < bb_amount; c++) {
        var is_x = parseInt((bb_bubbles[c].style.left).replace('%', ''));
        var is_y = parseInt((bb_bubbles[c].style.top).replace('%', ''));
        var step_x = Math.floor(Math.random() * bb_step_max) + bb_step_min;
        var step_y = Math.floor(Math.random() * bb_step_max) + bb_step_min;
        for (d = 0; d < 2; d++) {
            var invert = Math.floor(Math.random() * 2);
            if (invert == 1) {
                if (d == 0) { step_x = step_x * -1; }
                if (d == 1) { step_y = step_y * -1; }
            }
        }
        if (is_x + step_x > 100 || is_x + step_x < 0) { step_x = step_x * -1; }
        if (is_y + step_y > 100 || is_y + step_y < 0) { step_y = step_y * -1; }
        bb_bubbles[c].style.left = is_x + step_x + '%';
        bb_bubbles[c].style.top = is_y + step_y + '%';
    }
    return;
}

var bb_update = function() {
    if (bb_init == 1) {
        for (b = 0; b < bb_amount; b++) {
            bb_bubbles[b].style.left = Math.floor(Math.random() * 100) + '%';
            bb_bubbles[b].style.top = Math.floor(Math.random() * 100) + '%';
        }
        bb_init = 0;
    } else {
        bb_move();
    }
    return;
}

bb_update();

setInterval( function() { bb_update(); }, bb_update_time);