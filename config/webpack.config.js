const path = require('path')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const CopyWebpackPlugin = require('copy-webpack-plugin')

const createVirtualEntryPlugin = require('./entry-plugin')

const rootPath = process.cwd()
const distPath = path.join(rootPath, 'dist')
const srcPath = path.join(rootPath, 'src')

const makeTsLoader = () => ({
  test: /\.ts$/,
  loader: 'ts-loader',
  exclude: /node_modules/,
})

const makeAssetLoader = () => ({
  test: /\..*$/,
  include: [path.join(srcPath, 'assets')],
  loader: path.join(__dirname, 'asset-loader.js'),
})

const config = {
  entry: './entry.js',
  output: {
    filename: 'bundle.js',
    path: distPath,
    publicPath: '/',
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: path.join(srcPath, 'index.html'),
      filename: 'index.html',
      scriptLoading: 'blocking',
      inject: false,
    }),
    new HtmlWebpackPlugin({
      template: path.join(srcPath, 'culturas.html'),
      filename: 'culturas.html',
      scriptLoading: 'blocking',
      inject: false,
    }),
    new HtmlWebpackPlugin({
      template: path.join(srcPath, 'azteca.html'),
      filename: 'azteca.html',
      scriptLoading: 'blocking',
      inject: false,
    }),
    new HtmlWebpackPlugin({
      template: path.join(srcPath, 'olmeca.html'),
      filename: 'olmeca.html',
      scriptLoading: 'blocking',
      inject: false,
    }),
    new HtmlWebpackPlugin({
      template: path.join(srcPath, 'maya.html'),
      filename: 'maya.html',
      scriptLoading: 'blocking',
      inject: false,
    }),
    new HtmlWebpackPlugin({
      template: path.join(srcPath, 'teotihuacana.html'),
      filename: 'teotihuacana.html',
      scriptLoading: 'blocking',
      inject: false,
    }),
    new HtmlWebpackPlugin({
      template: path.join(srcPath, 'zapoteca.html'),
      filename: 'zapoteca.html',
      scriptLoading: 'blocking',
      inject: false,
    }),
    new HtmlWebpackPlugin({
      template: path.join(srcPath, 'tolteca.html'),
      filename: 'tolteca.html',
      scriptLoading: 'blocking',
      inject: false,
    }),
    new HtmlWebpackPlugin({
      template: path.join(srcPath, 'mixteca.html'),
      filename: 'mixteca.html',
      scriptLoading: 'blocking',
      inject: false,
    }),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: path.join(rootPath, 'external'),
          to: path.join(distPath, 'external'),
          noErrorOnMissing: true,
        },
        {
          from: path.join(srcPath, 'assets'),
          to: path.join(distPath, 'assets'),
          noErrorOnMissing: true,
        },
        {
          from: path.join(srcPath, 'css'),
          to: path.join(distPath, 'css'),
          noErrorOnMissing: true,
        },
        {
          from: path.join(rootPath, 'image-targets'),
          to: path.join(distPath, 'image-targets'),
          noErrorOnMissing: true,
        },
        // 8th Wall image targets (JSON + imágenes luminancia)
        {
          from: path.join(srcPath, 'targets'),
          to: path.join(distPath, 'targets'),
          noErrorOnMissing: true,
        },
      ],
    }),
    createVirtualEntryPlugin({
      srcDir: srcPath,
    }),
  ],
  resolve: {extensions: ['.ts', '.js']},
  module: {
    rules: [
      makeTsLoader(),
      makeAssetLoader(),
    ],
  },
  mode: 'production',
  optimization: {
    minimize: false,
  },
  context: srcPath,
  externals: {
    '@8thwall/ecs': 'window.ecs',
  },
  devServer: {
    allowedHosts: 'all',
    server: 'https',
    host: '0.0.0.0',
    static: [
      {
        directory: path.join(rootPath, 'external'),
        publicPath: '/external',
      },
      {
        directory: path.join(srcPath, 'assets'),
        publicPath: '/assets',
      },
      {
        directory: path.join(srcPath, 'css'),
        publicPath: '/css',
      },
      // 8th Wall image targets en dev server
      {
        directory: path.join(srcPath, 'targets'),
        publicPath: '/targets',
      },
    ],
    client: {
      overlay: {
        warnings: false,
        errors: true,
      },
    },
  },
}

module.exports = config
