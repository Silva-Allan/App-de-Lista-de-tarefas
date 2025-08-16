import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Modal, TextInput, TouchableOpacity } from 'react-native';
import { IconButton } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { database } from '../config/firebase';

export default function Item({ data, navigation, excluir }) {
  const [modalExcluir, setModalExcluir] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [dataTarefa, setDataTarefa] = useState('');

  useEffect(() => {
    if (data) {
      setTitulo(data.titulo);
      setDescricao(data.descricao);
      setDataTarefa(data.data);
    }
  }, [data]);

  const confirmarExclusao = () => {
    setModalExcluir(false);
    excluir(data.id);
  };

  const salvarEdicao = () => {
    const novaTarefa = {
      titulo,
      descricao,
      data: dataTarefa,
    };
    database.ref('tarefa/' + data.id).update(novaTarefa);
    setModalEditar(false);
  };

  return (
    <View style={styles.item}>
      <View style={styles.itemContent}>
        <View>
          <Text style={styles.textTitle}>
            {data.titulo.charAt(0).toUpperCase() + data.titulo.slice(1)}
          </Text>
          <Text style={styles.textDate}>{data.data}</Text>
          <Text style={styles.textDesc}>
            {data.descricao.length > 70
              ? data.descricao.substring(0, 70) + '...'
              : data.descricao}
          </Text>
        </View>
        <View style={styles.buttons}>
          <IconButton
            icon="pencil"
            iconColor="#6200EE"
            size={20}
            onPress={() => setModalEditar(true)}
          />
          <IconButton
            icon="trash-can"
            iconColor="#E53935"
            size={20}
            onPress={() => setModalExcluir(true)}
          />
        </View>
      </View>

      <Modal animationType="fade" transparent={true} visible={modalExcluir}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalText}>Deseja mesmo excluir a tarefa?</Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity onPress={() => setModalExcluir(false)}>
                <Ionicons name="arrow-back-circle-outline" size={30} color="black" />
              </TouchableOpacity>
              <TouchableOpacity onPress={confirmarExclusao} style={styles.botaoExcluir}>
                <Text style={styles.textoExcluir}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal animationType="fade" transparent={true} visible={modalEditar}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalText}>Editar</Text>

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
              value={dataTarefa}
              onChangeText={setDataTarefa}
              placeholder="Digite a data"
            />

            <Text style={styles.label}>Descrição</Text>
            <TextInput
              style={[styles.input, { height: 80 }]}
              value={descricao}
              onChangeText={setDescricao}
              placeholder="Digite a descrição"
              multiline
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity onPress={() => setModalEditar(false)}>
                <Ionicons name="arrow-back-circle-outline" size={30} color="black" />
              </TouchableOpacity>
              <TouchableOpacity onPress={salvarEdicao} style={styles.botaoExcluir}>
                <Text style={styles.textoExcluir}>Salvar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: '#e3b5ff',
    padding: 16,
    marginVertical: 6,
    borderRadius: 10,
    borderTopRightRadius: 0,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  itemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  buttons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textTitle: {
    fontSize: 23,
    color: '#333333',
    marginBottom: 4,
    fontFamily: 'serif',
    fontWeight: 'bold',
    maxWidth: 200,
  },
  textDate: {
    fontSize: 15,
    color: '#333333',
    marginBottom: 4,
    fontFamily: 'monospace',
  },
  textDesc: {
    fontSize: 14,
    color: '#555',
    maxWidth: 200,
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
    fontSize: 35,
    fontWeight: 'bold',
    fontFamily: 'serif',
    textAlign: 'center',
    marginBottom: 12,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  botaoExcluir: {
    backgroundColor: 'black',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  textoExcluir: {
    color: 'white',
    fontWeight: 'bold',
  },
  label: {
    alignSelf: 'flex-start',
    marginTop: 8,
    fontSize: 14,
    color: '#000',
  },
  input: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
  },
});
