import archive from './archive.json';
import React, { useLayoutEffect, useRef } from 'react';
import Logo  from '../components/Logo.js';
import Image from '../components/Image.js';
import Card  from '../components/Card.js';

const archiveByTitle = new Map(archive.map(project => [project.title, project]));
const promotedTitles = new Set([
    'Elishkarl 2019',
    'EngineGoesDirt 2015',
    'NoteSound 2017',
    'CrowsGoesMad 2019',
    'SpaceGoesMad 2018',
]);
const projects = archive.filter(({ title, category, showOnHome }) =>
    !promotedTitles.has(title) && (showOnHome ?? (category === 'app' || category === 'game'))
);

export default () => {
    const route = { title: goesmad.meta.title };
    document.title = `${route.title}`;

    const slug = 'home';
    const cardsRef = useRef(null);

    useLayoutEffect(() => {
        const grid = cardsRef.current;
        const cards = [...grid.children];
        let currentColumns = 0;
        const placeCards = () => {
            const gridStyle = getComputedStyle(grid);
            const minWidth = parseFloat(gridStyle.getPropertyValue('--card-min-width'));
            const gap = parseFloat(gridStyle.columnGap);
            const width = grid.getBoundingClientRect().width;
            const availableColumns = Math.floor((width + gap) / (minWidth + gap));
            const columns = Math.min(6, Math.max(1, availableColumns));
            if (columns !== currentColumns) {
                currentColumns = columns;
                grid.style.setProperty('--card-columns', columns);
                cards.forEach((card, index) => {
                    card.style.gridColumnStart = String(index % columns + 1);
                });
            }

            // Reserve a gap below each card so columns can pack independently.
            const spans = cards.map(card => Math.ceil(card.getBoundingClientRect().height + gap));
            cards.forEach((card, index) => {
                card.style.gridRowEnd = `span ${spans[index]}`;
            });
        };

        placeCards();
        grid.classList.add('cards--masonry');

        if (typeof ResizeObserver === 'undefined') {
            window.addEventListener('resize', placeCards);
            return () => window.removeEventListener('resize', placeCards);
        }

        // Defer layout writes until the observer has finished measuring the grid.
        let frame;
        const observer = new ResizeObserver(() => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(placeCards);
        });
        observer.observe(grid);
        cards.forEach(card => observer.observe(card));
        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <div className="route" data-slug={slug}>

            <section className="hero">
                <div className="container">
                    <div className="row row--content">
                        <div className="col">
                            <Logo classes="margin--center" />
                        </div>
                    </div>
                </div>
                <div className="bg">
                    <Image src="../../public/media/hero.jpg" alt="" />
                </div>
            </section>

            <section className="grid grid--featured">
                <div className="container">
                    <div className="row row--cards">
                        <div className="col">
                            <div className="cards margin-top" ref={cardsRef}>
                                <Card
                                    thumbnail="../../public/media/games/elishkarl-v5-loop.mp4"
                                    title="Elishkarl 2026"
                                    date="2026-12-28"
                                    labels={['Unity', 'Blender']}
                                />
                                <Card
                                    thumbnail="../../public/media/games/elishkarl.mp4"
                                    title="Elishkarl 2024"
                                    date="2024-06-09"
                                    labels={['Godot']}
                                />
                                <Card {...archiveByTitle.get('Elishkarl 2019')} />
                                <Card
                                    thumbnail="/public/media/art/elishkarl-concept-art.gif?v=8cccdf74b759"
                                    slug="elishkarl concept art"
                                    title="Elishkarl 2019"
                                    date="2019-04-28"
                                    labels={['Concept']}
                                />
                                <Card
                                    thumbnail="../../public/media/games/low-orbit-preview.mp4"
                                    title="LowOrbit"
                                    repositoryUrl="https://github.com/goesmad/low-orbit"
                                    date="2026-12-29"
                                    labels={['JS']}
                                    playable
                                    url="/low-orbit/"
                                />
                                <Card
                                    thumbnail="../../public/media/games/engine-goes-dirt-2026-race.mp4"
                                    title="EngineGoesDirt 2026"
                                    date="2026-12-31"
                                    labels={['Unity', 'Blender']}
                                />
                                <Card {...archiveByTitle.get('EngineGoesDirt 2015')} />
                                <Card
                                    thumbnail="../../public/media/games/cloud-dog-preview.mp4"
                                    title="CloudDog"
                                    repositoryUrl="https://github.com/goesmad/goesmad.cc/tree/main/webpage/games/cloud-dog"
                                    date="2026-12-31"
                                    labels={['JS']}
                                    playable
                                    url="/cloud-dog/"
                                />
                                <Card
                                    thumbnail="../../public/media/games/paper-peaks-preview.mp4"
                                    title="PaperPeaks"
                                    repositoryUrl="https://github.com/goesmad/paper-peaks"
                                    date="2026-12-29"
                                    labels={['JS']}
                                    playable
                                    url="/paper-peaks/"
                                />
                                <Card
                                    thumbnail="../../public/media/games/soft-signal-preview.mp4"
                                    title="NoteSound 2026"
                                    repositoryUrl="https://github.com/goesmad/soft-signal"
                                    date="2026-12-29"
                                    labels={['JS', 'WebAudioAPI']}
                                    playable
                                    url="/soft-signal/"
                                />
                                <Card {...archiveByTitle.get('NoteSound 2017')} />
                                <Card
                                    thumbnail="../../public/media/games/whatif-preview.mp4"
                                    title="WhatIf"
                                    repositoryUrl="https://github.com/goesmad/goesmad.cc/tree/main/whatif"
                                    date="2025-08-09"
                                    labels={['JS', 'React', 'matter.js']}
                                    playable
                                    url="/whatif/"
                                />
                                <Card
                                    thumbnail="../../public/media/games/artdashpuzzles-preview.mp4"
                                    title="ArtDashPuzzles"
                                    repositoryUrl="https://github.com/goesmad/artdashpuzzles"
                                    date="2024-05-11"
                                    labels={['Godot']}
                                    playable
                                    url="/artdashpuzzles/"
                                />
                                <Card
                                    thumbnail="../../public/media/games/crowsgoesmad-preview.mp4"
                                    title="CrowsGoesMad 2024"
                                    repositoryUrl="https://github.com/goesmad/crowsgoesmad"
                                    date="2024-01-27"
                                    labels={['Godot']}
                                />
                                <Card {...archiveByTitle.get('CrowsGoesMad 2019')} />
                                <Card
                                    thumbnail="/public/media/art/crowsgoesmad-concept.gif?v=cd5751f6df73"
                                    slug="crowsgoesmad concept art"
                                    title="CrowsGoesMad 2019"
                                    date="2019-01-06"
                                    labels={['Concept']}
                                />
                                <Card
                                    thumbnail="../../public/media/games/spacegoesmad.mp4"
                                    title="SpaceGoesMad 2022"
                                    repositoryUrl="https://github.com/goesmad/spacegoesmad"
                                    date="2022-11-17"
                                    labels={['JS', 'node.js', 'socket.io']}
                                />
                                <Card
                                    thumbnail="/public/media/art/spacegoesmad-concept-art-2022.gif"
                                    slug="spacegoesmad concept art 2022"
                                    title="SpaceGoesMad 2022"
                                    date="2022-11-21"
                                    labels={['Concept']}
                                />
                                <Card {...archiveByTitle.get('SpaceGoesMad 2018')} />
                                <Card
                                    thumbnail="/public/media/art/spacegoesmad-concept-art-2018.gif"
                                    slug="spacegoesmad concept art 2018"
                                    title="SpaceGoesMad 2018"
                                    date="2018-02-22"
                                    labels={['Concept']}
                                />
                                <Card
                                    thumbnail="../../public/media/games/keys-lost-preview.mp4"
                                    title="KeysLost"
                                    repositoryUrl="https://github.com/goesmad/goesmad.cc/tree/main/webpage/games/keys-lost"
                                    date="2021-01-20"
                                    labels={['JS']}
                                    playable
                                    url="/keys-lost/"
                                />
                                {projects.map(project => <Card key={project.thumbnail} {...project} />)}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="about spacing">
                <div className="container narrow">
                    <div className="row row--heading">
                        <div className="col gray">
                            {/* /ɡeɪmz ɡoʊz mæd/ */}
                            <div className="margin-top quote"><h1 className="fs1 inline">Games Goes Mad</h1> /geimz gouz mæd/, <em>noun</em>. A&nbsp;phenomenon in the gaming industry marked by a&nbsp;rapid increase in excitement, pioneering innovations, and&nbsp;heightened gamer engagement. As the digital realms expand, whispers of a&nbsp;hidden, virtual world begin to surface — a&nbsp;shadowy dimension where the games seem almost too alive, blurring the lines between simulation and&nbsp;reality.</div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="about spacing">
                <div className="container narrow">
                    <div className="row row--heading">
                        <div className="col center quote gray">
                            <p>...</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="about spacing">
                <div className="container narrow">
                    <div className="row row--heading">
                        <div className="col gray">
                            <h2 className="margin-top fs1">GamesGoesMad is a&nbsp;final destination for me having fun creating games, apps and&nbsp;lots of experiments with web technologies like #python #c++ #js #php #html #css #blender #vscode #godot #arduino #ai.</h2>
                            <p className="margin-top">I'm passionate about creation, both in the digital world and&nbsp;beyond. My life revolves around design and&nbsp;web development. I've been immersed in game development for as long as I can remember, engaging in everything from playing and&nbsp;designing to programming and&nbsp;experimenting. I have a&nbsp;deep appreciation for pixel art, simplicity, retro aesthetics, and&nbsp;both 2D and&nbsp;3D games. This space represents my aspiration to one day make a&nbsp;significant impact with something truly meaningful — perhaps a&nbsp;game, an app, or&nbsp;something entirely different.</p>
                            <p className="margin-top">Thank you for visiting,<br />M</p>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}
