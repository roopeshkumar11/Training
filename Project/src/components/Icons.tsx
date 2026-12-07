import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface IconProps {
  color?: string;
  size?: number;
}

/** Outlined bell icon for notifications. */
export const BellIcon: React.FC<IconProps> = ({
  color = '#FFFFFF',
  size = 20,
}) => {
  const s = size / 20;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={{
          width: 2.5 * s,
          height: 2 * s,
          borderTopLeftRadius: 2 * s,
          borderTopRightRadius: 2 * s,
          backgroundColor: color,
        }}
      />
      <View
        style={[
          styles.noBorderBottom,
          {
            width: 11 * s,
            height: 9.5 * s,
            borderTopLeftRadius: 5.5 * s,
            borderTopRightRadius: 5.5 * s,
            borderWidth: 1.6 * s,
            borderColor: color,
          },
        ]}
      />
      <View
        style={{
          width: 14 * s,
          height: 1.6 * s,
          backgroundColor: color,
          borderRadius: 1 * s,
        }}
      />
      <View
        style={[
          styles.noBorderTop,
          {
            width: 4 * s,
            height: 2.2 * s,
            borderBottomLeftRadius: 2 * s,
            borderBottomRightRadius: 2 * s,
            borderWidth: 1.5 * s,
            borderColor: color,
          },
        ]}
      />
    </View>
  );
};

/** Outlined speech bubble icon for messages/concierge chat. */
export const ChatIcon: React.FC<IconProps> = ({
  color = '#FFFFFF',
  size = 20,
}) => {
  const s = size / 20;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={[
          styles.chatBubble,
          {
            width: 15 * s,
            height: 12.5 * s,
            borderRadius: 6 * s,
            borderBottomLeftRadius: 2 * s,
            borderWidth: 1.6 * s,
            borderColor: color,
            gap: 2 * s,
          },
        ]}>
        <View
          style={{
            width: 1.8 * s,
            height: 1.8 * s,
            borderRadius: 1 * s,
            backgroundColor: color,
          }}
        />
        <View
          style={{
            width: 1.8 * s,
            height: 1.8 * s,
            borderRadius: 1 * s,
            backgroundColor: color,
          }}
        />
        <View
          style={{
            width: 1.8 * s,
            height: 1.8 * s,
            borderRadius: 1 * s,
            backgroundColor: color,
          }}
        />
      </View>
    </View>
  );
}
;

/** Outlined gear icon for settings. */
export const SettingsIcon: React.FC<IconProps> = ({
  color = '#FFFFFF',
  size = 20,
}) => {
  const s = size / 20;
  const toothBase = {
    width: 3 * s,
    height: 3 * s,
    backgroundColor: color,
    borderRadius: 0.8 * s,
  };
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={[
          styles.iconBox,
          {
            width: 13 * s,
            height: 13 * s,
            borderRadius: 6.5 * s,
            borderWidth: 1.8 * s,
            borderColor: color,
          },
        ]}>
        <View
          style={{
            width: 4.5 * s,
            height: 4.5 * s,
            borderRadius: 2.25 * s,
            borderWidth: 1.5 * s,
            borderColor: color,
          }}
        />
      </View>
      <View style={[styles.absolute, toothBase, { top: 1 * s }]} />
      <View style={[styles.absolute, toothBase, { bottom: 1 * s }]} />
      <View style={[styles.absolute, toothBase, { left: 1 * s }]} />
      <View style={[styles.absolute, toothBase, { right: 1 * s }]} />
    </View>
  );
};

/** Outlined house icon for Home tab. */
export const HomeIcon: React.FC<IconProps> = ({
  color = '#FFFFFF',
  size = 20,
}) => {
  const s = size / 20;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={{
          width: 11 * s,
          height: 11 * s,
          borderTopWidth: 1.7 * s,
          borderLeftWidth: 1.7 * s,
          borderColor: color,
          transform: [{ rotate: '45deg' }, { translateY: 3.5 * s }],
        }}
      />
      <View
        style={[
          styles.homeBody,
          {
            width: 13 * s,
            height: 8.5 * s,
            borderWidth: 1.7 * s,
            borderBottomLeftRadius: 2 * s,
            borderBottomRightRadius: 2 * s,
            borderColor: color,
            marginTop: -2.5 * s,
          },
        ]}>
        <View
          style={[
            styles.noBorderBottom,
            {
              width: 4 * s,
              height: 4.5 * s,
              borderWidth: 1.4 * s,
              borderTopLeftRadius: 2 * s,
              borderTopRightRadius: 2 * s,
              borderColor: color,
            },
          ]}
        />
      </View>
    </View>
  );
}
;

