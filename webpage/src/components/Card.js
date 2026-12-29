import React from 'react';
import ReactPlayer from 'react-player/lazy'
import Image  from '../components/Image.js';
import Label  from '../components/Label.js';
import Icon from './Icon.js';

const monthAndYear = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const archiveDate = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });

export default (props) => {
    const slug = props.title.toLowerCase();
    const url = props.url;
    const date = props.archiveMonth || props.date;

    const thumbnail_type = (props.thumbnail && props.thumbnail.indexOf('mp4') > -1) ? 'video' : 'image';
    const thumbnail = thumbnail_type === 'video' ? (
        <ReactPlayer className="react-player card--video" width="100%" height="100%" playsinline={true} muted={true} controls={false} playing={true} loop={true} url={props.thumbnail} />
    ) : (
        <Image classes="card--thumbnail" src={props.thumbnail} alt={props.title} />
    );

    return (
        <div className="card" data-slug={slug}>
            <div className="card--header">
                {(url) ? (
                    <a className="card--project-link" href={url} target="_blank" rel="noopener noreferrer" aria-label={props.title}>
                        {thumbnail}
                    </a>
                ) : (
                    <div>{thumbnail}</div>
                )}

                {(thumbnail_type == 'video') ? (
                    <ReactPlayer className="react-player card--video card--backdrop" width="100%" height="100%" playsinline={true} muted={true} controls={false} playing={true} loop={true} url={props.thumbnail} />
                ) : (
                    <Image classes="card--thumbnail card--backdrop" src={props.thumbnail} alt="" />
                )}
            </div>
            <div className="card--content">
                <h3 className="card--title fs1-25 white">
                    {url ? <a className="card--project-link" href={url} target="_blank" rel="noopener noreferrer">{props.title}</a> : props.title}
                </h3>

                <div className="labels-group">
                    {props.labels.map(label => (
                        <Label key={label} type={label} />
                    ))}
                </div>

                <p className="card--desc gray-light">{props.desc}</p>
            </div>
            {(date || props.repositoryUrl) && (
                <div className="card--meta">
                    {props.repositoryUrl && (
                        <a className="brand-link card--source" href={props.repositoryUrl} target="_blank" rel="noopener noreferrer" aria-label={`See on GitHub: ${props.title}`}>
                            <Icon type="github" />
                            {props.archiveMonth ? 'GitHub' : 'See on GitHub'}
                        </a>
                    )}
                    {props.repositoryUrl && date && <span aria-hidden="true">·</span>}
                    {date && (
                        <time dateTime={date} title={props.archiveMonth ? 'Retrospective archive month' : undefined}>
                            {props.archiveMonth && 'Archive '}
                            {(props.archiveMonth ? archiveDate : monthAndYear).format(new Date(date))}
                        </time>
                    )}
                </div>
            )}
        </div>
    );
}
