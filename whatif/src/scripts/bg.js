import Matter from 'matter-js';
const { Engine, Render, World, Bodies, Body, Events, Mouse, MouseConstraint } = Matter;

export default {
    initialized: false,
    holder: null,
    engine: null,
    render: null,
    canvas: null,
    ctx: null,
    container: [],

    radius: 50,
    speed: 1,
    collision_force: 0.01,

    init: function () {
        this.holder = whatif.wrap.querySelector('.bg');
        if (!this.holder) {
            setTimeout(() => {
                this.init();
            }, 100);
            
            return;
        }
        
        // Create canvas
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');

        this.holder.appendChild(this.canvas);

        // Initialize Matter.js
        this.engine = Engine.create();
        this.render = Render.create({
            canvas: this.canvas,
            engine: this.engine,
            options: {
                width: window.innerWidth,
                height: window.innerHeight,
                wireframes: false
            }
        });

        // Disable default gravity
        this.engine.world.gravity.x = 0;
        this.engine.world.gravity.y = 0;

        // Create circles for each species
        this.container = whatif.species.species.map(item => {
            const population = item.population.now || 1;
            const size = Math.sqrt(population);
            const radius = (size * this.radius / 2500) + (this.radius / 4);

            const x = Math.round(Math.random() * (window.innerWidth - (this.radius * 6)) + (this.radius * 3));
            const y = Math.round(Math.random() * (window.innerHeight - (this.radius * 6)) + (this.radius * 3));

            const opacity = whatif.species.getOpacity(item.name);

            return Bodies.circle(x, y, radius, {
                density: 0.5,
                friction: 0.01,
                frictionAir: 0.001,
                restitution: 0.5,
                render: {
                    fillStyle: `rgba(40, 56, 60, ${opacity})`
                },
                label: item.name
            });
        });

        // Add circles to world
        World.add(this.engine.world, this.container);

        // Detect collisions and apply velocity
        Events.on(this.engine, 'collisionStart', e => {
            const pairs = e.pairs;
            pairs.forEach(pair => {
                const { bodyA, bodyB } = pair;

                // Calculate direction vector from bodyA to bodyB
                const dx = bodyB.position.x - bodyA.position.x;
                const dy = bodyB.position.y - bodyA.position.y;
                const distance = Math.sqrt(dx * dx + dy * dy) || 1;
                const pushVelocity = this.collision_force;

                // Apply opposite velocities to both bodies
                Body.setVelocity(bodyA, { x: -(dx / distance) * pushVelocity, y: -(dy / distance) * pushVelocity });
                Body.setVelocity(bodyB, { x:  (dx / distance) * pushVelocity, y:  (dy / distance) * pushVelocity });
            });
        });

        // Add mouse control for dragging
        const mouse = Mouse.create(this.render.canvas);
        const mouseConstraint = MouseConstraint.create(this.engine, {
            mouse: mouse,
            constraint: {
                stiffness: 1,
                render: {
                    visible: false
                }
            }
        });
        
        World.add(this.engine.world, mouseConstraint);

        // Keep mouse in sync with rendering
        this.render.mouse = mouse;

        // Handle resize
        window.addEventListener('resize', () => {
            this.render.canvas.width   = window.innerWidth;
            this.render.canvas.height  = window.innerHeight;
            this.render.options.width  = window.innerWidth;
            this.render.options.height = window.innerHeight;
            Render.setPixelRatio(this.render, 'auto');
        });

        // Start update loop
        this.initialized = true;
        this.update();
    },

    update: function () {
        if (!this.initialized) return;

        const center_x = window.innerWidth / 2;
        const center_y = window.innerHeight / 2;

        for (const circle of this.container) {
            const item = whatif.species.getItemByName(circle.label);
            if (item.population.now <= 0) continue;

            // Apply central gravity
            const dx = center_x - circle.position.x;
            const dy = center_y - circle.position.y;
            const distance = Math.sqrt(dx * dx + dy * dy) || 1;
            
            if (distance > this.radius / 4) {
                const move_x = (dx / distance * this.speed);
                const move_y = (dy / distance * this.speed);
                /*
                Matter.Body.setPosition(circle, {
                    x: circle.position.x + move_x,
                    y: circle.position.y + move_y
                });
                */

                // const pushVelocity = this.collision_force;

                // Apply opposite velocities to both bodies
                Matter.Body.setVelocity(circle, {
                    x: move_x,
                    y: move_y
                });
            }

            // Update radius
            const population = item.population.now || 1;
            const size = Math.sqrt(population);
            const radius = (size * this.radius / 2500) + (this.radius / 4);
            if (population <= 1) console.log(population, size, radius);

            const radius_before = circle.circleRadius;
            const scale = radius / radius_before;
            Body.scale(circle, scale, scale);

            // Update opacity
            const opacity = whatif.species.getOpacity(item.name);
            circle.render.fillStyle = `rgba(40, 56, 60, ${opacity})`;
        }

        Matter.Engine.update(this.engine, 1000 / whatif.settings.fps);
        this.draw();
    },
    
    draw: function () {
        Matter.Render.world(this.render);

        // 
        const font_size = 14;
        this.ctx.font      = `${font_size}px "Cousine", monospace`;
        this.ctx.fillStyle = '#ffffff';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        
        this.container.forEach(circle => {
            const { x, y } = circle.position;
            const name     = circle.label;

            const item = whatif.species.getItemByName(circle.label);
            const population = whatif.utils.beautifyNumber(item.population.now);

            this.ctx.fillText(name, x, y - (font_size * 1.5));
            this.ctx.fillText(population, x, y - (font_size * 0.5));
            
            if (item.analytics.change !== false) {
                const change_value = item.analytics.change || 0;
                const change_text = (change_value > 0) ? `+${change_value.toFixed(1)}%` : `${change_value.toFixed(1)}%`;
                this.ctx.fillText(change_text, x, y + (font_size * 0.5));
            }
            
            if (item.analytics.change_initial !== false) {
                const change_initial_value = item.analytics.change_initial || 0;
                const change_initial_text = (change_initial_value > 0) ? `+${change_initial_value.toFixed(1)}%` : `${change_initial_value.toFixed(1)}%`;
                this.ctx.fillText(change_initial_text, x, y + (font_size * 1.5));
            }
        });
    }
}