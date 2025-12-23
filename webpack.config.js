const path = require('path');
const glob = require('glob');
const {VueLoaderPlugin} = require("vue-loader");
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyPlugin = require("copy-webpack-plugin");
const fileArrayToOBJ = (arr) => {
    let obj = {};
    let len = arr.length;
    for (let i = 0; i < len; i++) {
        let item = arr[i];
        let key = item.split('/').pop().split('.')[0];
        if (key === 'background') {
            key = '../../' + key;
        }
        if (key !== 'content-script') {
            obj[key] = item;
        } else {
            obj[key] = {
                import: item,
                dependOn: 'jquery'
            };
        }
    }
    obj.jquery = 'jquery';
    return obj;
};

module.exports = (env) => {
    let manifestFile = './src/json/manifest-v3.json';
    if (env.v === '2') {
        manifestFile = './src/json/manifest-v2.json';
    }
    let watch = env.watch === true;
    return {
        mode: 'production',
        watch: watch,
        // JavaScript 执行入口文件
        entry: fileArrayToOBJ(glob.sync('./src/js/controller/*.js')),
        output: {
            // 把所有依赖的模块合并输出到一个 bundle.js 文件
            filename: '[name].js',
            // 输出文件都放到 dist 目录下
            path: path.resolve(__dirname, './public/dist/js')
        },
        plugins: [
            new MiniCssExtractPlugin({
                filename: '../css/[name].css'
            }),
            new VueLoaderPlugin(),
            new CopyPlugin({
                patterns: [
                    {from: manifestFile, to: path.resolve(__dirname, "./public/manifest.json")}
                ]
            })
        ],
        module: {
            rules: [
                {
                    // 增加对 SASS 文件的支持
                    test: /\.sass$/,
                    // SASS 文件的处理顺序为先 sass-loader 再 css-loader 再 extract-loader
                    use: [MiniCssExtractPlugin.loader, 'css-loader', 'sass-loader']
                },
                {
                    // 增加对 SCSS 文件的支持
                    test: /\.scss$/,
                    // SCSS 文件的处理顺序为先 sass-loader 再 css-loader 再 extract-loader
                    use: [MiniCssExtractPlugin.loader, 'css-loader', 'sass-loader']
                },
                {
                    // 增加对 CSS 文件的支持
                    test: /\.css$/,
                    // CSS 文件的处理顺序为先 css-loader 再 extract-loader
                    use: [MiniCssExtractPlugin.loader, 'css-loader']
                },
                {
                    // 增加对vue文件的支持
                    test: /\.vue$/,
                    use: 'vue-loader'
                }
            ]
        }
    };
};
