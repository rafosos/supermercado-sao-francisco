import { colors } from "@/utils/constants";
import React, { createContext, PropsWithChildren, useContext, useEffect, useState } from "react";
import { useColorScheme } from "react-native";

const ThemeContext = createContext<{
    theme: "light"|"dark",
    setTheme: (value: "light"|"dark") => void,
    textColor: string
}>({
    theme: "dark",
    setTheme: (value: "light"|"dark") => null,
    textColor: colors.light.text
});

export function useTheme() {
    const value = useContext(ThemeContext);
    return value;
}

export function ThemeProvider(props: PropsWithChildren) {
    const systemTheme = useColorScheme();
    const [theme, setTheme] = useState(systemTheme ?? 'dark');
    const [textColor, setTextColor] = useState(colors[theme ?? "dark"].text);

    useEffect(() => setTextColor(colors[theme ?? "dark"].text), [theme]);

    return (
        <ThemeContext.Provider
            value={{
                theme,
                setTheme,
                textColor
            }}
        >
            {props.children}
        </ThemeContext.Provider>
    );
}