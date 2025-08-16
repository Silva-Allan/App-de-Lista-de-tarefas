import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, Image, TouchableOpacity, Linking} from 'react-native';
import { Title, Subheading, Surface, TouchableRipple, IconButton } from 'react-native-paper';
import { database } from '../config/firebase';
import Item from '../components/item';
import Configuracoes from './configuracoes';
import * as Location from 'expo-location';

export default function Home({ navigation }) {
  const [tarefas, setTarefas] = useState([]);
  const hoje = new Date().toLocaleDateString('pt-BR');
  const [nome, setNome] = useState(null);
  const [weather, setWeather] = useState(null);
  const [exibirDescricao, setExibirDescricao] = useState(false);
  const [posicao, setPosicao] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const buscarClima = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.log('Permissão negada');
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      try {
        const API_KEY = '4388d8fc76b3916502219649864df226';
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric&lang=pt_br`
        );
        const data = await res.json();
        setWeather(data);
      } catch (error) {
        console.error('Erro ao buscar clima:', error);
        Alert.alert('Erro', 'Não foi possível buscar o clima.');
      }
    };

    buscarClima();
  }, []);

  const handleMouseEnter = (event) => {
    setExibirDescricao(true);
    setPosicao({
        x: 120,
        y: -40,
    });
  };

  const handleMouseLeave = () => {
    setExibirDescricao(false);
  };

  useEffect(() => {
    const usuarioRef = database.ref('usuarios');
    usuarioRef.limitToLast(1).on('value', (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const id = Object.keys(data)[0];
        const usuario = data[id];
        if (usuario?.nome) {
          setNome(usuario.nome);
        }
      }
    });
    return () => usuarioRef.off();
  }, []);

  useEffect(() => {
    const tarefaRef = database.ref('tarefa');
    const listener = tarefaRef.on('value', (snapshot) => {
      const data = snapshot.val();
      const lista = [];

      if (data) {
        Object.keys(data).forEach((key) => {
          lista.push({ id: key, ...data[key] });
        });
      }

      const tarefasHoje = lista.filter((item) => item.data === hoje);

      setTarefas(tarefasHoje);
    });

    return () => tarefaRef.off('value', listener);
  }, []);

  const excluir = (id) => {
    database.ref('tarefa/' + id).remove();
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Bem-vindo(a), {nome}</Text>
      </View>
      <View style={styles.info}>
        <Subheading style={styles.subtitulo}>Tarefas no dia: {tarefas.length}</Subheading /* Subheading do paper */>
        <View style={styles.infoData}>
          <Text style={styles.data}>{hoje}</Text>
          <TouchableRipple 
            onPress={() => Linking.openURL('https://www.climatempo.com.br/previsao-do-tempo/15-dias/cidade/374/chapeco-sc')} 
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}>
            {weather?.weather?.[0]?.icon ? (
              <Image
                source={{
                  uri: `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`,
                }}
                style={styles.iconeClima}
              />
            ) : (
              <Text style={styles.carregando}>⌛</Text>
            )}
          </TouchableRipple /* TouchableRipple do paper */>
          {exibirDescricao && (
            <View style={[styles.descricaoContainer, { top: posicao.y, left: posicao.x }]}>
              <Text style={styles.descricaoTexto}>
                Clima atual. Clique para saber mais
              </Text>
            </View>
          )}
        </View>
      </View>

      {tarefas.length === 0 ? (
        <Text style={styles.semTarefa}>Nenhuma tarefa para hoje.</Text>
      ) : (
        tarefas.map((item) => (
          <Item
            key={item.id}
            data={item}
            navigation={navigation}
            excluir={excluir}
          />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  header: {
    flexDirection: 'column',
    alignItems: 'left',
    gap: 10,
    marginBottom: 0,
  },
  titulo: {
    marginTop: 40,
    fontSize: 40,
    color: '#000',
    fontWeight: 'bold',
    fontFamily: 'serif',
  },
  info: {
    flexDirection: 'column',
    alignItems: 'left',
    gap: 6,
    marginVertical: 16,
  },
  infoData: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  subtitulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    fontFamily: 'serif',
  },
  data: {
    fontSize: 16,
    color: '#555',
  },
  semTarefa: {
    textAlign: 'center',
    marginTop: 20,
    color: '#888',
    fontSize: 16,
    fontStyle: 'italic',
  },
  iconeClima: {
    width: 30,
    height: 30,
    marginLeft: 8,
    backgroundColor: 'black',
    borderRadius: 40
  },
  descricaoContainer: {
    position: 'absolute',
    backgroundColor: '#e3b5ff',
    padding: 5,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'gray',
    maxWidth: 120,
  },
  descricaoTexto: {
    fontSize: 12,
    textAlign: 'center',
  },
   carregando: {
    fontSize: 20,
  },

});
