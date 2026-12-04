import React, { ComponentRef, useRef, useState } from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootTabNavigationProp } from '../navigation/types';

const BACK_ICON_IMAGE = require('../assets/images/icon-back.png');

export const TERMS_POLICIES_FRAME = {
  width: 402,
  angle: '0deg',
  opacity: 1,
  background: '#FFFFFF',
} as const;

type PolicyTab = 'terms' | 'privacy';

interface PolicyBlock {
  type: 'paragraph' | 'subheading' | 'bullets';
  text?: string;
  items?: string[];
}

interface PolicySection {
  title: string;
  blocks: PolicyBlock[];
}

const TERMS_INTRO =
  'Welcome to SAIJ Mountain Lodge by Mantis. By accessing or using our application, you agree to comply with and be bound by the following Terms and Conditions. Please read them carefully.';

const TERMS_SECTIONS: PolicySection[] = [
  {
    title: '1. Acceptance of Terms',
    blocks: [
      {
        type: 'paragraph',
        text: 'By creating an account, browsing the App, making reservations, or using any services offered through the App, you acknowledge that you have read, understood, and agreed to these Terms & Conditions.',
      },
    ],
  },
  {
    title: '2. Eligibility',
    blocks: [
      {
        type: 'paragraph',
        text: 'You must be at least 18 years old or the legal age of majority in your jurisdiction to create an account or make hotel reservations through the App.\nBy using the App, you confirm that:',
      },
      {
        type: 'bullets',
        items: [
          'The information you provide is accurate and complete.',
          'You are legally authorized to enter into binding agreements.',
          'You will use the App only for lawful purposes.',
        ],
      },
    ],
  },
  {
    title: '3. Payments',
    blocks: [
      {
        type: 'paragraph',
        text: 'Payments made through the App must use valid and authorized payment methods.',
      },
      {
        type: 'paragraph',
        text: 'Users agree that:',
      },
      {
        type: 'bullets',
        items: [
          'All payment information provided is accurate.',
          'Charges may include taxes, fees, and service charges.',
          'Failed or declined transactions may result in cancellation of bookings.',
        ],
      },
      {
        type: 'paragraph',
        text: 'We use secure third-party payment providers to process transactions.',
      },
    ],
  },
  {
    title: '4. Intellectual Property',
    blocks: [
      {
        type: 'paragraph',
        text: 'All content within , including tests, questions, design, text, graphics, and software, is the property of  and is protected by applicable intellectual property laws.\nYou may not reproduce or reuse any content without written permission.',
      },
    ],
  },
  {
    title: '5. Modifications to Terms',
    blocks: [
      {
        type: 'paragraph',
        text: 'We reserve the right to update or modify these Terms & Conditions at any time.',
      },
      {
        type: 'paragraph',
        text: 'Changes become effective immediately upon publication within the App. Continued use of the App after updates constitutes acceptance of the revised terms.',
      },
    ],
  },
  {
    title: '6. Governing Law',
    blocks: [
      {
        type: 'paragraph',
        text: 'These Terms & Conditions shall be governed by and interpreted in accordance with applicable local laws and regulations.',
      },
      {
        type: 'paragraph',
        text: 'Any disputes arising from the use of the App shall be subject to the jurisdiction of the relevant courts.',
      },
    ],
  },
  {
    title: '7. Contact Information',
    blocks: [
      {
        type: 'paragraph',
        text: 'For support, questions, or concerns regarding these Terms & Conditions, users may contact customer support through the App or official support channels.',
      },
    ],
  },
  {
    title: '8. Acknowledgement',
    blocks: [
      {
        type: 'paragraph',
        text: 'By continuing to use the App, you acknowledge that you have read and agreed to these Terms & Conditions.',
      },
    ],
  },
];

const PRIVACY_INTRO =
  'SAIJ Mountain Lodge by Mantis respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you use our application.';

