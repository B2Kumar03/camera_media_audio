import { Button, Image, StyleSheet, Text, View } from "react-native";

import React, { useRef, useState } from "react";

import {
  CameraView,
  useCameraPermissions,
  useMicrophonePermissions,
} from "expo-camera";

import { SafeAreaView } from "react-native-safe-area-context";

const Camera = () => {
  const [permission, requestPermission] = useCameraPermissions();

  const [microphonePermission, requestMicrophonePermission] =
    useMicrophonePermissions();

  const cameraRef = useRef<CameraView | null>(null);

  const [isReady, setIsReady] = useState(false);

  const [cameraType, setCameraType] = useState<"front" | "back">("back");

  const [photoUri, setPhotoUri] = useState<string | null>(null);

  const [videoUri, setVideoUri] = useState<string | null>(null);

  const [isRecording, setIsRecording] = useState(false);

  const takePhoto = async () => {
    if (!cameraRef.current || !isReady) return;

    const photo = await cameraRef.current.takePictureAsync({
      quality: 1,
    });

    if (photo?.uri) {
      setPhotoUri(photo.uri);
    }
  };

  const startRecording = async () => {
    if (!cameraRef.current) return;

    const mic = await requestMicrophonePermission();

    if (!mic.granted) {
      return;
    }

    setIsRecording(true);

    const video = await cameraRef.current.recordAsync({
      maxDuration: 10,
    });

    setIsRecording(false);

    if (video?.uri) {
      setVideoUri(video.uri);
    }
  };

  const stopRecording = () => {
    cameraRef.current?.stopRecording();
  };

  const onBarCodeScanned = (data: any) => {
    if(!data){
      return;
    }
    console.log(data);
  };

  if (!permission) {
    return (
      <View style={styles.center}>
        <Text>Loading permission...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text>Camera permission required</Text>

        <Button title="Allow Camera" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing={cameraType}
        mode="video"
        onCameraReady={() => {
          setIsReady(true);
        }}
      />

      <View style={styles.controls}>
        <Button
          title="Flip"
          onPress={() =>
            setCameraType((prev) => (prev === "back" ? "front" : "back"))
          }
        />

        <Button title="Photo" onPress={takePhoto} />

        <Button
          title={isRecording ? "Stop" : "Record"}
          onPress={isRecording ? stopRecording : startRecording}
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

      {videoUri && (
        <Text>
          Video saved:
          {videoUri}
        </Text>
      )}
    </SafeAreaView>
  );
};

export default Camera;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  camera: {
    flex: 1,
  },

  controls: {
    position: "absolute",

    bottom: 40,

    width: "100%",

    flexDirection: "row",

    justifyContent: "space-around",
  },

  preview: {
    width: 200,

    height: 200,

    margin: 10,
  },

  center: {
    flex: 1,

    justifyContent: "center",

    alignItems: "center",
  },
});
