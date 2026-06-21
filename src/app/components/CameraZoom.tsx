import { View, Button, StyleSheet, Image } from "react-native";
import React, { useRef, useState } from "react";
import { CameraView } from "expo-camera";

const CameraFlash = () => {
  const cameraRef = useRef<CameraView | null>(null);

  const [flash, setFlash] = useState<"on" | "off" | "auto">("auto");

  const [zoom, setZoom] = useState(0);

  const [photoUri, setPhotoUri] = useState<string | null>(null);

  const takePhoto = async () => {
    if (!cameraRef.current) return;

    const photo = await cameraRef.current.takePictureAsync({
      quality: 1,
    });

    if (photo?.uri) {
      setPhotoUri(photo.uri);
    }
  };

  const zoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.1, 1));
  };

  const zoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.1, 0));
  };

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing="back"
        flash={flash}
        zoom={zoom}
      />

      <View style={styles.buttons}>
        <Button title="Take Photo" onPress={takePhoto} />

        <Button
          title={`Flash: ${flash}`}
          onPress={() => {
            setFlash((prev) => {
              if (prev === "auto") return "on";

              if (prev === "on") return "off";

              return "auto";
            });
          }}
        />

        <Button title="Zoom +" onPress={zoomIn} />

        <Button title="Zoom -" onPress={zoomOut} />
      </View>

      {photoUri && (
        <Image
          source={{
            uri: photoUri,
          }}
          style={styles.preview}
        />
      )}
    </View>
  );
};

export default CameraFlash;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  camera: {
    flex: 1,
  },

  buttons: {
    position: "absolute",

    bottom: 40,

    width: "100%",

    flexDirection: "row",

    justifyContent: "space-around",

    flexWrap: "wrap",
  },

  preview: {
    width: 150,

    height: 150,

    position: "absolute",

    top: 40,

    right: 20,
  },
});
