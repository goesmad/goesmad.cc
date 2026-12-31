window.onload = function() {
    
    var br = '\n';
    
    document.getElementById('src-html').value = "<h1>COLDE</h1>" + br + "<h4>CODE ANYTHING</h4>";
    
    document.getElementById('src-css').value = "body { text-align: center; padding-top: 15%; }" + br + br + "h1, h4 { color: #fff; font-family: 'Montserrat', sans-serif; margin: 0; }" + br + br + "h1 { font-size: 48px; }" + br + br + "h4 { font-size: 10px; letter-spacing: 0.5em; }";
    
    document.getElementById('src-js').value = "/* alert('Hello World!') */";
    
}



document.getElementById('menu-switch').onclick = function() {
    
    var body = document.getElementsByTagName('body')[0];
    
    var check_menu_status = body.getAttribute('menu');
    
    if (check_menu_status == 'closed') {
        body.setAttribute('menu', 'opened');
    } else {
        body.setAttribute('menu', 'closed');
    }
    
}



document.getElementById('auto-sync-switch').onclick = function() {
    
    var body = document.getElementsByTagName('body')[0];
    
    var check_sync_status = body.getAttribute('auto-sync');
    
    if (check_sync_status == 'true') {
        body.setAttribute('auto-sync', 'false');
    } else {
        body.setAttribute('auto-sync', 'true');
    }
    
}



document.getElementById('clear-code').onclick = function() {
    
    document.getElementById('src-html').value = '';
    document.getElementById('src-css').value = '';
    document.getElementById('src-js').value = '';
    
    update();
    
}



document.getElementById('sync-now').onclick = function() {
    
    update();
    
}



window.setInterval( function() {
    
    if (document.getElementsByTagName('body')[0].getAttribute('auto-sync') == 'true') {
        update();
    }
    
}, 250 );



function update() {
    
    var html = document.getElementById('src-html').value;
    var css = document.getElementById('src-css').value;
    var js = document.getElementById('src-js').value;
    
    var output = document.getElementById('preview-out');
    
var code_ready = '<style>' + css + '</style>' + html + '<script>' + js + '</script>';
    
    
    output.srcdoc = code_ready;
    
    
}