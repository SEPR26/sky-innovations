import type { JSX } from 'react';
import {
    Box,
    Container,
    Typography,
    Card,
    CardMedia,
    CardContent,
    TextField,
    Button,
    Stack,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

const OurTeamComponent = (): JSX.Element => {
    const teamMembers = [
        {
            id: 1,
            name: 'Ифраев Рерубок Иманович',
            position: 'Основатель, Генеральный директор',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
        },
        {
            id: 2,
            name: 'Сотрудник 1',
            position: 'Должность 2',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop',
        },
    ];

    return (
        <Box
            id="our-team"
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
                        Наша команда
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
                        Опытные профессионалы, готовые помочь вам достичь успеха
                    </Typography>
                </Box>

                {/* Команда и форма */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' },
                        gap: 6,
                        alignItems: 'flex-start',
                    }}
                >
                    {/* Члены команды */}
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                            gap: 4,
                        }}
                    >
                        {teamMembers.map((member) => (
                            <Card
                                key={member.id}
                                sx={{
                                    borderRadius: '12px',
                                    overflow: 'hidden',
                                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                                    transition: 'all 0.3s ease',
                                    border: '1px solid rgba(16, 185, 129, 0.1)',
                                    '&:hover': {
                                        transform: 'translateY(-8px)',
                                        boxShadow: '0 16px 40px rgba(16, 185, 129, 0.2)',
                                    },
                                }}
                            >
                                {/* Фото */}
                                <CardMedia
                                    component="img"
                                    height="300"
                                    image={member.image}
                                    alt={member.name}
                                    sx={{
                                        objectFit: 'cover',
                                    }}
                                />

                                {/* Информация */}
                                <CardContent sx={{ textAlign: 'center' }}>
                                    <Typography
                                        sx={{
                                            color: '#1f2937',
                                            fontWeight: 700,
                                            fontSize: '18px',
                                            marginBottom: '8px',
                                        }}
                                    >
                                        {member.name}
                                    </Typography>
                                    <Typography
                                        sx={{
                                            color: '#10b981',
                                            fontWeight: 600,
                                            fontSize: '13px',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.5px',
                                        }}
                                    >
                                        {member.position}
                                    </Typography>
                                </CardContent>
                            </Card>
                        ))}
                    </Box>

                    {/* Форма контакта */}
                    <Box
                        sx={{
                            background: 'white',
                            borderRadius: '12px',
                            padding: '40px',
                            border: '1px solid rgba(16, 185, 129, 0.15)',
                            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                            height: 'fit-content',
                        }}
                    >
                        <Typography
                            sx={{
                                color: '#1f2937',
                                fontWeight: 700,
                                fontSize: '20px',
                                marginBottom: '24px',
                            }}
                        >
                            Свяжитесь с нами
                        </Typography>

                        <Stack spacing={3}>
                            <TextField
                                fullWidth
                                placeholder="Имя"
                                variant="outlined"
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        '& fieldset': {
                                            borderColor: 'rgba(16, 185, 129, 0.2)',
                                        },
                                        '&:hover fieldset': {
                                            borderColor: 'rgba(16, 185, 129, 0.4)',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#10b981',
                                        },
                                    },
                                    '& .MuiOutlinedInput-input::placeholder': {
                                        color: '#9ca3af',
                                        opacity: 1,
                                    },
                                }}
                            />

                            <TextField
                                fullWidth
                                placeholder="Email"
                                variant="outlined"
                                type="email"
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        '& fieldset': {
                                            borderColor: 'rgba(16, 185, 129, 0.2)',
                                        },
                                        '&:hover fieldset': {
                                            borderColor: 'rgba(16, 185, 129, 0.4)',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#10b981',
                                        },
                                    },
                                    '& .MuiOutlinedInput-input::placeholder': {
                                        color: '#9ca3af',
                                        opacity: 1,
                                    },
                                }}
                            />

                            <TextField
                                fullWidth
                                placeholder="Сообщение"
                                variant="outlined"
                                multiline
                                rows={4}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        '& fieldset': {
                                            borderColor: 'rgba(16, 185, 129, 0.2)',
                                        },
                                        '&:hover fieldset': {
                                            borderColor: 'rgba(16, 185, 129, 0.4)',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#10b981',
                                        },
                                    },
                                    '& .MuiOutlinedInput-input::placeholder': {
                                        color: '#9ca3af',
                                        opacity: 1,
                                    },
                                }}
                            />

                            <Button
                                fullWidth
                                variant="contained"
                                endIcon={<SendIcon />}
                                sx={{
                                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                                    color: 'white',
                                    padding: '12px 24px',
                                    fontSize: '15px',
                                    fontWeight: 600,
                                    textTransform: 'none',
                                    borderRadius: '8px',
                                    transition: 'all 0.3s ease',
                                    boxShadow: '0 8px 20px rgba(16, 185, 129, 0.3)',
                                    '&:hover': {
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0 12px 28px rgba(16, 185, 129, 0.4)',
                                    },
                                }}
                            >
                                Отправить
                            </Button>
                        </Stack>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default OurTeamComponent;

