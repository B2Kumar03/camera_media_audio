import { Text, View, StyleSheet } from "react-native";
import Camera from "./components/Camera";
import { SafeAreaView } from "react-native-safe-area-context";
import CameraFlash from "./components/CameraFlash";
import CameraZoom from "./components/CameraZoom";
import CameraSaveGallery from "./components/CameraSaveGallery";
// import Audio from "./components/Audio";
import MediaPhotosLibrary from "./components/MediaPhotosLibrary";

export default function Index() {
  return (
    <>
      <MediaPhotosLibrary/>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
