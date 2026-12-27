import React from 'react';

export default (props) => {
    if (!props.type) return;

    let classes = `icon icon--${props.type}`;
    let html;

    switch (props.type) {
        case 'icon': html = ( <svg></svg> ); break;
        default: return;
    }

    return (
        <span className={classes}>{html}</span>
    );
}