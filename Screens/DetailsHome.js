import React from 'react';
import { View, Text, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function DetailHome() {
  const navigation = useNavigation();

  return (
    <View style={{ backgroundColor: 'pink', flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 22, marginBottom: 10 }}>Detail Home</Text>
      <Button title="More details" onPress={() => navigation.navigate('AnotherDetailHome')} />
    </View>
  );
}