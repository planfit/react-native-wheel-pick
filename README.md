
# react-native-wheel-pick (Planfit fork)

React native wheel picker for both iOS and android.

This is Planfit's fork of [TronNatthakorn/react-native-wheel-pick](https://github.com/TronNatthakorn/react-native-wheel-pick).
It is not published to npm. The npm package with a similar version number is different code.

## Changes from upstream

- Android `compileSdkVersion`, `minSdkVersion` and `targetSdkVersion` are inherited from the root project.
- `DatePicker` and `registerCustomDatePickerIOS` are removed, together with the `moment` and `@react-native-community/datetimepicker` dependencies.
- Android events carry the surface id and no longer depend on the `newArchEnabled` property.
- `propTypes` and the `prop-types` peer dependency are removed. Types are in `src/index.d.ts`.

## Install

Pin a full commit SHA:

```json
"react-native-wheel-pick": "github:planfit/react-native-wheel-pick#<40-character commit SHA>",
"@react-native-picker/picker": ">=2.4.1"
```

Then rebuild the native app.

## Example code

```jsx
import { Picker } from 'react-native-wheel-pick';

<Picker
  style={{ backgroundColor: 'white', width: 300, height: 215 }}
  selectedValue='item4'
  pickerData={['item1', 'item2', 'item3', 'item4', 'item5', 'item6', 'item7']}
  onValueChange={value => { console.log(value) }}
/>

// pickerData also supports an array of objects.
// `label` is only shown in the UI; onValueChange returns `value`.
<Picker
  selectedValue='2'
  pickerData={[
    { value: '1', label: 'item1' },
    { value: '2', label: 'item2' },
  ]}
  onValueChange={value => { console.log(value) }}
/>

// Android only
<Picker
  textSize={20}
  selectTextColor='green'
  isShowSelectBackground={false} // Default is true
  selectBackgroundColor='#8080801A' // #rrggbbaa, always set 'aa'
  isShowSelectLine={false} // Default is true
  selectLineColor='black'
  selectLineSize={6} // Default is 4
  pickerData={['item1', 'item2']}
  onValueChange={value => { console.log(value) }}
/>
```

- iOS uses [@react-native-picker/picker](https://github.com/react-native-picker/picker).
- Android uses WheelPicker of [AigeStudio](https://github.com/AigeStudio/WheelPicker).

## Test

```
npm install --legacy-peer-deps
npm test
```

## How to change Font Family for Android

1. Goto `android/app/src/main/res/values/styles.xml`
2. Add this code `<item name="wheel_font_path">fonts/[FONT_NAME].ttf</item>`

Thanks to [@RMabroukS](https://github.com/TronNatthakorn/react-native-wheel-pick/issues/58)

Release notes up to 1.2.5 are in the [upstream README](https://github.com/TronNatthakorn/react-native-wheel-pick#release-note).

## License

    Copyright 2022 tron.natthakorn@engineer.com

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
