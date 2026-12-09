
import React, { useEffect, useRef } from 'react';

import {
    View,
    Text,
    StyleSheet,
    Pressable,
    ScrollView,
    Animated,
    useWindowDimensions,
    Alert,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import { THEME } from '../constants/theme';

const WelcomeScreen = () => {
    const { width, height } = useWindowDimensions();

    // Responsive screen measurements
    const isTablet = width >= 768;
    const isSmallPhone = height < 680;
    const isNarrow = width < 360;

    const horizontalPadding = isTablet
        ? 64
        : isNarrow
            ? 20
            : 28;

    const illustrationSize = Math.min(
        isTablet ? 240 : 205,
        width * (isTablet ? 0.3 : 0.57),
        height * 0.27
    );

    const titleSize = isTablet
        ? 49
        : isNarrow
            ? 33
            : 40;

    // Entrance animation values
    const headerOpacity = useRef(new Animated.Value(0)).current;
    const headerY = useRef(new Animated.Value(-20)).current;

    const heroOpacity = useRef(new Animated.Value(0)).current;
    const heroScale = useRef(new Animated.Value(0.65)).current;

    const textOpacity = useRef(new Animated.Value(0)).current;
    const textY = useRef(new Animated.Value(25)).current;

    const footerOpacity = useRef(new Animated.Value(0)).current;
    const footerY = useRef(new Animated.Value(20)).current;

    // Continuous animation values
    const floatValue = useRef(new Animated.Value(0)).current;
    const sparkleValue = useRef(new Animated.Value(0)).current;
    const glowValue = useRef(new Animated.Value(0)).current;

    // Button interaction
    const buttonScale = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        const entrance = Animated.stagger(180, [
            Animated.parallel([
                Animated.timing(headerOpacity, {
                    toValue: 1,
                    duration: 600,
                    useNativeDriver: true,
                }),
                Animated.timing(headerY, {
                    toValue: 0,
                    duration: 600,
                    useNativeDriver: true,
                }),
            ]),

            Animated.parallel([
                Animated.spring(heroScale, {
                    toValue: 1,
                    friction: 6,
                    tension: 45,
                    useNativeDriver: true,
                }),
                Animated.timing(heroOpacity, {
                    toValue: 1,
                    duration: 700,
                    useNativeDriver: true,
                }),
            ]),

            Animated.parallel([
                Animated.timing(textOpacity, {
                    toValue: 1,
                    duration: 650,
                    useNativeDriver: true,
                }),
                Animated.timing(textY, {
                    toValue: 0,
                    duration: 650,
                    useNativeDriver: true,
                }),
            ]),

            Animated.parallel([
                Animated.timing(footerOpacity, {
                    toValue: 1,
                    duration: 600,
                    useNativeDriver: true,
                }),
                Animated.timing(footerY, {
                    toValue: 0,
                    duration: 600,
                    useNativeDriver: true,
                }),
            ]),
        ]);

        const floating = Animated.loop(
            Animated.sequence([
                Animated.timing(floatValue, {
                    toValue: 1,
                    duration: 2200,
                    useNativeDriver: true,
                }),
                Animated.timing(floatValue, {
                    toValue: 0,
                    duration: 2200,
                    useNativeDriver: true,
                }),
            ])
        );

        const sparkle = Animated.loop(
            Animated.sequence([
                Animated.timing(sparkleValue, {
                    toValue: 1,
                    duration: 1400,
                    useNativeDriver: true,
                }),
                Animated.timing(sparkleValue, {
                    toValue: 0,
                    duration: 1400,
                    useNativeDriver: true,
                }),
            ])
        );

        const glow = Animated.loop(
            Animated.sequence([
                Animated.timing(glowValue, {
                    toValue: 1,
                    duration: 2500,
                    useNativeDriver: true,
                }),
                Animated.timing(glowValue, {
                    toValue: 0,
                    duration: 2500,
                    useNativeDriver: true,
                }),
            ])
        );

        entrance.start();
        floating.start();
        sparkle.start();
        glow.start();

        return () => {
            entrance.stop();
            floating.stop();
            sparkle.stop();
            glow.stop();
        };
    }, []);

    // Interpolated animations
    const floatingY = floatValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -13],
    });

    const sparkleOpacity = sparkleValue.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0.45, 1, 0.45],
    });

    const sparkleRotation = sparkleValue.interpolate({
        inputRange: [0, 1],
        outputRange: ['-15deg', '15deg'],
    });

    const glowScale = glowValue.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 1.12],
    });

    const handlePressIn = () => {
        Animated.spring(buttonScale, {
            toValue: 0.96,
            friction: 5,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(buttonScale, {
            toValue: 1,
            friction: 5,
            useNativeDriver: true,
        }).start();
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <LinearGradient
                colors={['#203F36', '#142F28', '#0A201B']}
                locations={[0, 0.55, 1]}
                style={styles.background}
            >
                {/* Decorative background glow */}
                <View pointerEvents="none" style={styles.glowWrapper}>
                    <Animated.View
                        style={[
                            styles.glowCircle,
                            {
                                transform: [{ scale: glowScale }],
                            },
                        ]}
                    />
                </View>

                <View style={styles.decorCircle} pointerEvents="none" />

                <ScrollView
                    contentContainerStyle={[
                        styles.scrollContent,
                        {
                            paddingHorizontal: horizontalPadding,
                            paddingTop: isSmallPhone ? 10 : 20,
                            paddingBottom: 20,
                        },
                    ]}
                    showsVerticalScrollIndicator={false}
                    bounces={false}
                >
                    {/* BRAND HEADER */}
                    <Animated.View
                        style={[
                            styles.header,
                            {
                                opacity: headerOpacity,
                                transform: [{ translateY: headerY }],
                            },
                        ]}
                    >
                        <View style={styles.logo}>
                            <Feather
                                name="book-open"
                                size={23}
                                color="#DDBB7A"
                            />
                        </View>

                        <View>
                            <Text style={styles.brandName}>PageNest</Text>
                            <Text style={styles.brandSubtitle}>
                                YOUR READING COMPANION
                            </Text>
                        </View>
                    </Animated.View>

                    {/* HERO SECTION */}
                    <View
                        style={[
                            styles.hero,
                            {
                                paddingVertical: isSmallPhone ? 22 : 35,
                            },
                        ]}
                    >
                        <Animated.View
                            style={[
                                styles.illustration,
                                {
                                    width: illustrationSize,
                                    height: illustrationSize,
                                    borderRadius: illustrationSize / 2,
                                    opacity: heroOpacity,
                                    transform: [
                                        { scale: heroScale },
                                        { translateY: floatingY },
                                    ],
                                },
                            ]}
                        >
                            {/* Decorative inner ring */}
                            <View style={styles.innerRing} />

                            {/* Book icon */}
                            <Feather
                                name="book-open"
                                size={illustrationSize * 0.43}
                                color="#E4C58B"
                                strokeWidth={1.2}
                            />

                            {/* Animated sparkles */}
                            <Animated.View
                                style={[
                                    styles.sparkleOne,
                                    {
                                        opacity: sparkleOpacity,
                                        transform: [{ rotate: sparkleRotation }],
                                    },
                                ]}
                            >
                                <Feather
                                    name="star"
                                    size={27}
                                    color="#E4C58B"
                                />
                            </Animated.View>

                            <Animated.View
                                style={[
                                    styles.sparkleTwo,
                                    {
                                        opacity: sparkleOpacity,
                                        transform: [{ rotate: sparkleRotation }],
                                    },
                                ]}
                            >
                                <Feather
                                    name="plus"
                                    size={22}
                                    color="#E4C58B"
                                />
                            </Animated.View>

                            <View style={styles.dotOne} />
                            <View style={styles.dotTwo} />
                        </Animated.View>

                        {/* Text content */}
                        <Animated.View
                            style={[
                                styles.textContainer,
                                {
                                    opacity: textOpacity,
                                    transform: [{ translateY: textY }],
                                },
                            ]}
                        >
                            <View style={styles.eyebrowContainer}>
                                <View style={styles.eyebrowLine} />

                                <Text style={styles.eyebrow}>
                                    YOUR NEXT CHAPTER STARTS HERE
                                </Text>

                                <View style={styles.eyebrowLine} />
                            </View>

                            <Text
                                style={[
                                    styles.title,
                                    {
                                        fontSize: titleSize,
                                        lineHeight: titleSize * 1.22,
                                    },
                                ]}
                            >
                                Discover a world
                                {'\n'}
                                of{' '}
                                <Text style={styles.highlight}>
                                    stories.
                                </Text>
                            </Text>

                            <Text
                                style={[
                                    styles.description,
                                    {
                                        fontSize: isTablet ? 17 : 14,
                                    },
                                ]}
                            >
                                Every book holds a new adventure.
                                Explore inspiring reads, discover
                                remarkable authors, and find your
                                next favourite story.
                            </Text>
                        </Animated.View>
                    </View>

                    {/* BOTTOM SECTION */}
                    <Animated.View
                        style={[
                            styles.footer,
                            {
                                opacity: footerOpacity,
                                transform: [{ translateY: footerY }],
                                maxWidth: isTablet ? 460 : undefined,
                                alignSelf: isTablet ? 'center' : 'stretch',
                                width: '100%',
                            },
                        ]}
                    >
                        <Pressable
                            onPress={() =>
                                Alert.alert(
                                    'Welcome to PageNest',
                                    'Our login experience is coming next!'
                                )
                            }
                            onPressIn={handlePressIn}
                            onPressOut={handlePressOut}
                            accessibilityRole="button"
                            accessibilityLabel="Get started with PageNest"
                        >
                            <Animated.View
                                style={[
                                    styles.primaryButton,
                                    {
                                        transform: [{ scale: buttonScale }],
                                    },
                                ]}
                            >
                                <Text style={styles.primaryButtonText}>
                                    Get Started
                                </Text>

                                <View style={styles.arrowCircle}>
                                    <Feather
                                        name="arrow-up-right"
                                        size={19}
                                        color="#193A32"
                                    />
                                </View>
                            </Animated.View>
                        </Pressable>

                        <View style={styles.footerMessage}>
                            <Feather
                                name="heart"
                                size={13}
                                color="#DDBB7A"
                            />

                            <Text style={styles.footerText}>
                                A little world for your love of reading.
                            </Text>
                        </View>
                    </Animated.View>
                </ScrollView>
            </LinearGradient>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#0A201B',
    },

    background: {
        flex: 1,
        overflow: 'hidden',
    },

    scrollContent: {
        flexGrow: 1,
        justifyContent: 'space-between',
    },

    // Background decoration
    glowWrapper: {
        position: 'absolute',
        top: '50%',
        left: 0,
        right: 0,
        alignItems: 'center',
        justifyContent: 'center',
        transform: [{ translateY: -140 }],
    },

    glowCircle: {
        width: 280,
        height: 280,
        borderRadius: 140,
        backgroundColor: 'rgba(120,148,134,0.09)',
    },

    decorCircle: {
        position: 'absolute',
        width: 190,
        height: 190,
        borderRadius: 95,
        borderWidth: 1,
        borderColor: 'rgba(221,187,122,0.10)',
        bottom: '12%',
        right: -110,
    },

    // Header
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 13,
    },

    logo: {
        width: 48,
        height: 48,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(221,187,122,0.65)',
        backgroundColor: 'rgba(255,255,255,0.06)',
        alignItems: 'center',
        justifyContent: 'center',
    },

    brandName: {
        fontSize: 24,
        fontWeight: '700',
        color: '#F7F4EC',
        letterSpacing: 0.4,
    },

    brandSubtitle: {
        fontSize: 8,
        color: '#B7C6BC',
        letterSpacing: 2,
        marginTop: 3,
    },

    // Hero
    hero: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    illustration: {
        position: 'relative',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.035)',
        borderWidth: 1,
        borderColor: 'rgba(221,187,122,0.38)',
        marginBottom: 34,
        shadowColor: '#DDBB7A',
        shadowOpacity: 0.12,
        shadowRadius: 25,
        elevation: 5,
    },

    innerRing: {
        position: 'absolute',
        width: '82%',
        height: '82%',
        borderRadius: 200,
        borderWidth: 1,
        borderColor: 'rgba(221,187,122,0.16)',
    },

    sparkleOne: {
        position: 'absolute',
        top: '15%',
        right: '15%',
    },

    sparkleTwo: {
        position: 'absolute',
        bottom: '18%',
        left: '13%',
    },

    dotOne: {
        position: 'absolute',
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: '#DDBB7A',
        top: '32%',
        left: '17%',
    },

    dotTwo: {
        position: 'absolute',
        width: 5,
        height: 5,
        borderRadius: 3,
        backgroundColor: '#789486',
        bottom: '32%',
        right: '17%',
    },

    // Text
    textContainer: {
        alignItems: 'center',
        maxWidth: 550,
    },

    eyebrowContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 9,
        marginBottom: 17,
    },

    eyebrowLine: {
        width: 18,
        height: 1,
        backgroundColor: '#DDBB7A',
        opacity: 0.7,
    },

    eyebrow: {
        fontSize: 9,
        fontWeight: '700',
        letterSpacing: 2,
        color: '#DDBB7A',
        textAlign: 'center',
    },

    title: {
        fontWeight: '700',
        color: '#F7F4EC',
        textAlign: 'center',
        letterSpacing: -0.8,
    },

    highlight: {
        color: '#DDBB7A',
        fontStyle: 'italic',
    },

    description: {
        color: '#BECBC3',
        textAlign: 'center',
        lineHeight: 24,
        marginTop: 19,
        paddingHorizontal: 8,
        maxWidth: 440,
    },

    // Footer
    footer: {
        gap: 20,
    },

    primaryButton: {
        minHeight: 60,
        borderRadius: 18,
        backgroundColor: '#DDBB7A',
        paddingHorizontal: 23,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 15,
    },

    primaryButtonText: {
        color: '#193A32',
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.3,
    },

    arrowCircle: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: 'rgba(25,58,50,0.10)',
        alignItems: 'center',
        justifyContent: 'center',
    },

    footerMessage: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },

    footerText: {
        color: '#A8B8AF',
        fontSize: 11,
        textAlign: 'center',
    },
});

export default WelcomeScreen;