/** Outlined calendar icon for Schedule/Bookings tab. */
export const CalendarIcon: React.FC<IconProps> = ({
  color = '#5D635C',
  size = 20,
}) => {
  const s = size / 20;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View style={styles.rowGap4}>
        <View
          style={{
            width: 1.6 * s,
            height: 3 * s,
            backgroundColor: color,
            borderRadius: 1 * s,
          }}
        />
        <View
          style={{
            width: 1.6 * s,
            height: 3 * s,
            backgroundColor: color,
            borderRadius: 1 * s,
          }}
        />
      </View>
      <View
        style={{
          width: 14.5 * s,
          height: 12.5 * s,
          borderRadius: 2.5 * s,
          borderWidth: 1.5 * s,
          borderColor: color,
          marginTop: -1 * s,
          paddingTop: 3.5 * s,
        }}>
        <View
          style={[
            styles.fullWidth,
            {
              height: 1.3 * s,
              backgroundColor: color,
            },
          ]}
        />
      </View>
    </View>
  );
}
;

/** Winding trail/route icon for Trails tab. */
export const RouteIcon: React.FC<IconProps> = ({
  color = '#5D635C',
  size = 20,
}) => {
  const s = size / 20;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={[
          styles.alignCenter,
          {
            width: 13 * s,
            height: 6 * s,
            borderTopWidth: 1.5 * s,
            borderRightWidth: 1.5 * s,
            borderBottomWidth: 1.5 * s,
            borderTopRightRadius: 3 * s,
            borderBottomRightRadius: 3 * s,
            borderColor: color,
          },
        ]}
      />
      <View
        style={{
          width: 13 * s,
          height: 6 * s,
          borderLeftWidth: 1.5 * s,
          borderBottomWidth: 1.5 * s,
          borderBottomLeftRadius: 3 * s,
          borderColor: color,
          marginTop: -1.5 * s,
        }}
      />
    </View>
  );
};

/** Lodge/info tag icon for Stay tab. */
export const LodgeIcon: React.FC<IconProps> = ({
  color = '#5D635C',
  size = 20,
}) => {
  const s = size / 20;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={[
          styles.iconBox,
          {
            width: 13 * s,
            height: 14 * s,
            borderRadius: 2.5 * s,
            borderTopLeftRadius: 5.5 * s,
            borderTopRightRadius: 5.5 * s,
            borderWidth: 1.5 * s,
            borderColor: color,
            gap: 1.8 * s,
          },
        ]}>
        <View
          style={{
            width: 2 * s,
            height: 2 * s,
            borderRadius: 1 * s,
            backgroundColor: color,
          }}
        />
        <View
          style={{
            width: 1.8 * s,
            height: 4.5 * s,
            borderRadius: 1 * s,
            backgroundColor: color,
          }}
        />
      </View>
    </View>
  );
}
;

/** Stacked stone/spa icon for Wellness tab. */
export const WellnessIcon: React.FC<IconProps> = ({
  color = '#5D635C',
  size = 20,
}) => {
  const s = size / 20;
  return (
    <View style={[styles.iconBox, { width: size, height: size, gap: 1.8 * s }]}>
      <View
        style={{
          width: 6 * s,
          height: 3.5 * s,
          borderRadius: 2 * s,
          borderWidth: 1.4 * s,
          borderColor: color,
        }}
      />
      <View
        style={{
          width: 11 * s,
          height: 4 * s,
          borderRadius: 2 * s,
          borderWidth: 1.4 * s,
          borderColor: color,
        }}
      />
      <View
        style={{
          width: 15 * s,
          height: 4.2 * s,
          borderRadius: 2 * s,
          borderWidth: 1.4 * s,
          borderColor: color,
        }}
      />
    </View>
  );
};

