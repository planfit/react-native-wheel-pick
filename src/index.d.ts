// Modified by Planfit (https://github.com/planfit/react-native-wheel-pick).
import { Component } from 'react';
import { ColorValue, StyleProp, ViewStyle } from 'react-native';

export type PickerValue = string | number;

export interface PickerProps {
  pickerData: ReadonlyArray<PickerValue | { value: PickerValue; label: string }>;
  onValueChange: (value: any) => void;
  selectedValue?: PickerValue;
  style?: StyleProp<ViewStyle>;
  textColor?: ColorValue;
  textSize?: number;
  testID?: string;
  /** Android only */
  selectTextColor?: ColorValue;
  /** Android only */
  isShowSelectBackground?: boolean;
  /** Android only */
  selectBackgroundColor?: ColorValue;
  /** Android only */
  isShowSelectLine?: boolean;
  /** Android only */
  selectLineColor?: ColorValue;
  /** Android only */
  selectLineSize?: number;
}

export declare class Picker extends Component<PickerProps> {
  getValue(): any;
}
