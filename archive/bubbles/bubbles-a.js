var ba_container = document.getElementById('bubbles-a');
var ba_amount = parseInt(ba_container.getAttribute('amount'));
var ba_step_min = parseInt(ba_container.getAttribute('step_min'));
var ba_step_max = parseInt(ba_container.getAttribute('step_max'));
var ba_update_time = parseInt(ba_container.getAttribute('update_time'));
var ba_element = "<div class='bubble'></div>";
var ba_init = 1;

for (a = 0; a < ba_amount; a++) {
    ba_container.insertAdjacentHTML('afterbegin', ba_element);
}

var ba_bubbles = ba_container.getElementsByClassName('bubble');

var ba_move = function() {
    for (c = 0; c < ba_amount; c++) {
        var is_x = parseInt((ba_bubbles[c].style.left).replace('%', ''));
        var is_y = parseInt((ba_bubbles[c].style.top).replace('%', ''));
        var step_x = Math.floor(Math.random() * ba_step_max) + ba_step_min;
        var step_y = Math.floor(Math.random() * ba_step_max) + ba_step_min;
        for (d = 0; d < 2; d++) {
            var invert = Math.floor(Math.random() * 2);
            if (invert == 1) {
                if (d == 0) { step_x = step_x * -1; }
                if (d == 1) { step_y = step_y * -1; }
            }
        }
        if (is_x + step_x > 100 || is_x + step_x < 0) { step_x = step_x * -1; }
        if (is_y + step_y > 100 || is_y + step_y < 0) { step_y = step_y * -1; }
        ba_bubbles[c].style.left = is_x + step_x + '%';
        ba_bubbles[c].style.top = is_y + step_y + '%';
    }
    return;
}

var ba_update = function() {
    if (ba_init == 1) {
        for (b = 0; b < ba_amount; b++) {
            ba_bubbles[b].style.left = Math.floor(Math.random() * 100) + '%';
            ba_bubbles[b].style.top = Math.floor(Math.random() * 100) + '%';
        }
        ba_init = 0;
    } else {
        ba_move();
    }
    return;
}

ba_update();

setInterval( function() { ba_update(); }, ba_update_time);