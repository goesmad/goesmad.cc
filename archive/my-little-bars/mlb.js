function mlb_bars() {
    'use strict';
    
    // Declare variables
    var mlb = document.getElementById('mlb_wrapper'),
        mlb_bar = mlb.getElementsByClassName('mlb_bar'),
        mlb_vertex = mlb.getElementsByClassName('mlb_vertex'),
        mlb_value_element = null,
        mlb_value = 50,
        mlb_value_min = 0,
        mlb_value_max = 100,
        mlb_dragging = false,
        mlb_drag_before = 0,
        mlb_drag_now = 0,
        mlb_dragged = null;
    
    // Update vertex
    function mlb_vertex_update() {
        if (mlb_dragged.parentNode.offsetWidth == mlb_dragged.parentNode.offsetHeight) {
            mlb_dragged.style.transform = 'rotate(' + (mlb_value / 100 * 360) + 'deg) translate(-75px)';
        } else if (mlb_dragged.parentNode.offsetWidth > mlb_dragged.parentNode.offsetHeight) {
            mlb_dragged.style.transform = 'translateX(' + (mlb_value / 100 * 150 - 75) + 'px)';
        } else if (mlb_dragged.parentNode.offsetWidth < mlb_dragged.parentNode.offsetHeight) {
            mlb_dragged.style.transform = 'translateY(' + ((mlb_value / 100 * 150 - 75) * -1) + 'px)';
        }
        mlb_dragged.parentNode.parentNode.getElementsByClassName('mlb_value')[0].innerText = mlb_value;
    }

    for (var mlbx = 0; mlbx < mlb_bar.length; mlbx++) {
        // Set start values
        mlb_dragged = mlb_vertex[mlbx];
        mlb_vertex_update();
        
        // Detect grabbing
        mlb_vertex[mlbx].onmousedown = function() {
            mlb_dragging = true;
            if (this.parentNode.offsetWidth != this.parentNode.offsetHeight && this.parentNode.offsetWidth > this.parentNode.offsetHeight) {
                mlb_drag_before = event.clientX;
            } else {
                mlb_drag_before = event.clientY;
            }
            mlb_dragged = this;
            mlb_dragged.classList.add('mlb_flying');
        }
        mlb_dragged = null;
    }

    // Detect unleash
    window.onmouseup = function() {
        if (mlb_dragging) {
            mlb_dragging = false;
            mlb_dragged.classList.remove('mlb_flying');
            mlb_dragged = null;
        }
    }

    // Recalculate value
    window.onmousemove = function() {
        if (mlb_dragging) {
            if (mlb_dragged.parentNode.offsetWidth == mlb_dragged.parentNode.offsetHeight || mlb_dragged.parentNode.offsetWidth > mlb_dragged.parentNode.offsetHeight) {
                mlb_value += parseInt(((mlb_drag_before - event.clientX) * -1), 10);
                mlb_drag_before = event.clientX;
            } else {
                mlb_value += parseInt((mlb_drag_before - event.clientY), 10);
                mlb_drag_before = event.clientY;
            }
            if (mlb_value > mlb_value_max) {
                mlb_value = 100;
            } else if (mlb_value < mlb_value_min) {
                mlb_value = 0;
            }
            mlb_vertex_update();
        }
    }
}

if (document.getElementById('mlb_wrapper')) { mlb_bars(); }