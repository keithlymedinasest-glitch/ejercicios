import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Unidad Educativa Tecnico Salesiano</Text>
      <Text>Menú principal</Text>
      <Button title="Oferta Academica"
        onPress={() => Alert.alert('Oferta Academica')} />
      <Button title="Hoararios"
        onPress={() => Alert.alert('Horarios')} />
      <Button title="Contacto"
        onPress={() => Alert.alert('Contactos')} />
    </View>
  );
}