import React from 'react';

export default (props) => {
    let classes = 'btn';
    if (props.type) classes += ` btn--${props.type}`;
    if (props.classes) classes += ` ${props.classes}`;

    return (
        <a className={classes} href={props.url} target={(props.blank) ? '_blank' : null}>{props.text}</a>
    );
}