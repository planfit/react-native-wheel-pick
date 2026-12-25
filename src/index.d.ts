// Modified by Planfit (https://github.com/planfit/react-native-wheel-pick).
import { Component } from 'react';
import { ColorValue, ViewProps } from 'react-native';

export type PickerValue = string | number;

export interface PickerProps extends ViewProps {
  pickerData: ReadonlyArray<PickerValue | { value: PickerValue; label: string }>;
  onValueChange: (value: any) => void;
  selectedValue?: PickerValue;
  textColor?: ColorValue;
  textSize?: number;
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
