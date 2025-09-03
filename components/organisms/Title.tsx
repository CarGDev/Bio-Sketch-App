import { Text } from "react-native";
import {
  title,
  courseId,
} from "../../utils/constants";
import styles from "../../styles/bioSketch.module";

const Title = () => {
  return (
    <>
      <Text style={styles.welcomeText}>{title}</Text>
      <Text style={styles.welcomeText}>{courseId}</Text>
    </>
  );
};

export default Title;