/** Cloche dome icon for Dining tab. */
export const DiningIcon: React.FC<IconProps> = ({
  color = '#5D635C',
  size = 20,
}) => {
  const s = size / 20;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={{
          width: 3 * s,
          height: 2 * s,
          borderRadius: 1.5 * s,
          backgroundColor: color,
        }}
      />
      <View
        style={[
          styles.noBorderBottom,
          {
            width: 14 * s,
            height: 8.5 * s,
            borderTopLeftRadius: 7 * s,
            borderTopRightRadius: 7 * s,
            borderWidth: 1.5 * s,
            borderColor: color,
          },
        ]}
      />
      <View
        style={{
          width: 17 * s,
          height: 1.6 * s,
          borderRadius: 1 * s,
          backgroundColor: color,
        }}
      />
    </View>
  );
};

/** Right-pointing chevron for list rows. */
export const ChevronRightIcon: React.FC<IconProps> = ({
  color = '#1C1E1B',
  size = 14,
}) => {
  const stroke = Math.max(1.5, size * 0.12);
  const arm = size * 0.55;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={{
          width: arm,
          height: arm,
          borderTopWidth: stroke,
          borderRightWidth: stroke,
          borderColor: color,
          transform: [{ rotate: '45deg' }, { translateX: -size * 0.1 }],
        }}
      />
    </View>
  );
};

/** Green WhatsApp badge icon for consultation CTA. */
export const WhatsAppIcon: React.FC<IconProps> = ({
  color = '#25D366',
  size = 20,
}) => {
  const s = size / 20;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={[
          styles.iconBox,
          {
            width: 17 * s,
            height: 17 * s,
            borderRadius: 8.5 * s,
            borderBottomLeftRadius: 3 * s,
            backgroundColor: color,
          },
        ]}>
        <View
          style={[
            styles.whatsappPhone,
            {
              width: 8.5 * s,
              height: 5.5 * s,
              borderLeftWidth: 2.2 * s,
              borderBottomWidth: 2.2 * s,
              borderBottomLeftRadius: 4 * s,
              transform: [{ rotate: '-45deg' }, { translateY: -0.8 * s }],
            },
          ]}
        />
      </View>
    </View>
  );
}
;

/** Outlined calendar icon with clock/plus badge for Book a Consultation. */
export const ConsultationCalendarIcon: React.FC<IconProps> = ({
  color = '#2A3630',
  size = 20,
}) => {
  const s = size / 20;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View style={styles.rowGap4}>
        <View
          style={{
            width: 1.5 * s,
            height: 2.8 * s,
            backgroundColor: color,
            borderRadius: 1 * s,
          }}
        />
        <View
          style={{
            width: 1.5 * s,
            height: 2.8 * s,
            backgroundColor: color,
            borderRadius: 1 * s,
          }}
        />
      </View>
      <View
        style={{
          width: 14 * s,
          height: 12 * s,
          borderRadius: 2.5 * s,
          borderWidth: 1.4 * s,
          borderColor: color,
          marginTop: -1 * s,
          paddingTop: 3.2 * s,
        }}>
        <View
          style={[
            styles.fullWidth,
            {
              height: 1.2 * s,
              backgroundColor: color,
            },
          ]}
        />
      </View>
      <View
        style={[
          styles.absolute,
          styles.iconBox,
          styles.consultationBadge,
          {
            right: 1 * s,
            bottom: 1.5 * s,
            width: 7 * s,
            height: 7 * s,
            borderRadius: 3.5 * s,
            borderWidth: 1.2 * s,
            borderColor: color,
          },
        ]}
      />
    </View>
  );
};

/** Left-pointing chevron for back navigation buttons. */
export function ChevronLeftIcon({
  color = '#1C1E1B',
  size = 14,
}: IconProps) {
  const stroke = Math.max(1.6, size * 0.13);
  const arm = size * 0.55;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={{
          width: arm,
          height: arm,
          borderBottomWidth: stroke,
          borderLeftWidth: stroke,
          borderColor: color,
          transform: [{ rotate: '45deg' }, { translateX: size * 0.1 }],
        }}
      />
    </View>
  );
}

/** Outlined pencil icon for edit actions. */
export function PencilIcon({ color = '#1C1E1B', size = 18 }: IconProps) {
  const s = size / 18;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={{
          width: 4.5 * s,
          height: 11 * s,
          borderWidth: 1.5 * s,
          borderColor: color,
          borderRadius: 1 * s,
          transform: [{ rotate: '45deg' }],
        }}
      />
      <View
        style={[
          styles.absolute,
          {
            left: 3 * s,
            bottom: 3 * s,
            width: 3 * s,
            height: 3 * s,
            borderLeftWidth: 1.5 * s,
            borderBottomWidth: 1.5 * s,
            borderColor: color,
          },
        ]}
      />
    </View>
  );
}

