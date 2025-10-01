import { extendTheme, type ThemeConfig } from "@chakra-ui/react";


const config: ThemeConfig ={
    initialColorMode:'dark',
    useSystemColorMode: false,
};

const theme = extendTheme({
    config,
    styles:{
        global:{
            body:{
                bg:'gray.900',
                color:'gray.100',
            },
        },
    },
    colors:{
        brand:{
            primary: '#00f5d4',
            secondary: '#ff00f5',
            highlight: '#f5ff00',
        },
    },
    fonts:{
        heading: `'Fira Code', monospace`,
        body: `'Fira Code', monospace`, 
    },
    components:{
        Button:{
            variants:{
                solid:{
                    bg: 'brand.primary',
                    color: 'gray.900',
                    _hover:{
                        bg: 'brand.secondary',
                    },
                },
            },
        },
        Link:{
            baseStyle:{
                color: 'brand.primary',
                _hover:{
                    color: 'brand.secondary',
                    textDecoration: 'none',
                },
            },
        },
        Heading:{
            baseStyle:{
                color:'brand.primary',
            }
        }
    },
});

export default theme;
