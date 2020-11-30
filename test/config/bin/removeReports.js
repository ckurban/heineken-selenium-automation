const exec = require("child_process").exec;
const platform = require("os").platform();

const isWindows = /^win/.test(platform);

const cmd = isWindows
    ? `${process.cwd()}\\test\\config\\bin\\removeReports.bat`
    : `${process.cwd()}/test/config/bin/removeReports.sh`;

exec(cmd);