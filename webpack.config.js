const path = require('node:path');

module.exports = (_environment, argumentsFromCli = {}) => {
    const isProduction = argumentsFromCli.mode === 'production';

    return {
        mode: isProduction ? 'production' : 'development',
        context: __dirname,
        entry: { index: './src/index.html' },
        output: {
            path: path.resolve(__dirname, 'dist'),
            filename: isProduction ? 'js/[name].[contenthash].js' : 'js/[name].js',
            cssFilename: isProduction ? 'css/[name].[contenthash].css' : 'css/[name].css',
            assetModuleFilename: 'assets/[name].[contenthash][ext]',
            htmlFilename: '[name].html',
            clean: true,
        },
        experiments: { html: true, css: true },
        module: {
            rules: [
                { test: /\.(png|jpe?g|gif)$/i, type: 'asset/resource' },
                { test: /\.m?js$/, exclude: /node_modules/, use: 'babel-loader' },
            ],
        },
        devServer: {
            host: '127.0.0.1',
            port: 8080,
            static: false,
            open: false,
        },
    };
};
