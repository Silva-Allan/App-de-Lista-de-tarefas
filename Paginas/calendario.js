import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Title } from 'react-native-paper';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import { database } from '../config/firebase';
import Item from '../components/item';

LocaleConfig.locales['pt'] = {
  monthNames: [
    'Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'
  ],
  monthNamesShort: [
    'Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'
  ],
  dayNames: [
    'Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'
  ],
  dayNamesShort: [
    'Dom','Seg','Ter','Qua','Qui','Sex','Sáb'
  ],
  today: 'Hoje'
};
LocaleConfig.defaultLocale = 'pt';

export default function Calendario({ navigation }) {
  const [marcacoes, setMarcacoes] = useState({});
  const [todasTarefas, setTodasTarefas] = useState([]);
  const [dataSelecionada, setDataSelecionada] = useState('');
  const [tarefasDoDia, setTarefasDoDia] = useState([]);

  useEffect(() => {
    const tarefaRef = database.ref('tarefa');
    const listener = tarefaRef.on('value', (snapshot) => {
      const data = snapshot.val();
      const novasMarcacoes = {};
      const listaTarefas = [];

      if (data) {
        Object.keys(data).forEach((key) => {
          const tarefa = data[key];
          const [dia, mes, ano] = tarefa.data.split('/');
          const dataFormatada = `${ano}-${mes.padStart(2, '0')}-${dia.padStart(2, '0')}`;

          novasMarcacoes[dataFormatada] = {
            marked: true,
            dotColor: '#FF9800',
            selected: dataSelecionada === dataFormatada,
            selectedColor: '#FF9800',
          };

          listaTarefas.push({ id: key, ...tarefa, dataFormatada });
        });
      }

      setMarcacoes(novasMarcacoes);
      setTodasTarefas(listaTarefas);
    });

    return () => tarefaRef.off('value', listener);
  }, [dataSelecionada]);

  useEffect(() => {
    const tarefasFiltradas = todasTarefas.filter(t => t.dataFormatada === dataSelecionada);
    setTarefasDoDia(tarefasFiltradas);
  }, [dataSelecionada, todasTarefas]);

  const excluir = (id) => {
    if (confirm('Deseja excluir a tarefa?')) {
      database.ref('tarefa/' + id).remove();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Calendario</Text>

      <View style={styles.calendarioWrapper}>
        <Calendar
          onDayPress={(day) => setDataSelecionada(day.dateString)}
          markedDates={marcacoes}
          theme={{
            backgroundColor: '#e3b5ff',
            calendarBackground: '#e3b5ff',
            textSectionTitleColor: '#fe5f2f',
            todayTextColor: '#fe5f2f',
            dayTextColor: '#000000',
            arrowColor: '#000000',
            monthTextColor: '#000000',
            textDayFontFamily: 'sans-serif',
            textMonthFontFamily: 'serif',
            textDayFontSize: 16,
            textMonthFontSize: 20,
            selectedDayBackgroundColor: '#fe5f2f',
            selectedDayTextColor: '#fff',
          }}
          style={styles.calendario}
        />
      </View>

      {dataSelecionada ? (
        tarefasDoDia.length > 0 ? (
          <FlatList
            data={tarefasDoDia}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Item 
                data={item} 
                navigation={navigation} 
                excluir={excluir} 
              />
            )}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <Text style={styles.semTarefa}>Nenhuma tarefa para esse dia.</Text>
        )
      ) : (
        <Text style={styles.semTarefa}>Selecione um dia no calendário.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 10,
    paddingHorizontal: 16,
  },
  titulo: {
    marginTop: 40,
    fontSize: 50,
    fontFamily: 'serif',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  calendarioWrapper: {
    backgroundColor: '#e3b5ff',
    borderRadius: 20,
    padding: 5,
    elevation: 5,
    marginBottom: 5,
  },
  calendario: {
    borderRadius: 20,

  },
  semTarefa: {
    textAlign: 'center',
    color: '#999',
    marginTop: 20,
    fontSize: 16,
  },
});
