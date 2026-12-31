window.onload = function() {
    
    // Declare variables
    var wm = document.getElementById('webth'),
        ws = wm.getElementsByClassName('s'),
        wa = ws.length,
        wc = 0,
        wp = 0,
        wta = wm.getElementsByClassName('ta')[0],
        wtc = wm.getElementsByClassName('tc')[0],
        wnm = wm.getElementsByClassName('m'),
        wst = 0;
    
    // Console update
    function update_console() {
        wta.innerHTML = wa;
        wtc.innerHTML = wc + 1;
    }
    
    update_console();
    
    // Clean wp classes
    function clean() {
        for (var wxa = 0; wxa < wa; wxa++) {
            if (wxa != wc) {
                ws[wxa].classList = 's';
            }
        }
    }
    
    // Slide
    function move(wf) {
        wst = 1;
        clean();
        ws[wp].classList.add('wp');
        ws[wc].classList.add(wf);
        update_console();
        setTimeout( function() {
            wst = 0;
        }, 700);
    }
    
    // Bind navigation actions
    wnm[0].onclick = function() {
        if (wc > 0 && wst != 1) {
            wp = wc;
            wc--;
            move('wft');
        }
    }
    
    wnm[1].onclick = function() {
        if (wc < wa - 1 && wst != 1) {
            wp = wc;
            wc++;
            move('wfr');
        }
    }
    
    wnm[2].onclick = function() {
        if (wc < wa - 1 && wst != 1) {
            wp = wc;
            wc++;
            move('wfb');
        }
    }
    
    wnm[3].onclick = function() {
        if (wc > 0 && wst != 1) {
            wp = wc;
            wc--;
            move('wfl');
        }
    }
    
}