$(window).scroll(function() {
    if ( $(window).scrollTop() >= (window.innerHeight / 4) ) {
        $('.stickymenu').css('top', '0px');
    } else {
        $('.stickymenu').css('top', '-66px'); 
    }
});