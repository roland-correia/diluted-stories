// A space's community, as on the website (components/Community.astro). It isn't open yet:
// this shows the rules, and the filter that will check each post. For adults only.

import { useEffect, useState } from 'react';
import { Linking, TextInput, View } from 'react-native';
import { grown } from '../../../client/src/text-scale';
import { useTheme } from '../theme';
import { Button, T } from '../ui';
import { care, checkPost, MAX_POST, rules, starters, type FilterResult, type Space } from '../website';
import { Bullets, Group, TermList } from './cards';

export function Community({ space }: { space: Space }) {
  const t = useTheme();
  const [text, setText] = useState('');
  const [result, setResult] = useState<FilterResult | null>(null);
  const [needsHelp, setNeedsHelp] = useState(false);
  // Words about danger bring up where to get help as they are typed, without waiting for the button.
  useEffect(() => {
    const timer = setTimeout(() => setNeedsHelp(checkPost(text).needsHelp), 400);
    return () => clearTimeout(timer);
  }, [text]);
  const tel = (label: string, number: string) => (
    <T link w={700} color={t.okay.ink} onPress={() => Linking.openURL(`tel:${number}`).catch(() => undefined)} style={{ textDecorationLine: 'underline' }}>
      {/* A number stays on one line. */}
      {label.replace(/ /g, '\u00a0')}
    </T>
  );
  const notice = { gap: 6, padding: t.rem, borderRadius: 18, borderWidth: 1, borderColor: t.okay.line, backgroundColor: t.okay.bg } as const;
  const questions = starters[space.id] ?? [];
  return (
    <>
      <T color={t.muted} reading>
        {space.community}
      </T>
      <View style={notice}>
        <T w={700} color={t.okay.ink}>
          Not open yet
        </T>
        <T size="sm" color={t.okay.ink} lh={1.55}>
          It opens when there are people to read every post before it appears. You can try the filter now: what you type stays on this screen.
        </T>
      </View>
      <Group title="Filter">
        {questions.length ? (
          <View style={{ gap: 6 }}>
            <T size="sm" color={t.muted}>
              Something to start with
            </T>
            <Bullets items={questions} size="sm" />
          </View>
        ) : null}
        <T w={700}>Your words</T>
        <TextInput
          keyboardAppearance={t.scheme}
          accessibilityLabel="Your words"
          accessibilityHint="Words only. No names, links or contact details."
          value={text}
          onChangeText={(value) => {
            setText(value);
            // After the first try, the list keeps up as things are put right.
            setResult((r) => (r && !r.ok ? checkPost(value) : null));
          }}
          multiline
          maxLength={MAX_POST + 200}
          placeholder={'Say "my son" or "my manager", not their name'}
          placeholderTextColor={t.muted}
          allowFontScaling={false}
          style={[t.font(400), { minHeight: t.rem * 8, padding: t.rem * 0.9, borderRadius: 18, borderWidth: 1, borderColor: t.line, backgroundColor: t.surface, color: t.ink, fontSize: grown(t.size('base'), t.scale), textAlignVertical: 'top' }]}
        />
        <T size="sm" color={t.muted}>
          Words only. No names, links or contact details.
        </T>
        {result && result.problems.length ? (
          <View accessibilityLiveRegion="polite" style={{ gap: 8, padding: t.rem * 0.9, borderRadius: 12, borderWidth: 1, borderColor: t.risky.line, backgroundColor: t.risky.bg }}>
            {result.problems.map((p) => (
              <T key={`${p.kind}${p.found}`} size="sm" color={t.risky.ink} lh={1.5}>
                {p.found ? (
                  <T size="sm" w={700} color={t.risky.ink}>
                    “{p.found}”{' '}
                  </T>
                ) : null}
                {p.message}
              </T>
            ))}
          </View>
        ) : null}
        {needsHelp ? (
          <View accessibilityLiveRegion="polite" style={notice}>
            <T w={700} color={t.okay.ink}>
              Are you or someone else in danger?
            </T>
            <T size="sm" color={t.okay.ink} lh={1.55}>
              If anyone is in danger now, call {tel('999', '999')}. Samaritans are free on {tel('116 123', '116123')}, day or night.
            </T>
            <T size="sm" color={t.okay.ink} lh={1.55}>
              For abuse at home, the National Domestic Abuse Helpline is free on {tel('0808 2000 247', '08082000247')}. Worried about a child? Call the NSPCC on {tel('0808 800 5000', '08088005000')}.
            </T>
          </View>
        ) : null}
        <Button label="Check my words" onPress={() => setResult(checkPost(text))} />
        {result?.ok ? (
          <View accessibilityLiveRegion="polite" style={{ padding: t.rem * 0.9, borderRadius: 12, borderWidth: 1, borderColor: t.best.line, backgroundColor: t.best.bg }}>
            <T size="sm" w={600} color={t.best.ink}>
              The filter found nothing to change. When the community opens, a person would read this next.
            </T>
          </View>
        ) : null}
      </Group>
      <Group title="Rules">
        <TermList items={rules} />
      </Group>
      <Group title="Moderation">
        <TermList items={care} />
      </Group>
    </>
  );
}
