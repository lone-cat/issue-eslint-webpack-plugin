const path = require("path");
const HtmlWebpackPlugin = require('html-webpack-plugin');
const ESLintPlugin = require('eslint-webpack-plugin');

const mode = process.env.NODE_ENV || 'development';
const devMode = mode === 'development';

const target = devMode ? 'web' : 'browserslist';
const devtool = devMode ? 'eval-source-map' : false

module.exports = {

    target,
    devtool,
    mode,


    devServer: {
        port: 80,
        historyApiFallback: true,
        hot: true,
        allowedHosts: [
            '.localhost',
            '.host.alex',
            'auto',
        ],
        client: {
            overlay: {
                errors: true,
                warnings: true,
                runtimeErrors: false,
            },
        }
    },

    entry: path.resolve(__dirname, 'src', 'index.tsx'),

    output: {
        path: path.resolve(__dirname, 'build', 'src'),
        clean: true,
        filename: './js/[name].[contenthash].js',
        chunkFilename: './js/[name].[contenthash].js',
        publicPath: '/',
    },

    resolve: {
        extensions: [ ".tsx", ".ts", ".js" ]
    },

    plugins: [
        new HtmlWebpackPlugin(
            {
                template: path.resolve(__dirname, 'public', 'index.html')
            }
        ),
        new ESLintPlugin(
            {
                configType: 'flat',
                files: [ '**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}' ],
            }
        ),
    ],

    module: {
        rules: [
            {
                test: /\.tsx?$/,
                use: {
                    loader: 'ts-loader'
                },
                exclude: /node_modules/,
            },
            {
                test: /\.jsx?$/,
                exclude: /node_modules/,
            },
            {
                test: /\.html$/i,
                loader: 'html-loader'
            },
        ]
    },

};