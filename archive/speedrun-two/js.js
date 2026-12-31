var slider = document.getElementById('mn-slider');
var section = document.getElementsByTagName('section');
var offset = [];
var current = 0;
var direction = '';

for (var x = 0; x < section.length; x++) {
    offset[x] = section[x].offsetTop;
    console.log('section ' + x + ' offset is: ' + offset[x]);
}

var position = 0;
var position_value = 0;
var position_before = window.scrollY;
var position_after = window.scrollY;
var position_tick = 0;

var position_update = function() {
    position_after = window.scrollY;
    position_tick = position_after - position_before;
    
    if (position_tick > 0) {
        direction = 'next';
    } else if (position_tick < 0) {
        direction = 'prev';
    }
    
    position_before = window.scrollY;
    
    switch(direction) {
            
    case 'next':
        current++;
        if (current > section.length) { current = section.length; }
        console.log('move to next (' + current + ')');
        break;
            
    case 'prev':
        current--;
        if (current < 0) { current = 0; }
        console.log('move to prev (' + current + ')');
        break;
    }
    
}

window.onscroll = function() {
    position_update();
}