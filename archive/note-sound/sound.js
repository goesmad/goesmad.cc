window.onload = function() {
    
    var styles = [
        'font-weight: 600',
        'color: #222136'
    ].join(';');
    
    console.log('%c[sound.js] Script has been successfully loaded.', styles);

    var getdivs = document.getElementsByTagName('div');
    var keys = [];
    var index = 0;
    var audio = [];

    for (x = 0; x < getdivs.length; x++) {
    
        if (getdivs[x].className.indexOf('piano-key') > -1) {
        
            keys.push(getdivs[x]);
        
            getdivs[x].setAttribute('key-index', index);
        
            audio[index] = new Audio('./resources/audio/' + index + '.mp3');
        
            keys[index].onclick = function() {
                audio[this.getAttribute('key-index')].currentTime = 0;
                audio[this.getAttribute('key-index')].play();
            }
        
            index++;
        
        }
    
    }

}