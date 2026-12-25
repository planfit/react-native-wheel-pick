// Modified by Planfit (https://github.com/planfit/react-native-wheel-pick).
package com.tron;

import com.aigestudio.wheelpicker.WheelPicker;
import com.aigestudio.wheelpicker.WheelPicker.OnWheelChangeListener;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.ReactContext;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.uimanager.UIManagerHelper;
import com.facebook.react.uimanager.events.Event;
import com.facebook.react.uimanager.events.EventDispatcher;

import java.util.List;

/**
 * Credit Author: Sam Yu
 */
public class ReactWheelCurvedPicker extends WheelPicker {

    private List<Object> mValueData;

    public ReactWheelCurvedPicker(ReactContext reactContext) {
        super(reactContext);

        setOnWheelChangeListener(new OnWheelChangeListener() {
            @Override
            public void onWheelScrolled(int offset) {
            }

            @Override
            public void onWheelSelected(int position) {
                // Log.d("onWheelSelected", "Wheel Selected");
                if (mValueData != null && position < mValueData.size()) {
                    EventDispatcher eventDispatcher =
                        UIManagerHelper.getEventDispatcherForReactTag(reactContext, getId());
                    if (eventDispatcher != null) {
                        eventDispatcher.dispatchEvent(new ItemSelectedEvent(
                            UIManagerHelper.getSurfaceId(ReactWheelCurvedPicker.this),
                            getId(),
                            mValueData.get(position)));
                    }
                }
            }

            @Override
            public void onWheelScrollStateChanged(int state) {
            }
        });
    }

    public void setValueData(List<Object> data) {
        mValueData = data;
    }
}

class ItemSelectedEvent extends Event<ItemSelectedEvent> {

    public static final String EVENT_NAME = "wheelCurvedPickerPageSelected";

    private final Object mValue;

    protected ItemSelectedEvent(int surfaceId, int viewTag, Object value) {
        super(surfaceId, viewTag);
        mValue = value;
    }

    @Override
    public String getEventName() {
        return EVENT_NAME;
    }

    // Every selection must reach JS, so do not merge pending events.
    @Override
    public boolean canCoalesce() {
        return false;
    }

    @Override
    protected WritableMap getEventData() {
        WritableMap eventData = Arguments.createMap();

        Class mValueClass = mValue.getClass();
        if (mValueClass == Integer.class) {
            eventData.putInt("data", (Integer) mValue);
        } else if (mValueClass == String.class) {
            eventData.putString("data", mValue.toString());
        }

        return eventData;
    }
}