/** Outlined question circle icon for Contact Us. */
export function HelpCircleIcon({ color = '#5D635C', size = 18 }: IconProps) {
  const s = size / 18;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={[
          styles.iconBox,
          {
            width: 15.5 * s,
            height: 15.5 * s,
            borderRadius: 7.75 * s,
            borderWidth: 1.4 * s,
            borderColor: color,
          },
        ]}>
        <Text
          style={[
            styles.glyphText,
            { color, fontSize: 10 * s, lineHeight: 12 * s },
          ]}>
          ?
        </Text>
      </View>
    </View>
  );
}


/** Outlined document/tag icon for FAQs. */
export function FaqIcon({ color = '#5D635C', size = 18 }: IconProps) {
  const s = size / 18;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={[
          styles.iconBox,
          {
            width: 13 * s,
            height: 13 * s,
            borderRadius: 3 * s,
            borderWidth: 1.4 * s,
            borderColor: color,
            transform: [{ rotate: '45deg' }],
          },
        ]}>
        <View
          style={{
            width: 4 * s,
            height: 1.4 * s,
            backgroundColor: color,
            transform: [{ rotate: '-45deg' }],
          }}
        />
      </View>
    </View>
  );
}


/** Outlined story card icon for SAIJ Stories. */
export function StoriesIcon({ color = '#5D635C', size = 18 }: IconProps) {
  const s = size / 18;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={[
          styles.storiesBox,
          {
            width: 15 * s,
            height: 12.5 * s,
            borderRadius: 2.5 * s,
            borderWidth: 1.4 * s,
            borderColor: color,
            padding: 2.2 * s,
            gap: 2 * s,
          },
        ]}>
        <View
          style={[styles.fullWidth, { height: 1.4 * s, backgroundColor: color }]}
        />
        <View
          style={{ width: 8 * s, height: 1.4 * s, backgroundColor: color }}
        />
      </View>
    </View>
  );
}


/** Outlined translation/language icon for Change Language. */
export function LanguageIcon({ color = '#5D635C', size = 18 }: IconProps) {
  const s = size / 18;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={[
          styles.iconBox,
          {
            width: 15 * s,
            height: 14 * s,
            borderRadius: 2.5 * s,
            borderWidth: 1.4 * s,
            borderColor: color,
          },
        ]}>
        <Text
          style={[
            styles.glyphText,
            { color, fontSize: 9 * s, lineHeight: 11 * s },
          ]}>
          A
        </Text>
      </View>
    </View>
  );
}


/** Outlined document icon for Terms & Policies. */
export function DocumentIcon({ color = '#5D635C', size = 18 }: IconProps) {
  const s = size / 18;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={[
          styles.storiesBox,
          {
            width: 13 * s,
            height: 15 * s,
            borderRadius: 2.2 * s,
            borderWidth: 1.4 * s,
            borderColor: color,
            paddingHorizontal: 2.2 * s,
            gap: 2.2 * s,
          },
        ]}>
        <View
          style={[styles.fullWidth, { height: 1.3 * s, backgroundColor: color }]}
        />
        <View
          style={[styles.fullWidth, { height: 1.3 * s, backgroundColor: color }]}
        />
        <View
          style={{ width: 5.5 * s, height: 1.3 * s, backgroundColor: color }}
        />
      </View>
    </View>
  );
}


/** Outlined door-exit icon for Log Out. */
export function LogoutIcon({ color = '#5D635C', size = 18 }: IconProps) {
  const s = size / 18;
  return (
    <View style={[styles.iconBox, styles.logoutRow, { width: size, height: size }]}>
      <View
        style={[
          styles.logoutFrame,
          {
            width: 9 * s,
            height: 14 * s,
            borderWidth: 1.4 * s,
            borderTopLeftRadius: 2 * s,
            borderBottomLeftRadius: 2 * s,
            borderColor: color,
          },
        ]}
      />
      <View
        style={{
          width: 7 * s,
          height: 1.4 * s,
          backgroundColor: color,
          marginLeft: -3 * s,
        }}
      />
      <View
        style={{
          width: 4.5 * s,
          height: 4.5 * s,
          borderTopWidth: 1.4 * s,
          borderRightWidth: 1.4 * s,
          borderColor: color,
          transform: [{ rotate: '45deg' }, { translateX: -3 * s }],
        }}
      />
    </View>
  );
}

