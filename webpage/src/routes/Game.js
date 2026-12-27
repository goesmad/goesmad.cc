import React from 'react';

export default (props) => {
    const route = { title: props.title };
    document.title = `${route.title} | ${goesmad.meta.title}`;

    const slug = props.title.toLowerCase().replace(/[^a-z0-9]/g, '');

    return (
        <div className="route" data-slug={slug}>
            <iframe src={props.src} style={{ width: '100%', height: '100vh' }} title={props.title} />
        </div>
    );
}