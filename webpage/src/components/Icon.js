import React from 'react';
import github from '../icons/github.svg';
import steam from '../icons/steam.svg';
import googlePlay from '../icons/google-play.svg';
import twitter from '../icons/x-twitter.svg';
import tiktok from '../icons/tiktok.svg';

const icons = { github, steam, googlePlay, twitter, tiktok };

export default ({ type }) => {
    return (
        <span className="brand-icon" style={{ maskImage: `url("${icons[type]}")` }} aria-hidden="true" />
    );
}
