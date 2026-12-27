import React from 'react';

export default (props) => {
    let classes = 'img';
    if (props.classes) classes += ` ${props.classes}`;

    return (
        <div className={classes}>
            <img src={props.src} alt={props.alt} />
        </div>
    );
}