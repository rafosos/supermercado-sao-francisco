import Produto from '@/classes/Produto';
import { ModalProduto } from '@/components/ModalProduto';
import StyledText from '@/components/styled/StyledText';
import StyledTextInput from '@/components/styled/StyledTextInput';
import { useTheme } from '@/hooks/useTheme';
import DBService from '@/services/sheet_db_service';
import { colors, fonts } from '@/utils/constants';
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useEffect, useState } from 'react';
import { FlatList, ImageBackground, KeyboardAvoidingView, RefreshControl, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useToast } from 'react-native-toast-notifications';

export default function HomeScreen() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [produto, setProduto] = useState<Produto>();
  const [loading, setLoading] = useState(false);
  const [pesquisa, setPesquisa] = useState<string>();
  const [modalProduto, setModalProduto] = useState(false); 
  const dbService = DBService();
  const toast = useToast();
  const {setTheme} = useTheme();

  useEffect(() => {
    refresh();
    setTheme("dark");
  }, [])

  const refresh = () =>{
    setLoading(true);
    dbService.getProdutos()
      .then(res => setProdutos(res))
      .catch(err => toast.show("Erro ao buscar os produtos novos: " + err, {type: "error"}))
      .finally(() => setLoading(false)); 
  }

  return (<>
      <KeyboardAvoidingView behavior={"padding"} enabled style={{flex: 1}}>

      {modalProduto && <ModalProduto 
        visible={modalProduto}
        onClose={() => {
          refresh(); 
          setModalProduto(false);
        }}
        produto={produto}
      />}

      <FlatList
        data={produtos.filter(p => p.nome_produto.includes(pesquisa ?? ""))}
        contentContainerStyle={s.container}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={() => refresh()}/>}
        ListHeaderComponent={
          <View style={s.containerHeader}>
            <StyledText style={s.titulo}>Produtos</StyledText>
            <View style={s.containerPesquisa}>
              <StyledTextInput 
                placeholder='Pesquisar produto'
                onChangeText={setPesquisa}
                style={s.inputPesquisa}
                value={pesquisa}
                placeholderTextColor={colors.cinza.medio}
              />

              <View style={s.botaoPesquisa}>
                <FontAwesome name="search" style={s.iconePesquisa} />
              </View>
            </View>
          </View>
        }
        renderItem={({item}) => 
          <TouchableOpacity onPress={() => {setModalProduto(true); setProduto(item)}} style={s.card}>
            <View style={s.containerImagem}>
              <ImageBackground />
            </View>

            <View style={s.infos}>

              <StyledText style={s.nomeProduto}>{item.nome_produto}</StyledText>

              <StyledText style={s.preco}>R$ {item.valor}</StyledText>
            </View> 
          </TouchableOpacity>
        }
      />
          <TouchableOpacity style={s.floating} onPress={() => setModalProduto(true)}>
            <Entypo name="plus" style={s.iconePlus} />
          </TouchableOpacity>
          </KeyboardAvoidingView>
          </>
  );
}

const s = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: colors.preto
  },
  containerHeader:{
    padding: 15
  },
  titulo:{
    fontSize: 20,
    textAlign: 'center',
    fontFamily: fonts.padrao.Medium500,
    color: colors.branco
  },
  containerPesquisa:{
    flexDirection: 'row',
    padding:5,
    gap: 5
  },
  inputPesquisa:{
    backgroundColor: colors.cinza.escuro,
    borderRadius: 10,
    flex:1,
    color: colors.branco,
    padding: 15,
    lineHeight: 25
  },
  botaoPesquisa:{
    backgroundColor: colors.verde.botao,
    justifyContent: 'center',
    alignItems: 'center',
    aspectRatio: 1,
    borderRadius: 10
  },
  iconePesquisa:{
    color: colors.branco,
    fontSize: 15
  },
  card:{
    backgroundColor: colors.cinza.escuro,
    borderRadius: 15,
    borderColor: colors.cinza.escuro,
    margin: 10,
    padding: 10,
    flexDirection: 'row',
  },
  containerImagem:{
    flex: 1,
    maxWidth: 145,
    aspectRatio: 1,
    backgroundColor: colors.preto,
    borderRadius: 15,
    marginRight: 20 
  },
  infos:{
    flexDirection: 'column',
    alignItems: 'center',
    flex:1,
    justifyContent: 'center'
  },
  nomeProduto:{
    color: colors.branco,
    fontFamily: fonts.padrao.Regular400,
    fontSize: 23
  },
  preco:{
    color: colors.branco,
    fontFamily: fonts.padrao.Bold700,
    fontSize: 25
  },
  floating:{
    position: 'absolute',
    right: 15,
    bottom: 15,
    backgroundColor: colors.verde.botao,
    borderRadius: 50,
    padding: 15
  },
  iconePlus:{
    color: colors.branco,
    fontSize: 45,
  }
});
