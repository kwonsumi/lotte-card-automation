import { Options } from '@wdio/types';

export const config: Options.Testrunner = {
  runner: 'local',
  port: 4723,

  specs: ['./src/tests/**/*.spec.ts'],

  capabilities: [{
    platformName: 'Android',
    'appium:deviceName': 'SM-S938N',
    'appium:platformVersion': '15',
    'appium:appPackage': 'com.lcacApp',
    'appium:appActivity': 'com.lcacApp.renewal.ui.newmain.NewMainActivity',
    'appium:automationName': 'UiAutomator2',
    'appium:noReset': true,
    'appium:forceAppLaunch': true,
    'appium:autoGrantPermissions': true,
  }],

  framework: 'mocha',
  reporters: ['spec'],
  mochaOpts: {
    timeout: 60000,
  },
};
