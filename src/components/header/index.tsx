import React from 'react';
import type {JSX} from 'react';
import {
    AppBar,
    Toolbar,
    Container,
    Box,
    Typography,
    Button,
    Stack,
} from '@mui/material';

interface IProps {
    metaTitle?: string;
    metaDesc?: string;
}

const HeaderComponent = (props: IProps): JSX.Element => {
    const {metaTitle, metaDesc} = props;

    // Установка meta тегов
    React.useEffect(() => {
        if (metaTitle) {
            document.title = metaTitle;
        }
        if (metaDesc) {
            const metaTag = document.querySelector('meta[name="description"]');
            if (metaTag) {
                metaTag.setAttribute('content', metaDesc);
            } else {
                const newMeta = document.createElement('meta');
                newMeta.name = 'description';
                newMeta.content = metaDesc;
                document.head.appendChild(newMeta);
            }
        }
    }, []);

    // Функция для плавной прокрутки к якорю
    const handleNavClick = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({behavior: 'smooth', block: 'start'});
        }
    };

    return (
        <AppBar
            position="fixed"
            sx={{
                background: 'linear-gradient(180deg, #10b981 0%, #059669 100%)',
                boxShadow: '0 8px 32px rgba(5, 150, 105, 0.25), 0 2px 8px rgba(5, 150, 105, 0.15)',
                backdropFilter: 'blur(12px)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                transition: 'all 0.3s ease',
            }}
        >
            <Container maxWidth="lg">
                <Toolbar
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '16px 0',
                        minHeight: 'auto',
                    }}
                >
                    {/* Логотип/Название */}
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2,
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                        }}
                    >
                        <Box
                            sx={{
                                width: 44,
                                height: 44,
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.1) 100%)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backdropFilter: 'blur(12px)',
                                border: '2px solid rgba(255, 255, 255, 0.35)',
                                transition: 'all 0.3s ease',
                                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
                                '&:hover': {
                                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0.15) 100%)',
                                    transform: 'scale(1.08) translateY(-2px)',
                                    boxShadow: '0 12px 28px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.4)',
                                    borderColor: 'rgba(255, 255, 255, 0.45)',
                                },
                            }}
                        >
                            <Typography
                                variant="h6"
                                sx={{
                                    color: 'white',
                                    fontWeight: 800,
                                    fontSize: '22px',
                                    letterSpacing: '0.5px',
                                }}
                            >
                                SI
                            </Typography>
                        </Box>
                        <Typography
                            variant="h6"
                            sx={{
                                color: 'white',
                                fontWeight: 700,
                                fontSize: '24px',
                                letterSpacing: '0.3px',
                                textTransform: 'uppercase',
                                transition: 'all 0.3s ease',
                                textShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                                '&:hover': {
                                    letterSpacing: '0.5px',
                                },
                            }}
                        >
                            Sky Innovations
                        </Typography>
                    </Box>

                    {/* Навигация */}
                    <Stack
                        direction="row"
                        spacing={3}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                        }}
                    >
                        <Button
                            color="inherit"
                            onClick={() => handleNavClick('banner')}
                            sx={{
                                position: 'relative',
                                color: 'rgba(255, 255, 255, 0.95)',
                                fontSize: '15px',
                                fontWeight: 500,
                                textTransform: 'none',
                                padding: '8px 0',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer',
                                '&::after': {
                                    content: '""',
                                    position: 'absolute',
                                    bottom: -2,
                                    left: 0,
                                    width: 0,
                                    height: '2.5px',
                                    background: 'linear-gradient(90deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.4) 100%)',
                                    transition: 'width 0.4s ease',
                                    borderRadius: '2px',
                                },
                                '&:hover': {
                                    color: 'white',
                                },
                                '&:hover::after': {
                                    width: '100%',
                                },
                            }}
                        >
                            Главная
                        </Button>
                        <Button
                            color="inherit"
                            onClick={() => handleNavClick('about-us')}
                            sx={{
                                position: 'relative',
                                color: 'rgba(255, 255, 255, 0.95)',
                                fontSize: '15px',
                                fontWeight: 500,
                                textTransform: 'none',
                                padding: '8px 0',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer',
                                '&::after': {
                                    content: '""',
                                    position: 'absolute',
                                    bottom: -2,
                                    left: 0,
                                    width: 0,
                                    height: '2.5px',
                                    background: 'linear-gradient(90deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.4) 100%)',
                                    transition: 'width 0.4s ease',
                                    borderRadius: '2px',
                                },
                                '&:hover': {
                                    color: 'white',
                                },
                                '&:hover::after': {
                                    width: '100%',
                                },
                            }}
                        >
                            О нас
                        </Button>
                        <Button
                            color="inherit"
                            onClick={() => handleNavClick('our-service')}
                            sx={{
                                position: 'relative',
                                color: 'rgba(255, 255, 255, 0.95)',
                                fontSize: '15px',
                                fontWeight: 500,
                                textTransform: 'none',
                                padding: '8px 0',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer',
                                '&::after': {
                                    content: '""',
                                    position: 'absolute',
                                    bottom: -2,
                                    left: 0,
                                    width: 0,
                                    height: '2.5px',
                                    background: 'linear-gradient(90deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.4) 100%)',
                                    transition: 'width 0.4s ease',
                                    borderRadius: '2px',
                                },
                                '&:hover': {
                                    color: 'white',
                                },
                                '&:hover::after': {
                                    width: '100%',
                                },
                            }}
                        >
                            Услуги
                        </Button>
                        <Button
                            color="inherit"
                            onClick={() => handleNavClick('our-project')}
                            sx={{
                                position: 'relative',
                                color: 'rgba(255, 255, 255, 0.95)',
                                fontSize: '15px',
                                fontWeight: 500,
                                textTransform: 'none',
                                padding: '8px 0',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer',
                                '&::after': {
                                    content: '""',
                                    position: 'absolute',
                                    bottom: -2,
                                    left: 0,
                                    width: 0,
                                    height: '2.5px',
                                    background: 'linear-gradient(90deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.4) 100%)',
                                    transition: 'width 0.4s ease',
                                    borderRadius: '2px',
                                },
                                '&:hover': {
                                    color: 'white',
                                },
                                '&:hover::after': {
                                    width: '100%',
                                },
                            }}
                        >
                            Проекты
                        </Button>
                        <Button
                            color="inherit"
                            onClick={() => handleNavClick('our-team')}
                            sx={{
                                position: 'relative',
                                color: 'rgba(255, 255, 255, 0.95)',
                                fontSize: '15px',
                                fontWeight: 500,
                                textTransform: 'none',
                                padding: '8px 0',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer',
                                '&::after': {
                                    content: '""',
                                    position: 'absolute',
                                    bottom: -2,
                                    left: 0,
                                    width: 0,
                                    height: '2.5px',
                                    background: 'linear-gradient(90deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.4) 100%)',
                                    transition: 'width 0.4s ease',
                                    borderRadius: '2px',
                                },
                                '&:hover': {
                                    color: 'white',
                                },
                                '&:hover::after': {
                                    width: '100%',
                                },
                            }}
                        >
                            Команда
                        </Button>
                    </Stack>

                    {/* Кнопка CTA */}
                    <Button
                        variant="contained"
                        sx={{
                            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.12) 100%)',
                            color: 'white',
                            padding: '11px 28px',
                            fontSize: '15px',
                            fontWeight: 600,
                            textTransform: 'none',
                            border: '2px solid rgba(255, 255, 255, 0.4)',
                            borderRadius: '50px',
                            transition: 'all 0.3s ease',
                            backdropFilter: 'blur(10px)',
                            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
                            '&:hover': {
                                background: 'linear-gradient(135deg, white 0%, rgba(255, 255, 255, 0.95) 100%)',
                                color: '#10b981',
                                border: '2px solid white',
                                transform: 'translateY(-3px)',
                                boxShadow: '0 12px 28px rgba(0, 0, 0, 0.2)',
                            },
                        }}
                    >
                        Контакты
                    </Button>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default HeaderComponent;