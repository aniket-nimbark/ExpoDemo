import { Fonts, Icons } from "@/assets";
import {
  AppString,
  CategoryData,
  Colors,
  moderateScale,
  verticalScale,
} from "@/constants";
import { SheetHeaderType } from "@/interface";
import React from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import SheetHeader from "./SheetHeader";

const CategorySheet: React.FC<SheetHeaderType> = ({
  onDone,
  onSelect,
  selected,
}) => {
  const renderItem = ({ item, index }: any) => {
    const isLastItem = index === CategoryData.length - 1;
    const isSelected = item.lable === selected;

    return (
      <TouchableOpacity
        onPress={() => onSelect && onSelect(item.lable)}
        style={[styles.itemContainer, isLastItem && styles.lastItem]}
      >
        <View style={styles.leftContent}>
          <View style={styles.iconWrapper}>
            <Image source={item.icon} style={styles.icon} />
          </View>

          <Text style={styles.label}>{item.lable}</Text>
        </View>

        {isSelected && (
          <Image source={Icons.mark_ic} style={styles.checkIcon} />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View>
      <SheetHeader title={AppString.category} onDone={onDone} />

      <FlatList
        data={CategoryData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default CategorySheet;

const styles = StyleSheet.create({
  contentContainer: {
    paddingBottom: verticalScale(20),
  },
  itemContainer: {
    paddingVertical: verticalScale(12),
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderColor,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  leftContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(10),
    flex: 1,
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  iconWrapper: {
    backgroundColor: Colors.gray1,
    padding: moderateScale(5),
    borderRadius: moderateScale(99),
  },
  icon: {
    height: verticalScale(20),
    width: verticalScale(20),
  },
  label: {
    fontSize: moderateScale(16),
    fontFamily: Fonts.GraphikRegular,
    color: Colors.textColor,
  },
  checkIcon: {
    height: verticalScale(17),
    width: verticalScale(17),
  },
});
