window.onload = function() {
    
    var base = document.getElementsByClassName('base')[0];
    var dir = base.getAttribute('dir');
    
    base.onclick = function() {
        if (dir < 3) { dir++; } else { dir = 0; }
        base.setAttribute('dir', dir);
    }
    
}