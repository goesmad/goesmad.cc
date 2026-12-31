/* *#*#* *#*#* PLAYER MOVING *#*#* *#*#* */

document.onkeydown = function (key) {
    
    switch (key.keyCode) {
            
        case 38:
            player_move('up');
            break;
            
        case 40:
            player_move('down');
            break;
            
        case 37:
            player_move('left');
            break;

        case 39:
            player_move('right');
            break;
            
        case 32:
            if (window.bomb_amount > window.bomb_count) {
                drop_bomb();
            } else { break; }

    }
    
};

function player_move(dir) {
    
    switch(dir) {
            
        case 'up':
            var look_dir = 'rotate(0deg)';
            break;
            
        case 'down':
            var look_dir = 'rotate(180deg)';
            break;
            
        case 'left':
            var look_dir = 'rotate(270deg)';
            break;
            
        case 'right':
            var look_dir = 'rotate(90deg)';
            break;
            
    }
    
    document.getElementById(window.player_map_player_id).style.transform = look_dir;
    document.getElementById(window.player_map_player_id).classList.remove(window.animate_moving);
    
    setTimeout( function() { 
    
    var found = 0;
    
    for (x = 0; x < window.player_map.length; x++) {
        
        for (y = 0; y < window.player_map[x].length; y++) {
            
            if (window.player_map[x][y] == 1) {
                
                switch(dir) {
                        
                    case 'up':
                        var x_new = x - 1;
                        var y_new = y;
                        var top_new = window.player_top - window.player_move_by;
                        var left_new = window.player_left;
                        break;
                        
                    case 'down':
                        var x_new = x + 1;
                        var y_new = y;
                        var top_new = window.player_top + window.player_move_by;
                        var left_new = window.player_left;
                        break;
                        
                    case 'left':
                        var x_new = x;
                        var y_new = y - 1;
                        var left_new = window.player_left - window.player_move_by;
                        var top_new = window.player_top;
                        break;

                    case 'right':
                        var x_new = x;
                        var y_new = y + 1;
                        var left_new = window.player_left + window.player_move_by;
                        var top_new = window.player_top;
                        break;
                        
                }
                
                var collision_tiles = window.tile_map_world[x_new][y_new];
                var collision_bombs = window.bomb_map[x_new][y_new];
                
                if (collision_tiles == 1 || collision_tiles == 2 || collision_bombs == 1) {
                    var found = 1;
                    break;
                }
                
                if (window.powerup_map[x_new][y_new] != 0) {
                    var powerup = window.powerup_map[x_new][y_new];
                    get_powerup(x_new, y_new, powerup);
                }
                
                if ( x == x_new && y_new > (window.viewport_offset + 8)) { update_viewport('right'); }
                
                if ( x == x_new && y_new < (window.viewport_offset + 8)) { update_viewport('left'); }
                
                window.player_top = top_new;
                window.player_left = left_new;
                
                window.player_map[x][y] = 0;
                window.player_map[x_new][y_new] = 1;
                document.getElementById(window.player_map_player_id).classList.add(window.animate_moving);
                
                document.getElementById(window.player_map_player_id).style.top = top_new + 'px';
                document.getElementById(window.player_map_player_id).style.left = left_new + 'px';
            
                var found = 1;
                
                break;
                
            }
            
            if (found == 1) { break; }
            
        }
    
    }
        
    }, window.player_move_speed);
    
}



/* *#*#* *#*#* BOMBING *#*#* *#*#* */

function drop_bomb() {
    
    window.break_bombs = false;
    
    var found = 0;
    
    for (x = 0; x < window.player_map.length; x++) {
        
        for (y = 0; y < window.player_map[x].length; y++) {
            
            if (window.player_map[x][y] == 1) {
                
                window.bomb_map[x][y] = 1;
                window.bomb_count++;
                
                document.getElementById('viewport').insertAdjacentHTML('beforeend', '<div class="tile ' + window.bomb_class + '" id="bomb_' + window.bomb_id + '"  style="top: ' + window.player_top + 'px; left: ' + window.player_left + 'px;"></div>');
                
                boom(x, y, window.bomb_id);
                
                window.bomb_id++;
                
                var found = 1;
                
                break;
                
            }
            
            if (found == 1) { break; }
            
        }
    
    }
    
}

