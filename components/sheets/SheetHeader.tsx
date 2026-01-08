import { Fonts } from "@/assets";
import { AppString, Colors, moderateScale, verticalScale } from "@/constants";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface Props {
  title: string;
  onDone: () => void;
}

const SheetHeader: React.FC<Props> = ({ title, onDone }) => {
  return (
    <View style={styles.container}>
      <View style={styles.leftSpacer} />

      <Text style={styles.title}>{title}</Text>

      <View style={styles.rightContainer}>
        <Pressable onPress={onDone}>
          <Text style={styles.doneText}>{AppString.done}</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default SheetHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: verticalScale(20),
    marginTop: verticalScale(12),
  },
  leftSpacer: {
    flex: 1,
  },
  title: {
    fontSize: moderateScale(18),
    color: Colors.textColor,
    fontFamily: Fonts.GraphikMedium,
  },
  rightContainer: {
    flex: 1,
    alignItems: "flex-end",
  },
  doneText: {
    fontSize: moderateScale(18),
    color: Colors.blue,
    fontFamily: Fonts.GraphikMedium,
  },
});
