import { View, Text } from "react-native";
import {
  bioTitle,
  bioText,
} from "../../utils/constants";
import Image from "../molecules/Image";
import styles from "../../styles/bioSketch.module";

const Content = () => {
  return (
    <>
      <View style={styles.bioSection}>
        <Text style={styles.bioTitle}>{bioTitle}</Text>
        <Text style={styles.bioText}>{bioText}</Text>
        <Image />
      </View>
    </>
  );
};

export default Content;
