import React, { useEffect, useState } from 'react';

export default () => {
    const slug = 'home';
    const route = { title: whatif.meta.title };
    document.title = `${route.title}`;

    return (
        <div className="route" data-slug={slug}>
            <div className="hud hud--top">
                <div className="timeline">
                    <div className="timeline--value"></div>
                    <div className="timeline--suffix"></div>
                </div>
            </div>
            <div className="hud hud--bottom">
                <div className="controls">
                    <div className="controls--btn controls--toggle" action="timeline_toggle">
                        <div className="controls--icon controls--icon-play">&#x23F5;</div>
                        <div className="controls--icon controls--icon-pause">&#x23F8;</div>
                    </div>
                    <div className="controls--btn controls--speed-x1" action="timeline_speed_x1">
                        <div className="controls--icon controls--icon-text">x1</div>
                    </div>
                    <div className="controls--btn controls--speed-x100" action="timeline_speed_x100">
                        <div className="controls--icon controls--icon-text">x100</div>
                    </div>
                    <div className="controls--btn controls--speed-x10" action="timeline_speed_x1000">
                        <div className="controls--icon controls--icon-text">x1000</div>
                    </div>
                    <div className="controls--btn controls--speed-x10" action="timeline_speed_x10000">
                        <div className="controls--icon controls--icon-text">x10000</div>
                    </div>
                    <div className="controls--btn controls--speed-x10" action="timeline_speed_x100000">
                        <div className="controls--icon controls--icon-text">x100000</div>
                    </div>
                </div>
            </div>
            <div className="viewport">
                <div className="container">
                    <div className="box box--list"></div>
                    <div className="box box--log"></div>
                </div>
                <div className="bg"></div>
            </div>
        </div>
    );
}