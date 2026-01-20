import type { JSX } from 'react';
import {
    Box,
    Typography,
    Button,
    Stack,
} from '@mui/material';

const BannerComponent = (): JSX.Element => {
    return (
        <Box
            id="banner"
            sx={{
                position: 'relative',
                width: '100vw',
                minHeight: '520px',
                background: 'linear-gradient(180deg, #059669 0%, #10b981 25%, #0891b2 60%, #06b6d4 100%)',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: 'calc(-50vw + 50%)',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '500px',
                    height: '500px',
                    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
                    borderRadius: '50%',
                    filter: 'blur(40px)',
                },
                '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '600px',
                    height: '600px',
                    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.05) 0%, transparent 70%)',
                    borderRadius: '50%',
                    filter: 'blur(60px)',
                },
            }}
        >
            <Box
                sx={{
                    position: 'relative',
                    zIndex: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '60px 40px',
                    maxWidth: '1400px',
                    width: '100%',
                    margin: '0 auto',
                }}
            >
                {/* Левая часть с текстом */}
                <Box
                    sx={{
                        flex: 1,
                        marginRight: '40px',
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
                        variant="h3"
                        sx={{
                            color: 'white',
                            fontWeight: 800,
                            marginBottom: '16px',
                            fontSize: { xs: '28px', sm: '36px', md: '44px' },
                            letterSpacing: '-0.5px',
                        }}
                    >
                        Sky Innovations —
                    </Typography>

                    <Typography
                        variant="h5"
                        sx={{
                            color: 'rgba(255, 255, 255, 0.95)',
                            fontWeight: 400,
                            marginBottom: '32px',
                            fontSize: { xs: '16px', sm: '18px', md: '20px' },
                            lineHeight: 1.6,
                            maxWidth: '500px',
                        }}
                    >
                        лидеры инновационного образования и технологий в Узбекистане
                    </Typography>

                    {/* Кнопки */}
                    <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        spacing={2}
                        sx={{
                            marginTop: '32px',
                        }}
                    >
                        <Button
                            variant="contained"
                            sx={{
                                background: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
                                color: 'white',
                                padding: '12px 32px',
                                fontSize: '16px',
                                fontWeight: 600,
                                textTransform: 'none',
                                borderRadius: '50px',
                                transition: 'all 0.3s ease',
                                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #111827 0%, #000000 100%)',
                                    transform: 'translateY(-4px)',
                                    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.3)',
                                },
                            }}
                        >
                            Узнать больше
                        </Button>

                        <Button
                            variant="outlined"
                            sx={{
                                color: 'white',
                                borderColor: 'rgba(255, 255, 255, 0.6)',
                                padding: '12px 32px',
                                fontSize: '16px',
                                fontWeight: 600,
                                textTransform: 'none',
                                borderRadius: '50px',
                                transition: 'all 0.3s ease',
                                border: '2px solid rgba(255, 255, 255, 0.6)',
                                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                backdropFilter: 'blur(10px)',
                                '&:hover': {
                                    borderColor: 'white',
                                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                    transform: 'translateY(-4px)',
                                    boxShadow: '0 8px 24px rgba(255, 255, 255, 0.1)',
                                },
                            }}
                        >
                            Связаться с нами
                        </Button>
                    </Stack>
                </Box>

                {/* Правая часть с иллюстрацией/декоративным элементом */}
                <Box
                    sx={{
                        flex: 1,
                        display: { xs: 'none', md: 'flex' },
                        justifyContent: 'center',
                        alignItems: 'center',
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
                    {/* Декоративная сфера с анимацией */}
                    <Box
                        sx={{
                            width: '350px',
                            height: '350px',
                            borderRadius: '50%',
                            background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.05))',
                            border: '2px solid rgba(255, 255, 255, 0.2)',
                            position: 'relative',
                            animation: 'float 6s ease-in-out infinite',
                            '@keyframes float': {
                                '0%': { transform: 'translateY(0px)' },
                                '50%': { transform: 'translateY(-20px)' },
                                '100%': { transform: 'translateY(0px)' },
                            },
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                        }}
                    >
                        {/* Внутренняя декоративная окружность */}
                        <Box
                            sx={{
                                width: '280px',
                                height: '280px',
                                borderRadius: '50%',
                                background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }}
                        />
                    </Box>

                    {/* Декоративные геометрические элементы */}
                    <Box
                        sx={{
                            position: 'absolute',
                            width: '120px',
                            height: '120px',
                            borderRadius: '20px',
                            background: 'rgba(255, 255, 255, 0.08)',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                            top: '20px',
                            right: '20px',
                            animation: 'rotate 20s linear infinite',
                            '@keyframes rotate': {
                                from: { transform: 'rotate(0deg)' },
                                to: { transform: 'rotate(360deg)' },
                            },
                        }}
                    />
                </Box>
            </Box>
        </Box>
    );
};

export default BannerComponent;