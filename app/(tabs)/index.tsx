import Produto from '@/classes/Produto';
import DBService from '@/services/sheet_db_service';
import { useEffect, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useToast } from 'react-native-toast-notifications';


export default function HomeScreen() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(false);
  const dbService = DBService();
  const toast = useToast();


  useEffect(() => {
    refresh();

  }, [])

  const refresh = () =>{
    setLoading(true);
    dbService.getProdutos()
      .then(res => setProdutos(res))
      .catch(err => toast.show("Erro ao buscar os produtos novos: " + err, {type: "error"}))
      .finally(() => setLoading(false)); 
  }


  return (
    <View style={{marginTop: 50}}>

<Text style={styles.txtBranco}>{produtos.toString()}</Text>
    <FlatList
      data={produtos}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={() => refresh()}/>}
      ListHeaderComponent={<Text style={styles.txtBranco}>AAAAAAAAAAAAAAAAA</Text>}
      renderItem={({item}) => <View><Text style={styles.txtBranco}>{item.nome_produto}</Text></View>}
      />
      </View>
  );
}

const styles = StyleSheet.create({
  txtBranco:{
    color: "#fff"
  }
});
