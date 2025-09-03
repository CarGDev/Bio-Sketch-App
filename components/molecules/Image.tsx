import { View, Image } from "react-native";
import styles from "../../styles/bioSketch.module";

const CustomImage = () => {
  return (
    <>
      <View style={styles.header}>
        <Image
          source={require("../../assets/profile-picture.jpg")}
          style={styles.profileImage}
          resizeMode="cover"
        />
      </View>
    </>
  );
};

export default CustomImage;
