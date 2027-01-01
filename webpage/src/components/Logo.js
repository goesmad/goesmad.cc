import React    from 'react';

export default (props) => {
    let classes = 'logo';
    if (props.classes) classes += ` ${props.classes}`;

    return (
        <div className={classes}>
            <a href="/">
                <img src="/public/media/goes-mad-02.png" width="600" height="500" alt="GOES MAD home" />
            </a>
        </div>
    );
}