import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, Alert, ScrollView, Modal, Linking } from 'react-native';
import { Title } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { database } from '../config/firebase';

export default function Configuracoes({ navigation }) {
  const [foto, setFoto] = useState(null);
  const [nome, setNome] = useState('');
  const [senha, setSenha] = useState('');
  const [telefone, setTelefone] = useState('');
  const [modalVisivel, setModalVisivel] = useState(false);
  const [usuarioId, setUsuarioId] = useState(null);

  useEffect(() => {
    const usuarioRef = database.ref('usuarios');
    usuarioRef.limitToLast(1).once('value', snapshot => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const key = Object.keys(data)[0];
        const usuario = data[key];
        setUsuarioId(key);
        setNome(usuario.nome || '');
        setSenha(usuario.senha || '');
        setTelefone(usuario.telefone || '');
      }
    });
  }, []);

  const escolherFoto = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permissão negada', 'Permita o acesso à galeria.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setFoto(result.assets[0].uri);
    }
  };

  const salvarEdicoes = async () => {
    if (!nome || !senha || !telefone) {
      Alert.alert('Atenção', 'Preencha todos os campos!');
      return;
    }

    try {
      const novoUsuario = { nome, senha, telefone };

      if (usuarioId) {
        await database.ref(`usuarios/${usuarioId}`).update(novoUsuario);
      } else {
        await database.ref('usuarios').push(novoUsuario);
      }

      setModalVisivel(true);
    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um erro ao salvar os dados.');
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.titulo}>Configurações</Text>

        <View>
          <TouchableOpacity onPress={escolherFoto}>
            {foto ? (
              <Image source={{ uri: foto }} style={styles.foto} />
            ) : (
              <Ionicons name="person-circle" size={120} color="black" style={styles.icone} />
            )}
            <Text style={styles.textoEditar}>Editar foto de usuário</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Editar nome de usuário</Text>
        <TextInput
          style={styles.input}
          value={nome}
          onChangeText={setNome}
          placeholder="Digite o seu nome"
        />

        <Text style={styles.label}>Alterar senha</Text>
        <TextInput
          style={styles.input}
          value={senha}
          onChangeText={setSenha}
          placeholder="Digite a nova senha"
          secureTextEntry
        />

        <Text style={styles.label}>Adicionar número de telefone</Text>
        <TextInput
          style={styles.input}
          value={telefone}
          onChangeText={setTelefone}
          placeholder="Digite seu telefone"
          keyboardType="phone-pad"
        />

        <TouchableOpacity style={styles.botaoSair} onPress={salvarEdicoes}>
          <Text style={styles.textoBotao}>Salvar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoVoltar}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back-circle-outline" size={32} color="black" />
        </TouchableOpacity>
        <Text style={styles.instagram} onPress={() => Linking.openURL('https://www.instagram.com/silvaa__allan?igsh=ZnBlYm54ZjRvenVo')} >@silvaa__allan</Text>
      </ScrollView>

      <Modal
        transparent={true}
        visible={modalVisivel}
        animationType="fade"
        onRequestClose={() => setModalVisivel(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Ionicons name="checkmark-circle-outline" size={64} color="black" />
            <Text style={styles.modalTexto}>Dados salvos com sucesso!</Text>
            <TouchableOpacity
              style={styles.botaoPronto}
              onPress={() => {
                setModalVisivel(false);
                navigation.goBack();
              }}
            >
              <Text style={styles.textoBotao}>Pronto</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    marginTop: 10,
  },
  titulo: {
    fontSize: 50,
    fontFamily: 'serif',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 40,
  },
  icone: {
    alignSelf: 'center',
  },
  foto: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: 'center',
  },
  textoEditar: {
    textAlign: 'center',
    marginVertical: 8,
    fontSize: 14,
  },
  label: {
    fontSize: 16,
    marginTop: 12,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e3b5ff',
    borderRadius: 10,
    padding: 10,
    backgroundColor: '#fff',
  },
  botaoSair: {
    backgroundColor: '#e3b5ff',
    padding: 12,
    borderRadius: 10,
    marginTop: 24,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 25,
    fontFamily: 'serif'
  },
  botaoVoltar: {
    marginTop: 24,
    alignItems: 'center',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  modalContainer: {
    backgroundColor: '#e3b5ff',
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
    borderColor: '#000',
    borderWidth: 1,
  },
  modalTexto: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 12,
    fontFamily: 'serif'
  },
  botaoPronto: {
    marginTop: 12,
    backgroundColor: '#000',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  instagram: {
    color: 'gray',
    marginLeft: '35%',
    marginTop: 10,
  }
});
