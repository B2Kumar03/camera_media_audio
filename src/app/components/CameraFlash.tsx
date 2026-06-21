// import { View, Button, StyleSheet } from "react-native";
// import React, { useState } from "react";
// import { CameraView } from "expo-camera";

// const CameraFlash = () => {

//   const [flash, setFlash] = useState(false);

//   return (
//     <View style={styles.container}>

//       <CameraView
//         style={styles.camera}
//         facing="back"
//         enableTorch={flash}
//       />

//       <Button
//         title={flash ? "Turn Flash Off" : "Turn Flash On"}
//         onPress={() => setFlash(!flash)}
//       />

//     </View>
//   );
// };

// export default CameraFlash;

// const styles = StyleSheet.create({

//   container:{
//     flex:1
//   },

//   camera:{
//     flex:1
//   }

// });

import { View, Button, StyleSheet, Image } from "react-native";

import React, { useRef, useState } from "react";

import { CameraView } from "expo-camera";

const CameraFlash = () => {
  const cameraRef = useRef<CameraView | null>(null);

  const [flash, setFlash] = useState<"on" | "off" | "auto">("auto");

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

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing="back"
        flash={flash}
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
  },

  preview: {
    width: 150,
    height: 150,
    position: "absolute",
    top: 40,
    right: 20,
  },
});
