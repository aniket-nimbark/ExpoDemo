import { Fonts } from "@/assets";
import { Colors, moderateScale, verticalScale } from "@/constants";
import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface Props {
  title: string;
  onPress: () => void;
}
const PrimaryButton: React.FC<Props> = ({ title, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Text style={styles.titleStyle}>{title}</Text>
    </TouchableOpacity>
  );
};

export default PrimaryButton;

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: Colors.gray,
    borderRadius: moderateScale(16),
    backgroundColor: Colors.white,
    height: verticalScale(50),
    alignItems: "center",
    justifyContent: "center",
    marginTop: verticalScale(20),
  },
  titleStyle: {
    color: Colors.red,
    fontSize: moderateScale(16),
    fontFamily: Fonts.GraphikMedium,
  },
});
