import { View, Text } from "react-native";
import { currentCourse } from "../../utils/constants";
import styles from "../../styles/bioSketch.module";

const Footer = () => {
  return (
    <>
      <View style={styles.courseInfo}>
        <Text style={styles.courseText}>{currentCourse}</Text>
      </View>
    </>
  );
};

export default Footer;