function boom(x, y, id) {
    
    setTimeout( function() { 
        
        if (window.break_bombs == false) {
        
        document.getElementById('bomb_' + id).outerHTML = '';
        window.bomb_map[x][y] = 0;
        window.bomb_count--;
        
        boom_victims(x, y);
            
        }
        
    }, bomb_delay);
    
}

function boom_victims(x, y) {
    
    for (dir = 1; dir < 5; dir++) {
        
        for (r = 1; r < window.bomb_power + 1; r++) {
        
            switch (dir) {
                
                case 1:
                    var check_x = x - r;
                    var check_y = y;
                    break;
                
                case 2:
                    var check_x = x + r;
                    var check_y = y;
                    break;
                
                case 3:
                    var check_x = x;
                    var check_y = y - r;
                    break;
                
                case 4:
                    var check_x = x;
                    var check_y = y + r;
                    break;
                
            }
            
            if (window.break_bombs == false) {
            
            if (window.tile_map_world[check_x][check_y] == 1) { break; }
            
            if (window.tile_map_world[check_x][check_y] == 2) {
                
                document.getElementById('tile_' + check_x + 'x' + check_y).classList.add(window.tile_map_bricks_falling_class);
                
                document.getElementById('tile_' + check_x + 'x' + check_y).classList.remove(window.tile_map_bricks_class, window.shadow_class);
                
                if (window.powerup_map[check_x][check_y] != 0) {
                    
                    var powerup = window.powerup_map[check_x][check_y];
                    release_powerup(check_x, check_y, powerup);
                    
                }
                
                if (window.tile_map_world[check_x - 1][check_y] != 0) {
                
                    var tile_to_draw = ('tile_' + (check_x - 1) + 'x' + check_y);
                    document.getElementById(tile_to_draw).classList.add(window.shadow_class);
                
                }
                
                window.tile_map_world[check_x][check_y] = 0;
                
                window.score = window.score + window.score_add_brick;
                update_score(window.score);
                
                break;
            
            }
                
            if (window.enemies_map[check_x][check_y] == 1) {
                
                window.enemies_map[check_x][check_y] = 0;
                
                window.score = window.score + window.score_add_enemy;
                update_score(window.score);
                
                break;
            
            }
            
            if (window.player_map[check_x][check_y] == 1 || window.player_map[x][y] == 1) { agony(); }
            
            }
        
        }
        
    }
    
}



/* *#*#* *#*#* DROP ENEMIES *#*#* *#*#* */

function spawn_enemies() {
    
    while (window.enemies_alpha < window.enemies_alpha_amount) {
        
        var again = 0;
        
        var e01_x = Math.floor(Math.random() * 9);
        var e01_y = Math.floor(Math.random() * 36);
        
        for (not_x = 0; not_x < 5; not_x++) {
            
            for (not_y = 0; not_y < 5; not_y++) {
        
                if (e01_x == not_x && e01_y == not_y) { again = 1; break; }
                
            }
            
            if (again == 1) { break; }
        
        }
        
        if (again == 1) { continue; }
        
        if (window.tile_map_world[e01_x][e01_y] == 0) {
            
            window.enemies_map[e01_x][e01_y] = 1;
            window.enemies_alpha++;
            
            document.getElementById('viewport').insertAdjacentHTML('beforeend', '<div class="tile ' + window.enemy_alpha_class + '" id="enemy_alpha_' + window.enemies_alpha + '"  style="top: ' + e01_x * 48 + 'px; left: ' + e01_y * 48 + 'px;"></div>');
            
            window.enemies_alpha_x[window.enemies_alpha] = e01_x;
            window.enemies_alpha_y[window.enemies_alpha] = e01_y;
            window.enemies_alpha_dir[window.enemies_alpha] = 0;
            
        }
    
    }

}

