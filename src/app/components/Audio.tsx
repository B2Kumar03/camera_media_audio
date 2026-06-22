// import {
//   Button,
//   StyleSheet,
//   Text,
//   View,
// } from "react-native";

// import React, { useState } from "react";

// import {
//   useAudioPlayer,
//   useAudioPlayerStatus,
// } from "expo-audio";


// const Audio = () => {


//   const player = useAudioPlayer(
//     require("../assets/audio.mp3")
//   );


//   const status = useAudioPlayerStatus(player);


//   const [isPlaying, setIsPlaying] =
//     useState(false);



//   const playAudio = () => {

//     player.play();

//     setIsPlaying(true);

//   };



//   const pauseAudio = () => {

//     player.pause();

//     setIsPlaying(false);

//   };



//   const stopAudio = () => {

//     player.pause();

//     player.seekTo(0);

//     setIsPlaying(false);

//   };




//   return (

//     <View style={styles.container}>


//       <Text>
//         Audio Player
//       </Text>



//       <Text>

//         {
//           (status.currentTime ?? 0).toFixed(1)
//         }

//         /

//         {
//           (status.duration ?? 0).toFixed(1)
//         }

//         sec

//       </Text>



//       {
//         isPlaying ? (

//           <Button

//             title="Pause"

//             onPress={pauseAudio}

//           />

//         ) : (

//           <Button

//             title="Play"

//             onPress={playAudio}

//           />

//         )
//       }




//       <Button

//         title="Stop"

//         onPress={stopAudio}

//       />


//     </View>

//   );

// };


// export default Audio;



// const styles = StyleSheet.create({

//   container: {

//     flex: 1,

//     justifyContent: "center",

//     alignItems: "center",

//     gap: 20,

//   },

// });