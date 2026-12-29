export default {

    // negatives: Before Common Era (Before Christ)
    // positives: Common Era (Anno Domini)
    year: -100000,
    state: 'playing',
    speed: 1,

    init: function () {

    },

    update: function () {
        if (this.state != 'playing') return;

        this.changeYear(this.speed);
    },

    draw: function () {
        const value_el = whatif.wrap.querySelector('.timeline--value');
        if (value_el.innerText != this.year) value_el.innerText = this.year;

        const suffix_el = whatif.wrap.querySelector('.timeline--suffix');
        const suffix = (this.year < 0) ? 'BC' : 'AD';
        if (suffix_el.innerText != suffix) suffix_el.innerText = suffix;
    },

    play: function () {
        this.state = 'playing';
    },
    
    pause: function () {
        this.state = 'paused';
    },

    toggle: function () {
        if (this.state == 'playing') {
            this.pause();
        } else {
            this.play();
        }
    },

    changeSpeed: function (speed) {
        this.speed = speed;
    },

    changeYear: function (years_diff) {
        this.year += years_diff;
        this.draw();
        whatif.species.update(years_diff);
    }
}