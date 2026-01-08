import { Fonts, Icons } from "@/assets";
import { AppString, Colors, moderateScale, verticalScale } from "@/constants";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
  onBackPress: () => void;
  onSavePress: () => void;
}
const Header: React.FC<Props> = ({ onBackPress, onSavePress }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.leftButton} onPress={onBackPress}>
        <Image source={Icons.arrowLeft_ic} style={styles.icon} />
      </TouchableOpacity>

      <Text style={styles.title}>{AppString.edit_subscription}</Text>

      <TouchableOpacity onPress={onSavePress}>
        <Text style={styles.saveText}>{AppString.save}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Header;
const styles = StyleSheet.create({
  container: {
    height: verticalScale(56),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  leftButton: {
    borderWidth: 1,
    borderColor: Colors.gray,
    borderRadius: moderateScale(99),
    padding: moderateScale(10),
    backgroundColor: Colors.white,
  },

  icon: {
    height: verticalScale(24),
    width: verticalScale(24),
  },

  title: {
    fontFamily: Fonts.GraphikMedium,
    fontSize: moderateScale(18),
    color: Colors.textColor,
  },

  saveText: {
    fontFamily: Fonts.GraphikMedium,
    fontSize: moderateScale(18),
    color: Colors.blue,
  },
});
