'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { transformSync } = require('esbuild');

const source = fs.readFileSync(path.join(__dirname, '../src/picker.js'), 'utf8');
const { code } = transformSync(source, { loader: 'jsx', format: 'cjs' });

// Renders <Picker> on the given platform with React and React Native stubbed out.
function render(os, props) {
  const React = {
    createElement: (type, elementProps) => ({ type, props: elementProps }),
    Component: class {
      constructor(componentProps) {
        this.props = componentProps;
      }
    },
  };
  const modules = {
    react: React,
    'react-native': { Platform: { OS: os }, StyleSheet: { create: (s) => s } },
    'prop-types': { number: {}, func: {}, array: {}, any: {} },
    './WheelCurvedPicker': { Item: 'Item' },
  };
  const module = { exports: {} };
  new Function('require', 'module', 'exports', code)(
    (name) => modules[name],
    module,
    module.exports,
  );
  const Picker = module.exports.default;
  // React freezes props in development builds.
  const picker = new Picker(
    Object.freeze({
      ...Picker.defaultProps,
      pickerData: ['a'],
      onValueChange() {},
      ...props,
    }),
  );
  return picker.render();
}

test('android: a deprecated prop warns instead of throwing', (t) => {
  const warn = t.mock.method(console, 'warn', () => {});
  assert.doesNotThrow(() => render('android', { curtain: true }));
  assert.strictEqual(warn.mock.callCount(), 1);
});

test('web: renders without the optional isShowSelect* props', () => {
  assert.doesNotThrow(() => render('web', {}));
});

test('web: passes isShowSelect* props as strings', () => {
  const element = render('web', {
    isShowSelectBackground: false,
    isShowSelectLine: true,
  });
  assert.strictEqual(element.props.isshowselectbackground, 'false');
  assert.strictEqual(element.props.isshowselectline, 'true');
});
