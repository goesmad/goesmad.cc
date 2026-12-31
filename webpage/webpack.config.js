const path = require('path');
const CopyWebpackPlugin = require('copy-webpack-plugin');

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
                { from: 'src/index.html', to: 'index.html' },
                {
                    from : 'public', to: 'public',
                    globOptions: {
                        ignore: ['**/.htaccess', '**/whatif/**']
                    }
                },
                { from: 'public/whatif', to: 'whatif' },
                // Keep each standalone game readable in View Source.
                {
                    from: '../archive', to: 'archive', info: { minimized: true },
                    filter: file => {
                        const rel = path.relative(path.resolve(__dirname, '../archive'), file);
                        const project = rel.split(path.sep)[0];
                        return !['elishkarl-2016', 'mebbie-ue4'].includes(project) && !rel.endsWith('.md');
                    }
                },
                { from: 'games', to: '.', info: { minimized: true } },
                { from : '.htaccess', to: '.' }
            ],
        })
    ]
};
