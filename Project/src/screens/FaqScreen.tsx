import React, { useState } from 'react';
import {
  Image,
  LayoutAnimation,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  UIManager,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootTabNavigationProp } from '../navigation/types';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const BACK_ICON_IMAGE = require('../assets/images/icon-back.png');

export const FAQ_FRAME = {
  width: 402,
  height: 875,
  angle: '0deg',
  opacity: 1,
  background: '#FFFFFF',
} as const;

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'personal-info-secure',
    question: 'Is my personal information secure?',
    answer:
      'Yes. We use secure technologies and industry standard security measures to protect your personal and payment information.',
  },
  {
    id: 'cancel-reservation',
    question: 'Can I cancel my reservation?',
    answer:
      'Yes. You can view, modify, or cancel your upcoming reservations from the My Bookings section in Settings, subject to your booking cancellation policy.',
  },
  {
    id: 'track-daily-steps',
    question: 'How do I track my daily steps?',
    answer:
      'Once activity permissions are enabled, your daily steps and trail progress are automatically synced and visible in the Trails and Wellness sections.',
  },
  {
    id: 'checkin-checkout-times',
    question: 'What are the check-in and check-out times?',
    answer:
      'Standard check-in begins at 3:00 PM and check-out is until 12:00 PM. Early check-in or late check-out can be requested through concierge support.',
  },
  {
    id: 'access-saij-locations',
    question: 'How do I access SAIJ Locations?',
    answer:
      'You can browse all SAIJ Mountain Lodge locations, trails, and dining spots directly from the Home screen or the bottom navigation tabs.',
  },
  {
    id: 'change-language-preference',
    question: 'How do I change my language preference?',
    answer:
      'Open Settings, tap Change Language, choose English or العربية, and press Save Changes to apply your preferred language.',
  },
];

interface AccordionToggleIconProps {
  expanded: boolean;
}

function AccordionToggleIcon({ expanded }: AccordionToggleIconProps) {
  return (
    <View style={styles.toggleBadge}>
      <View style={styles.toggleBarHorizontal} />
      {!expanded && <View style={styles.toggleBarVertical} />}
    </View>
  );
}

interface FaqScreenProps {
  navigation?: RootTabNavigationProp<'Faq'>;
}

function FaqScreen({ navigation }: FaqScreenProps) {
  const insets = useSafeAreaInsets();
  const [expandedId, setExpandedId] = useState<string | null>(
    FAQ_ITEMS[0].id,
  );

  const bottomInset = Math.max(insets.bottom, 16);

  const handleToggleItem = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />

      {/* Top Header (402 x 132) */}
      <View style={styles.headerContainer}>
        <View style={styles.topBar}>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Back"
            activeOpacity={0.75}
            onPress={() => navigation?.goBack()}
            style={styles.backButton}>
            <Image
              source={BACK_ICON_IMAGE}
              style={styles.backButtonImage}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>FAQ</Text>

          <View style={styles.topBarSpacer} />
        </View>
      </View>

      {/* Scrollable FAQ Accordion List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: bottomInset + 24 },
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.faqList}>
          {FAQ_ITEMS.map(item => {
            const isExpanded = expandedId === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                accessibilityRole="button"
                accessibilityState={{ expanded: isExpanded }}
                accessibilityLabel={item.question}
                activeOpacity={0.85}
                onPress={() => handleToggleItem(item.id)}
                style={[
                  styles.faqCard,
                  isExpanded ? styles.faqCardExpanded : styles.faqCardCollapsed,
                ]}>
                <View style={styles.questionRow}>
                  <Text
                    style={[
                      styles.questionText,
                      isExpanded && styles.questionTextExpanded,
                    ]}>
                    {item.question}
                  </Text>
                  <AccordionToggleIcon expanded={isExpanded} />
                </View>

                {isExpanded && (
                  <Text style={styles.answerText}>{item.answer}</Text>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: FAQ_FRAME.background,
    opacity: FAQ_FRAME.opacity,
    transform: [{ rotate: FAQ_FRAME.angle }],
  },
  headerContainer: {
    width: '100%',
    maxWidth: FAQ_FRAME.width,
    alignSelf: 'center',
    height: 132,
    backgroundColor: '#EAE8DC',
    paddingTop: 74,
    paddingHorizontal: 16,
    justifyContent: 'flex-start',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: 12,
    backgroundColor: '#F6F5F0',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  backButtonImage: {
    width: 32,
    height: 32,
  },
  headerTitle: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '500',
    color: '#1C1E1B',
  },
  topBarSpacer: {
    width: 32,
  },
  scrollView: {
    flex: 1,
    backgroundColor: FAQ_FRAME.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: FAQ_FRAME.width,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 22,
  },
  faqList: {
    gap: 12,
  },
  faqCard: {
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  faqCardExpanded: {
    backgroundColor: '#F7F7F6',
    borderWidth: 1,
    borderColor: '#9E9F9B',
  },
  faqCardCollapsed: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EFEFED',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  questionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  questionText: {
    flex: 1,
    fontSize: 13.5,
    lineHeight: 19,
    fontWeight: '400',
    color: '#1C1E1B',
  },
  questionTextExpanded: {
    fontWeight: '600',
  },
  answerText: {
    marginTop: 8,
    fontSize: 12.5,
    lineHeight: 18.5,
    fontWeight: '400',
    color: '#7A7D79',
    paddingRight: 24,
  },
  toggleBadge: {
    width: 18,
    height: 18,
    borderRadius: 6,
    backgroundColor: '#2A3630',
    justifyContent: 'center',
    alignItems: 'center',
  },
  toggleBarHorizontal: {
    width: 8,
    height: 1.5,
    borderRadius: 1,
    backgroundColor: '#FFFFFF',
  },
  toggleBarVertical: {
    position: 'absolute',
    width: 1.5,
    height: 8,
    borderRadius: 1,
    backgroundColor: '#FFFFFF',
  },
});

export default FaqScreen;
