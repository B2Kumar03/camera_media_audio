import { Button, Image, StyleSheet, View, Text } from "react-native";

import React, { useRef, useState } from "react";

import { CameraView, useCameraPermissions } from "expo-camera";

import * as MediaLibrary from "expo-media-library";

const CameraSaveGallery = () => {
  const cameraRef = useRef<CameraView | null>(null);

  const [cameraPermission, requestCameraPermission] = useCameraPermissions();

  const [mediaPermission, requestMediaPermission] =
    MediaLibrary.usePermissions();

  const [photoUri, setPhotoUri] = useState<string | null>(null);

  const [flash, setFlash] = useState<"on" | "off" | "auto">("auto");

  const [zoom, setZoom] = useState(0);

  const takePhoto = async () => {
    if (!cameraRef.current) return;

    const photo = await cameraRef.current.takePictureAsync({
      quality: 1,
    });

    if (photo?.uri) {
      setPhotoUri(photo.uri);
    }
  };

  const saveToGallery = async () => {
    if (!photoUri) return;

    if (!mediaPermission?.granted) {
      const permission = await requestMediaPermission();

      if (!permission.granted) {
        return;
      }
    }

    await MediaLibrary.saveToLibraryAsync(photoUri);

    alert("Photo saved to gallery");
  };

  if (!cameraPermission) {
    return (
      <View style={styles.center}>
        <Text>Loading camera permission...</Text>
      </View>
    );
  }

  if (!cameraPermission.granted) {
    return (
      <View style={styles.center}>
        <Text>Camera permission required</Text>

        <Button title="Allow Camera" onPress={requestCameraPermission} />
      </View>
    );
  }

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
        {!photoUri && <Button title="Take Photo" onPress={takePhoto} />}

        {photoUri && <Button title="Save To Gallery" onPress={saveToGallery} />}

        <Button
          title={`Flash ${flash}`}
          onPress={() => {
            setFlash((prev) => {
              if (prev === "auto") return "on";

              if (prev === "on") return "off";

              return "auto";
            });
          }}
        />

        <Button
          title="Zoom +"
          onPress={() => {
            setZoom((prev) => Math.min(prev + 0.1, 1));
          }}
        />

        <Button
          title="Zoom -"
          onPress={() => {
            setZoom((prev) => Math.max(prev - 0.1, 0));
          }}
        />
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

export default CameraSaveGallery;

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

    flexWrap: "wrap",

    justifyContent: "space-around",
  },

  preview: {
    width: 150,

    height: 150,

    position: "absolute",

    top: 40,

    right: 20,
  },

  center: {
    flex: 1,

    justifyContent: "center",

    alignItems: "center",
  },
});