/** Outlined trash bin icon for Delete Account. */
export function TrashIcon({ color = '#5D635C', size = 18 }: IconProps) {
  const s = size / 18;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={{
          width: 5 * s,
          height: 1.5 * s,
          borderTopWidth: 1.3 * s,
          borderLeftWidth: 1.3 * s,
          borderRightWidth: 1.3 * s,
          borderColor: color,
          borderTopLeftRadius: 1 * s,
          borderTopRightRadius: 1 * s,
        }}
      />
      <View
        style={{
          width: 13 * s,
          height: 1.4 * s,
          backgroundColor: color,
          borderRadius: 1 * s,
        }}
      />
      <View
        style={[
          styles.trashBody,
          styles.noBorderTop,
          {
            width: 10.5 * s,
            height: 11 * s,
            borderWidth: 1.4 * s,
            borderBottomLeftRadius: 2 * s,
            borderBottomRightRadius: 2 * s,
            borderColor: color,
            gap: 2.2 * s,
          },
        ]}>
        <View
          style={{ width: 1.2 * s, height: 6 * s, backgroundColor: color }}
        />
        <View
          style={{ width: 1.2 * s, height: 6 * s, backgroundColor: color }}
        />
      </View>
    </View>
  );
}

/** Outlined camera icon for avatar upload badge. */
export function CameraIcon({ color = '#FFFFFF', size = 18 }: IconProps) {
  const s = size / 18;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={[
          styles.noBorderBottom,
          {
            width: 6.5 * s,
            height: 2 * s,
            borderTopLeftRadius: 1.5 * s,
            borderTopRightRadius: 1.5 * s,
            borderWidth: 1.3 * s,
            borderColor: color,
          },
        ]}
      />
      <View
        style={[
          styles.iconBox,
          {
            width: 14.5 * s,
            height: 10.5 * s,
            borderRadius: 2.5 * s,
            borderWidth: 1.4 * s,
            borderColor: color,
          },
        ]}>
        <View
          style={{
            width: 5 * s,
            height: 5 * s,
            borderRadius: 2.5 * s,
            borderWidth: 1.3 * s,
            borderColor: color,
          }}
        />
      </View>
    </View>
  );
}

/** Downward chevron for phone country selector. */
export function ChevronDownIcon({
  color = '#5D635C',
  size = 10,
}: IconProps) {
  const stroke = Math.max(1.3, size * 0.14);
  const arm = size * 0.55;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={{
          width: arm,
          height: arm,
          borderBottomWidth: stroke,
          borderRightWidth: stroke,
          borderColor: color,
          transform: [{ rotate: '45deg' }, { translateY: -size * 0.12 }],
        }}
      />
    </View>
  );
}

/** Minimal UAE flag badge for +971 phone prefix. */
export function UaeFlagIcon({ size = 20 }: IconProps) {
  const height = Math.round(size * 0.7);
  return (
    <View style={[styles.flagContainer, { width: size, height }]}>
      <View style={styles.flagRedBar} />
      <View style={styles.flagStripes}>
        <View style={styles.flagGreen} />
        <View style={styles.flagWhite} />
        <View style={styles.flagBlack} />
      </View>
    </View>
  );
}

/** Circular UAE flag badge for Arabic language option. */
export function UaeFlagCircleIcon({ size = 40 }: IconProps) {
  return (
    <View
      style={[
        styles.flagContainer,
        { width: size, height: size, borderRadius: size / 2 },
      ]}>
      <View style={styles.flagRedBarWide} />
      <View style={styles.flagStripes}>
        <View style={styles.flagGreen} />
        <View style={styles.flagWhite} />
        <View style={styles.flagBlack} />
      </View>
    </View>
  );
}

