const path = require('path');
const root = path.resolve(__dirname, '../source');
const {Server} = require(path.join(root,'node_modules/karma'));
const baseline=process.env.BASELINE==='1';
const bundle=path.resolve(root,baseline?'../baseline/Chart.bundle.min.js':'dist/Chart.bundle.min.js');
const moment=path.resolve(root,baseline?'../baseline/moment/min/moment.min.js':'node_modules/moment/min/moment.min.js');
new Server({configFile:path.join(root,'karma.conf.js'), singleRun:true,
 browsers:[], reporters:['progress'], captureTimeout:180000,
 files:[{pattern:path.join(root,'test/fixtures/**/*'),included:false}, moment,
 path.join(root,'test/index.js'),bundle,path.join(root,'test/specs/**/*.js')],
 args:{inputs:['test/specs/**/*.js'],watch:false},
 browserNoActivityTimeout:60000}, code=>process.exit(code)).start();
