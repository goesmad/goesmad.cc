import React from 'react';
import './Label.scss';

export default (props) => {
    const type = /^javascript$/i.test(props.type) ? 'JS' : props.type;
    const slug = type.toLowerCase().replace(/[^a-z0-9]/g, '');
    
    let classes = 'label';
    if (type) classes += ` label--${slug}`;

    return (
        <span className={classes}>{type}</span>
    );
}