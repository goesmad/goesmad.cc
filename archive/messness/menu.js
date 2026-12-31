$('#tone-1').click(function() {
    document.documentElement.style.setProperty('--first-color', '#0c0c1a');
    document.documentElement.style.setProperty('--second-color', '#0a0a19');
    document.documentElement.style.setProperty('--icon-color', '#fff');
    document.documentElement.style.setProperty('--add-color', '#0a0a19');
});

$('#tone-2').click(function() {
    document.documentElement.style.setProperty('--first-color', '#e6e6e6');
    document.documentElement.style.setProperty('--second-color', '#d9d9d9');
    document.documentElement.style.setProperty('--icon-color', '#b3b3b3');
    document.documentElement.style.setProperty('--add-color', '#d9d9d9');
});



$('#frame-1').click(function() {
    document.documentElement.style.setProperty('--second-color', 'aquamarine');
});

$('#frame-2').click(function() {
    document.documentElement.style.setProperty('--second-color', 'cornflowerblue');
});

$('#frame-3').click(function() {
    document.documentElement.style.setProperty('--second-color', 'crimson');
});

$('#frame-4').click(function() {
    document.documentElement.style.setProperty('--second-color', 'slategrey');
});



$('#content-1').click(function() {
    document.documentElement.style.setProperty('--icon-color', 'white');
});

$('#content-2').click(function() {
    document.documentElement.style.setProperty('--icon-color', 'black');
});



$('#style-1').click(function() {
    $('.icon').css({
        'border-radius': '0px'
    });
});

$('#style-2').click(function() {
    $('.icon').css({
        'border-radius': '1px'
    });
});

$('#style-3').click(function() {
    $('.icon').css({
        'border-radius': '2px'
    });
});



$('#scale-1').click(function() {
    $('.icon').css({
        'transform': 'scale(1.0)'
    });
});

$('#scale-2').click(function() {
    $('.icon').css({
        'transform': 'scale(1.5)'
    });
});

$('#scale-3').click(function() {
    $('.icon').css({
        'transform': 'scale(2.0)'
    });
});

$('#scale-4').click(function() {
    $('.icon').css({
        'transform': 'scale(3.0)'
    });
});

