import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, TouchableOpacity, Modal } from 'react-native';
import { database } from '../config/firebase';
import { Ionicons } from '@expo/vector-icons';

export default function AddTarefa({ navigation, route }) {
  const tarefa = route.params ? route.params.data : null;
  const id = tarefa?.id
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [data, setData] = useState('');

  useEffect(() => {
  if (route.params?.data) {
    const tarefa = route.params.data;
    setTitulo(tarefa.titulo);
    setDescricao(tarefa.descricao);
    setData(tarefa.data);
  } else {
    setTitulo('');
    setDescricao('');
    setData('');
  }
}, [route.params]);

const [modalConfirmado, setModalConfirmado] = useState(false);

  const salvarTarefa = () => {
    if (titulo === '' || descricao === '' || data === '') {
      Alert.alert('Atenção', 'Preencha todos os campos');
      return;
    }

    const dataForm = {
      titulo: titulo,
      descricao: descricao,
      data: data,
    };

    if (tarefa && tarefa.id) {
      database.ref('tarefa/' + tarefa.id).update(dataForm);
      setModalConfirmado(true);
    } else {
      database.ref('tarefa').push(dataForm);
      setModalConfirmado(true);
    }


    navigation.goBack();
  };

  return (
    <View style={styles.container}>
    <Text style={styles.titulo}> Salvar Tarefa </Text>
      <Text style={styles.label}>Título</Text>
      <TextInput
        style={styles.input}
        value={titulo}
        onChangeText={setTitulo}
        placeholder="Digite o título"
      />

      <Text style={styles.label}>Data</Text>
      <TextInput
        style={styles.input}
        value={data}
        onChangeText={setData}
        placeholder="Digite a data (dd/mm/yyyy)"
      />

      <Text style={styles.label}>Descrição</Text>
      <TextInput
        style={styles.descricao}
        value={descricao}
        onChangeText={setDescricao}
        placeholder="Digite a descrição"
      />

      <View style={styles.botoes}>
        <TouchableOpacity
          style={styles.botaoVoltar}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back-circle-outline" size={32} color="black" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoSalvar} onPress={salvarTarefa}>
          <Text style={styles.textoBotao}>Salvar</Text>
        </TouchableOpacity>
      </View>
      <Modal animationType="fade" transparent={true} visible={modalConfirmado}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalText}>Tarefa adicionada com sucesso!</Text>
            <Ionicons name="checkmark-circle-outline" size={80} color="black" style={{ marginVertical: 16 }} />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.botaoPronto}
                onPress={() => {
                  setModalConfirmado(false);
                  navigation.navigate('Home');
                }}
              >
                <Text style={styles.textoPronto}>Início</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.botaoPronto}
                onPress={() => {
                  setModalConfirmado(false);
                  setTitulo('');
                  setDescricao('');
                  setData('');
                  navigation.navigate('Adicionar');
                }}
              >
                <Text style={styles.textoPronto}>Adicionar mais</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#e3b5ff',
    marginTop: 10,
  },
  descricao: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#fff',
    fontSize: 16,
    color: '#000',
  },
  titulo: {
    marginTop: 40,
    fontSize: 50,
    fontFamily: 'serif',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  label: {
    fontSize: 16,
    color: '#333',
    marginTop: 16,
    marginBottom: 4,
  },
  input: {
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#fff',
    fontSize: 16,
    color: '#000000',
  },
  botoes: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
    gap: 20,
  },
  botaoSalvar: {
    backgroundColor: '#000',
    paddingVertical: 8,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    width: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  botaoVoltar: {
    marginLeft: 16,
  },
  modalOverlay: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    width: 280,
    backgroundColor: '#e3b5ff',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#000',
  },
  modalText: {
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'serif',
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  botaoPronto: {
    backgroundColor: '#000',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  textoPronto: {
    color: '#fff',
    fontWeight: 'bold',
  },

});
