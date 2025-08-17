// const webpack = require("webpack");
const path = require("path");
// const MiniCssExtractPlugin = require("mini-css-extract-plugin");
// const { CleanWebpackPlugin } = require("clean-webpack-plugin");
// const dotenv = require("dotenv");

// call dotenv, and it will return an Object with a parsed key
// const env = dotenv.config().parsed;

// reduce it to a nice object, the same as before
// const envKeys = Object.keys(env).reduce((prev, next) => {
//     // eslint-disable-next-line no-param-reassign
//     prev[`process.env.${next}`] = JSON.stringify(env[next]);
//     return prev;
// }, {});

const config = {
    entry: "./src/index.js",
    // mode: "development",
    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                exclude: /(node_modules|bower_components)/,
                loader: "babel-loader",
                options: { presets: ["@babel/env"] }
            },
            {
                test: /\.css$/i,
                use: ["style-loader", "css-loader"]
            },
            {
                test: /\.scss$/i,
                exclude: /node_modules/,
                use: [
                    {
                        loader: "style-loader"
                    },
                    {
                        loader: "css-loader",
                        options: {
                            sourceMap: true
                        }
                    },
                    {
                        loader: "sass-loader",
                        options: {
                            sourceMap: true
                        }
                    }
                ]
            }
        ]
    },
    resolve: { extensions: ["*", ".js", ".jsx"] },
    output: {
        path: path.resolve(__dirname, "dist/"),
        publicPath: "/dist/",
        filename: "bundle.js"
    },
    devServer: {
        port: 9000,
        historyApiFallback: true,
        hot: true,
        static: {
            directory: path.join(__dirname, "public")
        },
        host: "spa.dcsdk12.local",
        compress: true,
        proxy: {
            "/**": {
                target: "http://localhost:8080",
                secure: true
            }
        },
        server: {
            type: "https"
        }
    }
};

module.exports = config;
