const path = require('path');
const { defineReactCompilerLoaderOption, reactCompilerLoader } = require('react-compiler-webpack');

module.exports = function(env, argv) {
    const isProduction = argv.mode === 'production';
    
    return {
        mode: argv.mode,
        entry: path.resolve(__dirname, 'src/index.tsx'),
        output: {
            chunkFilename: isProduction ? '[name].[chunkhash:4].chunk.js' : '[name].js',
            filename: isProduction ? '[name].[contenthash:4].js' : '[name].js',
            path: path.resolve(__dirname, 'dist'),
            publicPath: '/'
        },
        target: 'web',
        devtool: !isProduction && 'source-map',
        module: {
            rules: [
                {
                    test: /\.(js|ts)x?$/,
                    exclude: /node_modules/,
                    use: [
                        {
                            loader: reactCompilerLoader,
                            options: defineReactCompilerLoaderOption({
                                target: '17',
                            })
                        },
                        {loader: 'ts-loader'},
                    ]
                },
            ]
        },
        optimization: {
            chunkIds: 'natural',
            minimize: isProduction,
            splitChunks: {
                chunks: 'all',
            },
            runtimeChunk: true
        },
        resolve: {
            extensions: ['.js', '.jsx', '.ts', '.tsx']
        },
    };
}