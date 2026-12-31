const path = require('path');
const CopyWebpackPlugin = require('copy-webpack-plugin');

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
        new CopyWebpackPlugin({
            patterns: [
                { from: 'src/index.html', to: 'index.html', transform: addConsentAssets },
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
                    from: '../archive', to: 'archive', info: { minimized: true },
                    transform: addConsentAssets,
                    filter: file => {
                        const rel = path.relative(path.resolve(__dirname, '../archive'), file);
                        const project = rel.split(path.sep)[0];
                        return !['elishkarl-2016', 'mebbie-ue4'].includes(project) && !rel.endsWith('.md');
                    }
                },
                { from: 'games', to: '.', info: { minimized: true }, transform: addConsentAssets },
                { from : '.htaccess', to: '.' }
            ],
        })
    ]
};
