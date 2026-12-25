// Modified by Planfit (https://github.com/planfit/react-native-wheel-pick).
import React, { PureComponent } from 'react';
import { requireNativeComponent, View } from 'react-native';

const stateFromProps = (props) => {
  let selectedIndex = 0;

  const items = props.children.map(({ props: { value, label } }, index) => {
    if (value === props.selectedValue) {
      selectedIndex = index;
    }

    return { value, label };
  });

  return { selectedIndex, items };
};

class WheelCurvedPicker extends PureComponent {
  static defaultProps = {
    textSize: 26,
    textColor: '#333',
  };

  state = {
    selectedIndex: 0
  }

  onValueChange = ({ nativeEvent: { data } }) => {
    this.props.onValueChange(data);
  }

  // componentDidMount() {
  //   this.setState(stateFromProps(this.props));
  // }

  static getDerivedStateFromProps(nextProps) {
    return stateFromProps(nextProps)
  }

  render() {
    const { children, ...otherProps } = this.props;

    return (
      <WheelCurvedPickerNative
        {...otherProps}
        onValueChange={this.onValueChange}
        data={this.state.items}
        selectedIndex={parseInt(this.state.selectedIndex, 10)}
      />
    );
  }
}

class Item extends PureComponent {
  // These items don't get rendered directly.
  render = () => <></>;
}

WheelCurvedPicker.Item = Item;

const WheelCurvedPickerNative = requireNativeComponent('WheelCurvedPicker', WheelCurvedPicker);

export default WheelCurvedPicker;