function move_random(left, top, id, number) {
    
    var dir_closed = [ false, false, false, false ];
    var clear_way = 0;
    
    var x = window.enemies_alpha_x[number];
    var y = window.enemies_alpha_y[number];
    
    while (clear_way == 0) {
        
    if (dir_closed[0] == true && dir_closed[1] == true && dir_closed[2] == true && dir_closed[3] == true) { clear_way = 1; break; }
    
    var dir = window.enemies_alpha_dir[number];
        
    while (dir_closed[dir] == true) {
        var dir = Math.floor(Math.random() * 4);
        console.log(dir);
    }
        
    if (dir_closed[dir] == false) {
    
    switch (dir) {
                
        case 1:
            var move_left_value = parseInt(left);
            var move_top_value = parseInt(top) + 48;
            window.enemies_alpha_x[number]++;
            var new_x = x + 1;
            var new_y = y;
            var look_dir = 'rotate(180deg)';
            break;
                
        case 2:
            var move_left_value = parseInt(left);
            var move_top_value = parseInt(top) - 48;
            window.enemies_alpha_x[number]--;
            var new_x = x - 1;
            var new_y = y;
            var look_dir = 'rotate(0deg)';
            break;
                
        case 3:
            var move_left_value = parseInt(left) + 48;
            var move_top_value = parseInt(top);
            window.enemies_alpha_y[number]++;
            var new_x = x;
            var new_y = y + 1;
            var look_dir = 'rotate(90deg)';
            break;
                
        case 0:
            var move_left_value = parseInt(left) - 48;
            var move_top_value = parseInt(top);
            window.enemies_alpha_y[number]--;
            var new_x = x;
            var new_y = y - 1;
            var look_dir = 'rotate(270deg)';
            break;
    
    }
        
    var collision_tiles = window.tile_map_world[new_x][new_y];
    var collision_bombs = window.bomb_map[new_x][new_y];
                
    if (collision_tiles == 0 && collision_bombs == 0) {

        dir_closed[dir] = false;
        
        clear_way = 1;
        window.enemies_alpha_dir[number] = dir;
    
        window.enemies_map[x][y] = 0;
        window.enemies_map[new_x][new_y] = 1;
        document.getElementById(id).style.left = move_left_value + 'px';
        document.getElementById(id).style.top = move_top_value + 'px';
        document.getElementById(id).style.transform = look_dir;
        
    } else {
        
        dir_closed[dir] = true;
        
        switch (dir) {
                
            case 1:
                window.enemies_alpha_x[number]--;
                break;
                
            case 2:
                window.enemies_alpha_x[number]++;
                break;
                
            case 3:
                window.enemies_alpha_y[number]--;
                break;
                
            case 0:
                window.enemies_alpha_y[number]++;
                break;
                
        }
        
    }
        
    } else { break; }
        
    }
    
}

function enemies_moving() {
    
    var enemies_start = setInterval(enemy_move, 1000);

    function enemy_move() {
        
        enemy_alpha_move();
    
        if (window.timeout == true) {
            clearInterval(enemies_start);
        }
    
    }
    
}

function enemy_alpha_move() {
            
    for (loop = 1; loop < window.enemies_alpha_amount + 1; loop++) {
            
    var enemy_alpha_id = loop;
                
    var now_left = document.getElementById('enemy_alpha_' + enemy_alpha_id).style.left;
    var now_top = document.getElementById('enemy_alpha_' + enemy_alpha_id).style.top;     
    now_left = now_left.replace('px', '');
    now_top = now_top.replace('px', '');
                
    var now_id = 'enemy_alpha_' + enemy_alpha_id;
                
    move_random(now_left, now_top, now_id, enemy_alpha_id);
                
    }
            
}



