import React from 'react';
import './Label.scss';

export default (props) => {
    const slug = props.type.toLowerCase().replace(/[^a-z0-9]/g, '');
    
    let classes = 'label';
    if (props.type) classes += ` label--${slug}`;

    return (
        <span className={classes}>{props.type}</span>
    );
}