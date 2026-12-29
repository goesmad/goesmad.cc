import whatif from "./main";

export default {
    species: [
        {
            name: 'Human', name_latin: 'Homo sapiens',
            strength: 6, agility: 4, size: 70, hostility: 8, intelligence: 9,
            diet: 'all', // lifespan: 0,
            population: {
                now: false, initial: 1000000, extinct_by_year: false,
                benchmarks: { year_2000: 6000000000, extinct_by_year: false }
            },
            reproduction: { every_years: 1, year_tick: 0, litter: 1 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
        {
            name: 'Gray Wolf', name_latin: 'Canis lupus',
            strength: 7, agility: 6, size: 40, hostility: 6, intelligence: 5,
            diet: 'meat', // lifespan: 0,
            population: {
                now: false, initial: 5000000, extinct_by_year: false,
                benchmarks: { year_2000: 300000, extinct_by_year: false }
            },
            reproduction: { every_years: 1, year_tick: 0, litter: 5 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
        {
            name: 'Red Fox', name_latin: 'Vulpes vulpes',
            strength: 3, agility: 6, size: 7, hostility: 4, intelligence: 4,
            diet: 'all', // lifespan: 0,
            population: {
                now: false, initial: 10000000, extinct_by_year: false,
                benchmarks: { year_2000: 10000000, extinct_by_year: false }
            },
            reproduction: { every_years: 1, year_tick: 0, litter: 6 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
        {
            name: 'Bald Eagle', name_latin: 'Haliaeetus leucocephalus',
            strength: 4, agility: 7, size: 6, hostility: 5, intelligence: 4,
            diet: 'meat', // lifespan: 0,
            population: {
                now: false, initial: 5000000, extinct_by_year: false,
                benchmarks: { year_2000: 100000, extinct_by_year: false }
            },
            reproduction: { every_years: 1, year_tick: 0, litter: 2 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
        {
            name: 'Wild Boar', name_latin: 'Sus scrofa',
            strength: 5, agility: 5, size: 100, hostility: 6, intelligence: 3,
            diet: 'all', // lifespan: 0,
            population: {
                now: false, initial: 8000000, extinct_by_year: false,
                benchmarks: { year_2000: 10000000, extinct_by_year: false }
            },
            reproduction: { every_years: 1, year_tick: 0, litter: 6 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
        {
            name: 'Aurochs', name_latin: 'Bos primigenius',
            strength: 7, agility: 4, size: 1000, hostility: 5, intelligence: 2,
            diet: 'plants', // lifespan: 0,
            population: {
                now: false, initial: 2000000, extinct_by_year: false,
                benchmarks: { year_2000: 0, extinct_by_year: 1627 }
            },
            reproduction: { every_years: 1, year_tick: 0, litter: 1 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
        {
            name: 'African Elephant', name_latin: 'Loxodonta africana',
            strength: 9, agility: 4, size: 4000, hostility: 4, intelligence: 5,
            diet: 'plants', // lifespan: 0,
            population: {
                now: false, initial: 1000000, extinct_by_year: false,
                benchmarks: { year_2000: 500000, extinct_by_year: false }
            },
            reproduction: { every_years: 4, year_tick: 0, litter: 1 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
        {
            name: 'Wild Horse', name_latin: 'Equus ferus',
            strength: 6, agility: 7, size: 400, hostility: 3, intelligence: 3,
            diet: 'plants', // lifespan: 0,
            population: {
                now: false, initial: 3000000, extinct_by_year: false,
                benchmarks: { year_2000: 50000, extinct_by_year: false }
            },
            reproduction: { every_years: 1, year_tick: 0, litter: 1 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
        {
            name: 'Black Rat', name_latin: 'Rattus rattus',
            strength: 2, agility: 5, size: 0.2, hostility: 3, intelligence: 4,
            diet: 'all', // lifespan: 0,
            population: {
                now: false, initial: 50000000, extinct_by_year: false,
                benchmarks: { year_2000: 1000000000, extinct_by_year: false }
            },
            reproduction: { every_years: 0.2, year_tick: 0, litter: 8 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
        {
            name: 'Woolly Mammoth', name_latin: 'Mammuthus primigenius',
            strength: 8, agility: 4, size: 6000, hostility: 4, intelligence: 3,
            diet: 'plants', // lifespan: 0,
            population: {
                now: false, initial: 1000000, extinct_by_year: false, benchmark
                : { year_2000: 0, extinct_by_year: -2000 }
            },
            reproduction: { every_years: 4, year_tick: 0, litter: 1 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
        {
            name: 'Saber-toothed Cat', name_latin: 'Smilodon fatalis',
            strength: 8, agility: 5, size: 300, hostility: 8, intelligence: 4,
            diet: 'meat', // lifespan: 0,
            population: {
                now: false, initial: 500000, extinct_by_year: false, benchmark
                : { year_2000: 0, extinct_by_year: -8000 }
            },
            reproduction: { every_years: 1, year_tick: 0, litter: 3 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
        {
            name: 'Dodo', name_latin: 'Raphus cucullatus',
            strength: 3, agility: 2, size: 20, hostility: 2, intelligence: 2,
            diet: 'plants', // lifespan: 0,
            population: {
                now: false, initial: 100000, extinct_by_year: false,
                benchmarks: { year_2000: 0, extinct_by_year: 1650 }
            },
            reproduction: { every_years: 1, year_tick: 0, litter: 1 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
        {
            name: 'Passenger Pigeon', name_latin: 'Ectopistes migratorius',
            strength: 2, agility: 7, size: 0.4, hostility: 2, intelligence: 2,
            diet: 'plants', // lifespan: 0,
            population: {
                now: false, initial: 50000000, extinct_by_year: false,
                benchmarks: { year_2000: 0, extinct_by_year: 1914 }
            },
            reproduction: { every_years: 1, year_tick: 0, litter: 1 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
        {
            name: 'African Lion', name_latin: 'Panthera leo',
            strength: 8, agility: 6, size: 190, hostility: 7, intelligence: 5,
            diet: 'meat', // lifespan: 0,
            population: {
                now: false, initial: 1000000, extinct_by_year: false,
                benchmarks: { year_2000: 20000, extinct_by_year: false }
            },
            reproduction: { every_years: 2, year_tick: 0, litter: 3 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
        {
            name: 'Mountain Gorilla', name_latin: 'Gorilla beringei beringei',
            strength: 7, agility: 3, size: 180, hostility: 4, intelligence: 6,
            diet: 'plants', // lifespan: 0,
            population: {
                now: false, initial: 50000, extinct_by_year: false,
                benchmarks: { year_2000: 600, extinct_by_year: false }
            },
            reproduction: { every_years: 5, year_tick: 0, litter: 1 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
        {
            name: 'Thylacine', name_latin: 'Thylacinus cynocephalus',
            strength: 5, agility: 5, size: 30, hostility: 5, intelligence: 4,
            diet: 'meat', // lifespan: 0,
            population: {
                now: false, initial: 100000, extinct_by_year: false,
                benchmarks: { year_2000: 0, extinct_by_year: 1936 }
            },
            reproduction: { every_years: 1, year_tick: 0, litter: 3 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
        {
            name: 'Great Auk', name_latin: 'Pinguinus impennis',
            strength: 3, agility: 4, size: 5, hostility: 3, intelligence: 2,
            diet: 'meat', // lifespan: 0,
            population: {
                now: false, initial: 1000000, extinct_by_year: false,
                benchmarks: { year_2000: 0, extinct_by_year: 1844 }
            },
            reproduction: { every_years: 1, year_tick: 0, litter: 1 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
        {
            name: 'Dire Wolf', name_latin: 'Aenocyon dirus',
            strength: 8, agility: 5, size: 70, hostility: 7, intelligence: 4,
            diet: 'meat', // lifespan: 0,
            population: {
                now: false, initial: 500000, extinct_by_year: false, benchmark
                : { year_2000: 0, extinct_by_year: -8000 }
            },
            reproduction: { every_years: 1, year_tick: 0, litter: 5 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
        {
            name: 'Brown Bear', name_latin: 'Ursus arctos',
            strength: 7, agility: 5, size: 300, hostility: 6, intelligence: 5,
            diet: 'all', // lifespan: 0,
            population: {
                now: false, initial: 1000000, extinct_by_year: false,
                benchmarks: { year_2000: 200000, extinct_by_year: false }
            },
            reproduction: { every_years: 2, year_tick: 0, litter: 2 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
        {
            name: 'White Rhinoceros', name_latin: 'Ceratotherium simum',
            strength: 8, agility: 4, size: 2300, hostility: 5, intelligence: 3,
            diet: 'plants', // lifespan: 0,
            population: {
                now: false, initial: 500000, extinct_by_year: false,
                benchmarks: { year_2000: 10000, extinct_by_year: false }
            },
            reproduction: { every_years: 2, year_tick: 0, litter: 1 },
            stats: { kills: 0, dies: 0, ratio: 0, births: 0 },
            analytics: {
                population: { before: false, change: false, change_initial: 0 }
            }
        },
    ],

    change_tick: 0,
    analytics_every: 16,

    init: function () {
        this.species.forEach(item => {
            item.population.now = item.population.initial;
            item.analytics.population.before = item.population.now;
        });

        if (whatif.debug) console.log(this.species);
    },

    update: function (years_diff) {
        // const log = [];
        // const analytics = [];

        const living_species = this.species.filter(item => item.population.now > 0);

        // Number of possible encounters per year
        for (let i = 0; i < 365; i++) {

            for (const predator of living_species) {
                if (predator.population.now <= 0) continue;
                if (predator.diet == 'plants') continue;

                const predators_count = predator.population.now;
                const loops = Math.round(Math.random() * (predators_count / 1000000)) + 1;
                // if (whatif.debug) console.log(`[app] loops: ${loops}`);
                for (let j = 0; j < loops; j++) {
                    
                    // Omnivores have smaller chance of attacking other species as they can eat plants too
                    if (predator.diet == 'all') {
                        const hunting_chance = Math.round(Math.random() * 100);
                        if (hunting_chance < 85) continue;
                    }

                    // Aging
                    // const aging_deaths = Math.floor(predator.population.now * 0.01); // 1% per year
                    // predator.population.now -= aging_deaths;
                    // predator.stats.dies += aging_deaths;

                    // Random encounters with other species
                    for (const victim of living_species) {
                        if (predator == victim || predator.population.now <= 0 || victim.population.now <= 0) continue;

                        const encounter_chance = Math.random();

                        // Decide if predator will attack based on hostility
                        const attack_chance = Math.round(Math.random() * 10);
                        if (predator.hostility > attack_chance) {

                            // Agility vs agility to see if victim escapes
                            const predator_agility = Math.round(predator.agility + (Math.random() * predator.agility) - (Math.random() * predator.agility));
                            const victim_agility   = Math.round(victim.agility   + (Math.random() * victim.agility)   - (Math.random() * victim.agility));
                            // if (whatif.debug) console.log(`[app] ${predator.name} agility (predator): ${predator_agility} vs ${victim.name} agility (victim): ${victim_agility}`);
                            if (predator_agility < victim_agility) continue;

                            // Calculate predator's and victim's overall score
                            const predator_score = (predator.strength * 5) + (predator.agility * 5) + (predator.size * 0.1) + (predator.hostility * 0.1) + (predator.intelligence * 10);
                            const victim_score   = (victim.strength * 5)   + (victim.agility * 5)   + (victim.size * 0.1)   + (victim.hostility * 0.1)   + (victim.intelligence * 10);
                            // if (whatif.debug) console.log(`[app] ${predator.name} score (predator): ${predator_score} vs ${victim.name} score (victim): ${victim_score}`);

                            // Successful hunt
                            if (predator_score > victim_score) {

                                // Multiply by years_diff to simulate whole year at once
                                const kills_count = Math.round(years_diff * encounter_chance);
                                predator.stats.kills  += kills_count;
                                victim.stats.dies     += kills_count;
                                victim.population.now -= kills_count;

                                // Extincted
                                if (victim.population.now < 0) {
                                    victim.population.now = 0;
                                    victim.population.extinct_by_year = whatif.timeline.year;
                                }

                            // Predator dies?
                            } else {

                            }
                        }
                    }
                }
            }
        }

        for (const item of living_species) {

            // Update survival ratios
            item.stats.ratio = Math.round((item.stats.kills / item.stats.dies) * 10) / 10;

            // Reproduction
            if (++item.reproduction.year_tick > item.reproduction.every_years) {
                const pregnancies = 1; // Math.round(item.population.now * .2);
                const breeds = Math.round(item.reproduction.year_tick / item.reproduction.every_years);
                const births = Math.round(item.reproduction.litter * breeds * pregnancies * years_diff);
                item.population.now += births;
                item.stats.births   += births;

                item.reproduction.year_tick = 0;
            }
        }

        // Need to be updated via function every N frames and when species got extincted
        for (const item of this.species) {
            // [app] Dodo - item.population.now: 0, item.analytics.population.before: 0, item.population.initial: 100000, item.analytics.change: NaN, item.analytics.change_initial: -99
            if (item.population.now > 0) {
                item.analytics.change = (Math.round(100 + (Math.round((item.population.now / item.analytics.population.before) * 10000) / 100) * 100) / 100) - 100;
                item.analytics.change_initial = (Math.round(100 + (Math.round((item.population.now / item.population.initial) * 10000) / 100) * 100) / 100) - 100;
            } else {
                item.analytics.change_initial = -100;
            }
            
            // if (whatif.debug) console.log(`[app] ${item.name} - item.population.now: ${item.population.now}, item.analytics.population.before: ${item.analytics.population.before}, item.population.initial: ${item.population.initial}, item.analytics.change: ${item.analytics.change}, item.analytics.change_initial: ${item.analytics.change_initial}`);
            item.analytics.population.before = item.population.now;
        }

        this.change_tick = 0;
    },

    updateAnalytics() {

    },

    getItemByName(name) {
        return this.species.find(item => item.name == name);
    },

    getOpacity(name) {
        const min = 0.2;
        const max = 1.0;

        // Sort species by population (highest first)
        const filtered = [...this.species].filter(s => (s.population.now || 0) > 0);
        const sorted   = filtered.sort((a, b) => (a.population.now || 1) - (b.population.now || 1));
        
        // Find index of the target species in sorted list
        const index = sorted.findIndex(s => s.name === name);

        // Step between opacities
        const step = (max - min) / Math.max(filtered.length - 1, 1);

        // Calculate opacity
        let opacity = min + (step * index);
        opacity = Math.round(opacity * 100) / 100;
        return opacity;
    }
}