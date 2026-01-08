import { Fonts, Icons } from "@/assets";
import {
  Colors,
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/constants";
import { FormValue } from "@/interface";
import moment from "moment";
import React from "react";
import {
  Image,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface Props {
  label: string;
  value: FormValue;
  type: "select" | "text" | "date" | "switch";
  onPress?: () => void;
  showDivider?: boolean;
  id: string;
  onToggle?: (value: boolean) => void;
}

const SubscriptionItem: React.FC<Props> = ({
  label,
  value,
  type,
  onPress,
  showDivider,
  id,
  onToggle,
}) => {
  return (
    <>
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>

        {type === "switch" ? (
          <Switch
            value={Boolean(value)}
            onValueChange={(val) => onToggle?.(val)}
          />
        ) : (
          <TouchableOpacity
            onPress={onPress}
            style={
              type === "date"
                ? styles.dateValueContainer
                : styles.valueContainer
            }
            activeOpacity={0.7}
          >
            <Text style={styles.value}>
              {id === "amount" && typeof value === "string" ? "$ " : ""}

              {type === "date" && value instanceof Date
                ? moment(value).format("MMM DD, YYYY")
                : String(value)}
            </Text>
            {type !== "date" && type !== "text" && (
              <Image source={Icons.unfoldMore_ic} style={styles.arrowIcon} />
            )}
          </TouchableOpacity>
        )}
      </View>

      {showDivider && <View style={styles.divider} />}
    </>
  );
};

export default SubscriptionItem;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: verticalScale(18),
    alignItems: "center",
  },
  label: {
    fontFamily: Fonts.GraphikRegular,
    fontSize: moderateScale(16),
    color: Colors.darkGray,
  },
  valueContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(6),
  },
  dateValueContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(6),
    backgroundColor: Colors.gray1,
    paddingVertical: verticalScale(6),
    paddingHorizontal: horizontalScale(8),
    borderRadius: moderateScale(8),
  },
  value: {
    fontFamily: Fonts.GraphikRegular,
    fontSize: moderateScale(16),
    color: Colors.textColor,
  },
  arrowIcon: {
    height: verticalScale(18),
    width: verticalScale(18),
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderColor1,
  },
});
