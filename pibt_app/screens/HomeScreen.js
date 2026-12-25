import React, {useState} from 'react';
import { StyleSheet, Text, View, ScrollView, Image, TouchableOpacity, Modal } from 'react-native';
import { Button, Card, Input } from 'react-native-elements';
//import {theme} from '../theme/theme';
import api from '../services/api';
import Header from '../components/Header';
import QRCode from 'react-native-qrcode-svg';
import { programacao } from '../data/Schedule';

const HomeScreen = ({ route, navigation }) => {

  // const buscaNome = async () => {
  //   try {
  //     const response = await api.get('/usuarios')
  //     const usuarioEncontrado = response.data[0];
  //     const nomeUsuario = usuarioEncontrado.nome
  //     return nomeUsuario;
  //   }catch(error){
  //     console.error('Usuário não encontrado', error);
  //   }

  // }

  const { usuarioEncontrado } = route.params;
  const nomeUsuario = usuarioEncontrado.nome;

  const [modalVisivel, setModalVisivel] = useState(false);
  const [valorOferta, setValorOferta] = useState('');

  const cultoTerminou = (diaSemana, horaInicio, agora) => {
    const minutosAgora = agora.getHours() * 60 + agora.getMinutes();
    const [h, m] = horaInicio.split(':').map(Number);
    const inicio = h * 60 + m;

    // Domingo
    if (diaSemana === 0) {
      return minutosAgora >= 19 * 60;
    }

    // Quarta
    if (diaSemana === 3) {
      return minutosAgora >= 21 * 60;
    }

    // Outros dias → culto só tem início
    return minutosAgora >= inicio;
  };


  const agora = new Date();
  const diaHoje = agora.getDay();
  const horaAtual = agora.getHours() * 60 + agora.getMinutes();

  const hoje = programacao.find(d => d.diaSemana === diaHoje);

  const eventosHoje = hoje
  ? hoje.eventos.map(ev => {
      const [h, m] = ev.hora.split(':').map(Number);
      const minutosEvento = h * 60 + m;

      return {
        ...ev,
        status:
          minutosEvento > horaAtual
            ? 'proximo'
            : 'encerrado'
      };
    })
  : [];

  let proximoCulto = null;

  for (let i = 0; i <= 7; i++) {
    const dia = (diaHoje + i) % 7;
    const diaProg = programacao.find(d => d.diaSemana === dia);

    if (!diaProg) continue;

    const cultos = diaProg.eventos.filter(e => e.classificacao === 'culto');

    for (const culto of cultos) {
      if (i === 0 && cultoTerminou(dia, culto.hora, agora)) continue;

      proximoCulto = {
        diaLabel: diaProg.label,
        ...culto,
      };
      break;
    }

    if (proximoCulto) break;
  }


  // Exemplo de payload PIX (substitua pelo real)
  const pixPayload =
    '00020126360014BR.GOV.BCB.PIX0111SUA-CHAVE-PIX-AQUI5204000053039865802BR5920IGREJA VIDA NOVA6009SAO PAULO62070503***6304ABCD';

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Header nome={nomeUsuario} />

      <Card containerStyle={styles.card}>
        {/* EVENTOS DE HOJE */}
        {eventosHoje.length > 0 && (
          <>
            <Text style={styles.cardTitle}>📅 Hoje na Igreja</Text>

            {eventosHoje.map((ev, index) => (
              <View key={index} style={styles.row}>
                <Text style={styles.hour}>🕒 {ev.hora}</Text>
                <Text style={styles.event}>{ev.nome}</Text>
              </View>
            ))}
          </>
        )}

        {/* DIVISOR */}
        <View style={styles.divider} />

        {/* PRÓXIMO CULTO */}
        {proximoCulto && (
          <View style={styles.nextBox}>
            <Text style={styles.nextLabel}>⭐ Próximo Culto</Text>

            <Text style={styles.nextDay}>
              {proximoCulto.diaLabel} • {proximoCulto.hora}
            </Text>

            <Text style={styles.nextEvent}>
              {proximoCulto.nome}
            </Text>
          </View>
        )}

        <Button
          title="Ver programação completa"
          type="clear"
          onPress={() => navigation.navigate('Programacao')}
        />
      </Card>

      {/* PIX */}
      <Card containerStyle={styles.card}>
        <Text style={styles.cardTitle}>🙏 Contribua com a obra</Text>

        <View style={styles.qrContainer}>
          <QRCode value={pixPayload} size={180} />
        </View>

        <Text style={styles.pixText}>
          Use o QR Code para ofertar
        </Text>

        <Button
          title="Ampliar QR Code"
          type="outline"
          containerStyle={{ marginTop: 12 }}
        />

        <TouchableOpacity
          style={styles.botao} 
          onPress={() => setModalVisivel(true)}> 
          <Text style={styles.textoBotao}>Oferta</Text>
        </TouchableOpacity>

        <Modal
          visible={modalVisivel}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setModalVisivel(false)}
        >
          <View style={styles.modalFundo}>

            <View style={styles.modalContainer}>

                <Text>Esta é minha janela!</Text>

                <Input 
                  placeholder='Valor (Ex: R$ 5,00)'
                  value={valorOferta}
                  onChangeText={setValorOferta}
                  containerStyle={styles.inputContainer}
                  inputStyle={styles.input}
                />

                <TouchableOpacity>
                  <Text style={styles.textoBotao}>Continuar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => setModalVisivel(false)}
                >
                    <Text>Fechar</Text>
                </TouchableOpacity>

            </View>

        </View>

        </Modal>
      </Card>

      {/* AÇÕES */}
      <View style={styles.actionsRow}>
        <Button
          title="📖 Devocional"
          buttonStyle={styles.actionButton}
          onPress={() => navigation.navigate('Devocional')}
        />
        <Button
          title="👤 Perfil"
          buttonStyle={styles.actionButton}
          onPress={() => navigation.navigate('Perfil', {usuarioEncontrado})}
        />
      </View>

      {/* SAIR */}
      <Button
        title="🚪 Sair"
        buttonStyle={styles.logoutButton}
        onPress={() =>
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          })
        }
      />

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  botao: {
    backgroundColor: '#fff', //'#2a5298',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  container: {
    padding: 16,
    paddingBottom: 32,
    backgroundColor: '#F4F9FD'
  },

  card: {
    borderRadius: 16,
    marginBottom: 20,
    elevation: 3
  },

  cardTitle: {
    textAlign: 'center',
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0B3C5D',
    marginBottom: 12
  },

  row: {
    flexDirection: 'row',
    marginBottom: 6
  },

  hour: {
    width: 70,
    fontWeight: '600',
    color: '#0077B6'
  },

  event: {
    flex: 1,
    color: '#4B5563'
  },

  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 14
  },

  nextBox: {
    backgroundColor: '#E6F4FB',
    padding: 14,
    borderRadius: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#0077B6'
  },

  nextLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0077B6',
    marginBottom: 6
  },

  nextDay: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0B3C5D'
  },

  nextEvent: {
    fontSize: 14,
    color: '#374151'
  },

  qrContainer: {
    alignItems: 'center',
    marginVertical: 12
  },

  pixText: {
    textAlign: 'center',
    color: '#4B5563'
  },

  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24
  },

  actionButton: {
    flex: 1,
    marginHorizontal: 6,
    borderRadius: 10,
    backgroundColor: '#0288D1'
  },

  logoutButton: {
    backgroundColor: '#C62828',
    borderRadius: 10
  },

  modalFundo: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },

    modalContainer: {
        width: '80%',
        backgroundColor: '#fff',
        padding: 25,
        borderRadius: 15,
        alignItems: 'center',
    },

    textoBotao: {
      color: '#000000',
      fontSize: 16,
      fontWeight: 'bold',
    },

    inputContainer: {
        paddingHorizontal: 0,
        marginBottom: 12
    },

    input: {
        fontSize: 16
    },

});

export default HomeScreen;
