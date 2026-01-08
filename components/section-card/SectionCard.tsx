import { Colors, moderateScale, verticalScale } from "@/constants";
import React from "react";
import { StyleSheet, View } from "react-native";

const SectionCard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <View style={styles.card}>{children}</View>;
};

export default SectionCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(18),
    marginTop: verticalScale(20),
    borderWidth: 1,
    borderColor: Colors.borderColor,
  },
});
