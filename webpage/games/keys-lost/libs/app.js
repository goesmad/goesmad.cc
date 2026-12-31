/*

Player have to collect the key and go to the door.

Starts from left side, finish on the right side.

PLATFORM = Just a platform
BOX      = Can be moved, falls down
GLASS    = Breaks after jumping on it from above
FIRE     = Simply kills

SPRING   = Pushes player off the platform

Key can be a activator ulocking final door

-----

Player climbs to get the key, then goes back down to the flag

Every another level is higher

-----

Player is an astronaut who lost the keys to the spaceship.

Find the keys, get to the ship and get outta here!

*/

(function () {
    'use strict';

    // Display
    const canvas = document.querySelector( 'canvas' ),
          context = document.querySelector( 'canvas' ).getContext( '2d' );

    let display = {
            scale: 1,

            init: function() {

                // Set canvas size
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;

                // Add resize event
                window.addEventListener( 'resize', display.resize );
            },

            // On resize function
            resize: function() {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;

                map.updatePosition();
                camera.update();
            }
        };

    // Input
    let input = {

            // Init input methods depending on user's device
            init: function() {
                input.mouse.init();
                input.keyboard.init();
            },

            // Keyboard
            keyboard: {

                active: {
                    D: false,
                    A: false,
                    W: false,
                    SPACE: false
                },

                down: function(e) {
                    
                    // 32 - SPACE
                    // 37 - LEFT ARROW
                    // 38 - UP ARROW
                    // 39 - RIGHT ARROW
                    // 65 - A
                    // 68 - D
                    // 87 - W

                    switch ( e.keyCode ) {
                        case 32: input.keyboard.active.W = true; break;
                        case 37: input.keyboard.active.A = true; input.keyboard.active.D = false; break;
                        case 38: input.keyboard.active.W = true; break;
                        case 39: input.keyboard.active.D = true; input.keyboard.active.A = false; break;
                        case 65: input.keyboard.active.A = true; input.keyboard.active.D = false; break;
                        case 68: input.keyboard.active.D = true; input.keyboard.active.A = false; break;
                        case 87: input.keyboard.active.W = true; break;
                    }
                },

                up: function(e) {
                    switch ( e.keyCode ) {
                        case 32: input.keyboard.active.W = false; break;
                        case 37: input.keyboard.active.A = false; break;
                        case 38: input.keyboard.active.W = false; break;
                        case 39: input.keyboard.active.D = false; break;
                        case 65: input.keyboard.active.A = false; break;
                        case 68: input.keyboard.active.D = false; break;
                        case 87: input.keyboard.active.W = false; break;
                    }
                },

                // Init if this input method is needed
                init: function() {
                    window.addEventListener( 'keydown', input.keyboard.down );
                    window.addEventListener( 'keyup', input.keyboard.up );
                }
            },

            // Mouse
            mouse: {

                // Init if this input method is needed
                init: function() {

                    // Menu view
                    document.querySelector( '.view.view-menu' ).addEventListener( 'click', function() {
                        view.startGame();
                    }, false);

                    view.startGame();
                }
            },

            // Touch
            touch: {

                // Init if this input method is needed
                init: function() {

                }
            }
        };

    // FPS
    let fps = {
            timeLast: 0,
            timeNow: 0,
            timeIndex: 0,
            timePeriod: 0,
            fpsAverageCount: 20,
            fpsCalculated: 0,
            DOMElement: document.querySelector( '.jsValue-fpsCalculated' ),
            
            calculate: function() {
                if ( fps.timeIndex === 0 ) {
                    fps.timeLast = performance.now();
                    fps.timeIndex++;

                } else if ( fps.timeIndex < fps.fpsAverageCount ) {
                    fps.timeNow = performance.now();
                    fps.timePeriod = fps.timePeriod + ( fps.timeNow - fps.timeLast );
                    fps.timeLast = fps.timeNow;
                    fps.timeIndex++;

                } else if ( fps.timeIndex === fps.fpsAverageCount ) {
                    fps.timeNow = performance.now();
                    fps.timePeriod = fps.timePeriod + ( fps.timeNow - fps.timeLast );
                    fps.timeLast = fps.timeNow;
                    fps.fpsCalculated = ( 1000 / ( fps.timePeriod / fps.fpsAverageCount ) ).toFixed( 0 );
                    fps.timePeriod = 0;
                    fps.timeIndex = 1;

                    fps.DOMElement.innerText = fps.fpsCalculated;
                }
            }
        };

    // Audio
    let audio = {

        };

    // Views
    let view = {
            menuElement: document.querySelector( '.view-menu' ),

            init: function() {
                
            },

            changeTo: function() {

            },

            startGame: function() {

                // Start the game
                view.menuElement.classList.remove( 'view-active' );
                player.spawn();
            }
        }

    // Camera
    let camera = {
            x: 0,
            y: 0,
            destinationX: 0,
            destinationY: 0,

            sceneTilesH: 16,
            sceneTilesV: 8,

            speed: 0,
            speedMax: 12,
            speedAcc: .1,

            update: function() {

                if ( map.width < canvas.width ) {
                    camera.x = 0;

                } else {
                    if ( player.x <= ( canvas.width / 2 ) - ( map.tileSize * 4 ) ) {
                        camera.x = 0;
                        camera.y = camera.destinationY = 0;

                    } else if ( player.x >= map.width - ( ( canvas.width / 2 ) - ( map.tileSize * 4 ) ) ) {
                        camera.x = map.width;
                        camera.y = camera.destinationY = 0;

                    } else {
                        camera.x = camera.destinationX = player.x - ( ( canvas.width / 2 ) - ( map.tileSize * 4 ) );
                        console.log('xD');
                    }
                }

                /*
                if ( player.y > ( camera.sceneTilesV / 2 ) * map.tileSize ) {
                    camera.destinationY = ( ( ( map.sizeV - camera.sceneTilesV ) / 2 ) - ( 4 ) ) * map.tileSize;
                    // camera.destinationY = Math.round( ( map.height / 2 ) - player.y );

                } else {
                    camera.destinationY = ( ( map.sizeV - camera.sceneTilesV ) / 2 ) * map.tileSize;
                    // camera.destinationY = Math.round( ( map.height / 2 ) - ( map.tileSize * 4 ) );
                }

                if ( camera.y !== camera.destinationY ) {

                    // Accelerate
                    if ( camera.speed < camera.speedMax ) {
                        camera.speed += camera.speedAcc * .75;
                    }

                    if ( camera.y < camera.destinationY ) {
                        camera.y += camera.speed;

                        if ( camera.y >= camera.destinationY ) {
                            camera.y = camera.destinationY;
                        }

                    } else if ( camera.y > camera.destinationY ) {
                        camera.y -= camera.speed;

                        if ( camera.y <= camera.destinationY ) {
                            camera.y = camera.destinationY;
                        }
                    }

                    camera.speed = Math.round( camera.speed * 100 ) / 100;
                    camera.y = Math.round( camera.y );

                } else {
                    camera.speed = 0;
                }
                */

                // console.log(`camera.y = ${camera.y} / camera.destinationY = ${camera.destinationY} / camera.speed = ${camera.speed}`);
            }
        };

    // Map
    let map = {

        tileSet: new Image(),
        tileSize: 48,
        pixelSize: 6,

        width: 0,
        height: 0,
        x: 0,
        y: 0,

        sizeV: 10,
        sizeH: 25,
        tiles: [],

        animationEveryFrames: 8,
        animationFramesNow: 0,
        animationSteps: 4,
        animationStepNow: 0,

        // Fog
        fog: {
            color: [ '#1c182c', '#262846', '#3a4169' ],
            count: 200,
            container: [],

            particle: function() {
                this.size = map.pixelSize;
                this.x = Math.round( Math.random() * map.width );
                this.y = Math.round( Math.random() * ( map.tileSize * 8 ) );

                this.speedX = Math.round( ( Math.random() * 2 ) + 2 ) / 64;
                if ( Math.random() > .5 ) { this.speedX *= -1; }

                this.speedY = Math.round( ( Math.random() * 3 ) + 1 ) / 16;
            },

            spawn: function() {
                for ( var xa = 0; xa < map.fog.count; xa++ ) {
                    map.fog.container.push( new map.fog.particle() );
                }
            },

            update: function() {
                let particle;

                for ( var xa = 0; xa < map.fog.count; xa++ ) {
                    particle = map.fog.container[xa];

                    particle.x += particle.speedX;
                    particle.y += particle.speedY;

                    if ( particle.y >= ( map.tileSize * 8 ) ) {
                        particle.y = map.pixelSize;
                    }

                    if ( particle.x < 0 ) {
                        particle.x = map.width - map.pixelSize;
                    }

                    if ( particle.x > map.width - map.pixelSize ) {
                        particle.x = 0;
                    }
                }
            },

            render: function() {
                let particle;

                for ( var xa = 0; xa < map.fog.count; xa++ ) {
                    particle = map.fog.container[xa];

                    if ( particle.y > map.tileSize * 4 ) {
                        context.fillStyle = map.fog.color[0];

                    } else if ( particle.y > map.tileSize * 2 ) {
                        context.fillStyle = map.fog.color[1];

                    } else {
                        context.fillStyle = map.fog.color[2];
                    }

                    context.beginPath();
                    context.rect(
                        map.x + ( Math.round( particle.x / map.pixelSize ) * map.pixelSize ),
                        map.y + map.height - ( Math.round( particle.y/ map.pixelSize ) * map.pixelSize ),
                        particle.size,
                        particle.size
                    );
                    context.closePath();
                    context.fill();
                }
            }
        },

        // Init
        init: function() {

            // Import tileset
            map.tileSet.src = 'assets/tileSet.png';
        },

        // Create
        create: function() {
            map.width = Math.round( map.sizeH * map.tileSize * display.scale );
            map.height = Math.round( map.sizeV * map.tileSize * display.scale );
            map.updatePosition();
            camera.update();
            game.levelDOMElement.innerText = game.level + 1;

            map.tiles = [];

            // Generate the floor
            for ( let xa = 0; xa < map.sizeH; xa++ ) {
                map.tiles.push( [ 'FLOOR', ( -1 * map.tileSize ), ( xa * map.tileSize ), Math.floor( Math.random() * 4 ) + 1 ] );

                // If the same as previous => remove from array and go again
                if ( xa !== 0 && map.tiles[xa][3] === map.tiles[ xa - 1 ][3] ) {
                    map.tiles.splice( xa, 1 );
                    xa--;
                    continue;
                }
            }

            // Generate the roof
            for ( let xa = map.sizeH; xa < ( map.sizeH * 2 ); xa++ ) {

                map.tiles.push( [ 'ROOF', map.sizeV * map.tileSize, ( xa - map.sizeH ) * map.tileSize, Math.floor( Math.random() * 4 ) + 1 ] );

                // If the same as previous => remove from array and go again
                if ( xa !== map.sizeH && map.tiles[xa][3] === map.tiles[ xa - 1 ][3] ) {
                    map.tiles.splice( xa, 1 ); 
                    xa--;
                    continue;
                }
            }

            // Get the tiles from level composition
            console.log(game.levels[game.level].length);
            for ( let xa = 0; xa < game.levels[game.level].length; xa++ ) {
                map.tiles.push( [
                    game.levels[game.level][xa][0],
                    game.levels[game.level][xa][1] * map.tileSize,
                    game.levels[game.level][xa][2] * map.tileSize,
                    game.levels[game.level][xa][3]
                ] );
            }

            // Put the flag down
            map.tiles.push( [ 'FLAG', 0, ( map.sizeH - 3 ) * map.tileSize, 0 ] );

            map.fog.spawn();

            if ( app.debug ) {
                console.table( map.tiles );
            }
        },

        // Update position
        updatePosition: function() {

            if ( map.width < canvas.width ) {
                map.x = Math.round( ( window.innerWidth / 2 ) - ( map.width / 2 ) - camera.x );

            } else {
                map.x = Math.round( ( map.tileSize * 4 ) - camera.x );
            }

            map.y = Math.round( ( window.innerHeight / 2 ) - ( map.height / 2 ) - camera.y );
        },

        // Update
        update: function() {
            map.updatePosition();
        },

        // Render
        render: function() {

            // Sprite animation
            if ( map.animationFramesNow++ > map.animationEveryFrames - 1 ) {
                map.animationFramesNow = 0;

                if ( map.animationStepNow++ >= map.animationSteps - 1 ) {
                    
                    map.animationStepNow = 0;
                }
            }

            let tile = null,
                row = 0,
                col = 0,
                posV,
                posH;

            // Loop around all the tiles
            for ( let xa = 0; xa < map.tiles.length; xa++ ) {

                tile = map.tiles[xa][0];

                // Row should be defined on map create
                // Pushed to the array
                if ( tile === 'FLOOR' ) {
                    row = 0;

                } else if ( tile === 'ROOF' ) {
                    continue;
                    row = 1;

                } else if ( tile === 'PLATFORM' || tile === 'GLASS' || tile === 'BOX' || tile === 'SHADOW' || tile === 'FIRE' ) {
                    row = 2;

                } else if ( tile === 'FLAG' ) {
                    if ( !game.hasKey ) {
                        row = 3;

                    } else {
                        row = 4;
                    }
                    
                    col = map.animationStepNow;

                } else if ( tile === 'KEY' ) {
                    if ( game.hasKey ) { continue; }
                    row = 5;
                    col = map.animationStepNow;

                } else {
                    row = 2;
                }

                posV = map.tiles[xa][1];
                posH = map.tiles[xa][2];

                context.drawImage(
                    map.tileSet,

                    // Column in tileset
                    map.tiles[xa][3] * map.tileSize + ( col * map.tileSize ),

                    // Row in tileset
                    row * map.tileSize,

                    map.tileSize,
                    map.tileSize,

                    // Position on the map
                    map.x + ( posH * display.scale ),
                    map.y + ( ( map.height - posV - map.tileSize ) * display.scale ),
                    
                    map.tileSize * display.scale,
                    map.tileSize * display.scale
                );
            }

            if ( app.debug ) {

                context.strokeStyle = "#1c182c";
                context.lineWidth = 1;
                context.beginPath();

                // Draw the level bounding box
                context.rect(
                    map.x + .5,
                    map.y + .5,
                    map.width - 1,
                    map.height - 1
                );

                /*
                // Draw the horizontal grid
                for ( let xa = 0; xa < map.sizeV; xa+= 2 ) {
                    context.rect(
                        map.x + .5,
                        ( map.y + ( map.tileSize * ( xa + 1 ) ) ) + .5,
                        map.width - 1,
                        map.tileSize
                    );
                }

                // Draw the vertical grid
                for ( let xa = 0; xa < map.sizeH; xa+= 2 ) {
                    context.rect(
                        ( map.x + ( map.tileSize * ( xa + 1 ) ) ) + .5,
                        map.y + .5,
                        map.tileSize - 1,
                        map.height - 1,
                    );
                }
                */

                context.closePath();
                context.stroke();
            }
        }
    };

    // Player
    let player = {

            width: 18,
            height: 42,
            x: 0,
            y: 0,

            xDOMElement: document.querySelector( '.jsValue-playerX' ),
            yDOMElement: document.querySelector( '.jsValue-playerY' ),

            state: 'idle',
            spawned: false,
            dead: false,

            speed: 0,
            speedMax: 4,
            speedAcc: .5,

            falling: false,
            fallFrame: 0,
            fallSpeed: 0,

            jumping: false,
            jumpHeightBefore: 0,
            jumpHeightAfter: 0,
            jumpFrame: 0,
            jumpSpeed: 0,

            sight: {
                image: new Image(),
                size: 576,

                // Init
                init: function() {

                    // Import image
                    player.sight.image.src = 'assets/sight96_3.png';
                },

                // Render
                render: function() {
                    context.drawImage(
                        player.sight.image,
                        0,
                        0,
                        player.sight.size,
                        player.sight.size,
                        ( map.x + player.x ) - ( player.sight.size / 2 ) + ( player.width / 2 ),
                        ( map.y + map.height ) - player.y - ( player.sight.size / 2 ),
                        player.sight.size,
                        player.sight.size
                    );

                    context.fillStyle = "#100c18";
                    context.fillStyle = "#181226";
                    context.beginPath();

                    // Top
                    context.rect(
                        0,
                        0,
                        canvas.width,
                        ( map.y + map.height ) - player.y - ( player.sight.size / 2 )
                    );

                    // Bottom
                    context.rect(
                        0,
                        ( map.y + map.height ) - player.y + ( player.sight.size / 2 ),
                        canvas.width,
                        canvas.height - ( ( map.y + map.height ) - player.y + ( player.sight.size / 2 ) )
                    );

                    // Left
                    context.rect(
                        0,
                        ( map.y + map.height ) - player.y - ( player.sight.size / 2 ),
                        ( map.x + player.x ) - ( player.sight.size / 2 ) + ( player.width / 2 ) + map.pixelSize,
                        player.sight.size
                    );
    
                    // Right
                    context.rect(
                        ( map.x + player.x ) + ( player.sight.size / 2 ) + ( player.width / 2 ) - map.pixelSize,
                        ( map.y + map.height ) - player.y - ( player.sight.size / 2 ),
                        canvas.width - ( ( map.x + player.x ) + ( player.sight.size / 2 ) + ( player.width / 2 ) ) + map.pixelSize,
                        player.sight.size
                    );

                    context.closePath();
                    context.fill();
                }
            },
            

            spawn: function() {
                player.x = 2 * map.tileSize + ( 2.5 * map.pixelSize );
                player.y = 4 * map.tileSize;
                player.spawned = true;
            },

            jump: function() {
                if ( !player.jumping ) {
                    player.jumping = true;
                    player.jumpHeightBefore = player.y;
                }
            },

            die: function() {
                player.dead = true;
                player.falling = false;
                player.fallFrame = 0;
                player.fallSpeed = 0;
                player.jumping = false;
                player.jumpSpeed = 0;
                player.jumpFrame = 0;
                player.jump(); 
            },

            update: function() {

                // If can move
                if ( player.spawned ) {

                    // Check if moving
                    if ( !player.dead ) {
                        if ( input.keyboard.active.D || input.keyboard.active.A || player.speed > 0 ) {

                            if ( input.keyboard.active.D || input.keyboard.active.A ) {

                                // Accelerate
                                if ( player.speed < player.speedMax ) {
                                    player.speed += player.speedAcc * .75;
                                }

                            } else {
                                if ( !player.jumping || !player.falling ) {

                                    // Decelerate
                                    if ( player.speed > 0 ) {
                                        player.speed -= player.speedAcc * 1.5;
                                    } else {
                                        player.speed = 0;
                                        player.state = 'IDLE';
                                    }
                                }
                            }

                            // Move right
                            if ( input.keyboard.active.D || player.state === 'MOVING_RIGHT' ) {

                                // Map border
                                if ( player.x + player.speed > map.width - player.width ) {
                                    player.x = map.width - player.width;

                                } else {

                                    // Check if collides
                                    let collides = false,
                                        pushing = false;

                                    for ( var xa = 0; xa < map.tiles.length; xa++ ) {
                                        if ( map.tiles[xa][0] === 'FLOOR' || map.tiles[xa][0] === 'ROOF' ) { continue; }

                                        // Check for A/D collision
                                        if ( player.x + player.width + player.speed > map.tiles[xa][2] && player.x + player.speed < map.tiles[xa][2] + map.tileSize ) {
                                            if ( player.y + player.height > map.tiles[xa][1] && player.y < map.tiles[xa][1] + map.tileSize ) {

                                                if ( app.debug ) { console.log( 'COLLISION = RIGHT' ); }
                                                if ( map.tiles[xa][0] === 'KEY' ) { game.hasKey = true; continue; }
                                                if ( map.tiles[xa][0] === 'FLAG' ) { game.nextLevel(); continue; }
                                                if ( map.tiles[xa][0] === 'FIRE' ) { player.die(); continue; }
                                                collides = true;

                                                if ( map.tiles[xa][0] === 'BOX' ) {
                                                    pushing = xa;
                                                }
                                            }
                                        }
                                    }

                                    if ( !collides ) {
                                        player.x += player.speed;
                                        player.state = 'MOVING_RIGHT';
                                        
                                    } else if ( pushing ) {
                                        player.x += player.speed / 4;
                                        map.tiles[pushing][2] += player.speed / 4;
                                    }
                                }
                            }

                            // Move left
                            if ( input.keyboard.active.A || player.state === 'MOVING_LEFT' ) {

                                // Map border
                                if ( player.x - player.speed < 0 ) {
                                    player.x = 0;

                                } else {

                                    // Check if collides
                                    let collides = false;

                                    for ( var xa = 0; xa < map.tiles.length; xa++ ) {
                                        if ( map.tiles[xa][0] === 'FLOOR' || map.tiles[xa][0] === 'ROOF' ) { continue; }

                                        // Check for A/D collision
                                        if ( player.x - player.speed < map.tiles[xa][2] + map.tileSize && player.x + player.width - player.speed > map.tiles[xa][2] ) {
                                            if ( player.y + player.height > map.tiles[xa][1] && player.y < map.tiles[xa][1] + map.tileSize ) {
                                                
                                                if ( app.debug ) { console.log( 'COLLISION = LEFT' ); }
                                                if ( map.tiles[xa][0] === 'KEY' ) { game.hasKey = true; continue; }
                                                if ( map.tiles[xa][0] === 'FLAG' ) { game.nextLevel(); continue; }
                                                if ( map.tiles[xa][0] === 'FIRE' ) { player.die(); continue; }
                                                collides = true;
                                            }
                                        }
                                    }

                                    if ( !collides ) {
                                        player.x -= player.speed;
                                        player.state = 'MOVING_LEFT';
                                    }
                                }
                            }
                        }
                    }

                    
                    // Jump
                    if ( input.keyboard.active.W || input.keyboard.active.SPACE ) {
                        if ( !player.falling ) {
                            player.jump();
                        }
                    }


                    // Already jumping
                    if ( player.jumping ) {

                        // Jump path
                        player.jumpFrame++;

                        if ( player.jumpFrame < 6 ) {
                            player.jumpSpeed += 1.25 + ( .5 * ( player.jumpFrame / 6 ) );
                            
                        } else {
                            // player.jumpSpeed -= ( player.jumpFrame - 6 ) / 20;
                            player.jumpSpeed -= .25 * ( player.jumpFrame / 13 );
                        }

                        player.y = Math.round( player.y + player.jumpSpeed );

                        if ( player.dead ) {

                            if ( player.jumpFrame > 80 ) {
                                game.restartLevel();
                            }

                        } else {

                            // Check if collides
                            let collides = false;

                            for ( var xa = 0; xa < map.tiles.length; xa++ ) {
                                if ( map.tiles[xa][0] === 'FLOOR' ) { continue; }
                                // if ( player.jumpFrame >= 6 ) { continue; }

                                if ( player.x + player.width > map.tiles[xa][2] && player.x < map.tiles[xa][2] + map.tileSize ) {
                                    if ( player.y + player.height >= map.tiles[xa][1] && player.y <= map.tiles[xa][1] + map.tileSize ) {

                                        if ( app.debug ) { console.log( 'COLLISION = TOP' ); }
                                        if ( map.tiles[xa][0] === 'KEY' ) { game.hasKey = true; continue; }
                                        if ( map.tiles[xa][0] === 'FLAG' ) { game.nextLevel(); continue; }
                                        if ( map.tiles[xa][0] === 'FIRE' ) { player.die(); continue; }
                                        collides = true;

                                        if ( map.tiles[xa][0] === 'GLASS' ) {
                                            player.jumpHeightAfter = player.y;
                                            console.log(`Jumped from ${player.jumpHeightBefore} to ${player.jumpHeightAfter}`);

                                            // if ( player.jumpHeightBefore - map.tileSize > player.jumpHeightAfter ) {
                                            if ( player.jumpHeightBefore > player.jumpHeightAfter ) {
                                                map.tiles.splice( xa, 1 );
                                                collides = false;

                                                player.jumpHeightBefore = player.y;
                                                player.jumpHeightAfter = 0;
                                            }
                                        }
                                    }
                                }
                            }
                            
                            if ( !player.dead ) {
                                if ( collides || player.y <= 0 ) {
                                    player.falling = false;
                                    player.fallFrame = 0;
                                    player.fallSpeed = 0;
                                    player.jumping = false;
                                    player.jumpSpeed = 0;
                                    player.jumpFrame = 0;
                                }
                            }
                        }
                    }

                    
                    // If above the floor level
                    if ( player.y > 0 && !player.dead ) {

                        // Check if collides
                        let collides = false;

                        for ( var xa = 0; xa < map.tiles.length; xa++ ) {

                            if ( map.tiles[xa][0] === 'FLOOR' || map.tiles[xa][0] === 'ROOF' ) { continue; }

                            // if ( player.x + player.width > map.tiles[xa][2] && player.x < map.tiles[xa][2] + map.tileSize ) {
                                // if ( player.y <= map.tiles[xa][1] + map.tileSize && player.y - map.pixelSize >= map.tiles[xa][1] ) {
                            if ( player.x + player.width > map.tiles[xa][2] && player.x < map.tiles[xa][2] + map.tileSize ) {
                                if ( player.y + player.height >= map.tiles[xa][1] + map.tileSize && player.y <= map.tiles[xa][1] + map.tileSize ) {

                                    if ( app.debug ) { console.log( 'COLLISION = DOWN' ); }
                                    if ( map.tiles[xa][0] === 'KEY' ) { game.hasKey = true; continue; }
                                    if ( map.tiles[xa][0] === 'FLAG' ) { game.nextLevel(); continue; }
                                    if ( map.tiles[xa][0] === 'FIRE' ) { player.die(); continue; }
                                    collides = true;
                                    
                                    camera.destinationY = Math.round( ( map.height / 2 ) - map.tiles[xa][1] - ( map.tileSize * 2 ) );

                                    player.y = Math.round( map.tiles[xa][1] + map.tileSize );

                                    player.falling = false;
                                    player.fallFrame = 0;
                                    player.fallSpeed = 0;
                                    player.jumping = false;
                                    player.jumpSpeed = 0;
                                    player.jumpFrame = 0;
                                }
                            }
                        }

                        if ( !collides && !player.jumping && !player.falling ) {
                            player.fallFrame = 7;
                            player.falling = true;
                            player.state = 'MOVING_DOWN';
                        }

                        if ( player.falling ) {
                            player.fallFrame++;
                            player.fallSpeed -= player.fallFrame / 50;

                            // player.y += player.fallSpeed;
                            player.y = Math.round( player.y + player.fallSpeed );
                        }

                    // Touching the floor
                    } else {

                        if ( !player.dead ) {
                            player.falling = false;
                            player.fallFrame = 0;
                            player.fallSpeed = 0;
                            player.jumping = false;
                            player.jumpSpeed = 0;
                            player.jumpFrame = 0;
                            player.y = 0;
                        }
                    }
                }
                
                // player.x = Math.round( player.x / map.pixelSize ) * map.pixelSize;
                // player.y = Math.round( player.y / map.pixelSize ) * map.pixelSize;

                /*
                if ( app.debug ) {
                    player.xDOMElement.innerText = player.x;
                    player.yDOMElement.innerText = player.y;
                }
                */
            },

            render: function() {

                if ( player.spawned ) {
                    
                    let row = 6;
                    // const playerX = Math.round( player.x / map.pixelSize ) * map.pixelSize,
                          // playerY = Math.round( player.y / map.pixelSize ) * map.pixelSize;

                    if ( player.state === 'MOVING_LEFT' ) {
                        row = 7;
                    }

                    context.drawImage(
                        map.tileSet,
    
                        // Column in tileset
                        0,
    
                        // Row in tileset
                        row * map.tileSize,
    
                        map.tileSize,
                        map.tileSize,
    
                        // Position on the map
                        Math.round( ( map.x + player.x ) - ( map.pixelSize * 2 ) ),
                        Math.round( ( map.y + map.height ) - map.tileSize - player.y ),
                        
                        map.tileSize,
                        map.tileSize
                    );

                    /*
                    if ( app.debug ) {

                        context.strokeStyle = "#ffae00";
                        context.lineWidth = 1;
                        context.beginPath();
        
                        // Draw the player bounding box
                        context.rect(
                            map.x + player.x + .5,
                            ( map.y + map.height - player.height ) - player.y + .5,
                            player.width - 1,
                            player.height - 1
                        );
        
                        context.closePath();
                        context.stroke();
                    }
                    */
                }
            }
        };

    // Game
    let game = {

            paused: false,
            pausedEveryFrame: false,
            level: 0,
            levelDOMElement: document.querySelector( '.jsValue-gameLevel' ),
            levels: [

                    // 'Name',    V,  H,  Column in tileset

                [   // Level 
                    [ 'PLATFORM', 0,  8,  0 ],
                    [ 'PLATFORM', 0,  9,  0 ],
                    [ 'PLATFORM', 0,  10,  0 ],
                    [ 'BOX',      1,  9, 2 ],
                    [ 'KEY',      3,  13, 0 ]
                ],

                [   // Level - BOX Intro
                    [ 'BOX',      0,  7, 2 ],
                    [ 'KEY',      3,  13, 0 ]
                ],

                [   // Level 1
                    [ 'PLATFORM', 3,  8,  0 ],
                    [ 'PLATFORM', 5,  13, 0 ],
                    [ 'PLATFORM', 2,  15, 0 ],
                    [ 'PLATFORM', 2,  16, 0 ],
                    [ 'PLATFORM', 3,  15, 0 ],
                    [ 'PLATFORM', 0,  10, 0 ],
                    [ 'PLATFORM', 0,  13, 0 ],
                    [ 'GLASS',    1,  10, 1 ],
                    [ 'BOX',      0,  15, 2 ],
                    [ 'FIRE',     5,  11, 4 ],
                    [ 'FIRE',     5,  12, 4 ],
                    [ 'FIRE',     0,  11, 4 ],
                    [ 'FIRE',     0,  12, 4 ],
                    [ 'KEY',      6,  13, 0 ]
                ],

                [   // Level - FIRE Intro
                    [ 'PLATFORM', 0,  9,  0 ],
                    [ 'FIRE',     0,  10, 4 ],
                    [ 'FIRE',     0,  11, 4 ],
                    [ 'FIRE',     0,  12, 4 ],
                    [ 'PLATFORM', 0,  13, 0 ],

                    [ 'KEY',      3,  11, 0 ]
                ],

                [   // Level 2
                    [ 'PLATFORM', 0,  8,  0 ],
                    [ 'PLATFORM', 0,  9,  0 ],
                    [ 'PLATFORM', 1,  9,  0 ],
                    [ 'FIRE',     0,  10, 4 ],
                    [ 'FIRE',     0,  11, 4 ],
                    [ 'FIRE',     0,  12, 4 ],
                    [ 'PLATFORM', 0,  13, 0 ],
                    [ 'PLATFORM', 1,  13, 0 ],
                    [ 'PLATFORM', 2,  13, 0 ],
                    [ 'PLATFORM', 0,  14, 0 ],

                    [ 'PLATFORM', 4,  16, 0 ],
                    [ 'PLATFORM', 6,  13, 0 ],
                    [ 'PLATFORM', 8,  16, 0 ],
                    [ 'PLATFORM', 10, 13, 0 ],
                    
                    [ 'PLATFORM', 10, 9, 0  ],
                    

                    [ 'PLATFORM', 10,  5, 0 ],
                    [ 'KEY',      11,  5, 0 ]
                ],

                [   // Level 3
                    [ 'PLATFORM', 0,  9,  0 ],
                    [ 'FIRE',     0,  10, 4 ],
                    [ 'FIRE',     0,  11, 4 ],
                    [ 'FIRE',     0,  12, 4 ],
                    [ 'PLATFORM', 0,  13, 0 ],

                    [ 'PLATFORM', 2,  16, 0 ],

                    [ 'PLATFORM', 4,  13, 0 ],
                    [ 'PLATFORM', 4,  9,  0 ],

                    [ 'PLATFORM', 6,  6, 0  ],

                    [ 'PLATFORM', 8,  13, 0 ],
                    [ 'PLATFORM', 8,  9,  0 ],

                    [ 'PLATFORM', 10, 16, 0 ],

                    [ 'PLATFORM', 12, 9,  0 ],
                    [ 'PLATFORM', 12, 13, 0 ],

                    // [ 'GLASS',    14, 11, 1 ],
                    [ 'FIRE',     13, 11, 4 ],
                    [ 'KEY',      15, 11, 0 ]
                ]
            ],

            hasKey: false,

            restartLevel: function() {
                map.create();
                player.spawn();
                game.hasKey = false;

                player.dead = false;
                player.falling = false;
                player.fallFrame = 0;
                player.fallSpeed = 0;
                player.jumping = false;
                player.jumpSpeed = 0;
                player.jumpFrame = 0;
            },

            nextLevel: function() {

                if ( game.hasKey ) {
                    if ( game.level !== ( game.levels.length - 1 ) ) {
                        game.level++;
                        map.create();
                        player.spawn();

                    } else {
                        game.level = 0;
                        map.create();
                        player.spawn();
                    }

                    game.hasKey = false;
                }
            }
        };

    // App
    let app = {

            // Config
            version: '0.13',
            debug: false,
            background: '#181226',

            // Load and configure things
            init: function() {

                // Show the app version in HUD
                document.querySelector( '.jsValue-appVersion' ).innerText = app.version;

                // Disable right click context menu
                document.addEventListener( 'contextmenu', event => event.preventDefault(), false );

                // Init the app functions
                display.init();
                input.init();
                view.init();
                // player.sight.init();
                map.init();
                map.create();

                window.addEventListener( 'click', function() {
                    game.paused = false;
                }, false );

                // Start the loop
                app.loop();
            },

            // Main loop
            loop: function() {

                // Debug
                if ( app.debug ) {
                    fps.calculate();
                }

                // Clear canvas
                context.clearRect( 0, 0, canvas.width, canvas.height );

                if ( !game.paused ) {

                    // Loop...
                    camera.update();
                    map.update();
                    player.update();
                }

                map.fog.update();
                map.fog.render();
                map.render();
                player.render();
                // player.sight.render();

                if ( game.pausedEveryFrame ) {
                    game.paused = true;
                }

                // again and again...
                requestAnimationFrame( app.loop );
            }
        };

    // Init
    app.init();
  
  })();