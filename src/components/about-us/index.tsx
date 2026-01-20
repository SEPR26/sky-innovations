import type { JSX } from 'react';
import {
    Box,
    Container,
    Typography,
    Stack,
    Button,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const AboutUsComponent = (): JSX.Element => {
    return (
        <Box
            id="about-us"
            sx={{
                background: 'linear-gradient(180deg, #ffffff 0%, #f9fafb 100%)',
                paddingY: '80px',
            }}
        >
            <Container maxWidth="lg">
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                        gap: 6,
                        alignItems: 'center',
                    }}
                >
                    {/* Левая часть - Текст */}
                    <Box
                        sx={{
                            animation: 'slideInLeft 0.8s ease-out',
                            '@keyframes slideInLeft': {
                                from: {
                                    opacity: 0,
                                    transform: 'translateX(-30px)',
                                },
                                to: {
                                    opacity: 1,
                                    transform: 'translateX(0)',
                                },
                            },
                        }}
                    >
                        <Typography
                            variant="h4"
                            sx={{
                                color: '#10b981',
                                fontWeight: 700,
                                marginBottom: '24px',
                                fontSize: { xs: '28px', md: '36px' },
                            }}
                        >
                            О компании
                        </Typography>

                        <Typography
                            sx={{
                                color: '#4b5563',
                                fontSize: '16px',
                                lineHeight: 1.8,
                                marginBottom: '24px',
                            }}
                        >
                            ООО Sky Innovations — динамично развивающаяся организация, работающая в сфере инновационного образования и поддержки проектов.
                        </Typography>

                        <Stack spacing={2}>
                            <Box
                                sx={{
                                    display: 'flex',
                                    gap: 2,
                                    alignItems: 'flex-start',
                                }}
                            >
                                <Typography
                                    sx={{
                                        color: '#6b7280',
                                        fontSize: '15px',
                                        fontWeight: 500,
                                    }}
                                >
                                    📞 Контакт: +998 97 753-00-77
                                </Typography>
                            </Box>
                            <Box
                                sx={{
                                    display: 'flex',
                                    gap: 2,
                                    alignItems: 'flex-start',
                                }}
                            >
                                <Typography
                                    sx={{
                                        color: '#6b7280',
                                        fontSize: '15px',
                                        fontWeight: 500,
                                    }}
                                >
                                    📧 Email: skyinnovationsuz@gmail.com
                                </Typography>
                            </Box>
                        </Stack>

                        <Button
                            variant="contained"
                            endIcon={<ArrowForwardIcon />}
                            sx={{
                                marginTop: '32px',
                                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                                color: 'white',
                                padding: '12px 32px',
                                fontSize: '15px',
                                fontWeight: 600,
                                textTransform: 'none',
                                borderRadius: '50px',
                                transition: 'all 0.3s ease',
                                boxShadow: '0 8px 20px rgba(16, 185, 129, 0.3)',
                                '&:hover': {
                                    transform: 'translateY(-3px)',
                                    boxShadow: '0 12px 32px rgba(16, 185, 129, 0.4)',
                                },
                            }}
                        >
                            Узнать больше
                        </Button>
                    </Box>

                    {/* Правая часть - Декоративная карточка */}
                    <Box
                        sx={{
                            position: 'relative',
                            animation: 'slideInRight 0.8s ease-out',
                            '@keyframes slideInRight': {
                                from: {
                                    opacity: 0,
                                    transform: 'translateX(30px)',
                                },
                                to: {
                                    opacity: 1,
                                    transform: 'translateX(0)',
                                },
                            },
                        }}
                    >
                        {/* Декоративная карточка */}
                        <Box
                            sx={{
                                background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
                                borderRadius: '16px',
                                padding: '40px',
                                border: '2px solid rgba(16, 185, 129, 0.2)',
                                boxShadow: '0 20px 50px rgba(16, 185, 129, 0.1)',
                                position: 'relative',
                                overflow: 'hidden',
                                '&::before': {
                                    content: '""',
                                    position: 'absolute',
                                    top: -50,
                                    right: -50,
                                    width: '200px',
                                    height: '200px',
                                    background: 'radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, transparent 70%)',
                                    borderRadius: '50%',
                                },
                            }}
                        >
                            <Box sx={{ position: 'relative', zIndex: 1 }}>
                                <Typography
                                    variant="h3"
                                    sx={{
                                        color: '#10b981',
                                        fontWeight: 800,
                                        marginBottom: '16px',
                                        fontSize: { xs: '36px', md: '48px' },
                                    }}
                                >
                                    100%
                                </Typography>

                                <Typography
                                    sx={{
                                        color: '#059669',
                                        fontWeight: 600,
                                        fontSize: '18px',
                                        marginBottom: '12px',
                                    }}
                                >
                                    Инновационные решения
                                </Typography>

                                <Typography
                                    sx={{
                                        color: '#6b7280',
                                        fontSize: '14px',
                                        lineHeight: 1.6,
                                    }}
                                >
                                    Мы предоставляем передовые решения в сфере образования и технологий для развития современного поколения.
                                </Typography>
                            </Box>
                        </Box>

                        {/* Дополнительная декоративная карточка */}
                        <Box
                            sx={{
                                background: 'white',
                                borderRadius: '12px',
                                padding: '24px',
                                border: '1px solid rgba(16, 185, 129, 0.15)',
                                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
                                marginTop: '-30px',
                                marginLeft: '20px',
                                position: 'relative',
                                zIndex: 2,
                                maxWidth: '280px',
                            }}
                        >
                            <Typography
                                sx={{
                                    color: '#10b981',
                                    fontWeight: 700,
                                    fontSize: '14px',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.5px',
                                    marginBottom: '8px',
                                }}
                            >
                                Наша миссия
                            </Typography>
                            <Typography
                                sx={{
                                    color: '#6b7280',
                                    fontSize: '13px',
                                    lineHeight: 1.6,
                                }}
                            >
                                Способствовать развитию инновационного мышления и технологических навыков в Узбекистане.
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default AboutUsComponent;

