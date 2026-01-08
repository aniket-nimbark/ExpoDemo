import { Fonts, Icons } from "@/assets";
import { Colors, moderateScale, verticalScale } from "@/constants";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

interface Props {
  selectedApp?: string;
  selectedAmount: string;
}

const getAppIcon = (appName: string) => {
  switch (appName) {
    case "Netflix":
      return Icons.netflix_ic;

    case "Spotify":
      return Icons.spotify_ic;

    case "New York Times":
      return Icons.newYorkTimes_ic;

    case "Wall Street Journal":
      return Icons.wallStreetJournal_ic;

    case "Hulu":
      return Icons.hulu_ic;

    case "Apple":
      return Icons.apple_ic;

    case "Amazon":
      return Icons.amazon_ic;
    case "Choose an app":
      return Icons.newAppIcon_ic;

    default:
      return null;
  }
};

const SelectedApp: React.FC<Props> = ({ selectedApp, selectedAmount }) => {
  return (
    <View style={styles.container}>
      <Image
        source={getAppIcon(selectedApp ?? "")}
        style={styles.appIcon}
        resizeMode="contain"
        borderRadius={moderateScale(50)}
      />

      <View>
        <Text
          style={
            selectedApp === "Choose an app"
              ? styles.label
              : styles.labelSelected
          }
        >
          {selectedApp}
        </Text>
        <Text style={styles.amount}>${selectedAmount}</Text>
      </View>
    </View>
  );
};

export default SelectedApp;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderColor,
    padding: moderateScale(20),
    borderRadius: moderateScale(12),
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(14),
    marginTop: verticalScale(20),
  },

  appIcon: {
    height: verticalScale(50),
    width: verticalScale(50),
  },

  label: {
    color: Colors.neutral_400,
    fontFamily: Fonts.GraphikRegular,
    fontSize: moderateScale(18),
  },

  amount: {
    color: Colors.darkGray,
    fontFamily: Fonts.GraphikRegular,
    fontSize: moderateScale(16),
    marginTop: verticalScale(2),
  },
  labelSelected: {
    color: Colors.textColor,
    fontFamily: Fonts.GraphikMedium,
    fontSize: moderateScale(18),
  },
});
