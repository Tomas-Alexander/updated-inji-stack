import { ThemeProvider as MUIThemeProvider, createTheme } from "@mui/material/styles";
import { red } from "@mui/material/colors";
import { CssBaseline } from "@mui/material";

export const theme = createTheme({
    palette: {
        primary: {
            main: "#003876",
        },
        secondary: {
            main: "#EE2A24",
        },
        info: {
            main: "#0087FF",
            light: "#6ECAFF"
        },
        background: {
            default: "#f7fbfd",
        },
    },

    typography: {
        fontFamily: ['Poppins', 'sans-serif'].join(','),
        h1: {
            fontWeight: '600',
            fontSize: '60px',
            lineHeight: '1.3',
            color: '#003876',
        },
        h2: {
            fontWeight: '500',
            // fontSize: '60px',
            // lineHeight: '90px',
            color: '#003876',
        },
        h4: {
            fontWeight: '600',
            fontSize: '48px',
            // lineHeight: '90px',
            color: '#003876',
        },
        body1: {
            fontSize: '18px',
            color: '#777',
            fontWeight: '300',
        },
        body2: {
            fontSize: '16px',
            color: '#666666',
            fontWeight: '600',
            lineHeight: "1.6"
        },
        subtitle1: {
            color: "#0087FF"
        },
        subtitle2: {
            fontWeight: 'bold',
            fontSize: '42px',
        },
    },

    components: {
        MuiCssBaseline: {
            styleOverrides: {
                ".MuiBox-root": {
                    border: "1px solid #E2E2E2",
                    padding: "15px",
                    borderRadius: "5px"
                }
            }
        },
        MuiButton: {
            defaultProps: {
                sx: {
                    borderRadius: "999px",
                    boxShadow: "none",
                }
            },
            styleOverrides: {
                root: {
                    '&.MuiButton-colorInherit': {
                        color: '#ffffff',
                    },
                },
            },
        },
        MuiAccordion: {
            defaultProps: {
                sx: {
                    boxShadow: "0px 25px 45px 0px #96AB8C24",
                }
            }
        },
        MuiInputLabel: {
            defaultProps: {
                sx: {
                    fontSize: "16px",
                    fontWeight: "400",
                    color: "#003579",
                    overflow: "unset",

                    "& span": {
                        color: red[500],
                    },
                },
            },
        },
        MuiFormLabel: {
            defaultProps: {
                sx: {
                    fontSize: "16px",
                    fontWeight: "400",

                    "& span": {
                        color: red[500],
                    },
                },
            },
        },
        MuiCheckbox: {
            defaultProps: {
                sx: {
                    fontSize: "14px",
                    fontWeight: "400",
                }
            }
        },
        MuiTextField: {
            // defaultProps: {
            //   sx: {
            //     '& .MuiStandardInput-root': {
            //       background: '#F8F8F8',
            //       color: "red"
            //     },
            //   }
            // },
            styleOverrides: {
                root: {
                    background: '#ffffff',
                }
            }
        },

        MuiStepIcon: {
            styleOverrides: {
                root: {
                    '&.Mui-active': {
                        color: "#0087FF",
                    },
                },
            },
        },
        MuiTabs: {
            styleOverrides: {
                root: {
                    backgroundColor: '#fafafa',
                },
                indicator: {
                    backgroundColor: '#003876',
                },
            },
        },
        MuiTab: {
            styleOverrides: {
                root: {
                    color: '#666666',
                    opacity: 1
                },
            },
        },
    },
});

export const ThemeProvider = ({ children }: any) => {
    return (
        <MUIThemeProvider theme={theme}>
            <CssBaseline />
            {children}
        </MUIThemeProvider>
    );
}