/* *#*#* *#*#* POWERUPS *#*#* *#*#* */

function drop_powerups() {
    
    while (window.powerup_bomb_power == 0) {
        
        var bp_x = Math.floor(Math.random() * 9);
        var bp_y = Math.floor(Math.random() * 36);
        
        if (window.tile_map_world[bp_x][bp_y] == 2 && window.powerup_map[bp_x][bp_y] == 0) {
        
            window.powerup_map[bp_x][bp_y] = 1;
            window.powerup_bomb_power = 1;
            
        }
    
    }
    
    while (window.powerup_bomb_amount == 0) {
        
        var ba_x = Math.floor(Math.random() * 9);
        var ba_y = Math.floor(Math.random() * 36);
        
        if (window.tile_map_world[ba_x][ba_y] == 2 && window.powerup_map[ba_x][ba_y] == 0) {
        
            window.powerup_map[ba_x][ba_y] = 2;
            window.powerup_bomb_amount = 1;
            
        }
    
    }
    
}

function release_powerup(x, y, powerup) {
    
    switch (powerup) {
            
        case 1:
            var id = window.powerup_bomb_power_id;
            break;
            
        case 2:
            var id = window.powerup_bomb_amount_id;
            break;
            
    }

    document.getElementById('viewport').insertAdjacentHTML('beforeend', '<div id="' + id + '" class="powerup" style="top: ' + (x * window.tile_size) + 'px; left: ' + (y * window.tile_size) + 'px;"></div>');
    
}

function get_powerup(x, y, powerup) {
    
    window.score = window.score + window.score_add_powerup;
    update_score(window.score);
    
    switch (powerup) {
            
        case 1:
            window.bomb_power++;
            var id = window.powerup_bomb_power_id;
            break;
            
        case 2:
            window.bomb_amount++;
            var id = window.powerup_bomb_amount_id;
            break;
            
    }

    document.getElementById(id).outerHTML = '';
    window.powerup_map[x][y] = 0;
    
}



/* *#*#* *#*#* PLAYER DIES *#*#* *#*#* */

function agony() {
    
    window.break_bombs = true;
    
    window.lifes_left--;
    
    if (window.lifes_left > 0) {
        
        new_level(window.lifes_left);
        
    } else {
        
        update_left(window.lifes_left);
        console.log('the end...');
    
    }
    
}



/* *#*#* *#*#* NEW LEVEL / RESTART LEVEL *#*#* *#*#* */

function new_level(left) {
    
    var node = document.getElementById('viewport');
    while (node.hasChildNodes()) {
        node.removeChild(node.firstChild);
    }
    
    update_left(left);
    regenerate_variables();
    generate_tile_map(window.stage);
    drop_powerups();
    make_shadows();
    drop_player();
    update_viewport(0);
    window.time = 200;

}



/* *#*#* *#*#* VARIABLES *#*#* *#*#* */

