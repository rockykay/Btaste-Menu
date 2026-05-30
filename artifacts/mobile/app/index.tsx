import React from "react";
import {
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import colors from "@/constants/colors";

const MENU_DATA = [
  {
    category: "Burgers",
    items: [
      { name: "Beef Burger", price: "4,000 RWF" },
      { name: "Cheese Burger", price: "4,500 RWF" },
      { name: "Double Burger", price: "7,000 RWF" },
      { name: "Chicken Burger", price: "5,000 RWF" },
      { name: "Chicken Cheese Burger", price: "6,000 RWF" },
    ],
  },
];

const c = colors.light;

export default function MenuScreen() {
  const insets = useSafeAreaInsets();

  const topPad =
    Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const bottomPad =
    Platform.OS === "web" ? Math.max(insets.bottom, 34) : insets.bottom + 20;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[
        styles.container,
        { paddingTop: topPad + 20, paddingBottom: bottomPad + 20 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerWrapper}>
        <View style={styles.headerTextBlock}>
          <Text style={styles.brandLabel}>Btaste</Text>
          <Text style={styles.menuTitle}>MENU</Text>
        </View>
        <Image
          source={require("../assets/images/burger_hero.jpg")}
          style={styles.heroImage}
          resizeMode="cover"
        />
      </View>

      <View style={styles.decorLine} />

      {MENU_DATA.map((section) => (
        <View key={section.category} style={styles.section}>
          <View style={styles.categoryRow}>
            <View style={styles.categoryDot} />
            <Text style={styles.categoryTitle}>{section.category}</Text>
            <View style={styles.categoryLine} />
          </View>

          {section.items.map((item, idx) => (
            <View key={item.name}>
              <View style={styles.menuRow}>
                <View style={styles.itemLeft}>
                  <Text style={styles.itemName}>{item.name}</Text>
                </View>
                <View style={styles.dottedSpacer} />
                <Text style={styles.itemPrice}>{item.price}</Text>
              </View>
              {idx < section.items.length - 1 && (
                <View style={styles.itemDivider} />
              )}
            </View>
          ))}
        </View>
      ))}

      <View style={styles.footer}>
        <View style={styles.footerLine} />
        <Text style={styles.footerText}>Btaste</Text>
        <View style={styles.footerLine} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: c.background,
  },
  container: {
    paddingHorizontal: 24,
  },

  headerWrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  headerTextBlock: {
    flex: 1,
    paddingRight: 12,
  },
  brandLabel: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 18,
    color: c.categoryHeader,
    letterSpacing: 3,
    textTransform: "uppercase",
    marginBottom: 2,
  },
  menuTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 52,
    color: c.foreground,
    letterSpacing: 6,
    lineHeight: 56,
  },
  heroImage: {
    width: 160,
    height: 160,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: c.primary,
  },

  decorLine: {
    height: 1,
    backgroundColor: c.primary,
    marginVertical: 20,
    opacity: 0.6,
  },

  section: {
    marginBottom: 32,
  },
  categoryRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  categoryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: c.primary,
    marginRight: 8,
  },
  categoryTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 22,
    color: c.categoryHeader,
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  categoryLine: {
    flex: 1,
    height: 1,
    backgroundColor: c.primary,
    marginLeft: 10,
    opacity: 0.4,
  },

  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  itemLeft: {
    flex: 1,
    paddingRight: 8,
  },
  itemName: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
    color: c.foreground,
    lineHeight: 22,
  },
  dottedSpacer: {
    flex: 0.4,
    borderBottomWidth: 1,
    borderStyle: "dashed",
    borderBottomColor: "rgba(255,255,255,0.2)",
    marginHorizontal: 8,
    marginBottom: 2,
  },
  itemPrice: {
    fontFamily: "Inter_700Bold",
    fontSize: 15,
    color: c.price,
    letterSpacing: 0.5,
    textAlign: "right",
    minWidth: 90,
  },
  itemDivider: {
    height: 1,
    backgroundColor: c.chalkLine,
    marginHorizontal: 0,
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  footerLine: {
    flex: 1,
    height: 1,
    backgroundColor: c.primary,
    opacity: 0.4,
  },
  footerText: {
    fontFamily: "Inter_700Bold",
    fontSize: 13,
    color: c.mutedForeground,
    letterSpacing: 4,
    textTransform: "uppercase",
    marginHorizontal: 16,
  },
});
