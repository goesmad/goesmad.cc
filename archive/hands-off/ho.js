// Main function
function handsoff() {

    // Declare variables
    var ho = document.getElementById('ho-wrap'),
        ho_map = ho.getElementsByClassName('ho-map')[0],
        ho_coordinates_x = ho.getElementsByClassName('ho-coordinates-x')[0],
        ho_coordinates_y = ho.getElementsByClassName('ho-coordinates-y')[0],
        ho_map_x = 0,
        ho_map_y = 0,
        ho_mouse_x = 0,
        ho_mouse_y = 0,
        ho_dragging = 0,
        ho_drag_x = 0,
        ho_drag_y = 0;
    
    // Prevent going outside the map
    function ho_coordinates_limit() {
        
        if (ho_drag_x > window.innerWidth) {
            ho_drag_x = window.innerWidth;
        }

        if (ho_drag_x < (window.innerHeight * -1)) {
            ho_drag_x = window.innerHeight * -1;
        }

        if (ho_drag_y > window.innerHeight) {
            ho_drag_y = window.innerHeight;
        }

        if (ho_drag_y < (window.innerHeight * -1)) {
            ho_drag_y = window.innerHeight * -1;
        }
        
    }
    
    // Detect grabbing
    ho.onmousedown = function() {
        ho_dragging = 1;
        ho_mouse_x = event.clientX;
        ho_mouse_y = event.clientY;
    }
    
    // Detect unleash
    ho.onmouseup = function() {
        ho_dragging = 0;
        ho_map_x = ho_drag_x;
        ho_map_y = ho_drag_y;
    }
    
    // Move the map!
    ho.onmousemove = function() {
        if (ho_dragging) {
            ho_drag_x = ((ho_mouse_x - event.clientX) * -1) + ho_map_x;
            ho_drag_y = ((ho_mouse_y - event.clientY) * -1) + ho_map_y;
            
            ho_coordinates_limit();
            
            ho_map.style.left = 'calc(50% + (' + ho_drag_x + 'px))';
            ho_map.style.top = 'calc(50% + (' + ho_drag_y + 'px))';
            ho_coordinates_x.innerHTML = ho_drag_x * -1;
            ho_coordinates_y.innerHTML = ho_drag_y;
        }
    }
    
    // Touch: start
    ho.addEventListener('touchstart', function(ho_element) {
        var ho_target = ho_element.changedTouches[0];
        ho_mouse_x = parseInt(ho_target.clientX);
        ho_mouse_y = parseInt(ho_target.clientY);
        ho_coordinates_x.innerHTML = ho_mouse_x + 'px';
        ho_coordinates_y.innerHTML = ho_mouse_y + 'px';
    }, false)
    
    // Touch: move
    ho.addEventListener('touchmove', function(ho_element) {
        var ho_target = ho_element.changedTouches[0];
        ho_drag_x = ho_mouse_x - (parseInt(ho_target.clientX)) + ho_map_x;
        ho_drag_y = ho_mouse_y - (parseInt(ho_target.clientY)) + ho_map_y;
        
        ho_coordinates_limit();
        
        ho_map.style.left = 'calc(50% + (' + (ho_drag_x * -1) + 'px))';
        ho_map.style.top = 'calc(50% + (' + (ho_drag_y * -1) + 'px))';
        ho_coordinates_x.innerHTML = ho_drag_x;
        ho_coordinates_y.innerHTML = ho_drag_y * -1;
    }, false)
    
    // Touch: end
    ho.addEventListener('touchend', function(ho_element) {
        ho_map_x = ho_drag_x;
        ho_map_y = ho_drag_y;
    }, false)
    
}

// Launch hands off
window.onload = function() { handsoff(); }