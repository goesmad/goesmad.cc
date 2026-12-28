import React from 'react';
import github from '../icons/github.svg';
import twitter from '../icons/x-twitter.svg';
import tiktok from '../icons/tiktok.svg';

const icons = { github, twitter, tiktok };

export default ({ type }) => {
    return (
        <span className="brand-icon" style={{ maskImage: `url("${icons[type]}")` }} aria-hidden="true" />
    );
}
