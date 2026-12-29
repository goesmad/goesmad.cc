const path = require('path');
const HTMLWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
    entry: './src/index.js',
    output: {
        path: path.resolve(__dirname, '../webpage/public/whatif'),
        filename: 'bundle.js',
        publicPath: '/whatif/'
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
                use: [
                    'style-loader',
                    'css-loader',
                    {
                        loader: 'sass-loader',
                        options: {
                            implementation: require('sass'), // This ensures the modern Dart Sass async API is used
                            sassOptions: {
                                quietDeps: true, // optional: silences some deprecation warnings from dependencies
                                silenceDeprecations: ['legacy-js-api']
                            }
                        }
                    }
                ]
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
        historyApiFallback: { index: '/whatif/index.html' }
    },
    plugins: [
        new HTMLWebpackPlugin({
            template: path.join(__dirname, '/src/index.html')
        }),
        new CopyWebpackPlugin({
            patterns: [
                {
                    from : 'public', to: 'public',
                }
            ],
        })
    ]
};