/** Circular UK Union Jack flag badge for English language option. */
export function UkFlagCircleIcon({ size = 40 }: IconProps) {
  const diagWidth = size * 1.4;
  return (
    <View
      style={[
        styles.ukFlagCircle,
        { width: size, height: size, borderRadius: size / 2 },
      ]}>
      {/* White diagonal saltire */}
      <View
        style={[
          styles.ukDiagWhite,
          { width: diagWidth, height: size * 0.22 },
        ]}
      />
      <View
        style={[
          styles.ukDiagWhiteReverse,
          { width: diagWidth, height: size * 0.22 },
        ]}
      />
      {/* Red diagonal saltire */}
      <View
        style={[
          styles.ukDiagRed,
          { width: diagWidth, height: size * 0.1 },
        ]}
      />
      <View
        style={[
          styles.ukDiagRedReverse,
          { width: diagWidth, height: size * 0.1 },
        ]}
      />
      {/* White St George cross */}
      <View style={[styles.ukCrossWhiteH, { height: size * 0.28 }]} />
      <View style={[styles.ukCrossWhiteV, { width: size * 0.28 }]} />
      {/* Red St George cross */}
      <View style={[styles.ukCrossRedH, { height: size * 0.16 }]} />
      <View style={[styles.ukCrossRedV, { width: size * 0.16 }]} />
    </View>
  );
}

/** Crisp checkmark glyph for selected badges. */
export function CheckmarkIcon({ color = '#FFFFFF', size = 12 }: IconProps) {
  const stroke = Math.max(1.8, size * 0.16);
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={{
          width: size * 0.72,
          height: size * 0.4,
          borderLeftWidth: stroke,
          borderBottomWidth: stroke,
          borderColor: color,
          transform: [{ rotate: '-45deg' }, { translateY: -size * 0.08 }],
        }}
      />
    </View>
  );
}

/** Outlined map pin icon for experience and trail locations. */
export function LocationPinIcon({ color = '#FFFFFF', size = 14 }: IconProps) {
  const s = size / 14;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={[
          styles.iconBox,
          {
            width: 9 * s,
            height: 9 * s,
            borderTopLeftRadius: 4.5 * s,
            borderTopRightRadius: 4.5 * s,
            borderBottomRightRadius: 4.5 * s,
            borderBottomLeftRadius: 0.8 * s,
            borderWidth: 1.3 * s,
            borderColor: color,
            transform: [{ rotate: '-45deg' }, { translateY: -1 * s }],
          },
        ]}>
        <View
          style={{
            width: 2.6 * s,
            height: 2.6 * s,
            borderRadius: 1.3 * s,
            backgroundColor: color,
          }}
        />
      </View>
    </View>
  );
}

/** Outlined clock icon for duration and time rows. */
export function ClockIcon({ color = '#5D635C', size = 15 }: IconProps) {
  const s = size / 15;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={[
          styles.iconBox,
          {
            width: 13 * s,
            height: 13 * s,
            borderRadius: 6.5 * s,
            borderWidth: 1.3 * s,
            borderColor: color,
          },
        ]}>
        <View
          style={{
            width: 1.3 * s,
            height: 4 * s,
            backgroundColor: color,
            borderRadius: 0.7 * s,
            transform: [{ translateY: -1.2 * s }],
          }}
        />
        <View
          style={[
            styles.absolute,
            {
              width: 3.5 * s,
              height: 1.3 * s,
              backgroundColor: color,
              borderRadius: 0.7 * s,
              right: 2.6 * s,
              bottom: 4.8 * s,
            },
          ]}
        />
      </View>
    </View>
  );
}

/** Outlined dual-person icon for guest count rows. */
export function GuestsIcon({ color = '#5D635C', size = 15 }: IconProps) {
  const s = size / 15;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={{
          width: 4.5 * s,
          height: 4.5 * s,
          borderRadius: 2.25 * s,
          borderWidth: 1.3 * s,
          borderColor: color,
          marginBottom: 1 * s,
          marginRight: 2.5 * s,
        }}
      />
      <View
        style={[
          styles.noBorderBottom,
          {
            width: 8 * s,
            height: 4.5 * s,
            borderTopLeftRadius: 4 * s,
            borderTopRightRadius: 4 * s,
            borderWidth: 1.3 * s,
            borderColor: color,
            marginRight: 2.5 * s,
          },
        ]}
      />
      <View
        style={[
          styles.absolute,
          {
            right: 1.4 * s,
            top: 3 * s,
            width: 3.5 * s,
            height: 3.5 * s,
            borderRadius: 1.75 * s,
            borderWidth: 1.2 * s,
            borderColor: color,
          },
        ]}
      />
      <View
        style={[
          styles.absolute,
          styles.noBorderBottom,
          styles.noBorderLeft,
          {
            right: 0.6 * s,
            bottom: 2 * s,
            width: 4.2 * s,
            height: 3.5 * s,
            borderTopRightRadius: 3 * s,
            borderWidth: 1.2 * s,
            borderColor: color,
          },
        ]}
      />
    </View>
  );
}