function generate_variables() {

    window.time = 200;
    window.timeout = false;
    
    window.score = 0;
    window.score_add_brick = 10;
    window.score_add_powerup = 250;
    window.score_add_enemy = 100;
    
    window.stage = 1;
    window.lifes_left = 3;
    
    window.viewport_position = 0;
    window.viewport_offset = 0;
    
    window.tile_map = [];
    window.tile_for_items = [];
    window.tile_map_walls_class = 'wall';
    window.tile_map_bricks_class = 'brick';
    window.tile_map_bricks_falling_class = 'falling';
    window.tile_size = 48;
    window.tile_map_world = [];
    window.tile_name = [ 'empty', 'wall', 'brick' ];
    
    for (x = 0; x < 9; x++) {
        
        window.tile_map_world[x] = [];
        
        for (y = 0; y < 36; y++) {
            
            window.tile_map_world[x][y] = 0;
            
        }
        
    }
    
    window.player_move_by = 48;
    window.player_move_speed_level = 1;
    window.player_move_speed = 500 - (window.player_move_speed_level * 100);
    window.player_left = 48;
    window.player_top = 48;
    window.player_map_player_id = 'player';
    window.player_map = [];
    window.player_name = [ 'empty', 'player' ];
    
    for (x = 0; x < 9; x++) {
        
        window.player_map[x] = [];
        
        for (y = 0; y < 37; y++) {
            
            window.player_map[x][y] = 0;
            
        }
        
    }
    
    window.bomb_class = 'bomb';
    window.bomb_id = 0;
    window.bomb_map = [];
    window.bomb_name = [ 'empty', 'bomb' ];
    window.bomb_delay = 4000;
    window.bomb_power = 1;
    window.bomb_count = 0;
    window.bomb_amount = 1;
    
    for (x = 0; x < 9; x++) {
        
        window.bomb_map[x] = [];
        
        for (y = 0; y < 37; y++) {
            
            window.bomb_map[x][y] = 0;
            
        }
        
    }
    
    window.powerup_map = [];
    window.powerup_name = [ 'empty', 'bomb_power', 'bomb_amount' ]
    window.powerup_bomb_power = 0;
    window.powerup_bomb_power_id = 'bomb_power';
    window.powerup_bomb_amount = 0;
    window.powerup_bomb_amount_id = 'bomb_amount';
    
    for (x = 0; x < 9; x++) {
        
        window.powerup_map[x] = [];
        
        for (y = 0; y < 37; y++) {
            
            window.powerup_map[x][y] = 0;
            
        }
        
    }
    
    window.shadow_class = 'shadow';
    window.animate_moving = 'moving';
    
    window.enemies_map = [];
    window.enemies_alpha = 0;
    window.enemies_alpha_amount = 5;
    window.enemy_alpha_class = 'enemy_alpha';
    window.enemies_alpha_x = [];
    window.enemies_alpha_y = [];
    window.enemies_alpha_dir = [];
    
    for (x = 0; x < 9; x++) {
        
        window.enemies_map[x] = [];
        
        for (y = 0; y < 37; y++) {
            
            window.enemies_map[x][y] = 0;
            
        }
        
    }
    
}

function regenerate_variables() {

    window.time = 200;
    window.viewport_position = 0;
    window.viewport_offset = 0;
    
    for (x = 0; x < 9; x++) {
        
        window.tile_map_world[x] = [];
        
        for (y = 0; y < 36; y++) {
            
            window.tile_map_world[x][y] = 0;
            
        }
        
    }
    
    window.player_left = 48;
    window.player_top = 48;
    
    for (x = 0; x < 9; x++) {
        
        window.player_map[x] = [];
        
        for (y = 0; y < 37; y++) {
            
            window.player_map[x][y] = 0;
            
        }
        
    }
    
    for (x = 0; x < 9; x++) {
        
        window.bomb_map[x] = [];
        
        for (y = 0; y < 37; y++) {
            
            window.bomb_map[x][y] = 0;
            
        }
        
    }
    
    for (x = 0; x < 9; x++) {
        
        window.powerup_map[x] = [];
        
        for (y = 0; y < 37; y++) {
            
            window.powerup_map[x][y] = 0;
            
        }
        
    }
    
    window.bomb_count = 0;
    window.bomb_power = 1;
    window.bomb_amount = 1;
    window.powerup_bomb_power = 0;
    window.powerup_bomb_amount = 0;
    
}



/* *#*#* *#*#* TILES *#*#* *#*#* */

