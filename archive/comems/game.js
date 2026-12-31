/* generate map */

var card_painted_list = [];
var card_paint_map = [];

for ( z = 0; z < 8; z++ ) {
        
    for ( y = 0; y < 1; y++ ) {
            
        var color_random = '#' + (Math.random() * 0xFFFFFF << 0).toString(16);
        var hex_length = color_random.length;
            
        if ( hex_length < 7 ) {
            y--;
            continue;
        }
        
    }

    for ( x = 0; x < 2; x++ ) {
    
        var card_to_paint = Math.floor(Math.random() * 16) + 1;
        var card_to_paint_number = ('0' + card_to_paint).slice(-2);
            
        var painted_already = card_painted_list.includes(card_to_paint_number);
            
        if ( painted_already == true ) {
            x--;
            continue;
        }
            
        card_painted_list.push(card_to_paint_number);
                
        var card_id = 'card_' + card_to_paint_number;
        card_paint_map[card_id] = color_random;
    
    }
    
}



/* player clicking cards */

var click_counter = 1;
var compare_st = 0;
var compare_nd = 0;
var succeed_count = 0;

var points = 0;
document.getElementById('points').textContent = points;

var level_size = [ 9, 16, 25, 36, 49 ];

var level = 1;
var level_label = ('0' + level).slice(-2);
document.getElementById('level').textContent = level_label;

for ( i = 1; i < 17; i++ ) {
    card_painted_list[i] = 'card_' + ('0' + i).slice(-2);
}

function clicked(clicked_card_id) {
    if (!card_painted_list.includes(clicked_card_id) || document.getElementById(clicked_card_id).classList.contains('disabled')) return;
    
    if ( click_counter == 2 ) {

        click_counter = 1;
        
        document.getElementById(clicked_card_id).style.background = card_paint_map[clicked_card_id];
        
        if ( clicked_card_id !== compare_st) {
            
            compare_nd = clicked_card_id;
            
            for ( c = 1; c < card_painted_list.length; c++ ) {
                document.getElementById(card_painted_list[c]).classList.add('disabled');
            }
            
        } else {
            
            click_counter = 2;
            return;
            
        }
        
        setTimeout(function() {
            
            for ( a = 1; a < card_painted_list.length; a++ ) {
                document.getElementById(card_painted_list[a]).classList.remove('disabled');
            }
            
            if ( card_paint_map[compare_st] == card_paint_map[compare_nd] ) {

                succeed_count = succeed_count + 2;
                
                if ( succeed_count == level_size[level]) {
                    alert('YOU WON!');

                    level++;
                    var level_label = ('0' + level).slice(-2);
                    document.getElementById('level').textContent = level_label;
                    
                    window.location.reload(); return;
                }
                
                points = points + ( succeed_count / 2 * ( level * 5 ) );
                document.getElementById('points').textContent = points;
                
                document.getElementById(compare_st).style.background = card_paint_map[compare_st];
                document.getElementById(compare_nd).style.background = card_paint_map[compare_nd];
            
                var compare_st_index = card_painted_list.indexOf(compare_st);
                card_painted_list.splice(compare_st_index,1);
                
                var compare_nd_index = card_painted_list.indexOf(compare_nd);
                card_painted_list.splice(compare_nd_index,1);

                return;
                
            } else {
                
                points = points - ( succeed_count / 2 * level );
                
                if ( points < 0 ) { points = 0; }
                
                document.getElementById('points').textContent = points;
            
                for ( b = 1; b < card_painted_list.length; b++ ) {
                    document.getElementById(card_painted_list[b]).style.background = '#3c3f53';
                }
            
                /* 
                
                do usunięcia / powielona akcja
                
                for ( c = 1; c < card_painted_list.length; c++ ) {
                    document.getElementById(card_painted_list[c]).classList.remove('disabled');
                }
                
                */
                
            }
            
        }, 1000);
        
    } else {
        
        click_counter++;
        
        document.getElementById(clicked_card_id).style.background = card_paint_map[clicked_card_id];
        
        compare_st = clicked_card_id;

    }
    
};



