function main() {
    
    // Main wrapper
    var sgm = document.getElementById('spacegoesmad');

    
    // Display, canvas, context.
    var canvas = sgm.getElementsByTagName('canvas')[0],
        context = sgm.getElementsByTagName('canvas')[0].getContext('2d'),
        display = {
            width: window.innerWidth,
            height: window.innerHeight,
            scale: Math.round(window.devicePixelRatio),
            margin: 0,
            setSize: function() {
                canvas.width = this.width;
                canvas.height = this.height;
            },
            setMargin: function() {
                if (this.width > this.height) {
                    this.margin = Math.round(display.height * .075);
                } else {
                    this.margin = Math.round(display.width * .075);
                }
            }
        },
        cursor = {
            element: document.createElement('div'),
            load: function() {
                sgm.oncontextmenu = function() { return false; }
                sgm.appendChild(this.element);
                this.element.classList.add('cursor');
                // cursor.show(1);
                window.onmousemove = function() {
                    cursor.element.style.left = event.clientX + 'px';
                    cursor.element.style.top = event.clientY + 'px';
                    cursor.show(1);
                    if (game.menu.visible) {
                        game.menu.navigate(true);
                    }
                }
                var links = sgm.getElementsByTagName('a');
                for (var yp = 0; yp < links.length; yp++) {
                    links[yp].onmouseover = function() {
                        cursor.switch(1);
                        if (audio.enabled) { audio.navigation.play(); }
                    }
                    links[yp].onmouseout = function() { cursor.switch(0); }
                    links[yp].onclick = function() {
                        if (audio.enabled) { audio.navigation.play(); }
                    }
                }
            },
            switch: function(type) {
                if (type === 0) {
                    this.element.classList.remove('cursor_over_element');
                } else {
                    this.element.classList.add('cursor_over_element');
                }
            },
            show: function(type) {
                if (type === 0) {
                    this.element.classList.remove('cursor_visible');
                    sgm.classList.remove('mouse_control');
                    sgm.classList.add('keyboard_control');
                } else {
                    this.element.classList.add('cursor_visible');
                    sgm.classList.add('mouse_control');
                    sgm.classList.remove('keyboard_control');
                }
            }
        };

    
    // Audio
    var audio = {
            enabled: true,
            hero: {
                shoot: new Audio('sounds/hero-shoot.wav'),
                death: new Audio('sounds/hero-death.wav'),
                pick: new Audio('sounds/package-pick.wav')
            },
            enemies: {
                shoot: new Audio('sounds/enemies-shoot.wav'),
                hit: new Audio('sounds/enemies-hit.wav')
            },
            navigation: new Audio('sounds/navigation.wav'),
            upgrade: new Audio('sounds/upgrade-pick.wav'),
            pauseIn: new Audio('sounds/pause-in.wav'),
            pauseOut: new Audio('sounds/pause-out.wav'),
            music: {
                game: {
                    playlist: [new Audio('music/01-a-night-of-dizzy-spells.mp3'),
                               new Audio('music/02-underclocked-underunderclocked-mix.mp3'),
                               new Audio('music/03-chibi-ninja.mp3'),
                               new Audio('music/04-all-of-us.mp3'),
                               new Audio('music/05-come-and-find-me.mp3'),
                               new Audio('music/06-searching.mp3'),
                               new Audio('music/07-were-the-resistors.mp3'),
                               new Audio('music/08-ascending.mp3'),
                               new Audio('music/09-come-and-find-me-b-mix.mp3'),
                               new Audio('music/10-arpanauts.mp3')],
                    current: 0,
                    playing: false
                }
            },
            load: function() {
                this.hero.shoot.volume = .1;
                this.hero.death.volume = .2;
                this.enemies.shoot.volume = .2;
                this.enemies.hit.volume = .2;
                this.navigation.volume = .2;
                this.hero.pick.volume = .2;
                this.upgrade.volume = .2;
                this.pauseIn.volume = .2;
                this.pauseOut.volume = .2;
                this.music.game.current = Math.round(Math.random() * (this.music.game.playlist.length - 1));
                for (var yg = 0; yg < this.music.game.playlist.length; yg++) {
                    this.music.game.playlist[yg].volume = .15;
                    this.music.game.playlist[yg].onended = function() {
                        if (audio.music.game.current++ > audio.music.game.playlist.length - 2) {
                            audio.music.game.current = 0;
                        }
                        if (audio.enabled) { audio.music.game.playlist[audio.music.game.current].play(); }
                    }
                }
            }
        };
    
    
    // Upgrade panel
    var upgrade = {
            button: sgm.getElementsByClassName('titles_wave_upgrade_toggle')[0],
            overlay: sgm.getElementsByClassName('upgrade_panel_overlay')[0],
            close: sgm.getElementsByClassName('upgrade_panel_close')[0],
            panel: sgm.getElementsByClassName('upgrade_panel')[0],
            nomore: sgm.getElementsByClassName('upgrade_panel_nomore')[0],
            active: false,
            item: sgm.getElementsByClassName('upgrade_item'),
            type: {
                active: [true, true, true, true, false, true, true, false, true, true, true, true],
                value: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                // valueMax: [2, 2, 2, 3, 3, 1, 3, 2, 1, 1, 3, 3],
                valueMax: [2, 0, 0, 3, 3, 1, 3, 0, 1, 1, 3, 0],
                cost: [1, 4, 7, 1, 1, 2, 1, 2, 4, 2, 2, 2],
                stage: [0, 0, 0, 0, 0],
                stageMax: [3, 3, 2, 1, 1]
            },
            // coins: -1,
            coins: 70,
            canUpgrade: false,
            load: function() {
                if (settings.device.desktop) {
                    this.button.onclick = this.overlay.onclick = this.close.onclick = function() {
                        upgrade.toggle();
                    }
                    this.button.onmouseover = function() {
                        if (game.wave.delay.tick !== 0) {
                            if (audio.enabled) { audio.navigation.play(); }
                            cursor.switch(1);
                        }
                    }
                    this.button.onmouseout = this.close.onmouseout = function() {
                        cursor.switch(0);
                    }
                    this.close.onmouseover = function() {
                        cursor.switch(1);
                    }
                }
                for (var xs = 0; xs < this.item.length; xs++) {
                    if (this.type.active[xs]) { this.item[xs].classList.add('upgrade_item_active'); }
                    if (settings.device.desktop) {
                        this.item[xs].onclick = function() {
                            upgrade.upChosen(this);
                        }
                        this.item[xs].onmouseover = function() {
                            cursor.switch(1);
                        }
                        this.item[xs].onmouseout = function() {
                            cursor.switch(0);
                        }
                    }
                }
            },
            upChosen: function(thisItem) {
                if (upgrade.canUpgrade && thisItem.classList.contains('upgrade_item_active')) {
                    var index = parseInt(thisItem.getAttribute('upgrade_index'));
                    if (upgrade.type.value[index] < upgrade.type.valueMax[index] && upgrade.type.cost[index] + upgrade.type.value[index] <= upgrade.coins) {
                        if (audio.enabled) { audio.upgrade.play(); }
                        upgrade.coins -= upgrade.type.cost[index] + upgrade.type.value[index];
                        hud.update('coins');
                        upgrade.type.value[index]++;
                        thisItem.setAttribute('upgrade_value', upgrade.type.value[index]);
                        upgrade.controller(index);
                        if (upgrade.type.value[index] === upgrade.type.valueMax[index]) {
                            var thisType = thisItem.getAttribute('upgrade_type');
                            if (upgrade.type.stage[thisType] < upgrade.type.stageMax[thisType] - 1) {
                                upgrade.type.stage[thisType]++;
                                var allOfType = [];
                                for (var xt = 0; xt < upgrade.item.length; xt++) {
                                    if (upgrade.item[xt].getAttribute('upgrade_type') === thisType) {
                                        allOfType.push(upgrade.item[xt]);
                                    }
                                }
                                allOfType[upgrade.type.stage[thisType]].classList.add('upgrade_item_active');
                                upgrade.type.active[index] = true;
                            }
                        }
                    }
                }
            },
            toggle: function() {
                if (game.wave.delay.tick !== 0) {
                    if (this.panel.classList.contains('upgrade_panel_visible')) {
                        this.panel.classList.remove('upgrade_panel_visible');
                        this.active = false;
                    } else if (upgrade.coins > 0) {
                        this.panel.classList.add('upgrade_panel_visible');
                        this.active = true;
                        game.wave.delay.tick /= 1.25;
                    }
                    if (audio.enabled) { audio.navigation.play(); }
                }
            },
            controller: function(index) {
                if (!index) {
                    if (this.coins > 0) {
                        this.canUpgrade = true;
                        if (this.button.classList.contains('titles_wave_upgrade_toggle_disabled')) {
                            this.button.classList.remove('titles_wave_upgrade_toggle_disabled');
                        }
                        if (this.nomore.classList.contains('upgrade_panel_nomore_visible')) {
                            this.nomore.classList.remove('upgrade_panel_nomore_visible');
                        }
                    } else {
                        this.canUpgrade = false;
                        if (!this.button.classList.contains('titles_wave_upgrade_toggle_disabled')) {
                            this.button.classList.add('titles_wave_upgrade_toggle_disabled');
                        }
                        if (!this.nomore.classList.contains('upgrade_panel_nomore_visible')) {
                            this.nomore.classList.add('upgrade_panel_nomore_visible');
                        }
                    }
                } else {
                    switch (index) {
                        case 3: hero.shoot.delay /= 1.15; break;
                        case 4: hero.shoot.endless += .02; break;
                        case 5: hero.spinner.enabled = true; break;
                        case 6:
                            hero.speedMax += 1.15 / display.scale;
                            hero.fire.boost *= 1.1;
                            break;
                        case 8:
                            if (meteors.chance < 100) {
                                meteors.chance *= .5;
                            } else {
                                meteors.chance = 50;
                            }
                            break;
                        case 9: hero.aim.enabled = true; break;
                        case 10:
                            enemies.sequence.every /= 1.4;
                            enemies.sequence.wait *= 3;
                            enemies.sequence.tick = 0;
                            break;
                    }
                }
            },
            lost: function() {
                
            }
        };
    
    
    // Titles
    var titles = {
            active: false,
            overlay: sgm.getElementsByClassName('titles_overlay')[0],
            paused: sgm.getElementsByClassName('titles_paused')[0],
            wave: sgm.getElementsByClassName('titles_wave')[0],
            toggle: function(type) {
                if (type.classList.contains('titles_visible')) {
                    this.active = false;
                    this.overlay.classList.remove('titles_visible');
                    type.classList.remove('titles_visible');
                } else {
                    this.active = true;
                    this.overlay.classList.add('titles_visible');
                    type.classList.add('titles_visible');
                }
            }
        };
    
    
    // HUD
    var hud = {
            elements: {
                wrap: sgm.getElementsByClassName('hud')[0],
                move: sgm.getElementsByClassName('hud_move')[0],
                moveL: sgm.getElementsByClassName('hud_move_left')[0],
                moveR: sgm.getElementsByClassName('hud_move_right')[0],
                shoot: sgm.getElementsByClassName('hud_shoot')[0],
                shootT: sgm.getElementsByClassName('hud_shoot_trigger')[0],
                pause: sgm.getElementsByClassName('hud_pause')[0],
                main: sgm.getElementsByClassName('hud_main')[0],
                points: sgm.getElementsByClassName('hud_points')[0],
                lives: sgm.getElementsByClassName('hud_lives')[0],
                coins: sgm.getElementsByClassName('hud_coins')[0],
                menuInfo: sgm.getElementsByClassName('main_menu_info')[0]
            },
            build: function() {
                this.elements.move.style.left =
                this.elements.move.style.bottom =
                this.elements.shoot.style.right =
                this.elements.shoot.style.bottom =
                this.elements.pause.style.top =
                this.elements.pause.style.right =
                this.elements.menuInfo.style.left =
                this.elements.menuInfo.style.bottom =
                display.margin + 'px';
                if (settings.device.desktop) {
                    this.elements.pause.onclick = function() {
                        game.pause();
                    }
                    this.elements.pause.onmouseover = function() {
                        if (audio.enabled) { audio.navigation.play(); }
                        cursor.switch(1);
                    }
                    this.elements.pause.onmouseout = function() {
                        cursor.switch(0);
                    }
                }
                this.elements.main.style.top = this.elements.main.style.left = display.margin + 'px';
                this.update('points');
                this.update('lives');
                this.update('coins');
            },
            recalc: function(strSource, element) {
                if (strSource < 0) {
                    strSource = (0).toString();
                } else {
                    strSource = strSource.toString();
                }
                var elIndex = element.length - 1;
                var strIndex = strSource.length - 1;
                var char = '';
                for (var xu = 0; xu < element.length; xu++) {
                    char = strSource.charAt(strIndex);
                    if (char === '') { char = '!'; }
                    element[elIndex].setAttribute('value', char);
                    elIndex--;
                    strIndex--;
                }
            },
            update: function(type) {
                switch (type) {
                    case 'points':
                        var element = this.elements.points.getElementsByClassName('hud_int');
                        this.recalc(game.points.current, element);
                        break;
                    case 'lives':
                        var element = this.elements.lives.getElementsByClassName('hud_int');
                        this.recalc(game.lives, element);
                        break;
                    case 'coins':
                        var element = this.elements.coins.getElementsByClassName('hud_int');
                        this.recalc(upgrade.coins, element);
                        break;
                }
            }
        };


    // Global game variables
    var settings = {
            motionBlur: true,
            particles: true,
            effects: true,
            device: {
                desktop: false,
                mobile: false,
                mobileCSS: '<link rel="stylesheet" type="text/css" href="mobile.css">',
                load: function() {
                    if (display.scale > 1) {
                        this.mobile = true;
                        sgm.classList.add('device_mobile');
                        sgm.insertAdjacentHTML('beforeend', this.mobileCSS);
                    } else {
                        this.desktop = true;
                        sgm.classList.add('device_desktop');
                    }
                    var domainNow = document.location.toString().toLowerCase(),
                        domainTrue = 'https://spacegoesmad.com';
                        // domainTrue = 'rogue';
                    if (domainNow.indexOf(domainTrue) > -1) {
                        console.log('%cSpace Goes Mad v0.8.2' + '%c | Loaded successfully at: ' + domainNow, 'background: #1c1a40; color: #70d9ec;', 'background: #1c1a40; color: #5064a0;');
                    } else {
                        console.log('%cSpace Goes Mad v0.8.2 can be played only within spacegoesmad.com domain or Space Goes Mad android app which can be downloaded from Google Play. Embedding this game without asking is not cool and hurts my little heart. ' + '%cIn case of any questions, feel free to mail me at mail@spacegoesmad.com', 'background: #1c1a40; color: #70d9ec;', 'background: #1c1a40; color: #5064a0;');
                    }
                    window.onload = function() {
                        settings.loaded('DOM');
                    }
                }
            },
            loadedDOM: false,
            loadedJS: false,
            loadCover: sgm.getElementsByClassName('load_cover'),
            loaded: function(type) {
                if (type === 'DOM') { this.loadedDOM = true; }
                if (type === 'JS') { this.loadedJS = true; }
                if (this.loadedDOM && this.loadedJS) {
                    sgm.classList.add('game_loaded');
                }
            }
        },
        game = {
            menu: {
                visible: true,
                elements: {
                    hello: sgm.getElementsByClassName('hello_screen')[0],
                    wrap: sgm.getElementsByClassName('main_menu')[0],
                    play: sgm.getElementsByClassName('main_menu_button_play')[0],
                    sound: sgm.getElementsByClassName('main_menu_button_sound')[0],
                    quality: sgm.getElementsByClassName('main_menu_button_quality')[0],
                },
                current: 0,
                navigate: function(clear) {
                    var list = [this.elements.play, this.elements.sound, this.elements.quality];
                    for (var yr = 0; yr < 3; yr++) {
                        var button = list[yr];
                        if (!clear && yr === this.current) {
                            button.classList.add('main_menu_button_active');
                            button.classList.remove('main_menu_button_inactive');
                            if (audio.enabled) { audio.navigation.play(); }
                        } else if (!clear) {
                            button.classList.remove('main_menu_button_active');
                            button.classList.add('main_menu_button_inactive');
                            if (audio.enabled) { audio.navigation.play(); }
                        } else {
                            button.classList.remove('main_menu_button_active');
                            button.classList.remove('main_menu_button_inactive');
                        }
                    }
                },
                choose: function(index, element) {
                    switch (index) {
                        case 0:
                            game.menu.visible = false;
                            game.menu.elements.wrap.classList.remove('main_menu_visible');
                            if (audio.enabled) { audio.navigation.play(); }
                            break;
                        case 1:
                            if (!element) {
                                element = game.menu.elements.sound;
                            }
                            var value = element.getAttribute('value');
                            if (value > 0) {
                                element.setAttribute('value', 0);
                                audio.enabled = false;
                                audio.music.game.playlist[audio.music.game.current].pause();
                            } else {
                                element.setAttribute('value', 1);
                                audio.enabled = true;
                                audio.music.game.playlist[audio.music.game.current].play();
                            }
                            if (audio.enabled) { audio.navigation.play(); }
                            break;
                        case 2:
                            if (!element) {
                                element = game.menu.elements.quality;
                            }
                            var value = element.getAttribute('value');
                            if (value > 0) {
                                element.setAttribute('value', 0);
                                settings.motionBlur = false;
                                settings.particles = false;
                                settings.effects = false;
                                context.clearRect(0, 0, canvas.width, canvas.height);
                            } else {
                                element.setAttribute('value', 1);
                                settings.motionBlur = true;
                                settings.particles = true;
                                settings.effects = true;
                            }
                            if (audio.enabled) { audio.navigation.play(); }
                            break;
                    }
                },
                load: function() {
                    this.elements.play.onmouseover =
                    this.elements.sound.onmouseover =
                    this.elements.quality.onmouseover = function() {
                        cursor.switch(1);
                        if (audio.enabled) { audio.navigation.play(); }
                    }
                    this.elements.play.onmouseout =
                    this.elements.sound.onmouseout =
                    this.elements.quality.onmouseout = function() {
                        cursor.switch(0);
                    }
                    this.elements.play.onclick = function() {
                        game.menu.choose(0);
                    }
                    this.elements.sound.onclick = function() {
                        game.menu.choose(1, this);
                    }
                    this.elements.quality.onclick = function() {
                        game.menu.choose(2, this);
                    }
                    function beginPlaylist() {
                        audio.music.game.playlist[audio.music.game.current].volume = .05;
                        audio.music.game.playlist[audio.music.game.current].play();
                    }
                    this.elements.hello.addEventListener('animationend', beginPlaylist);
                }
            },
            level: {
                current: -1,
                selection: {
                    active: false,
                    unlockedTo: 0,
                    elements: {
                        main: sgm.getElementsByClassName('level_selection')[0],
                        wrap: sgm.getElementsByClassName('level_selection_wrap')[0],
                        item: sgm.getElementsByClassName('level_selection_item'),
                        arrowLeft: sgm.getElementsByClassName('level_selection_nav_left')[0],
                        arrowRight: sgm.getElementsByClassName('level_selection_nav_right')[0],
                        button: null
                    },
                    current: 0,
                    distance: 0,
                    left: 0,
                    chosen: null,
                    load: function(type) {
                        if (type === 'reload') {
                            game.wave.current = 0;
                            game.wave.delay.tick = 0;
                            titles.toggle(titles.wave);
                            game.level.selection.current = game.level.current + 1;
                            game.level.current = -1;
                            game.level.selection.unlockedTo++;
                            game.level.selection.left -= game.level.selection.distance;
                        }
                        for (var xz = 0; xz < this.elements.item.length; xz++) {
                            if (xz > this.unlockedTo) {
                                this.elements.item[xz].classList.add('level_selection_item_locked');
                            } else {
                                this.elements.item[xz].classList.remove('level_selection_item_locked');
                            }
                            if (type !== 'reload') {
                                this.elements.item[xz].insertAdjacentHTML('beforeend', '<div class="level_selection_item_button"></div>');
                            }
                        }
                        if (type !== 'reload') {
                            this.elements.wrap.style.width = (this.elements.item[0].offsetWidth * this.elements.item.length) + (20 * (this.elements.item.length)) + 'px';
                            this.left = Math.round((display.width / 2) - (this.elements.item[1].offsetWidth / 2) - 10);
                            this.elements.wrap.style.left = this.left + 'px';
                            this.distance = Math.round(this.elements.item[1].offsetWidth + 20);
                            this.elements.button = sgm.getElementsByClassName('level_selection_item_button');
                            for (var yb = 0; yb < this.elements.button.length; yb++) (function(yb) {
                                if (settings.device.desktop) {
                                    game.level.selection.elements.button[yb].onclick = function() {
                                        game.level.selection.choose(yb);
                                    }
                                    game.level.selection.elements.button[yb].onmouseover = function() {
                                        if (yb === game.level.selection.current && game.level.selection.current < game.level.selection.unlockedTo + 1) {
                                            if (audio.enabled) { audio.navigation.play(); }
                                            cursor.switch(1);
                                        }
                                    }
                                    game.level.selection.elements.button[yb].onmouseout = function() {
                                        cursor.switch(0);
                                    }
                                }
                            })(yb);
                            this.elements.arrowLeft.style.left = this.elements.arrowRight.style.right = display.margin + 'px';
                            if (settings.device.desktop) {
                                this.elements.arrowLeft.onclick = function() {
                                    game.level.selection.navigate('right');
                                }
                                this.elements.arrowRight.onclick = function() {
                                    game.level.selection.navigate('left');
                                }
                                this.elements.arrowLeft.onmouseover = this.elements.arrowRight.onmouseover = function() {
                                    cursor.switch(1);
                                    if (audio.enabled) { audio.navigation.play(); }
                                }
                                this.elements.arrowLeft.onmouseout = this.elements.arrowRight.onmouseout = function() {
                                    cursor.switch(0);
                                }
                            }
                        }
                    },
                    choose: function(index) {
                        if (game.level.selection.current === index && game.level.selection.unlockedTo + 1 > index) {
                            game.level.selection.chosen = index;
                            if (audio.enabled) { audio.navigation.play(); }
                            enemies.container = [];
                            enemies.shoot.container = [];
                            hero.shoot.container = [];
                        }
                    },
                    navigate: function(dir) {
                        if (dir === 'left') {
                            if (this.current < this.elements.item.length - 1) {
                                this.left -= this.distance;
                                this.current++;
                            }
                        } else if (dir === 'right') {
                            if (this.current > 0) {
                                this.left += this.distance;
                                this.current--;
                            }
                        }
                        if (audio.enabled) { audio.navigation.play(); }
                    },
                    controller: function() {
                        if (this.active) {
                            if (this.chosen !== null) {
                                this.elements.main.classList.remove('level_selection_visible');
                                hud.elements.wrap.classList.add('hud_visible');
                                game.level.current = this.chosen;
                                this.active = false;
                                this.chosen = null;
                                return;
                            }
                            if (!this.elements.main.classList.contains('level_selection_visible')) {
                                this.elements.main.classList.add('level_selection_visible');
                            }
                            if (!this.elements.item[this.current].classList.contains('level_selection_item_active')) {
                                for (var ya = 0; ya < this.elements.item.length; ya++) {
                                    this.elements.item[ya].classList.remove('level_selection_item_active');
                                    this.elements.item[ya].classList.remove('level_selection_item_fade_away');
                                    this.elements.item[ya].classList.remove('level_selection_item_fade');
                                    if (ya === this.current - 2 || ya === this.current + 2) {
                                        this.elements.item[ya].classList.add('level_selection_item_fade_away');
                                    } else if (ya === this.current - 1 || ya === this.current + 1) {
                                        this.elements.item[ya].classList.add('level_selection_item_fade');
                                    } else if (ya !== this.current) {
                                        this.elements.item[ya].classList.add('level_selection_item_fade_away');
                                    }
                                }
                                this.elements.item[this.current].classList.add('level_selection_item_active');
                            }
                            this.elements.wrap.style.left = this.left + 'px';
                        }
                    }
                }
            },
            wave: {
                current: 0,
                delay: {
                    time: 199,
                    tick: 0
                },
                counter: sgm.getElementsByClassName('titles_wave_counter_fill')[0],
                next: function() {
                    if (this.delay.tick > this.delay.time) {
                        difficulty.balance.now();
                        cursor.show(0);
                        this.delay.tick = 0;
                        hero.can.shoot = true;
                        hero.can.move = true;
                        enemies.sequence.tick = 0;
                        enemies.shoot.container = [];
                        enemies.shoot.tick = 0;
                        enemies.spawn();
                        enemies.dir = 0;
                        hero.die.happens = false;
                        hero.spinner.working = true;
                        meteors.container = [];
                        meteors.gift.container = [];
                        titles.toggle(titles.wave);
                    } else if (this.delay.tick === 0) {
                        this.current++;
                        this.delay.tick++;
                        hero.can.shoot = false;
                        if (!hero.die.happens) {
                            enemies.shoot.speed *= 1.025;
                            enemies.shoot.everyRange[0]--;
                            enemies.shoot.everyRange[1]--;
                            enemies.speed *= 1.01;
                            upgrade.coins++;
                            hud.update('coins');
                            meteors.chance *= .8;
                        }
                        upgrade.controller();
                        titles.wave.style.backgroundPositionY = ((this.current * 20) * -1) + 'px';
                        titles.toggle(titles.wave);
                    } else {
                        if (!upgrade.active) { this.delay.tick++; }
                    }
                    this.counter.style.width = (this.delay.tick / this.delay.time) * 100 + '%';
                    audio.music.game.playlist[audio.music.game.current].volume = .15;
                    if (!audio.music.game.playing && this.current === 1) {
                        if (audio.enabled) { audio.music.game.playlist[audio.music.game.current].play(); }
                    }
                }
            },
            points: {
                current: 0,
                last: 0,
                label: {
                    sprite: new Image(),
                    width: 34 / display.scale,
                    height: 16 / display.scale,
                    offset: 0,
                    lifetime: 49,
                    speed: 1 / display.scale,
                    container: [],
                    load: function() {
                        this.sprite.src = 'images/sprite-points.png';
                    },
                    element: function(posX, posY, offset) {
                        this.posX = posX - (game.points.label.width / 4);
                        this.posY = posY + (game.points.label.height);
                        this.offset = offset;
                        this.lifetime = game.points.label.lifetime;
                    },
                    spawn: function(posX, posY, value) {
                        switch (value) {
                            case 10: this.offset = 0; break;
                            case 20: this.offset = 1; break;
                            case 40: this.offset = 2; break;
                            case 60: this.offset = 3; break;
                            case 80: this.offset = 4; break;
                            case 120: this.offset = 5; break;
                            case 200: this.offset = 6; break;
                        }
                        this.container.push(new this.element(posX, posY, this.offset));
                    },
                    update: function() {
                        for (var xp = 0; xp < this.container.length; xp++) {
                            this.container[xp].posY -= this.speed * game.global.speed;
                            this.container[xp].lifetime -= 1 * game.global.speed;
                            if (this.container[xp].lifetime < 0) {
                                this.container.splice(xp, 1);
                            }
                        }
                    },
                    draw: function() {
                        for (var xr = 0; xr < this.container.length; xr++) {
                            context.drawImage(this.sprite, 0, (this.height * display.scale * this.container[xr].offset), this.width * display.scale, this.height * display.scale, Math.round(this.container[xr].posX), Math.round(this.container[xr].posY), this.width, this.height);
                        }
                    }
                }
            },
            lives: 3,
            paused: false,
            pause: function() {
                if (!game.paused && !titles.active) {
                    if (audio.enabled) { audio.pauseIn.play(); }
                    game.paused = true;
                    titles.toggle(titles.paused);
                    audio.music.game.playlist[audio.music.game.current].pause();
                } else if (game.paused) {
                    if (audio.enabled) { audio.pauseOut.play(); }
                    game.paused = false;
                    titles.toggle(titles.paused);
                    if (audio.enabled) { audio.music.game.playlist[audio.music.game.current].play(); }
                }
            },
            global: {
                speed: 1
            }
        },
        difficulty = {
            level: 0,
            stats: {
                kills: 0,
                enemiesKilled: 0,
                meteorsKilled: 0,
                shotsFired: 0,
                shotsMissed: 0,
                deaths: 0,
                deathsByEnemies: 0,
                deathsByEnemiesPosY: 0,
                deathsByMeteors: 0,
                giftsTaken: 0,
                giftsMissed: 0,
            },
            balance: {
                tick: 0,
                now: function() {
                    difficulty.stats.kills = difficulty.stats.enemiesKilled + difficulty.stats.meteorsKilled;
                    difficulty.stats.deaths = difficulty.stats.deathsByEnemies + difficulty.stats.deathsByEnemiesPosY + difficulty.stats.deathsByMeteors;
                    if (hero.die.happens && game.lives <= 3) {
                        hero.shoot.delay *= .95;
                        hero.shoot.speed *= 1.025;
                        if (difficulty.stats.deathsByEnemies > 0) {
                            enemies.shoot.speed *= .95;
                            enemies.shoot.everyRange[0] *= 1.1;
                            enemies.shoot.everyRange[1] *= 1.3;
                            difficulty.stats.deathsByEnemies = 0;
                        }
                        if (difficulty.stats.deathsByEnemiesPosY > 0) {
                            enemies.speed *= .9;
                            difficulty.stats.deathsByEnemiesPosY = 0;
                        }
                        if (difficulty.stats.deathsByMeteors > 0) {
                            meteors.chance *= 1.3;
                            difficulty.stats.deathsByMeteors = 0;
                        }
                    }
                    if (this.tick++ === 2) {
                        if (difficulty.stats.giftsTaken >= 2) {
                            meteors.gift.speed *= 1.2;
                            difficulty.stats.giftsTaken = 0;
                        } else if (difficulty.stats.giftsMissed >= 2) {
                            meteors.gift.speed *= .8;
                            difficulty.stats.giftsMissed = 0;
                        }
                    } else if (this.tick === 4) {
                        if (difficulty.stats.deaths === 0) {
                            enemies.shoot.speed *= 1.05;
                            enemies.shoot.everyRange[0] *= .9;
                            enemies.shoot.everyRange[1] *= .8;
                            enemies.speed *= 1.01;
                            meteors.chance *= .8;
                            difficulty.stats.deaths = 0;
                        }
                        if (difficulty.stats.deaths) {
                            hero.shoot.delay *= 1.05;
                            hero.shoot.speed *= .95;
                        }
                        if (difficulty.stats.meteorsKilled <= 4) {
                            meteors.hpM[0] *= .8;
                            meteors.hpM[1] *= .7;
                            meteors.hpM[2] *= .5;
                        }
                        if (difficulty.stats.giftsTaken + difficulty.stats.giftsMissed <= 2) {
                            meteors.gift.chance *= 1.2;
                        } else if (difficulty.stats.giftsTaken + difficulty.stats.giftsMissed >= 4) {
                            meteors.gift.chance *= .8;
                        }
                        this.tick = 0;
                    }
                }
            }
        },
        fps = {
            timeLast: 0,
            timeNow: 0,
            timeIndex: 0,
            timePeriod: 0,
            fpsAverageCount: 20,
            fpsCalculated: 0,
            element: sgm.getElementsByClassName('fps')[0],
            calculate: function() {
                if (this.timeIndex === 0) {
                    this.timeLast = performance.now();
                    this.timeIndex++;
                } else if (this.timeIndex < this.fpsAverageCount) {
                    this.timeNow = performance.now();
                    this.timePeriod = this.timePeriod + (this.timeNow - this.timeLast);
                    this.timeLast = this.timeNow;
                    this.timeIndex++;
                } else if (this.timeIndex === this.fpsAverageCount) {
                    this.timeNow = performance.now();
                    this.timePeriod = this.timePeriod + (this.timeNow - this.timeLast);
                    this.timeLast = this.timeNow;
                    this.fpsCalculated = (1000 / (this.timePeriod / this.fpsAverageCount)).toFixed(0);
                    this.timePeriod = 0;
                    this.timeIndex = 1;
                }
                this.element.innerText = this.fpsCalculated;
            }
        };


    // Background
    var background = {
            stars: {
                density: 0,
                tone: ['#252347', '#2e2c4f', '#393657'],
                container: [],
                particle: function() {
                    this.width = this.height = Math.round(Math.random() * 3) + 1;
                    this.posX = Math.random() * canvas.width;
                    this.posY = Math.random() * canvas.height;
                    this.speedX = ((Math.random() * 2) - 1) / 10;
                    this.speedY = ((Math.random() * 2) - 1) / 10;
                    this.tone = background.stars.tone[Math.round(Math.random() * 2)];
                },
                spawn: function() {
                    this.density = Math.round(((canvas.width * canvas.height) * .002) / (5 * display.scale));
                    for (var xa = 0; xa < this.density; xa++) {
                        this.container.push(new this.particle());
                    }
                },
                update: function() {
                    for (var xc = 0; xc < this.density; xc++) {
                        this.container[xc].posX += this.container[xc].speedX * game.global.speed;
                        this.container[xc].posY += this.container[xc].speedY * game.global.speed;
                        if (hero.speed > 0) {
                            
                            
                            
                            if (xc < this.density / 2) {
                                this.container[xc].posX += ((hero.speed * -2 * game.global.speed) * hero.dir) / 60;
                            } else {
                                this.container[xc].posX += ((hero.speed * -2 * game.global.speed) * hero.dir) / 20;
                            }
                        }
                        if (this.container[xc].posX < 0 || this.container[xc].posX > canvas.width) {
                            this.container[xc].speedX = this.container[xc].speedX *= -1;
                        } else if (this.container[xc].posY < 0 || this.container[xc].posY > canvas.height) {
                            this.container[xc].speedY = this.container[xc].speedY *= -1;
                        }
                    }
                },
                draw: function() {
                    for (var xb = 0; xb < this.density; xb++) {
                        context.fillStyle = this.container[xb].tone;
                        context.fillRect(Math.round(this.container[xb].posX), Math.round(this.container[xb].posY), this.container[xb].width, this.container[xb].height);
                    }
                }
            }
        };
    
    
    // Effects.
    var ffx = {
            slowdown: {
                tick: 0,
                last: 100,
                valueFrom: 0,
                valueTo: .15,
                drop: 0,
                steps: 15,
                now: function() {
                    if (this.tick === 0) {
                        this.valueFrom = game.global.speed;
                        this.drop = (this.valueFrom - this.valueTo) / this.steps;
                        game.global.speed -= this.drop;
                    } else {
                        if (this.tick < this.steps) {
                            game.global.speed -= this.drop;
                        } else if (this.tick > this.last - this.steps && this.tick < this.last) {
                            game.global.speed += this.drop;
                        } else if (this.tick > this.last) {
                            game.global.speed = this.valueFrom;
                            this.tick = 0;
                            return;
                        }
                    }
                    if (game.global.speed < 0) {
                        game.global.speed *= -1;
                    }
                    if (game.global.speed > 1) {
                        game.global.speed = 1;
                    }
                    this.tick++;
                }
            },
            aura: {
                image: new Image(),
                opacity: 0,
                opacityMax: .5,
                dir: 1,
                step: .25,
                load: function() {
                    this.image.src = 'images/aura-blue.png';
                },
                now: function() {
                    if (!hero.die.happens) {
                        if (this.opacity === 0) {
                            this.opacity = Math.round((this.opacity + (this.step * game.global.speed)) * 10) / 10;
                        }
                        this.dir = 1;
                    }
                },
                update: function() {
                    if (this.opacity !== 0) {
                        if (this.dir > 0) {
                            if (this.opacity < this.opacityMax) {
                                this.opacity = Math.round((this.opacity + (this.step * game.global.speed)) * 10) / 10;
                            } else {
                                this.dir = 0;
                            }
                        } else {
                            if (this.opacity > 0) {
                                this.opacity = Math.round((this.opacity - (this.step * game.global.speed)) * 10) / 10;
                            }
                        }
                    }
                },
                draw: function() {
                    context.globalAlpha = this.opacity;
                    context.drawImage(this.image, 0, 0, canvas.width, canvas.height);
                    context.globalAlpha = 1;
                }
            }
        };


    // Hero, enemies.
    var hero = {
            sprite: new Image(),
            aStep: 0,
            aSteps: 3,
            aCount: 0,
            aEvery: 8,
            width: 48 / display.scale,
            height: 32 / display.scale,
            posX: 0,
            posY: 0,
            speed: 0,
            speedMax: 4 / display.scale,
            acc: .5 / display.scale,
            move: false,
            dir: 0,
            can: {
                shoot: true,
                move: true
            },
            fire: {
                spawn: 1,
                lifetime: 29,
                boost: 1,
                tone: ['#2f2b75', '#4a4695', '#746fd4'],
                container: [],
                particle: function() {
                    this.width = this.height = Math.round((((Math.random() * 3) * 2) + 2) / display.scale);
                    this.posX = hero.posX + (hero.width / 2) - (this.width / 2);
                    this.posY = hero.posY + hero.height;
                    this.speedX = ((((Math.random() * 2) - 1) / 5) * hero.fire.boost) / display.scale;
                    this.speedY = ((Math.random() + .5) * hero.fire.boost) / display.scale;
                    this.lifetime = hero.fire.lifetime;
                    this.tone = hero.fire.tone[Math.round(Math.random() * 2)];
                    if (hero.move) {
                        this.speedY *= 4 / display.scale;
                    }
                },
                update: function() {
                    if (!hero.die.happens) {
                        for (var xi = 0; xi < this.spawn; xi++) {
                            this.container.push(new this.particle());
                        }
                    }
                    for (var xg = 0; xg < this.container.length; xg++) {
                        this.container[xg].posX += this.container[xg].speedX * game.global.speed;
                        this.container[xg].posY += this.container[xg].speedY * game.global.speed;
                        this.container[xg].lifetime -= 1 * game.global.speed;
                        if (this.container[xg].lifetime < 0) {
                            this.container.splice(xg, 1);
                        }
                    }
                },
                draw: function() {
                    for (var xh = 0; xh < this.container.length; xh++) {
                        context.fillStyle = this.container[xh].tone;
                        context.fillRect(Math.round(this.container[xh].posX), Math.round(this.container[xh].posY + 2), this.container[xh].width, this.container[xh].height - 4);
                        context.fillRect(Math.round(this.container[xh].posX + 2), Math.round(this.container[xh].posY), this.container[xh].width - 4, 2);
                        context.fillRect(Math.round(this.container[xh].posX + 2), Math.round(this.container[xh].posY + this.container[xh].height - 2), this.container[xh].width - 4, 2);
                    }
                }
            },
            shoot: {
                width: 4 / display.scale,
                height: 8 / display.scale,
                fireHeight: 80 / display.scale,
                endless: 0,
                speed: 12 / display.scale,
                delay: 40,
                timer: 10,
                side: 1,
                offset: 18 / display.scale,
                color: '#daea6b',
                container: [],
                bullet: function(type) {
                    if (type === 'center') {
                        this.posX = hero.posX + (hero.width / 2) - (hero.shoot.width / 2);
                        this.posY = hero.posY - 16;
                    } else if (type === 'spinner') {
                        this.posX = hero.spinner.posX + (hero.spinner.width / 2) - (hero.shoot.width / 2);
                        this.posY = hero.spinner.posY;
                    } else {
                        this.posX = hero.posX + (hero.width / 2) - (hero.shoot.width / 2) + (hero.shoot.offset * hero.shoot.side);
                        this.posY = hero.posY;
                    }
                    this.fireHeight = 0;
                    this.endless = false;
                },
                spawn: function() {
                    this.timer = 0;
                    this.container.push(new this.bullet());
                    this.side *= -1;
                    if (upgrade.type.value[0] === 1 || upgrade.type.value[0] === 2) {
                        this.container.push(new this.bullet());
                        this.side *= -1;
                    }
                    if (upgrade.type.value[0] === 2) {
                        this.container.push(new this.bullet('center'));
                    }
                    if (hero.spinner.enabled && hero.spinner.working) {
                        this.container.push(new this.bullet('spinner'));
                    }
                    if (audio.enabled) { audio.hero.shoot.play(); }
                },
                update: function() {
                    for (var xj = 0; xj < this.container.length; xj++) {
                        var bullet = this.container[xj];
                        bullet.posY -= this.speed * game.global.speed;
                        if (bullet.fireHeight < this.fireHeight) { bullet.fireHeight += 4 * game.global.speed; }
                        if (bullet.posY < 0) {
                            this.container.splice(xj, 1);
                            difficulty.stats.shotsMissed++;
                        }
                        if (enemies.container.length > 0 && bullet.posY < enemies.container[enemies.container.length - 1].posY + enemies.height && bullet.posY + this.height > enemies.container[0].posY) {
                            for (var xl = 0; xl < enemies.container.length; xl++) {
                                var enemy = enemies.container[xl];
                                if (bullet.posX + this.width > enemy.posX && bullet.posX - this.width < enemy.posX + enemies.width) {
                                    if (bullet.posY < enemy.posY + enemies.height && bullet.posY - this.height > enemy.posY) {
                                        if (audio.enabled) { audio.enemies.hit.play(); }
                                        if (settings.particles) {
                                            this.cloud.spawn(bullet.posX + (this.width / 2), bullet.posY);
                                        }
                                        if (!bullet.endless && hero.shoot.endless > 0 && Math.random() < hero.shoot.endless) {
                                            bullet.endless = true;
                                            enemies.hit(xl, enemy, enemy.posX, enemy.posY, true);
                                            difficulty.stats.enemiesKilled++;
                                        } else if (enemy.hp-- <= 0) {
                                            enemies.hit(xl, enemy, enemy.posX, enemy.posY);
                                            difficulty.stats.enemiesKilled++;
                                        }
                                        if (enemy.index !== 0) {
                                            enemy.face++;
                                        }
                                        if (!bullet.endless) {
                                            this.container.splice(xj, 1);
                                        }
                                    }
                                }
                            }
                        }
                        if (meteors.container.length > 0) {
                            for (var yk = 0; yk < meteors.container.length; yk++) {
                                var meteor = meteors.container[yk];
                                if (bullet.posY < meteor.posY + meteors.size[meteor.index] && bullet.posY > meteor.posY) {
                                    if (bullet.posX + this.width > meteor.posX && bullet.posX < meteor.posX + meteors.size[meteor.index]) {
                                        if (audio.enabled) { audio.enemies.hit.play(); }
                                        if (settings.particles) { this.cloud.spawn(bullet.posX + (this.width / 2), bullet.posY); }
                                        this.container.splice(xj, 1);
                                        meteors.hit(yk);
                                    }
                                }
                            }
                        }
                    }
                },
                draw: function() {
                    for (var xk = 0; xk < this.container.length; xk++) {
                        if (settings.motionBlur) {
                            var gradient = context.createLinearGradient(this.container[xk].posX, this.container[xk].posY, this.container[xk].posX, this.container[xk].posY + this.container[xk].fireHeight);
                            gradient.addColorStop(0, '#ff5f76');
                            gradient.addColorStop(1, 'transparent');
                            context.fillStyle = gradient;
                            context.fillRect(this.container[xk].posX, this.container[xk].posY + this.height, this.width, this.fireHeight);
                        }
                        context.fillStyle = this.color;
                        context.fillRect(this.container[xk].posX, this.container[xk].posY, this.width, this.height);
                    }
                },
                cloud: {
                    count: 49,
                    lifetime: 29,
                    boost: 1,
                    tone: ['#808080', '#e5e5e5', '#ffffff'],
                    container: [],
                    particle: function(posX, posY, tone) {
                        this.width = this.height = Math.round((((Math.random() * 4) * 2) + 2) / display.scale);
                        this.posX = posX;
                        this.posY = posY;
                        this.speedX = (((Math.random() * 4) - 2) * hero.shoot.cloud.boost) / display.scale;
                        this.speedY = (((Math.random() * 4) - 2) * hero.shoot.cloud.boost) / display.scale;
                        this.lifetime = Math.round((Math.random() * hero.shoot.cloud.lifetime));
                        this.tone = tone[Math.round(Math.random() * 2)];
                    },
                    spawn: function(posX, posY, tone) {
                        if (!tone) { tone = hero.shoot.cloud.tone; }
                        for (var xm = 0; xm < this.count; xm++) {
                            this.container.push(new this.particle(posX, posY, tone));
                        }
                    },
                    update: function() {
                        for (var xn = 0; xn < this.container.length; xn++) {
                            this.container[xn].posX += this.container[xn].speedX * game.global.speed;
                            this.container[xn].posY += this.container[xn].speedY * game.global.speed;
                            this.container[xn].lifetime -= 1 * game.global.speed;
                            if (this.container[xn].lifetime < 0) {
                                this.container.splice(xn, 1);
                            }
                        }
                    },
                    draw: function() {
                        for (var xo = 0; xo < this.container.length; xo++) {
                            context.fillStyle = this.container[xo].tone;
                            context.fillRect(Math.round(this.container[xo].posX), Math.round(this.container[xo].posY + 2), this.container[xo].width, this.container[xo].height - 4);
                            context.fillRect(Math.round(this.container[xo].posX + 2), Math.round(this.container[xo].posY), this.container[xo].width - 4, 2);
                            context.fillRect(Math.round(this.container[xo].posX + 2), Math.round(this.container[xo].posY + this.container[xo].height - 2), this.container[xo].width - 4, 2);
                        }
                    }
                }
            },
            spinner: {
                enabled: false,
                working: true,
                sprite: new Image(),
                aStep: 0,
                aSteps: 3,
                aCount: 0,
                aEvery: 8,
                offset: 96,
                offsetDamaged: 20,
                radius: 48,
                degree: 0,
                width: 20 / display.scale,
                height: 20 / display.scale,
                posX: 0,
                posY: 0,
                speed: 0.025,
                load: function() {
                    this.sprite.src = 'images/sprite-hero.png';
                    this.posX = Math.round((canvas.width / 2) - (this.width / 2) - this.radius);
                    this.posY = Math.round(canvas.height - display.margin - (this.height / 2) - (hero.height / 2));
                },
                animate: function() {
                    if (this.aCount++ > (this.aEvery - 1) / game.global.speed) {
                        this.aCount = 0;
                        if (this.aStep++ > this.aSteps - 1) {
                            this.aStep = 0;
                        }
                    }
                },
                update: function() {
                    this.animate();
                    this.posX = Math.round((hero.posX + hero.width / 2) - (this.width / 2) + Math.cos(this.degree) * this.radius);
                    this.posY = Math.round((hero.posY + hero.height / 2) - (this.width / 2) + Math.sin(this.degree) * this.radius);
                    if (this.working) {
                        this.degree += this.speed * game.global.speed + (hero.speed / 200 * game.global.speed);
                    } else {
                        this.degree -= (this.speed / 4) * game.global.speed;
                    }
                },
                draw: function() {
                    if (this.working) {
                        var offset = this.offset;
                    } else {
                        var offset = this.offset + this.offsetDamaged;
                    }
                    if (settings.motionBlur) {
                        context.globalAlpha = .15;
                        var motionX = this.posX,
                            motionY = this.posY,
                            motionD = this.degree;
                        for (var yo = 0; yo < 3; yo++) {
                            if (this.working) {
                                motionD -= this.speed * game.global.speed * 1.5;
                            } else {
                                motionD += (this.speed / 2) * game.global.speed * 1.5;
                            }
                            motionX = Math.round((hero.posX + hero.width / 2) - (this.width / 2) + Math.cos(motionD) * this.radius) + Math.round(hero.speed * hero.dir * -1);
                            motionY = Math.round((hero.posY + hero.height / 2) - (this.width / 2) + Math.sin(motionD) * this.radius);
                            context.drawImage(this.sprite, offset, (this.height * display.scale) * this.aStep, this.width * display.scale, this.height * display.scale, motionX, motionY, this.width, this.height);
                        }
                    }
                    context.globalAlpha = 1;
                    context.drawImage(this.sprite, offset, (this.height * display.scale) * this.aStep, this.width * display.scale, this.height * display.scale, this.posX, this.posY, this.width, this.height);
                }
            },
            aim: {
                enabled: false,
                width: 2,
                height: display.height,
                tone: '#ff5f76',
                posX: display.width / 2,
                posY: 0,
                update: function() {
                    this.posX = hero.posX + (hero.width / 2) - (hero.shoot.width / 2);
                    this.posY = hero.posY;
                },
                draw: function() {
                    var gradient = context.createLinearGradient(Math.round(this.posX), Math.round(this.posY - display.height), Math.round(this.posX), Math.round(this.posY));
                    gradient.addColorStop(0, this.tone);
                    gradient.addColorStop(1, 'transparent');
                    context.fillStyle = gradient;
                    context.globalAlpha = .5;
                    if (upgrade.type.value[0] === 0) {
                        context.fillRect(Math.round(this.posX + ((hero.shoot.offset * hero.shoot.side) + 1)), Math.round(this.posY - display.height), this.width, this.height);
                    } else if (upgrade.type.value[0] === 1) {
                        context.fillRect(Math.round(this.posX + ((hero.shoot.offset) + 1)), Math.round(this.posY - display.height), this.width, this.height);
                        context.fillRect(Math.round(this.posX + ((hero.shoot.offset * -1) + 1)), Math.round(this.posY - display.height), this.width, this.height);
                    } else if (upgrade.type.value[0] === 2) {
                        context.fillRect(Math.round(this.posX + ((hero.shoot.offset) + 1)), Math.round(this.posY - display.height), this.width, this.height);
                        context.fillRect(Math.round(this.posX + (hero.shoot.width / 2) - (this.width / 2)), Math.round(this.posY - display.height), this.width, this.height);
                        context.fillRect(Math.round(this.posX + ((hero.shoot.offset * -1) + 1)), Math.round(this.posY - display.height), this.width, this.height);
                    }
                    context.globalAlpha = 1;
                }
            },
            load: function() {
                this.sprite.src = 'images/sprite-hero.png';
                this.posX = Math.round((canvas.width / 2) - (this.width / 2));
                this.posY = Math.round(canvas.height - display.margin - this.height);
            },
            animate: function() {
                if (this.aCount++ > (this.aEvery - 1) / game.global.speed) {
                    this.aCount = 0;
                    if (this.aStep++ > this.aSteps - 1) {
                        this.aStep = 0;
                    }
                }
            },
            die: {
                happens: false,
                tone: ['#00dff2', '#696969', '#0f0f0f'],
                now: function() {
                    if (!hero.die.happens && game.wave.delay.tick === 0) {
                        if (audio.enabled) { audio.hero.death.play(); }
                        hero.die.happens = true;
                        hero.can.move = false;
                        hero.can.shoot = false;
                        hero.spinner.working = false;
                        if (game.lives-- <= 1) {
                            // console.log('game over');
                            titles.toggle(titles.wave);
                            meteors.container = [];
                            enemies.container = [];
                            enemies.count = 0;
                            game.level.current = -1;
                            game.wave.current = 1;
                            // game.level.selection.left = 0;
                            game.level.selection.left = Math.round((display.width / 2) - (game.level.selection.elements.item[1].offsetWidth / 2) - 10);
                            game.level.selection.current = 0;
                            game.level.selection.unlockedTo = -1;
                            game.level.selection.load('reload');
                            game.level.selection.active = true;
                            game.level.selection.controller();
                            game.lives = 3;
                            hud.update('lives');
                            return;
                        }
                        hud.update('lives');
                        upgrade.lost();
                        if (game.points.current >= 1000) {
                            game.points.current -= 1000;
                        } else {
                            game.points.current = 0;
                        }
                        hud.update('points');
                        game.wave.current--;
                    }
                }
            },
            update: function() {
                if (this.can.move && this.move) {
                    if (this.speed < this.speedMax) {
                        this.speed += this.acc;
                    }
                } else if (!this.can.move || !this.move) {
                    if (this.speed > 0) {
                        this.speed -= this.acc;
                    }
                }
                this.posX = Math.round(this.posX + ((this.speed * game.global.speed) * this.dir));
                if (this.posX < display.margin) {
                    this.speed = this.speed / 2;
                    this.posX = Math.round(display.margin);
                } else if (this.posX > canvas.width - display.margin - this.width) {
                    this.speed = this.speed / 2;
                    this.posX = Math.round(canvas.width - display.margin - this.width);
                }
                this.animate();
                if (settings.particles) { this.fire.update(); }
                this.shoot.timer += 1 * game.global.speed;
                if (pressed.space && this.shoot.timer > this.shoot.delay && this.can.shoot) {
                    this.shoot.spawn();
                    difficulty.stats.shotsFired++;
                }
                this.shoot.update();
            },
            draw: function() {
                if (settings.particles) { this.fire.draw(); }
                if (!hero.die.happens) {
                    var offset = 0;
                } else {
                    var offset = 48;
                }
                this.shoot.draw();
                if (settings.motionBlur && this.speed > 0) {
                    context.globalAlpha = .15;
                    context.drawImage(this.sprite, offset, (this.height * display.scale) * this.aStep, this.width * display.scale, this.height * display.scale, this.posX + ((this.speed * 1.50) * (this.dir * -1)), this.posY, this.width, this.height);
                    context.drawImage(this.sprite, offset, (this.height * display.scale) * this.aStep, this.width * display.scale, this.height * display.scale, this.posX + ((this.speed * .75) * (this.dir * -1)), this.posY, this.width, this.height);
                    context.drawImage(this.sprite, offset, (this.height * display.scale) * this.aStep, this.width * display.scale, this.height * display.scale, this.posX + ((this.speed * .50) * (this.dir * -1)), this.posY, this.width, this.height);
                    context.globalAlpha = 1;
                }
                context.globalAlpha = 1;
                context.drawImage(this.sprite, offset, (this.height * display.scale) * this.aStep, this.width * display.scale, this.height * display.scale, this.posX, this.posY, this.width, this.height);
            }
        },
        enemies = {
            sprite: new Image(),
            aStep: 0,
            aSteps: 1,
            aCount: 0,
            aEvery: 24,
            width: 48 / display.scale,
            height: 32 / display.scale,
            gap: 20 / display.scale,
            inRow: 9,
            rowNow: 0,
            colNow: 0,
            wrap: {
                width: 0,
            },
            speed: 1 / (display.scale * 2),
            dir: 0,
            path: [1, 2, 2, 1, 0, 0],
            step: 0,
            stepMax: 100,
            sequence: {
                tick: 0,
                every: 400,
                wait: 20,
            },
            count: 0,
            container: [],
            bug: {
                index: 0,
                count: [ [0 , 18, 36, 18, 0 , 0 , 18, 9 , 0 , 18, 0 ],
                         [0 , 18, 36, 18, 0 , 0 , 18, 9 , 0 , 18, 0 ],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ], ],
                offset: 0,
                face: 0,
                hp: 0
            },
            mob: {
                index: 1,
                count: [ [0 , 0 , 0 , 18, 36, 0 , 0 , 9 , 18, 18, 0 ],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 18, 36, 18, 0 , 0 , 18, 9 , 0 , 18, 0 ],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ], ],
                offset: 1,
                face: 0,
                hp: 1
            },
            rob: {
                index: 2,
                count: [ [0 , 0 , 0 , 0 , 0 , 18, 18, 18, 18, 18, 36],
                         [0 , 0 , 0 , 0 , 0 , 18, 18, 18, 18, 18, 36],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 0 , 0 , 0 , 0 , 18, 18, 18, 18, 18, 36],
                         [0 , 18, 36, 18, 0 , 0 , 18, 9 , 0 , 18, 0 ], ],
                offset: 2,
                face: 0,
                hp: 3
            },
            tow: {
                index: 3,
                count: [ [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 0 , 0 , 18, 36, 0 , 0 , 9 , 18, 18, 0 ],
                         [0 , 0 , 0 , 18, 36, 0 , 0 , 9 , 18, 18, 0 ],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ], ],
                offset: 3,
                face: 0,
                hp: 2
            },
            zag: {
                index: 4,
                count: [ [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 0 , 0 , 0 , 0 , 18, 18, 18, 18, 18, 36],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 0 , 0 , 18, 36, 0 , 0 , 9 , 18, 18, 0 ], ],
                offset: 4,
                face: 0,
                hp: 5
            },
            pah: {
                index: 5,
                count: [ [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 18, 36, 18, 0 , 0 , 18, 9 , 0 , 18, 0 ],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ], ],
                offset: 5,
                face: 0,
                hp: 2
            },
            lar: {
                index: 6,
                count: [ [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 0 , 0 , 18, 36, 0 , 0 , 9 , 18, 18, 0 ],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ], ],
                offset: 6,
                face: 0,
                hp: 2
            },
            dum: {
                index: 7,
                count: [ [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 , 0 ],
                         [0 , 0 , 0 , 0 , 0 , 18, 18, 18, 18, 18, 36], ],
                offset: 7,
                face: 0,
                hp: 5
            },
            table: [],
            posInOffset: 100 / display.scale,
            create: function(type) {
                this.posX = ((canvas.width - enemies.wrap.width) / 2) + ((enemies.width + enemies.gap) * enemies.colNow);
                this.posY = display.margin + ((enemies.height + enemies.gap) * enemies.rowNow) - enemies.posInOffset;
                this.posIn = this.posY + enemies.posInOffset;
                this.in = false;
                this.offset = type.offset;
                this.face = type.face;
                this.index = type.index;
                this.hp = type.hp;
            },
            spawn: function() {
                this.container = [];
                this.count = 0;
                this.rowNow = this.colNow = 0;
                this.wrap.width = ((this.width + this.gap) * this.inRow) - this.gap;
                for (var yc = 0; yc < this.table.length; yc++) {
                    this.count += this.table[yc].count[game.level.current][game.wave.current];
                    for (var yd = 0; yd < this.table[yc].count[game.level.current][game.wave.current]; yd++) {
                        this.container.push(new this.create(this.table[yc]));
                        if (this.colNow++ > this.inRow - 2) {
                            this.rowNow++;
                            this.colNow = 0;
                        }
                    }
                }
            },
            load: function() {
                this.sprite.src = 'images/sprite-enemies.png';
                this.table.push(this.bug, this.mob, this.rob, this.tow, this.zag, this.pah, this.lar, this.dum);
            },
            animate: function() {
                if (this.aCount++ > (this.aEvery - 1) / game.global.speed) {
                    this.aCount = 0;
                    if (this.aStep++ > this.aSteps - 1) {
                        this.aStep = 0;
                    }
                }
            },
            shoot: {
                sprite: new Image(),
                tick: 0,
                every: 0,
                everyRange: [29, 99],
                speed: 1 / display.scale,
                container: [],
                load: function() {
                    this.sprite.src = 'images/sprite-enemies-bullets.png';
                },
                bullet: function(index) {
                    this.offset = 0;
                    this.width = 4 / display.scale;
                    this.height = 20 / display.scale;
                    this.speed = 4 * enemies.shoot.speed;
                    switch (enemies.container[index].index) {
                        case 1:
                            this.offset = 4;
                            this.width = 12 / display.scale;
                            this.height = 20 / display.scale;
                            this.speed = 6 * enemies.shoot.speed;
                            break;
                        case 2:
                            this.offset = 16;
                            this.width = 16 / display.scale;
                            this.height = 16 / display.scale;
                            this.speed = 2 * enemies.shoot.speed;
                            break;
                        case 3:
                            this.offset = 32;
                            this.width = 12 / display.scale;
                            this.height = 20 / display.scale;
                            this.speed = 5 * enemies.shoot.speed;
                            break;
                        case 4:
                            this.offset = 44;
                            this.width = 12 / display.scale;
                            this.height = 20 / display.scale;
                            this.speed = 3 * enemies.shoot.speed;
                            break;
                        case 5:
                            this.offset = 56;
                            this.width = 4 / display.scale;
                            this.height = 20 / display.scale;
                            this.speed = 6 * enemies.shoot.speed;
                            break;
                        case 6:
                            this.offset = 60;
                            this.width = 12 / display.scale;
                            this.height = 20 / display.scale;
                            this.speed = 4 * enemies.shoot.speed;
                            break;
                        case 7:
                            this.offset = 72;
                            this.width = 16 / display.scale;
                            this.height = 20 / display.scale;
                            this.speed = 4 * enemies.shoot.speed;
                            break;
                    }
                    this.posX = Math.round(enemies.container[index].posX + (enemies.width / 2) - (this.width / 2));
                    this.posY = Math.round(enemies.container[index].posY + (enemies.height / 2));
                },
                draw: function() {
                    var bullet = null;
                    for (var xy = 0; xy < this.container.length; xy++) {
                        bullet = this.container[xy];
                        context.drawImage(this.sprite, bullet.offset, 0, bullet.width * display.scale, bullet.height * display.scale, bullet.posX, bullet.posY, bullet.width, bullet.height);
                    }
                },
                update: function() {
                    var bullet = null;
                    for (var xx = 0; xx < this.container.length; xx++) {
                        bullet = this.container[xx];
                        if (bullet.posY + bullet.height > hero.posY && bullet.posY < hero.posY + hero.height) {
                            if (bullet.posX + bullet.width > hero.posX && bullet.posX < hero.posX + hero.width) {
                                this.container.splice(xx, 1);
                                if (settings.effects) { hero.shoot.cloud.spawn(bullet.posX, bullet.posY, hero.die.tone); }
                                if (!hero.die.happens) {
                                    hero.die.now();
                                    difficulty.stats.deathsByEnemies++;
                                }
                            }
                        } else if (bullet.posY > canvas.height) {
                            this.container.splice(xx, 1);
                        }
                        if (hero.spinner.enabled) {
                            if (bullet.posY + bullet.height > hero.spinner.posY && bullet.posY < hero.spinner.posY + hero.spinner.height) {
                                if (bullet.posX + bullet.width > hero.spinner.posX && bullet.posX < hero.spinner.posX + hero.spinner.width) {
                                    this.container.splice(xx, 1);
                                    hero.shoot.cloud.spawn(bullet.posX, bullet.posY, hero.die.tone);
                                    if (!hero.die.happens && game.wave.delay.tick === 0) {
                                        hero.spinner.working = false;
                                    }
                                }
                            }
                        }
                        bullet.posY += bullet.speed * game.global.speed;
                    }
                    if (enemies.count > 0 && !hero.die.happens) {
                        if (this.every === 0) {
                            this.every = Math.round((Math.random() * (this.everyRange[1] - this.everyRange[0])) + this.everyRange[0]);
                        }
                        if (this.tick++ > this.every / game.global.speed) {
                            this.tick = 0;
                            var index = Math.floor(Math.random() * enemies.container.length);
                            this.container.push(new this.bullet(index));
                            this.every = 0;
                            if (audio.enabled) { audio.enemies.shoot.play(); }
                        }
                    }
                }
            },
            update: function() {
                this.animate();
                if (enemies.count <= 3 || hero.die.happens) {
                    var speedBoost = 3,
                        distance = this.stepMax / 3;
                } else {
                    var speedBoost = 1,
                        distance = this.stepMax;
                }
                if (upgrade.type.value[10] > 0 && this.sequence.tick++ > this.sequence.every) {
                    if (this.sequence.tick - this.sequence.every > this.sequence.wait) {
                        this.sequence.tick = 0;
                    }
                } else {
                    for (var xe = 0; xe < this.count; xe++) {
                        var enemy = this.container[xe];
                        if (!enemy.in && enemy.posY < enemy.posIn) {
                            enemy.posY += (this.speed * 2) * game.global.speed;
                        } else {
                            enemy.in = true;
                            switch (enemies.path[enemies.dir]) {
                                case 0: enemy.posX += this.speed * speedBoost * game.global.speed; break;
                                case 1: enemy.posY += this.speed * speedBoost * game.global.speed; break;
                                case 2: enemy.posX -= this.speed * speedBoost * game.global.speed; break;
                            }
                        }
                        if (enemy.posY > hero.posY - hero.height) {
                            if (!hero.die.happens && game.wave.delay.tick === 0) {
                                hero.die.now();
                                difficulty.stats.deathsByEnemiesPosY++;
                            }
                        }
                    }
                    if (enemies.step++ > distance) {
                        enemies.step = 0;
                        if (enemies.dir++ > enemies.path.length - 2) {
                            enemies.dir = 0;
                        }
                    }
                }
                this.shoot.update();
                this.shoot.draw();
            },
            draw: function() {
                for (var xf = 0; xf < this.count; xf++) {
                    context.drawImage(this.sprite, (this.width * display.scale * this.container[xf].offset), (this.height * display.scale * (this.aStep + 2 * this.container[xf].face)), this.width * display.scale, this.height * display.scale, Math.round(this.container[xf].posX), Math.round(this.container[xf].posY), this.width, this.height);
                }
            },
            hit: function(inArray, enemy, posX, posY, endless) {
                if (endless) {
                    if (ffx.slowdown.tick === 0) {
                        ffx.slowdown.now();
                    } else if (ffx.slowdown.tick > ffx.slowdown.steps && ffx.slowdown.tick < ffx.slowdown.last - ffx.slowdown.steps) {
                        ffx.slowdown.tick = ffx.slowdown.steps;
                    } else if (ffx.slowdown.tick > ffx.slowdown.last - ffx.slowdown.steps) {
                        ffx.slowdown.tick = (ffx.slowdown.tick - ffx.slowdown.last) + ffx.slowdown.steps;
                    }
                }
                this.container.splice(inArray, 1);
                this.count--;
                if (settings.effects) { ffx.aura.now(); }
                if (!hero.die.happens) {
                    switch (enemy.index) {
                        case 0: game.points.last = 10; break;
                        case 1: game.points.last = 20; break;
                        case 2: game.points.last = 80; break;

                        case 3: game.points.last = 40; break;
                        case 4: game.points.last = 120; break;
                        case 5: game.points.last = 60; break;
                        case 6: game.points.last = 80; break;
                        case 7: game.points.last = 200; break;
                    }
                    game.points.current += game.points.last;
                    if (settings.effects) { game.points.label.spawn(posX, posY, game.points.last); }
                    hud.update('points');
                }
            }
        },
        meteors = {
            sprite: new Image(),
            aStep: 0,
            aSteps: 4,
            aCount: 0,
            aEvery: 8,
            size: [96, 64, 32, 16],
            offsetM: [0, 96, 160, 192],
            speedM: [1, 2, 3, 4],
            chance: 1000,
            chanceFactor: [4, 16, 128, 256],
            hpM: [64, 32, 16, 4],
            container: [],
            gift: {
                sprite: new Image(),
                size: 28 / display.scale,
                speed: 3 / display.scale,
                chance: .15,
                container: [],
                package: function(type, x, y) {
                    this.posX = x;
                    this.posY = y;
                    this.index = type;
                },
                update: function() {
                    for (var yl = 0; yl < this.container.length; yl++) {
                        var package = this.container[yl];
                        package.posY += this.speed * game.global.speed;
                        if (package.posY > canvas.height) {
                            this.container.splice(yl, 1);
                            difficulty.stats.giftsMissed++;
                        } else if (package.posY + this.size > hero.posY && !hero.die.happens && game.wave.delay.tick === 0) {
                            if (package.posX + this.size > hero.posX && package.posX < hero.posX + hero.width) {
                                this.container.splice(yl, 1);
                                if (audio.enabled) { audio.hero.pick.play(); }
                                switch (package.index) {
                                    case 0:
                                        upgrade.coins++;
                                        hud.update('coins');
                                        break;
                                    case 2:
                                        game.lives++;
                                        hud.update('lives');
                                        break;
                                }
                                if (package.index !== 1) {
                                    game.points.last = 400;
                                } else {
                                    game.points.last = 2000;
                                }
                                game.points.current += game.points.last;
                                hud.update('points');
                                difficulty.stats.giftsTaken++;
                            }
                        }
                    }
                },
                draw: function() {
                    for (var ym = 0; ym < this.container.length; ym++) {
                        context.drawImage(this.sprite, 0, this.size * display.scale * this.container[ym].index, this.size * display.scale, this.size * display.scale, Math.round(this.container[ym].posX), Math.round(this.container[ym].posY), this.size, this.size);
                    }
                }
            },
            load: function() {
                this.sprite.src = 'images/sprite-meteors.png';
                this.gift.sprite.src = 'images/sprite-packages.png';
            },
            controller: function() {
                var chanceNow = Math.round(Math.random() * this.chance * 100);
                if (chanceNow < this.chanceFactor[3]) {
                    for (var yh = 0; yh < this.chanceFactor.length; yh++) {
                        if (chanceNow < this.chanceFactor[yh]) {
                            this.container.push(new this.spawn(yh));
                            break;
                        }
                    }
                }
            },
            spawn: function(type) {
                this.posX = Math.round(Math.random() * (canvas.width - (display.margin * 2))) - (meteors.size[type] / 2) + display.margin;
                this.posY = Math.round(meteors.size[type] * -4);
                this.offset = meteors.offsetM[type];
                this.index = type;
                this.hp = meteors.hpM[type];
                this.speedX = 0;
                this.speedY = meteors.speedM[type];
            },
            animate: function() {
                if (this.aCount++ > (this.aEvery - 1) / game.global.speed) {
                    this.aCount = 0;
                    if (this.aStep++ > this.aSteps - 1) {
                        this.aStep = 0;
                    }
                }
            },
            hit: function(indexM) {
                var meteor = this.container[indexM];
                meteor.hp--;
                if (meteor.hp <= 0 && !hero.die.happens) {
                    var thisChance = (Math.random() * this.gift.chance) + (meteor.index / 100);
                    if (thisChance > this.gift.chance && !hero.die.happens && game.wave.delay.tick === 0) {
                        thisChance = Math.round(Math.random() * 2);
                        this.gift.container.push(new this.gift.package(thisChance, meteor.posX + (this.size[meteor.index] / 2) - (this.gift.size / 2), meteor.posY + (this.size[meteor.index] / 2) - (this.gift.size / 2)));
                    }
                }
                if (meteor.hp <= 0 && meteor.index >= 3) {
                    meteors.container.splice(indexM, 1);
                    if (settings.effects) { ffx.aura.now(); }
                    difficulty.stats.meteorsKilled++;
                } else if (meteor.hp <= 0) {
                    meteor.index++;
                    meteor.posX += meteors.size[meteor.index - 1] / 4;
                    meteor.posY += meteors.size[meteor.index - 1] / 4;
                    meteor.offset = meteors.offsetM[meteor.index];
                    meteor.hp = meteors.hpM[meteor.index];
                    meteor.speedX = ((Math.random() * 2) - 1) * meteors.speedM[meteor.index];
                    meteor.speedY = ((Math.random() * 2) - 1) * meteors.speedM[meteor.index];
                }
            },
            update: function() {
                this.animate();
                for (var yj = 0; yj < this.container.length; yj++) {
                    var meteor = this.container[yj];
                    meteor.posX += meteor.speedX * game.global.speed;
                    meteor.posY += meteor.speedY * game.global.speed;
                    if (meteor.posY + this.size[meteor.index] > hero.posY && meteor.posY < hero.posY + hero.height) {
                        if (meteor.posX + this.size[meteor.index] > hero.posX && meteor.posX < hero.posX + hero.width) {
                            hero.shoot.cloud.spawn(meteor.posX, meteor.posY, hero.die.tone);
                            if (!hero.die.happens && game.wave.delay.tick === 0) {
                                this.hit(yj);
                                difficulty.stats.deathsByMeteors++;
                                hero.die.now();
                            }
                        }
                    } else if (meteor.posY > canvas.height) {
                        this.container.splice(yj, 1);
                    }
                    if (hero.spinner.enabled) {
                        if (meteor.posY + this.size[meteor.index] > hero.spinner.posY && meteor.posY < hero.spinner.posY + hero.spinner.height) {
                            if (meteor.posX + this.size[meteor.index] > hero.spinner.posX && meteor.posX < hero.spinner.posX + hero.spinner.width) {
                                hero.shoot.cloud.spawn(meteor.posX, meteor.posY, hero.die.tone);
                                if (hero.spinner.working && !hero.die.happens && game.wave.delay.tick === 0) {
                                    hero.spinner.working = false;
                                    this.hit(yj);
                                }
                            }
                        }
                    }
                }
                this.gift.update();
                this.gift.draw();
            },
            draw: function() {
                for (var yi = 0; yi < this.container.length; yi++) {
                    context.drawImage(this.sprite, this.offsetM[this.container[yi].index], this.size[this.container[yi].index] * display.scale * this.aStep, this.size[this.container[yi].index] * display.scale, this.size[this.container[yi].index] * display.scale, Math.round(this.container[yi].posX), Math.round(this.container[yi].posY), this.size[this.container[yi].index], this.size[this.container[yi].index]);
                }
            }
        };


    // Game controls.
    var pressed = {
            space: false,
            left: false,
            right: false
        };

    function inputController() {
        if (settings.device.mobile) {
            sgm.addEventListener('touchstart', touchStart, false);
            sgm.addEventListener('touchmove', touchMove, false);
            sgm.addEventListener('touchend', touchEnd, false);
            function touchStart(touch) {
                touch.preventDefault();
                switch (touch.target) {
                    case game.level.selection.elements.button[game.level.selection.current]:
                        game.level.selection.choose(game.level.selection.current);
                        if (audio.enabled) { audio.navigation.play(); }
                        break;
                    case hud.elements.shootT:
                        pressed.space = true;
                        break;
                    case upgrade.button:
                        upgrade.toggle();
                        break;
                    case upgrade.overlay:
                        upgrade.toggle();
                        break;
                    case upgrade.close:
                        upgrade.toggle();
                        break;
                }
                if (game.wave.delay.tick !== 0) {
                    for (var yf = 0; yf < upgrade.item.length; yf++) {
                        if (touch.target === upgrade.item[yf]) {
                            upgrade.upChosen(touch.target);
                            break;
                        }
                    }
                }
                if (touch.target === hud.elements.moveL || touch.target === hud.elements.moveR) {
                    if (touch.changedTouches[0].pageX < hud.elements.move.offsetLeft + (hud.elements.move.offsetWidth / 2)) {
                        pressed.left = true;
                        hero.move = true;
                        hero.dir = -1;
                    } else {
                        pressed.right = true;
                        hero.move = true;
                        hero.dir = 1;
                    }
                }
            }
            function touchMove(touch) {
                touch.preventDefault();
                for (var ye = 0; ye < touch.changedTouches.length; ye++) {
                    if (touch.changedTouches[ye].target === hud.elements.moveL || touch.changedTouches[ye].target === hud.elements.moveR) {
                        if (touch.changedTouches[ye].pageX < hud.elements.move.offsetLeft + (hud.elements.move.offsetWidth / 2)) {
                            pressed.left = true;
                            hero.move = true;
                            hero.dir = -1;
                        } else {
                            pressed.right = true;
                            hero.move = true;
                            hero.dir = 1;
                        }
                    }
                }
            }
            function touchEnd(touch) {
                touch.preventDefault();
                switch (touch.target) {
                    case hud.elements.shootT:
                        pressed.space = false;
                        break;
                }
                if (touch.target === hud.elements.moveL || touch.target === hud.elements.moveR) {
                    pressed.left = false;
                    pressed.right = false;
                    hero.move = false;
                }
            }
        } else {
            window.onkeydown = function(key) {
                // console.log(key.keyCode);
                cursor.show(0);
                switch (key.keyCode) {
                    case 13:
                        if (game.wave.delay.tick !== 0 && !upgrade.active && !game.level.selection.active && !game.menu.visible) {
                            upgrade.toggle();
                        } else if (game.level.selection.active) {
                            game.level.selection.choose(game.level.selection.current);
                        } else if (game.menu.visible) {
                            game.menu.choose(game.menu.current);
                        } break;
                    case 27:
                        if (upgrade.active) {
                            upgrade.toggle();
                        } break;
                    case 32:
                        if (!game.level.selection.active && !game.menu.visible) {
                            pressed.space = true;
                        } else if (game.level.selection.active) {
                            game.level.selection.choose(game.level.selection.current);
                        } else if (game.menu.visible) {
                            game.menu.choose(game.menu.current);
                        } break;
                    case 37:
                        if (!game.level.selection.active && !game.menu.visible) {
                            pressed.left = true;
                            hero.move = true;
                            hero.dir = -1;
                        } else if (game.level.selection.active) {
                            game.level.selection.navigate('right');
                        } else if (game.menu.visible) {
                            game.menu.choose(game.menu.current);
                        } break;
                    case 38:
                        if (game.menu.visible && game.menu.current > 0) {
                            game.menu.current--;
                            game.menu.navigate();
                        } else {
                            pressed.space = true;
                        }
                        break;
                    case 39:
                        if (!game.level.selection.active && !game.menu.visible) {
                            pressed.right = true;
                            hero.move = true;
                            hero.dir = 1;
                        } else if (game.level.selection.active) {
                            game.level.selection.navigate('left');
                        } else if (game.menu.visible) {
                            game.menu.choose(game.menu.current);
                        } break;
                    case 40:
                        if (game.menu.visible && game.menu.current < 2) {
                            game.menu.current++;
                            game.menu.navigate();
                        }
                        break;
                    case 80:
                        game.pause();
                        break;
                }
            }

            window.onkeyup = function(key) {
                switch (key.keyCode) {
                    case 32: pressed.space = false; break;
                    case 37: if (!pressed.right) { hero.move = false; } pressed.left = false; break;
                    case 38: pressed.space = false; break;
                    case 39: if (!pressed.left) { hero.move = false; } pressed.right = false; break;
                }
            }
        }
    }


    // Load and configure everything!
    function load() {
        display.setSize();
        display.setMargin();
        audio.load();
        game.menu.load();
        settings.device.load();
        if (settings.device.desktop) { cursor.load(); }
        hud.build();
        inputController();
        if (settings.particles) { background.stars.spawn(); }
        enemies.load();
        enemies.shoot.load();
        hero.load();
        hero.spinner.load();
        meteors.load();
        ffx.aura.load();
        game.points.label.load();
        upgrade.load();
        game.level.selection.load();
        settings.loaded('JS');
    }


    // Main loop.
    function live() {
        fps.calculate();
        if (settings.particles && game.level.current < 0) {
            context.clearRect(0, 0, canvas.width, canvas.height);
            background.stars.update();
            background.stars.draw();
        }
        if (!game.paused && game.level.current > -1) {
            context.clearRect(0, 0, canvas.width, canvas.height);
            if (settings.particles) {
                background.stars.update();
                background.stars.draw();
            }
            if (hero.aim.enabled) {
                hero.aim.update();
                hero.aim.draw();
            }
            if (game.wave.delay.tick === 0 && enemies.count > 0) {
                meteors.controller();
            }
            meteors.update();
            meteors.draw();
            enemies.update();
            enemies.draw();
            hero.update();
            hero.draw();
            hero.shoot.cloud.update();
            hero.shoot.cloud.draw();
            if (hero.spinner.enabled) {
                hero.spinner.update();
                hero.spinner.draw();
            }
            game.points.label.update();
            game.points.label.draw();
            ffx.aura.update();
            ffx.aura.draw();
            if (upgrade.active) {
                upgrade.controller();
            }
            if (ffx.slowdown.tick !== 0) {
                ffx.slowdown.now();
            }
            if (hero.die.happens) {
                game.wave.next();
            } else if (enemies.count < 1) {
                if (game.wave.current < 11) {
                    game.wave.next();
                } else if (game.wave.current > 1) {
                    game.level.selection.load('reload');
                    game.level.selection.active = true;
                    game.level.selection.controller();
                }
            }
        } else if (game.level.current < 0 && !game.menu.visible) {
            if (!game.level.selection.active) { game.level.selection.active = true; }
            game.level.selection.controller();
        }
        requestAnimationFrame(live);
    }

    
    // Live! Start the loop.
    load();
    requestAnimationFrame(live);

}

main();