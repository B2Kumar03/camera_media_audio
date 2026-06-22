import {
  StyleSheet,
  Text,
  View,
  Button,
  FlatList,
  ActivityIndicator,
  Dimensions,
} from "react-native";

import React, { useEffect, useState } from "react";

import * as MediaLibrary from "expo-media-library";

import { Image } from "expo-image";

import { SafeAreaView } from "react-native-safe-area-context";


const { width } = Dimensions.get("window");


const MediaPhotosLibrary = () => {


  const [permission, requestPermission] =
    MediaLibrary.usePermissions();


  const [photos, setPhotos] =
    useState<MediaLibrary.Asset[]>([]);


  const [loading, setLoading] =
    useState(false);





  const getPhotos = async () => {


    try {

      setLoading(true);



      const result =
        await MediaLibrary.getAssetsAsync({

          mediaType: "photo",

          first: 100,

          sortBy:[
            MediaLibrary.SortBy.creationTime
          ]

        });



      setPhotos(result.assets);



    } catch(error){

      console.log(
        "Media error",
        error
      );

    }
    finally{

      setLoading(false);

    }

  };





  useEffect(()=>{


    if(permission?.granted){

      getPhotos();

    }


  },[permission]);







  if(!permission){


    return (

      <View style={styles.center}>


        <Text>
          Checking permission...
        </Text>


      </View>

    )

  }






  if(!permission.granted){


    return (

      <View style={styles.center}>


        <Text>
          Need media permission
        </Text>



        <Button

          title="Allow Photos"

          onPress={requestPermission}

        />


      </View>

    )

  }







  return (

    <SafeAreaView style={styles.container}>


      {
        loading &&

        <ActivityIndicator size="large"/>

      }





      <FlatList


        data={photos}


        keyExtractor={(item)=>
          item.id
        }


        numColumns={3}



        renderItem={({item})=>(


          <Image


            source={{
              uri:item.uri
            }}


            style={styles.image}


            contentFit="cover"


          />


        )}



      />


    </SafeAreaView>

  );

};


export default MediaPhotosLibrary;





const styles = StyleSheet.create({


container:{

 flex:1

},



image:{


 width: width / 3,


 height: width / 3,


 margin:1


},



center:{


 flex:1,


 justifyContent:"center",


 alignItems:"center"


}


});