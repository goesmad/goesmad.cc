import React    from 'react';
import src_logo from '../../public/media/logo.svg';

export default (props) => {
    let classes = 'logo';
    if (props.classes) classes += ` ${props.classes}`;

    return (
        <div className={classes}>
            <a href="/">
                <img src={src_logo} alt="GoesMad.cc Logo" />
            </a>
        </div>
    );
}