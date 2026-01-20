import type { JSX } from 'react';
import {
    Box,
    Container,
    Typography,
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import HandshakeIcon from '@mui/icons-material/Handshake';
import CampaignIcon from '@mui/icons-material/Campaign';

const OurServiceComponent = (): JSX.Element => {
    const services = [
        {
            id: 1,
            icon: SchoolIcon,
            title: 'Инновационное образование',
            subtitle: 'Курсы и тренинги',
            description: 'Передовые программы обучения в сфере технологий и инноваций',
        },
        {
            id: 2,
            icon: RocketLaunchIcon,
            title: 'Поддержка стартапов',
            subtitle: 'Консультации',
            description: 'Помощь в развитии и масштабировании ваших инновационных проектов',
        },
        {
            id: 3,
            icon: HandshakeIcon,
            title: 'Партнёрские проекты',
            subtitle: 'Совместные инициативы',
            description: 'Создание синергии между компаниями для достижения общих целей',
        },
        {
            id: 4,
            icon: CampaignIcon,
            title: 'Общественные инициативы',
            subtitle: 'Социальные проекты',
            description: 'Развитие образовательных и социальных программ для общества',
        },
    ];

    return (
        <Box
            id="our-service"
            sx={{
                background: 'linear-gradient(180deg, #f9fafb 0%, #f3f4f6 100%)',
                paddingY: '80px',
            }}
        >
            <Container maxWidth="lg">
                {/* Заголовок */}
                <Box sx={{ textAlign: 'center', marginBottom: '60px' }}>
                    <Typography
                        variant="h3"
                        sx={{
                            color: '#1f2937',
                            fontWeight: 800,
                            marginBottom: '16px',
                            fontSize: { xs: '28px', md: '40px' },
                        }}
                    >
                        Наши услуги
                    </Typography>
                    <Typography
                        sx={{
                            color: '#6b7280',
                            fontSize: '16px',
                            maxWidth: '600px',
                            margin: '0 auto',
                            lineHeight: 1.6,
                        }}
                    >
                        Комплексные решения для развития вашего бизнеса и инновационных идей
                    </Typography>
                </Box>

                {/* Карточки услуг */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: '1fr 1fr 1fr 1fr' },
                        gap: 3,
                    }}
                >
                    {services.map((service) => {
                        const IconComponent = service.icon;
                        return (
                            <Box
                                key={service.id}
                                sx={{
                                    background: 'white',
                                    borderRadius: '12px',
                                    padding: '32px 24px',
                                    border: '1px solid rgba(16, 185, 129, 0.1)',
                                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                                    transition: 'all 0.3s ease',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 2,
                                    '&:hover': {
                                        transform: 'translateY(-8px)',
                                        boxShadow: '0 12px 32px rgba(16, 185, 129, 0.15)',
                                        border: '1px solid rgba(16, 185, 129, 0.3)',
                                    },
                                }}
                            >
                                {/* Иконка */}
                                <Box
                                    sx={{
                                        width: '60px',
                                        height: '60px',
                                        borderRadius: '12px',
                                        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        boxShadow: '0 8px 20px rgba(16, 185, 129, 0.3)',
                                    }}
                                >
                                    <IconComponent
                                        sx={{
                                            color: 'white',
                                            fontSize: '32px',
                                        }}
                                    />
                                </Box>

                                {/* Название */}
                                <Typography
                                    sx={{
                                        color: '#1f2937',
                                        fontWeight: 700,
                                        fontSize: '18px',
                                    }}
                                >
                                    {service.title}
                                </Typography>

                                {/* Подзаголовок */}
                                <Typography
                                    sx={{
                                        color: '#10b981',
                                        fontWeight: 600,
                                        fontSize: '13px',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.5px',
                                    }}
                                >
                                    {service.subtitle}
                                </Typography>

                                {/* Описание */}
                                <Typography
                                    sx={{
                                        color: '#6b7280',
                                        fontSize: '14px',
                                        lineHeight: 1.6,
                                        flexGrow: 1,
                                    }}
                                >
                                    {service.description}
                                </Typography>
                            </Box>
                        );
                    })}
                </Box>
            </Container>
        </Box>
    );
};

export default OurServiceComponent;

