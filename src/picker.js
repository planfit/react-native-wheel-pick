// Modified by Planfit (https://github.com/planfit/react-native-wheel-pick).
import React, { Component } from 'react';
import { StyleSheet, View, Text, Platform } from 'react-native';
import WheelCurvedPicker from './WheelCurvedPicker';

const PickerItem = WheelCurvedPicker.Item;

const styles = StyleSheet.create({
  picker: {
    backgroundColor: '#d3d3d3',
    height: 220,
  },
});


export default class Picker extends Component {
  static defaultProps = {
    textColor: '#333',
    textSize: 26,
    itemStyle: null,
    // onValueChange: () => {}, // Require
    // pickerData: [''], // Require
    style: {},
    selectedValue: '',
  };

  state = {
    selectedValue: this.props.selectedValue,
  };

  handleChange = (selectedValue) => {
    this.setState({ selectedValue });
    this.props.onValueChange(selectedValue);
  };

  componentDidUpdate(prevProps) {
    if (prevProps.selectedValue !== this.props.selectedValue) {
      this.setState({ selectedValue: this.props.selectedValue });
    }
  }

  validateDeprecateProps = (oldProp = 'curtain', newProp = '') => {
    if(this.props){
      if(typeof this.props[oldProp] !== 'undefined'){
        if(newProp === ''){
          console.warn(`react-native-wheel-pick : "${oldProp}" Prop was deprecated. Please remove it for improve native performance.`)
        } else {
          console.warn(`react-native-wheel-pick : "${oldProp}" Prop was deprecated. Please use "${newProp}" instead.`)
        }
      }
    }
  }

  render() {
    const { pickerData, style, ...props } = this.props;

    if(Platform.OS === 'android'){
      //checkDeprecatedProp
      this.validateDeprecateProps('atmospheric');
      this.validateDeprecateProps('curved');
      this.validateDeprecateProps('visibleItemCount');
      this.validateDeprecateProps('itemSpace');
      this.validateDeprecateProps('curtain', 'isShowSelectBackground');
      this.validateDeprecateProps('curtainColor', 'selectBackgroundColor');

      this.validateDeprecateProps('indicator', 'isShowSelectLine');
      this.validateDeprecateProps('indicatorColor', 'selectLineColor');
      this.validateDeprecateProps('indicatorSize', 'selectLineSize');
    }

    const propsForWeb = { ...props }

    if(Platform.OS === 'web'){
      propsForWeb.textcolor = propsForWeb.textColor
      propsForWeb.textsize = propsForWeb.textSize

      propsForWeb.selecttextcolor = propsForWeb.selectTextColor
      propsForWeb.isshowselectbackground = propsForWeb.isShowSelectBackground?.toString()
      propsForWeb.selectbackgroundcolor = propsForWeb.selectBackgroundColor
      propsForWeb.isshowselectline = propsForWeb.isShowSelectLine?.toString()
      propsForWeb.selectlinecolor = propsForWeb.selectLineColor
      propsForWeb.selectlinesize = propsForWeb.selectLineSize

      delete propsForWeb.textColor
      delete propsForWeb.textSize

      delete propsForWeb.selectTextColor
      delete propsForWeb.isShowSelectBackground
      delete propsForWeb.selectBackgroundColor
      delete propsForWeb.isShowSelectLine
      delete propsForWeb.selectLineColor
      delete propsForWeb.selectLineSize
    }

    return (
      <WheelCurvedPicker
        {...(Platform.OS === 'web'? propsForWeb: props)}
        style={[styles.picker, style]}
        selectedValue={this.state.selectedValue}
        onValueChange={this.handleChange}
      >
        {pickerData.map((data, index) => (
          <PickerItem
            key={index}
            value={typeof data.value !== 'undefined' ? data.value : data.toString()}
            label={typeof data.label !== 'undefined' ? data.label : data.toString()}
            color={(Platform.OS === 'web'? propsForWeb.textcolor: props.textColor)}
          />
        ))}
      </WheelCurvedPicker>
    );
  }

  getValue() {
    return this.state.selectedValue;
  }
}
