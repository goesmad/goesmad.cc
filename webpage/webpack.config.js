const path = require('path');
const { createHash } = require('node:crypto');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const archive = require('./src/routes/archive.json');

const archiveRoot = path.resolve(__dirname, '../archive');

function addConsentAssets(content, filename) {
    if (path.extname(filename).toLowerCase() !== '.html') return content;

    const assets = '\n<script src="/public/site-consent.js"></script>\n<link rel="stylesheet" href="/public/site-consent.css">\n';
    const html = content.toString();
    if (/<\/head\s*>/i.test(html)) {
        return html.replace(/<\/head\s*>/i, end => assets + end);
    }

    // Some archive pages leave the head implicit. Keep any doctype first.
    return html.replace(/^(\s*(?:<!doctype[^>]*>\s*)?(?:<html\b[^>]*>\s*)?)/i, start => start + assets);
}

module.exports = {
    entry: './src/index.js',
    output: {
        path: path.join(__dirname, '/dist'),
        filename: 'bundle.js',
        chunkFilename: '[id].[contenthash].bundle.js',
        publicPath: '/'
    },
    module: {
        rules: [
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                    loader: "babel-loader",
                    options: {
                        presets: ['@babel/preset-env', '@babel/preset-react']
                    }
                }
            },
            {
                test: /\.(scss|css)$/,
                use: ['style-loader', 'css-loader', 'sass-loader']
            },
            {
                test: /\.(png|jpg|gif)$/,
                use: {
                    loader: 'file-loader',
                    options: {
                        name: '[path][name].[ext]'
                    }
                }
            },
            {
                test: /\.svg$/,
                use: {
                    loader: 'svg-url-loader',
                    options: {
                        iesafe: true,
                        encoding: "base64"
                    }
                }
            },
            {
                test: /\.mp4$/,
                use: {
                    loader: 'url-loader',
                    options: {
                        name: '[path][name].[ext]'
                    }
                }
            },
        ]
    },
    devServer: {
        historyApiFallback: true
    },
    plugins: [
        {
            apply(compiler) {
                const { Compilation, sources } = compiler.webpack;
                compiler.hooks.thisCompilation.tap('VersionHomepageBundle', compilation => {
                    compilation.hooks.processAssets.tap({
                        name: 'VersionHomepageBundle',
                        stage: Compilation.PROCESS_ASSETS_STAGE_SUMMARIZE,
                    }, () => {
                        const bundle = compilation.getAsset('bundle.js').source.source();
                        const version = createHash('sha256').update(bundle).digest('hex').slice(0, 12);
                        compilation.updateAsset('index.html', html => new sources.RawSource(
                            html.source().toString().replace('/bundle.js', `/bundle.js?v=${version}`)
                        ));
                    });
                });
            },
        },
        new CopyWebpackPlugin({
            patterns: [
                { from: 'src/index.html', to: 'index.html', transform: addConsentAssets },
                { from: 'src/favicon.ico', to: 'favicon.ico' },
                {
                    from : 'public', to: 'public',
                    transform: addConsentAssets,
                    info: ({ absoluteFilename }) => path.extname(absoluteFilename) === '.html' ? { minimized: true } : {},
                    globOptions: {
                        ignore: ['**/.htaccess', '**/whatif/**']
                    }
                },
                { from: 'public/whatif', to: 'whatif', transform: addConsentAssets },
                // Keep each standalone game readable in View Source.
                {
                    from: archiveRoot, to: 'archive', info: { minimized: true },
                    transform: addConsentAssets,
                    filter: file => {
                        const rel = path.relative(archiveRoot, file);
                        const project = rel.split(path.sep)[0];
                        return !['elishkarl-2016', 'mebbie-ue4'].includes(project) && !rel.endsWith('.md');
                    }
                },
                ...archive
                    .map(project => /^\/([a-z0-9-]+)\/$/.exec(project.url)?.[1])
                    .filter(slug => slug && slug !== 'bloodmelt-2016')
                    .map(slug => ({
                        from: path.join(archiveRoot, slug),
                        to: slug,
                        info: { minimized: true },
                        transform: (content, file) => {
                            if (path.extname(file) === '.js') {
                                return content.toString().replaceAll("'music/", "'/archive/" + slug + "/music/");
                            }
                            return addConsentAssets(content, file);
                        },
                        filter: file => {
                            const relative = path.relative(path.join(archiveRoot, slug), file);
                            return !relative.startsWith('music' + path.sep) && !file.endsWith('.md');
                        },
                    })),
                { from: 'games', to: '.', info: { minimized: true }, transform: addConsentAssets },
                { from : '.htaccess', to: '.' }
            ],
        })
    ]
};
