import React from 'react';

import Image  from '../components/Image.js';
import Label  from '../components/Label.js';
import Icon from './Icon.js';

const monthAndYear = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' });

function Preview({ src, poster, backdropRef }) {
    const ref = React.useRef(null);
    React.useEffect(() => {
        const video = ref.current;
        if (!window.IntersectionObserver) {
            video.src = src;
            video.play().catch(() => {});
            return;
        }

        // Load clips only when they approach the viewport.
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                if (!video.hasAttribute('src')) video.src = src;
                video.play().catch(() => {});
            } else {
                if (video.hasAttribute('src')) {
                    video.pause();
                    video.removeAttribute('src');
                    video.load();
                }
            }
        }, { rootMargin: '220px' });
        observer.observe(video);
        return () => observer.disconnect();
    }, [src]);

    function paintBackdrop({ currentTarget: video }) {
        if (video.readyState < video.HAVE_CURRENT_DATA) return;

        const canvas = backdropRef.current;
        const size = Math.min(video.videoWidth, video.videoHeight);
        const x = (video.videoWidth - size) / 2;
        const y = (video.videoHeight - size) / 2;
        canvas.getContext('2d')?.drawImage(video, x, y, size, size, 0, 0, canvas.width, canvas.height);
    }

    function clearBackdrop() {
        const canvas = backdropRef.current;
        canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
    }

    return (
        <div className="react-player card--video" aria-hidden="true">
            <video
                ref={ref}
                playsInline
                muted
                loop
                preload="none"
                poster={poster}
                onLoadedData={paintBackdrop}
                onTimeUpdate={paintBackdrop}
                onEmptied={clearBackdrop}
            />
        </div>
    );
}

export default (props) => {
    const slug = props.slug ?? props.title.toLowerCase();
    const url = props.playable ? props.url : undefined;
    const backdropRef = React.useRef(null);

    const thumbnail_type = (props.thumbnail && props.thumbnail.indexOf('mp4') > -1) ? 'video' : 'image';
    const poster = '/public/media/posters/' + props.thumbnail.split('/').pop().replace('.mp4', '.jpg');
    const thumbnail = thumbnail_type === 'video' ? (
        <Preview src={props.thumbnail} poster={poster} backdropRef={backdropRef} />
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
                    <div className="card--thumbnail card--backdrop" aria-hidden="true">
                        <img src={poster} loading="lazy" alt="" />
                        <canvas ref={backdropRef} width={32} height={32} />
                    </div>
                ) : (
                    <Image classes="card--thumbnail card--backdrop" src={props.thumbnail} alt="" />
                )}
            </div>
            <div className="card--content">
                <h3 className="card--title fs1-25 white">
                    {url ? <a className="card--project-link" href={url} target="_blank" rel="noopener noreferrer">{props.title}</a> : props.title}
                </h3>

                {props.labels?.length > 0 && (
                    <div className="labels-group">
                        {props.labels.map(label => (
                            <Label key={label} type={label} />
                        ))}
                    </div>
                )}

                {props.desc && <p className="card--desc gray-light">{props.desc}</p>}
            </div>
            {(props.date || props.repositoryUrl) && (
                <div className="card--meta">
                    {props.repositoryUrl && (
                        <a className="brand-link card--source" href={props.repositoryUrl} target="_blank" rel="noopener noreferrer" aria-label={`See on GitHub: ${props.title}`}>
                            <Icon type="github" />
                            See on GitHub
                        </a>
                    )}
                    {props.repositoryUrl && props.date && <span aria-hidden="true">·</span>}
                    {props.date && <time dateTime={props.date}>{monthAndYear.format(new Date(props.date))}</time>}
                </div>
            )}
        </div>
    );
}
