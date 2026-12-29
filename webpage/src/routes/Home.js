import React, { useLayoutEffect, useRef } from 'react';
import Logo  from '../components/Logo.js';
import Image from '../components/Image.js';
import Card  from '../components/Card.js';

export default () => {
    const route = { title: goesmad.meta.title };
    document.title = `${route.title}`;

    const slug = 'home';
    const cardsRef = useRef(null);

    useLayoutEffect(() => {
        if (typeof ResizeObserver === 'undefined') return;

        const grid = cardsRef.current;
        const cards = [...grid.children];
        const placeCards = () => {
            const gridStyle = getComputedStyle(grid);
            const columns = Number(gridStyle.getPropertyValue('--card-columns'));
            const gap = parseFloat(gridStyle.columnGap);
            // Reserve a gap below each card so columns can pack independently.
            const spans = cards.map(card => Math.ceil(card.getBoundingClientRect().height + gap));
            cards.forEach((card, index) => {
                card.style.gridColumnStart = String(index % columns + 1);
                card.style.gridRowEnd = `span ${spans[index]}`;
            });
        };

        placeCards();
        grid.classList.add('cards--masonry');

        const observer = new ResizeObserver(placeCards);
        cards.forEach(card => observer.observe(card));
        return () => observer.disconnect();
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
                                    title="Elishkarl v5"
                                    date="2026-12-28"
                                    labels={['Codex', 'Unity', 'Blender']}
                                    desc="Follow Eleni's trail through a stormy cemetery and solve the bell puzzle in Karl's two forms."
                                />
                                <Card
                                    thumbnail="../../public/media/games/breakwater-preview.mp4"
                                    title="Breakwater"
                                    repositoryUrl="https://github.com/goesmad/breakwater"
                                    archiveMonth="2026-06"
                                    labels={['JavaScript', 'Canvas']}
                                    url="/breakwater/"
                                    desc="Tow a drifting boat through three harbors without snagging it on a pier."
                                />
                                <Card
                                    thumbnail="../../public/media/games/low-orbit-preview.mp4"
                                    title="Low Orbit"
                                    repositoryUrl="https://github.com/goesmad/low-orbit"
                                    archiveMonth="2025-12"
                                    labels={['JavaScript', 'Canvas']}
                                    url="/low-orbit/"
                                    desc="Use a planet’s gravity to swing a probe into a docking ring."
                                />
                                <Card
                                    thumbnail="../../public/media/games/whatif-preview.mp4"
                                    title="WhatIf"
                                    repositoryUrl="https://github.com/goesmad/goesmad.cc/tree/main/whatif"
                                    date="2025-08-09"
                                    labels={['Javascript', 'React', 'matter.js']}
                                    url="/whatif/"
                                    desc="Fast-forward an evolution simulation and see how species populations change."
                                />
                                <Card
                                    thumbnail="../../public/media/games/paper-peaks-preview.mp4"
                                    title="Paper Peaks"
                                    repositoryUrl="https://github.com/goesmad/paper-peaks"
                                    archiveMonth="2025-06"
                                    labels={['JavaScript', 'Canvas']}
                                    url="/paper-peaks/"
                                    desc="Thread twenty gates on a downhill ski run. One tree ends it."
                                />
                                <Card
                                    thumbnail="../../public/media/games/soft-signal-preview.mp4"
                                    title="Soft Signal"
                                    repositoryUrl="https://github.com/goesmad/soft-signal"
                                    archiveMonth="2025-03"
                                    labels={['JavaScript', 'Web Audio']}
                                    url="/soft-signal/"
                                    desc="Listen to a short synth riff and play it back. Each round adds a note."
                                />
                                <Card
                                    thumbnail="../../public/media/games/burrow-preview.mp4"
                                    title="Burrow"
                                    repositoryUrl="https://github.com/goesmad/burrow"
                                    archiveMonth="2024-09"
                                    labels={['JavaScript', 'Canvas']}
                                    url="/burrow/"
                                    desc="Dig out the gems and find the ladder before the rocks close off your route."
                                />
                                <Card
                                    thumbnail="../../public/media/games/elishkarl.mp4"
                                    title="Elishkarl v4"
                                    date="2024-06-09"
                                    labels={['Godot']}
                                    desc="Help Karl find his missing sister Eleni. As strange things happen around him, he tries to piece together who he is."
                                />
                                <Card
                                    thumbnail="../../public/media/games/artdashpuzzles-preview.mp4"
                                    title="ArtDashPuzzles"
                                    repositoryUrl="https://github.com/goesmad/artdashpuzzles"
                                    date="2024-05-11"
                                    labels={['Godot']}
                                    url="/artdashpuzzles/"
                                    desc="Piece together artwork in a laid-back puzzle game with a ticking clock."
                                />
                                <Card
                                    thumbnail="../../public/media/games/crowsgoesmad-preview.mp4"
                                    title="CrowsGoesMad"
                                    repositoryUrl="https://github.com/goesmad/crowsgoesmad"
                                    date="2024-01-27"
                                    labels={['Godot']}
                                    desc="Aim the scarecrow at diving crows and watch the crops grow."
                                />
                                <Card
                                    thumbnail="../../public/media/games/spacegoesmad.mp4"
                                    title="SpaceGoesMad"
                                    repositoryUrl="https://github.com/goesmad/spacegoesmad"
                                    date="2022-11-17"
                                    labels={['Javascript', 'node.js', 'socket.io']}
                                    desc="A 2D online multiplayer space shooter prototype with a custom engine. On hold."
                                />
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