/** Outlined PDF document icon for View Menu button. */
export function PdfIcon({ color = '#1C1E1B', size = 18 }: IconProps) {
  const s = size / 18;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={[
          styles.iconBox,
          {
            width: 14 * s,
            height: 16 * s,
            borderRadius: 2.5 * s,
            borderWidth: 1.3 * s,
            borderColor: color,
          },
        ]}>
        <Text
          style={[
            styles.glyphText,
            { color, fontSize: 5.5 * s, lineHeight: 7 * s },
          ]}>
          PDF
        </Text>
      </View>
    </View>
  );
}

/** Outlined crossed utensils icon for dining service period rows. */
export function UtensilsIcon({ color = '#5D635C', size = 15 }: IconProps) {
  const s = size / 15;
  return (
    <View style={[styles.iconBox, { width: size, height: size }]}>
      <View
        style={[
          styles.absolute,
          {
            width: 1.4 * s,
            height: 13 * s,
            backgroundColor: color,
            borderRadius: 1 * s,
            transform: [{ rotate: '45deg' }],
          },
        ]}
      />
      <View
        style={[
          styles.absolute,
          {
            width: 1.4 * s,
            height: 13 * s,
            backgroundColor: color,
            borderRadius: 1 * s,
            transform: [{ rotate: '-45deg' }],
          },
        ]}
      />
      <View
        style={[
          styles.absolute,
          {
            top: 2 * s,
            left: 2.2 * s,
            width: 3.8 * s,
            height: 3.8 * s,
            borderTopWidth: 1.2 * s,
            borderLeftWidth: 1.2 * s,
            borderColor: color,
            borderTopLeftRadius: 1.5 * s,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  iconBox: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  absolute: {
    position: 'absolute',
  },
  alignCenter: {
    alignSelf: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  noBorderBottom: {
    borderBottomWidth: 0,
  },
  noBorderLeft: {
    borderLeftWidth: 0,
  },
  noBorderTop: {
    borderTopWidth: 0,
  },
  chatBubble: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  homeBody: {
    borderTopWidth: 0,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  rowGap4: {
    flexDirection: 'row',
    gap: 5,
    zIndex: 1,
  },
  whatsappPhone: {
    borderColor: '#FFFFFF',
  },
  consultationBadge: {
    backgroundColor: '#F7F6F0',
  },
  glyphText: {
    fontWeight: '700',
    textAlign: 'center',
  },
  storiesBox: {
    justifyContent: 'center',
  },
  logoutRow: {
    flexDirection: 'row',
  },
  logoutFrame: {
    borderRightWidth: 0,
  },
  trashBody: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  flagContainer: {
    flexDirection: 'row',
    borderRadius: 2,
    overflow: 'hidden',
  },
  flagRedBar: {
    width: '26%',
    height: '100%',
    backgroundColor: '#CE1126',
  },
  flagRedBarWide: {
    width: '28%',
    height: '100%',
    backgroundColor: '#CE1126',
  },
  flagStripes: {
    flex: 1,
    height: '100%',
  },
  flagGreen: {
    flex: 1,
    backgroundColor: '#00732F',
  },
  flagWhite: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  flagBlack: {
    flex: 1,
    backgroundColor: '#000000',
  },
  ukFlagCircle: {
    backgroundColor: '#012169',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ukDiagWhite: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    transform: [{ rotate: '45deg' }],
  },
  ukDiagWhiteReverse: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    transform: [{ rotate: '-45deg' }],
  },
  ukDiagRed: {
    position: 'absolute',
    backgroundColor: '#C8102E',
    transform: [{ rotate: '45deg' }],
  },
  ukDiagRedReverse: {
    position: 'absolute',
    backgroundColor: '#C8102E',
    transform: [{ rotate: '-45deg' }],
  },
  ukCrossWhiteH: {
    position: 'absolute',
    width: '100%',
    backgroundColor: '#FFFFFF',
  },
  ukCrossWhiteV: {
    position: 'absolute',
    height: '100%',
    backgroundColor: '#FFFFFF',
  },
  ukCrossRedH: {
    position: 'absolute',
    width: '100%',
    backgroundColor: '#C8102E',
  },
  ukCrossRedV: {
    position: 'absolute',
    height: '100%',
    backgroundColor: '#C8102E',
  },
});
