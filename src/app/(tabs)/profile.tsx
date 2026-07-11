import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ProfilePicture from '@/components/ProfilePicture'

const profile = () => {
  return (
    <View>
      <Text style={{color : 'blue'}}>problems</Text>
      <ProfilePicture/>
    </View>
  )
}

export default profile

const styles = StyleSheet.create({})