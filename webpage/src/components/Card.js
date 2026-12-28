import React from 'react';
import ReactPlayer from 'react-player/lazy'
import Image  from '../components/Image.js';
import Label  from '../components/Label.js';
import Button from '../components/Button.js';
import Icon from './Icon.js';

export default (props) => {
    let classes = 'card';
    const slug = props.title.toLowerCase();
    const url = (props.url) ? `/${slug}/` : false;

    const thumbnail_type = (props.thumbnail && props.thumbnail.indexOf('mp4') > -1) ? 'video' : 'image';

    return (
        <div className={classes} data-slug={slug}>
            <div className="card--header">
                {(url) ? (
                    <a href={url} target="_blank">
                        {(thumbnail_type == 'video') ? (
                            <ReactPlayer className="react-player card--video" width="100%" height="100%" playsinline={true} muted={true} controls={false} playing={true} loop={true} url={props.thumbnail} />
                        ) : (
                            <Image classes="card--thumbnail" src={props.thumbnail} alt={props.title} />
                        )}
                    </a>
                ) : (
                    <div>
                        <ReactPlayer className="react-player card--video" width="100%" height="100%" playsinline={true} muted={true} controls={false} playing={true} loop={true} url={props.thumbnail} />
                    </div>
                )}

                {(thumbnail_type == 'video') ? (
                    <ReactPlayer className="react-player card--video card--backdrop" width="100%" height="100%" playsinline={true} muted={true} controls={false} playing={true} loop={true} url={props.thumbnail} />
                ) : (
                    <Image classes="card--thumbnail card--backdrop" src={props.thumbnail} alt="" />
                )}
            </div>
            <div className="card--content">
                <h3 className="card--title fs1-25 white">{(url) ? (<a href={url} target="_blank">{props.title}</a>) : (props.title)}</h3>

                <div className="labels-group">
                    {props.labels.map(label => (
                        <Label key={label} type={label} />
                    ))}
                </div>

                <p className="card--desc gray-light">{props.desc}</p>

                {(url) ? (
                    <div className="buttons-group">
                        <Button type="secondary" url={url} blank text="Play in browser" />
                    </div>
                ) : null}
            </div>
            {(props.date || props.repositoryUrl) && (
                <div className="card--meta">
                    {props.repositoryUrl && (
                        <a className="brand-link" href={props.repositoryUrl} target="_blank" rel="noopener noreferrer" aria-label={`${props.title} source on GitHub`} title="View source on GitHub">
                            <Icon type="github" />
                        </a>
                    )}
                    {props.date && <time dateTime={props.date}>{props.date}</time>}
                </div>
            )}
        </div>
    );
}