function generate_tile_map(stage) {

    for (row = 0; row < 9; row++) {
    
        for (col = 0; col < 37; col++) {
            
            var tile_id = 'tile_' + row + 'x' + col;
            window.tile_map.push(tile_id);
            
            if (row == 0 || row == 8 || col == 0 || col == 36) {
                
                document.getElementById('viewport').insertAdjacentHTML('beforeend', '<div class="tile ' + window.tile_map_walls_class + '" id="' + tile_id + '"></div>');
                
                window.tile_map_world[row][col] = 1;
                
            } else if ((row + 1) % 2 == true && (col + 1) % 2 == true) {
                
                document.getElementById('viewport').insertAdjacentHTML('beforeend', '<div class="tile ' + window.tile_map_walls_class + '" id="' + tile_id + '"></div>');
                
                window.tile_map_world[row][col] = 1;
                
            } else {
                
                document.getElementById('viewport').insertAdjacentHTML('beforeend', '<div class="tile" id="' + tile_id + '"></div>');
                
            }
            
        }
        
    }
    
    for (z = 0; z < (50 - stage * 2); z++) {
        
        var x = Math.floor(Math.random() * 9);
        var y = Math.floor(Math.random() * 36);
        
        if (x == 1 && y == 1 || x == 2 && y == 1 || x == 1 && y == 2) {
            
            z--;
            continue;
            
        }
        
        if (window.tile_map_world[x][y] == 0) {
        
            var tile_to_draw = ('tile_' + x + 'x' + y);
            document.getElementById(tile_to_draw).classList.add(window.tile_map_bricks_class);

            window.tile_map_world[x][y] = 2;
            
        } else {
            
            z--;
            continue;
            
        }
    
    }

}



/* *#*#* *#*#* LIGHTS & SHADOWS *#*#* *#*#* */

function make_shadows() {
    
    for (row = 0; row < 7; row++) {
    
        for (col = 0; col < 37; col++) {
            
            var tile_id = 'tile_' + row + 'x' + col;
            
            if (window.tile_map_world[row][col] != 0 && window.tile_map_world[row + 1][col] == 0) {
                
                var tile_to_draw = ('tile_' + row + 'x' + col);
                document.getElementById(tile_to_draw).classList.add(window.shadow_class);
                
            }
            
        }
        
    }
    
}



/* *#*#* *#*#* PLAYER DROP *#*#* *#*#* */

function drop_player() {
    
    document.getElementById('viewport').insertAdjacentHTML('beforeend', '<div id="' + window.player_map_player_id + '"></div>');
    window.player_map[1][1] = 1;
    
}



/* *#*#* *#*#* VIEWPORT UPDATE *#*#* *#*#* */

function update_viewport(dir) {
    
    if (dir == 0) {
        document.getElementById('viewport').style.left = '0px';
    } else {
    
    if (dir == 'right') {
        window.viewport_position++;
        window.viewport_offset++;
    }
    
    if (dir == 'left') {
        window.viewport_position--;
        window.viewport_offset--;
    }
    
    window.viewport_left_update = window.viewport_position * (window.tile_size * -1);
    
    if (window.viewport_left_update < window.tile_size && window.viewport_offset < 22) {
        
        document.getElementById('viewport').style.left = viewport_left_update + 'px';
        
    }
        
    }
    
}



/* *#*#* *#*#* HUD UPDATES *#*#* *#*#* */

function update_score(score) {
    document.getElementById('points_label').textContent = score;
}

function update_left(left) {
    document.getElementById('lifes_left_label').textContent = left;
}



/* *#*#* *#*#* TIMER *#*#* *#*#* */

function timeout() {
    
    window.timeout = true;

}

function start_timer() {

    var interval_id = setInterval(timer_tick, 1000);

    function timer_tick() {
        
        document.getElementById('time_label').textContent = window.time;
        window.time--;
    
        if (window.time <= 0) {
        
            clearInterval(interval_id);
            timeout();
    
        }
    
    }
    
}



/* *#*#* *#*#* GAME MAIN FUNCTION *#*#* *#*#* */

function game() {
    
    generate_variables();
    
    generate_tile_map(window.stage);
    drop_powerups();
    spawn_enemies();
    make_shadows();
    
    drop_player();
    enemies_moving();
    start_timer();
    
}