const PRIVACY_SECTIONS: PolicySection[] = [
  {
    title: '1. Information We Collect',
    blocks: [
      {
        type: 'subheading',
        text: 'a. Personal Information',
      },
      {
        type: 'paragraph',
        text: 'We may collect the following:',
      },
      {
        type: 'bullets',
        items: [
          'Name',
          'Email address',
          'Phone number (if provided)',
          'Login credentials',
        ],
      },
      {
        type: 'subheading',
        text: 'b. Device Information',
      },
      {
        type: 'bullets',
        items: [
          'Device type and model',
          'Operating system',
          'IP address',
          'App version',
        ],
      },
    ],
  },
  {
    title: '2. How We Use Your Information',
    blocks: [
      {
        type: 'paragraph',
        text: 'We use collected information to:',
      },
      {
        type: 'bullets',
        items: [
          'Process hotel bookings and payments',
          'Provide customer support',
          'Personalize user experiences',
          'Send booking confirmations and updates',
          'Improve App performance and services',
          'Offer promotions, rewards, and recommendations',
          'Ensure account security and fraud prevention',
          'Comply with legal and regulatory obligations',
        ],
      },
    ],
  },
  {
    title: '3. Marketing Communications',
    blocks: [
      {
        type: 'paragraph',
        text: 'Users may receive:',
      },
      {
        type: 'bullets',
        items: [
          'Promotional offers',
          'Loyalty program updates',
          'Travel recommendations',
          'Service announcements',
        ],
      },
      {
        type: 'paragraph',
        text: 'Users can opt out of marketing communications at any time through account settings or unsubscribe links.',
      },
    ],
  },
  {
    title: '4. Data Retention',
    blocks: [
      {
        type: 'paragraph',
        text: 'We retain personal information only for as long as necessary to:',
      },
      {
        type: 'bullets',
        items: [
          'Fulfill booking and service obligations',
          'Maintain legal and financial records',
          'Resolve disputes',
          'Enforce agreements',
          'Comply with applicable laws',
        ],
      },
      {
        type: 'paragraph',
        text: 'Retention periods may vary depending on local regulations.',
      },
    ],
  },
  {
    title: '5. Data Security',
    blocks: [
      {
        type: 'paragraph',
        text: 'We implement appropriate technical and organizational safeguards to protect your information, including:',
      },
      {
        type: 'bullets',
        items: [
          'Encryption technologies',
          'Secure servers and networks',
          'Access controls and authentication measures',
          'Monitoring systems for fraud prevention',
        ],
      },
      {
        type: 'paragraph',
        text: 'While we strive to protect your data, no digital platform can guarantee absolute security.',
      },
    ],
  },
  {
    title: '6. International Data Transfers',
    blocks: [
      {
        type: 'paragraph',
        text: 'As a global hospitality company, your information may be transferred to and processed in countries outside your place of residence.',
      },
      {
        type: 'paragraph',
        text: 'We take reasonable measures to ensure that international transfers comply with applicable privacy and data protection laws.',
      },
    ],
  },
  {
    title: "7. Children's Privacy",
    blocks: [
      {
        type: 'paragraph',
        text: 'The App is not intended for children under the age of 18.\nWe do not knowingly collect personal information from minors without parental or legal guardian consent.',
      },
    ],
  },
  {
    title: '8. Contact Us',
    blocks: [
      {
        type: 'paragraph',
        text: 'For questions, concerns, or requests related to this Privacy Policy or personal data, users may contact customer support through the App or official communication channels.',
      },
    ],
  },
];

interface TermsPoliciesScreenProps {
  navigation?: RootTabNavigationProp<'TermsPolicies'>;
}

