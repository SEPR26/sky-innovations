import type { JSX } from 'react';
import {
    Box,
    Container,
    Typography,
    Card,
    CardMedia,
    CardContent,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const OurProjectsComponent = (): JSX.Element => {
    const projects = [
        {
            id: 1,
            title: 'Курсы по цифровым технологиям',
            description: 'Интенсивные программы обучения современным технологиям',
            image: 'https://images.unsplash.com/photo-1516321495307-78aba8f0008a?w=600&h=400&fit=crop',
        },
        {
            id: 2,
            title: 'Семинары и воркшопы',
            description: 'Интерактивные мероприятия с экспертами и профессионалами',
            image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
        },
        {
            id: 3,
            title: 'Партнёрские программы',
            description: 'Развитие деловых связей и стратегических партнёрств',
            image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
        },
    ];

    return (
        <Box
            id="our-project"
            sx={{
                background: 'linear-gradient(180deg, #f3f4f6 0%, #f9fafb 100%)',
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
                        Наши проекты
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
                        Реальные примеры успешных проектов и инициатив
                    </Typography>
                </Box>

                {/* Проекты */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' },
                        gap: 4,
                    }}
                >
                    {projects.map((project) => (
                        <Card
                            key={project.id}
                            sx={{
                                borderRadius: '12px',
                                overflow: 'hidden',
                                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer',
                                border: '1px solid rgba(16, 185, 129, 0.1)',
                                display: 'flex',
                                flexDirection: 'column',
                                height: '100%',
                                '&:hover': {
                                    transform: 'translateY(-12px)',
                                    boxShadow: '0 16px 40px rgba(16, 185, 129, 0.2)',
                                    '& .project-image': {
                                        transform: 'scale(1.08)',
                                    },
                                    '& .project-overlay': {
                                        opacity: 1,
                                    },
                                },
                            }}
                        >
                            {/* Изображение */}
                            <Box
                                sx={{
                                    position: 'relative',
                                    height: '250px',
                                    overflow: 'hidden',
                                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                                }}
                            >
                                <CardMedia
                                    component="img"
                                    height="250"
                                    image={project.image}
                                    alt={project.title}
                                    className="project-image"
                                    sx={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        transition: 'transform 0.3s ease',
                                    }}
                                />
                                {/* Оверлей */}
                                <Box
                                    className="project-overlay"
                                    sx={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        bottom: 0,
                                        background: 'linear-gradient(180deg, transparent 0%, rgba(16, 185, 129, 0.8) 100%)',
                                        display: 'flex',
                                        alignItems: 'flex-end',
                                        padding: '24px',
                                        opacity: 0,
                                        transition: 'opacity 0.3s ease',
                                    }}
                                >
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 1,
                                            color: 'white',
                                            fontWeight: 600,
                                            fontSize: '14px',
                                        }}
                                    >
                                        Узнать больше
                                        <ArrowForwardIcon sx={{ fontSize: '16px' }} />
                                    </Box>
                                </Box>
                            </Box>

                            {/* Содержимое */}
                            <CardContent
                                sx={{
                                    flexGrow: 1,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 1,
                                    paddingBottom: '24px',
                                }}
                            >
                                <Typography
                                    sx={{
                                        color: '#1f2937',
                                        fontWeight: 700,
                                        fontSize: '18px',
                                    }}
                                >
                                    {project.title}
                                </Typography>
                                <Typography
                                    sx={{
                                        color: '#6b7280',
                                        fontSize: '14px',
                                        lineHeight: 1.6,
                                        flexGrow: 1,
                                    }}
                                >
                                    {project.description}
                                </Typography>
                            </CardContent>
                        </Card>
                    ))}
                </Box>
            </Container>
        </Box>
    );
};

export default OurProjectsComponent;

