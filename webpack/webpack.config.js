const path = require('path');
const WebpackUserscript = require('webpack-userscript');

/**
 * Webpack configuration for Clean Facebook Newsfeed userscript
 * @type {Object}
 */
module.exports = {
  entry: path.resolve(__dirname, 'src', 'clean-fb-newsfeed.js'),
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'clean-fb-newsfeed.user.js',
    clean: true
  },
  plugins: [
    new WebpackUserscript({
      headers: {
        name: 'Clean Facebook Newsfeed',
        description: 'A userscript to declutter your Facebook experience by hiding the newsfeed and other distracting elements',
        version: '[version]-build.[buildTime]',
        author: 'Aung Myo Kyaw',
        match: '*://*.facebook.com/*',
        homepage: 'https://github.com/AungMyoKyaw/clean-fb-newsfeed',
        bugs: 'https://github.com/AungMyoKyaw/clean-fb-newsfeed/issues',
        icon: 'https://raw.githubusercontent.com/AungMyoKyaw/clean-fb-newsfeed/master/release/clean-fb-newsfeed.icon.png',
        license: 'MIT',
        namespace: 'https://github.com/AungMyoKyaw'
      },
      pretty: true,
      downloadBaseUrl: 'https://raw.githubusercontent.com/AungMyoKyaw/clean-fb-newsfeed/master/release/clean-fb-newsfeed.user.js',
      updateBaseUrl: 'https://raw.githubusercontent.com/AungMyoKyaw/clean-fb-newsfeed/master/release/clean-fb-newsfeed.meta.js'
    })
  ],
  module: {
    rules: [
      {
        test: /\.m?js$/,
        exclude: /(node_modules|bower_components)/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              ['@babel/preset-env', {
                targets: {
                  // Target modern browsers for userscript compatibility
                  chrome: '80',
                  firefox: '75',
                  safari: '13'
                }
              }]
            ]
          }
        }
      }
    ]
  },
  optimization: {
    minimize: false // Keep readable for userscript
  },
  devtool: false // No source maps needed for userscript
};