function TermsPoliciesScreen({ navigation }: TermsPoliciesScreenProps) {
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [activeTab, setActiveTab] = useState<PolicyTab>('terms');

  const bottomInset = Math.max(insets.bottom, 16);
  const introText = activeTab === 'terms' ? TERMS_INTRO : PRIVACY_INTRO;
  const sections = activeTab === 'terms' ? TERMS_SECTIONS : PRIVACY_SECTIONS;

  const handleSelectTab = (tab: PolicyTab) => {
    setActiveTab(tab);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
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

          <Text style={styles.headerTitle}>Terms & Conditions</Text>

          <View style={styles.topBarSpacer} />
        </View>
      </View>

      {/* Top Segmented Tabs */}
      <View style={styles.tabsBar}>
        <TouchableOpacity
          accessibilityRole="tab"
          accessibilityState={{ selected: activeTab === 'terms' }}
          activeOpacity={0.75}
          onPress={() => handleSelectTab('terms')}
          style={[
            styles.tabItem,
            activeTab === 'terms' && styles.tabItemActive,
          ]}>
          <Text
            style={[
              styles.tabLabel,
              activeTab === 'terms' && styles.tabLabelActive,
            ]}>
            Terms & Conditions
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          accessibilityRole="tab"
          accessibilityState={{ selected: activeTab === 'privacy' }}
          activeOpacity={0.75}
          onPress={() => handleSelectTab('privacy')}
          style={[
            styles.tabItem,
            activeTab === 'privacy' && styles.tabItemActive,
          ]}>
          <Text
            style={[
              styles.tabLabel,
              activeTab === 'privacy' && styles.tabLabelActive,
            ]}>
            Privacy Policy
          </Text>
        </TouchableOpacity>
      </View>

      {/* Scrollable Document Body */}
      <ScrollView
        ref={scrollRef}
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: bottomInset + 28 },
        ]}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.lastUpdated}>Last Updated: 23 January 2026</Text>
        <Text style={styles.bodyText}>{introText}</Text>

        {sections.map(section => (
          <View key={section.title} style={styles.sectionBlock}>
            <Text style={styles.sectionTitle}>{section.title}</Text>

            {section.blocks.map((block, index) => {
              if (block.type === 'subheading') {
                return (
                  <Text
                    key={`${section.title}-sub-${index}`}
                    style={styles.subheading}>
                    {block.text}
                  </Text>
                );
              }

              if (block.type === 'bullets') {
                return (
                  <View
                    key={`${section.title}-bullets-${index}`}
                    style={styles.bulletList}>
                    {block.items?.map(bullet => (
                      <View key={bullet} style={styles.bulletRow}>
                        <Text style={styles.bulletDot}>•</Text>
                        <Text style={styles.bulletText}>{bullet}</Text>
                      </View>
                    ))}
                  </View>
                );
              }

              return (
                <Text
                  key={`${section.title}-p-${index}`}
                  style={styles.paragraphSpacing}>
                  {block.text}
                </Text>
              );
            })}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: TERMS_POLICIES_FRAME.background,
    opacity: TERMS_POLICIES_FRAME.opacity,
    transform: [{ rotate: TERMS_POLICIES_FRAME.angle }],
  },
  headerContainer: {
    width: '100%',
    maxWidth: TERMS_POLICIES_FRAME.width,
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
  tabsBar: {
    width: '100%',
    maxWidth: TERMS_POLICIES_FRAME.width,
    alignSelf: 'center',
    flexDirection: 'row',
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E5E2',
    backgroundColor: TERMS_POLICIES_FRAME.background,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabItemActive: {
    borderBottomColor: '#4A3830',
  },
  tabLabel: {
    fontSize: 13.5,
    fontWeight: '400',
    color: '#9A9D99',
  },
  tabLabelActive: {
    fontWeight: '600',
    color: '#4A3830',
  },
  scrollView: {
    flex: 1,
    backgroundColor: TERMS_POLICIES_FRAME.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: TERMS_POLICIES_FRAME.width,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  lastUpdated: {
    fontSize: 13.5,
    lineHeight: 20,
    fontWeight: '600',
    color: '#1C1E1B',
    marginBottom: 14,
  },
  bodyText: {
    fontSize: 13,
    lineHeight: 19.5,
    color: '#6E716D',
  },
  sectionBlock: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: '#1C1E1B',
    marginBottom: 8,
  },
  subheading: {
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '600',
    color: '#1C1E1B',
    marginTop: 8,
    marginBottom: 4,
  },
  paragraphSpacing: {
    fontSize: 13,
    lineHeight: 19.5,
    color: '#6E716D',
    marginTop: 6,
  },
  bulletList: {
    marginTop: 4,
    marginBottom: 4,
    paddingLeft: 8,
    gap: 4,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  bulletDot: {
    fontSize: 13,
    lineHeight: 19.5,
    color: '#6E716D',
  },
  bulletText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19.5,
    color: '#6E716D',
  },
});

export default TermsPoliciesScreen;
