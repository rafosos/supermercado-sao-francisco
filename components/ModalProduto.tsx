import Produto from "@/classes/Produto";
import { useTheme } from "@/hooks/useTheme";
import DBService from "@/services/sheet_db_service";
import { colors } from "@/utils/constants";
import Feather from '@expo/vector-icons/Feather';
import { useState } from "react";
import { ImageBackground, Modal, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import StyledText from "./styled/StyledText";
import StyledTextInput from "./styled/StyledTextInput";

interface Props{
    visible: boolean,
    onClose: () => void,
    produto: Produto | undefined
}

export function ModalProduto({visible, onClose, produto}: Props){
    const [nomeProduto, setNomeProduto] = useState(produto?.nome_produto);
    const [descricao, setDescricao] = useState(produto?.descricao);
    const [preco, setPreco] = useState(produto?.valor ?? 0);
    const {textColor} = useTheme();
    const dbService = DBService();


    const onCloseModal = () => {
        setNomeProduto(undefined);
        setDescricao(undefined);
        setPreco(0);
        onClose();
    }

    const salvar = () => {
        dbService.salvarProduto({nome_produto: nomeProduto ?? "asd", descricao, valor: preco, foto: "abcd", codigo_barras: "1234567890" })
            .then(res => console.log(res))
            .catch(res => console.log(res))
    }

    return(
        <Modal
            visible={visible}
            onRequestClose={onCloseModal}
        >
            <ScrollView style={s.container} >
                <View style={s.cabecalho}>
                    <Feather onPress={onCloseModal} name="arrow-left" style={s.iconeVoltar} color={textColor}/>
                </View>

                <View style={s.imagemContainer}>
                    <ImageBackground />
                </View>

                <StyledText>Nome do produto</StyledText>
                <StyledTextInput 
                    value={nomeProduto}
                    style={s.input}
                    onChangeText={setNomeProduto}
                    placeholder="Ex.: miojo panco"
                />

                <StyledText>Descrição</StyledText>
                <StyledTextInput 
                    value={descricao}
                    style={s.input}
                    onChangeText={setDescricao}
                    placeholder="Ex.: miojo da panco sabores variados"
                />

                <StyledText>Preço</StyledText>
                <StyledTextInput
                    keyboardType="decimal-pad" 
                    value={"R$ "+ preco}
                    style={s.input}
                    onChangeText={(e) => setPreco(Number(e.replace("R$ ", "")))}
                    placeholder="Ex.: miojo da panco sabores variados"
                />

                <TouchableOpacity onPress={salvar}>
                    <StyledText>salvar</StyledText>

                </TouchableOpacity>

            </ScrollView>
        </Modal>
    )
}

const s = StyleSheet.create({
    container:{
        backgroundColor: colors.cinza.escuro,
        flex:1,
        padding: 15
    },
    cabecalho:{
        marginBottom: 15
    },
    iconeVoltar:{
        fontSize: 25
    },
    imagemContainer:{
        aspectRatio: 1,
        backgroundColor: colors.preto,
        borderRadius: 20,
    },
    input:{
        backgroundColor: colors.cinza.claro,
        borderRadius: 15
    }
});