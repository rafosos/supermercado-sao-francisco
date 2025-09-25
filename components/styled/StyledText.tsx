import { useTheme } from "@/hooks/useTheme";
import { fonts } from "@/utils/constants";
import { Text, TextProps } from "react-native";

export default function StyledText({style, children, ...props}: TextProps){
    const {textColor} = useTheme();
    
    return <Text style={[{fontFamily: fonts.padrao.Regular400, color: textColor}, style]} {...props}>{children}</Text>
} 