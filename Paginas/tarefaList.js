import React, { useState, useEffect } from 'react';
import { ScrollView, FlatList, StyleSheet, Text } from 'react-native';
import { Surface, Title, Searchbar, Divider } from 'react-native-paper';
import { database } from '../config/firebase';
import Item from '../components/item'; 

const TarefaList = ({ navigation }) => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const tarefaRef = database.ref('tarefa');
    const listener = tarefaRef.on('value', (snapshot) => {
      const data = snapshot.val();

      if (data) {
        const lista = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setData(lista);
      } else {
        setData([]);
      }
    });

    return () => tarefaRef.off('value', listener);
  }, []);

  const excluir = (id) => {
    database.ref('tarefa/' + id).remove();
  };

  const dataFilter = data.filter((item) =>
    item.titulo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Surface style={styles.container} /* Surface do paper */ >
      <ScrollView showsVerticalScrollIndicator={false}>
      <Text style={styles.titulo}>Todas</Text /* Title do paper */>
        <Searchbar /* SearchBar do paper */
          style={styles.input}
          placeholder="Pesquisar"
          value={search}
          onChangeText={setSearch}
        />
        <Divider style={{ marginVertical: 10 }} /* Divider do paper */ />

        <FlatList
          data={dataFilter}
          renderItem={({ item }) => (
            <Item
              data={item}
              navigation={navigation}
              excluir={excluir}
            />
          )}
          keyExtractor={(item) => item.id}
        />
      </ScrollView>
    </Surface>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    marginTop: 10,
  },
  input: {
    height: 50,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 15,
    backgroundColor: '#ffffff',
    fontSize: 16,
    color: '#333',
  },
  titulo: {
    fontSize: 50,
    fontFamily: 'serif',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 40,
  },
});

export default TarefaList;
