import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

import { EASE_OUT, motion } from '@/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const ease = Easing.bezier(...EASE_OUT);

/**
 * Pressable with physical press feedback: scales to 0.97 on press-in (120 ms,
 * strong ease-out) and back on release. With Reduce Motion it dims instead.
 */
export function PressableScale({
  style,
  scaleTo = 0.97,
  children,
  ...props
}: Omit<PressableProps, 'style'> & { style?: StyleProp<ViewStyle>; scaleTo?: number }) {
  const reduce = useReducedMotion();
  const pressed = useSharedValue(0);
  const animated = useAnimatedStyle(() => {
    const p = pressed.get();
    return reduce ? { opacity: 1 - p * 0.25 } : { transform: [{ scale: 1 - p * (1 - scaleTo) }] };
  });
  return (
    <AnimatedPressable
      pressRetentionOffset={{ top: 12, bottom: 12, left: 12, right: 12 }}
      {...props}
      onPressIn={(e) => {
        pressed.set(withTiming(1, { duration: motion.press, easing: ease }));
        props.onPressIn?.(e);
      }}
      onPressOut={(e) => {
        pressed.set(withTiming(0, { duration: motion.fast, easing: ease }));
        props.onPressOut?.(e);
      }}
      style={[style, animated]}
    >
      {children}
    </AnimatedPressable>
  );
}
