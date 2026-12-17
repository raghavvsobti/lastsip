import * as WebBrowser from 'expo-web-browser';
import { Pressable, View } from 'react-native';

import { SOURCE_URLS, sourceLabel } from '@/config/sources';
import { after } from '@/content';
import { sourcesOf, stripSources } from '@/logic/copy';
import { spacing, useColors } from '@/theme';

import { Txt } from './text';

/** Opens a source link ("Source"). */
export function SourceLinks({ tags }: { tags: readonly string[] }) {
  const c = useColors();
  const unique = [...new Set(tags)];
  if (!unique.length) return null;
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
      {unique.map((t) => (
        <Pressable
          key={t}
          accessibilityRole="link"
          accessibilityLabel={`${after.timeline.source}: ${sourceLabel(t)}`}
          onPress={() => SOURCE_URLS[t] && void WebBrowser.openBrowserAsync(SOURCE_URLS[t]).catch(() => undefined)}
          hitSlop={8}
          style={{ minHeight: 44, justifyContent: 'center' }}
        >
          <Txt variant="caption" style={{ color: c.primary, textDecorationLine: 'underline' }}>
            {`${after.timeline.source}: ${sourceLabel(t)}`}
          </Txt>
        </Pressable>
      ))}
    </View>
  );
}

/**
 * Paragraphs from the approved copy. Source tags such as [NHS] are removed from
 * the text and shown as source links underneath.
 */
export function Paragraphs({ lines, variant = 'bodyLarge', numbered }: { lines: readonly string[]; variant?: 'body' | 'bodyLarge' | 'callout'; numbered?: boolean }) {
  const c = useColors();
  const tags = lines.flatMap(sourcesOf);
  return (
    <View style={{ gap: spacing.sm }}>
      {lines.map((line, i) => numbered ? (
        <View key={i} style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start' }} accessible>
          <View style={{ minWidth: 30, minHeight: 30, paddingHorizontal: spacing.xs, borderRadius: 15, backgroundColor: c.primaryTint, justifyContent: 'center' }}>
            <Txt variant="label" style={{ color: c.onPrimaryTint, textAlign: 'center' }}>{i + 1}</Txt>
          </View>
          <Txt variant={variant} style={{ flex: 1 }}>{stripSources(line)}</Txt>
        </View>
      ) : (
        <Txt key={i} variant={variant}>{stripSources(line)}</Txt>
      ))}
      <SourceLinks tags={tags} />
    </View>
  );
}

export function Bullets({ items, variant = 'body' }: { items: readonly string[]; variant?: 'body' | 'callout' | 'bodyLarge' }) {
  const c = useColors();
  return (
    <View style={{ gap: spacing.xs }}>
      {items.map((t, i) => (
        <View key={i} style={{ flexDirection: 'row', gap: spacing.sm }}>
          <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.primary, marginTop: 10 }} />
          <Txt variant={variant} style={{ flex: 1 }}>
            {stripSources(t)}
          </Txt>
        </View>
      ))}
    </View>
  );
}
