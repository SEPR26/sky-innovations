import type {JSX} from 'react';
import {
    Box,
    Container,
    Typography,
    Stack,
    Link,
    Divider,
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';

const FooterComponent = (): JSX.Element => {
    return (
        <Box
            sx={{
                background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
                paddingTop: '60px',
                paddingBottom: '40px',
                marginTop: '60px',
                borderTop: '1px solid rgba(16, 185, 129, 0.2)',
            }}
        >
            <Container maxWidth="lg">
                {/* Верхняя часть - Контакты и карта */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {xs: '1fr', md: '1fr 1fr'},
                        gap: 4,
                        marginBottom: '50px',
                    }}
                >
                    {/* Контакты */}
                    <Box>
                        <Typography
                            variant="h5"
                            sx={{
                                color: '#10b981',
                                fontWeight: 700,
                                marginBottom: '32px',
                                fontSize: '24px',
                            }}
                        >
                            Контакты
                        </Typography>

                        <Stack spacing={3}>
                            {/* Адрес */}
                            <Box
                                sx={{
                                    display: 'flex',
                                    gap: 2,
                                    alignItems: 'flex-start',
                                }}
                            >
                                <LocationOnIcon
                                    sx={{
                                        color: '#10b981',
                                        fontSize: '24px',
                                        marginTop: '4px',
                                        flexShrink: 0,
                                    }}
                                />
                                <Box>
                                    <Typography
                                        sx={{
                                            color: '#1f2937',
                                            fontWeight: 600,
                                            marginBottom: '4px',
                                        }}
                                    >
                                        Адрес
                                    </Typography>
                                    <Typography
                                        sx={{
                                            color: '#6b7280',
                                            fontSize: '14px',
                                            lineHeight: 1.6,
                                        }}
                                    >
                                        г. Ташкент, ул. Зебулку, 1 д дом
                                    </Typography>
                                </Box>
                            </Box>

                            {/* Телефон */}
                            <Box
                                sx={{
                                    display: 'flex',
                                    gap: 2,
                                    alignItems: 'flex-start',
                                }}
                            >
                                <PhoneIcon
                                    sx={{
                                        color: '#10b981',
                                        fontSize: '24px',
                                        marginTop: '4px',
                                        flexShrink: 0,
                                    }}
                                />
                                <Box>
                                    <Typography
                                        sx={{
                                            color: '#1f2937',
                                            fontWeight: 600,
                                            marginBottom: '4px',
                                        }}
                                    >
                                        Телефон
                                    </Typography>
                                    <Link
                                        href="tel:+998977530077"
                                        sx={{
                                            color: '#6b7280',
                                            textDecoration: 'none',
                                            fontSize: '14px',
                                            transition: 'color 0.3s ease',
                                            '&:hover': {
                                                color: '#10b981',
                                            },
                                        }}
                                    >
                                        +998 97 753-00-77
                                    </Link>
                                </Box>
                            </Box>

                            {/* Email */}
                            <Box
                                sx={{
                                    display: 'flex',
                                    gap: 2,
                                    alignItems: 'flex-start',
                                }}
                            >
                                <EmailIcon
                                    sx={{
                                        color: '#10b981',
                                        fontSize: '24px',
                                        marginTop: '4px',
                                        flexShrink: 0,
                                    }}
                                />
                                <Box>
                                    <Typography
                                        sx={{
                                            color: '#1f2937',
                                            fontWeight: 600,
                                            marginBottom: '4px',
                                        }}
                                    >
                                        Email
                                    </Typography>
                                    <Link
                                        href="mailto:skyinnovationsuz@gmail.com"
                                        sx={{
                                            color: '#6b7280',
                                            textDecoration: 'none',
                                            fontSize: '14px',
                                            transition: 'color 0.3s ease',
                                            '&:hover': {
                                                color: '#10b981',
                                            },
                                        }}
                                    >
                                        skyinnovationsuz@gmail.com
                                    </Link>
                                </Box>
                            </Box>
                        </Stack>
                    </Box>
                    {/* Карта */}
                    <Box
                        sx={{
                            position: 'relative',
                            width: '100%',
                            height: '300px',
                            borderRadius: '12px',
                            overflow: 'hidden',
                            boxShadow: '0 10px 30px rgba(16, 185, 129, 0.15)',
                            border: '1px solid rgba(16, 185, 129, 0.2)',
                        }}
                    >
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.2455234658163!2d69.24073!3d41.29646!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b0cc33330cd%3A0x6c1b14f70f0fcf93!2sZebuloku%2C%201%2C%20Tashkent!5e0!3m2!1sen!2s!4v1234567890"
                            width="100%"
                            height="100%"
                            style={{border: 0}}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </Box>
                </Box>

                <Divider
                    sx={{
                        marginBottom: '40px',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    }}
                />

                {/* Нижняя часть - Соцсети и копирайт */}
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: {xs: 'column', sm: 'row'},
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 3,
                    }}
                >
                    {/* Копирайт */}
                    <Typography
                        sx={{
                            color: '#6b7280',
                            fontSize: '14px',
                            fontWeight: 500,
                        }}
                    >
                        © 2024 Sky Innovations. Все права защищены.
                    </Typography>

                    {/* Социальные сети */}
                    <Stack
                        direction="row"
                        spacing={2}
                    >
                        <Link
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                background: 'rgba(16, 185, 129, 0.1)',
                                color: '#10b981',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    background: '#10b981',
                                    color: 'white',
                                    transform: 'translateY(-4px)',
                                },
                            }}
                        >
                            <FacebookIcon sx={{fontSize: '20px'}}/>
                        </Link>

                        <Link
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                background: 'rgba(16, 185, 129, 0.1)',
                                color: '#10b981',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    background: '#10b981',
                                    color: 'white',
                                    transform: 'translateY(-4px)',
                                },
                            }}
                        >
                            <LinkedInIcon sx={{fontSize: '20px'}}/>
                        </Link>
                        <Link
                            href="https://twitter.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                background: 'rgba(16, 185, 129, 0.1)',
                                color: '#10b981',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    background: '#10b981',
                                    color: 'white',
                                    transform: 'translateY(-4px)',
                                },
                            }}
                        >
                            <TwitterIcon sx={{fontSize: '20px'}}/>
                        </Link>
                        <Link
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                background: 'rgba(16, 185, 129, 0.1)',
                                color: '#10b981',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    background: '#10b981',
                                    color: 'white',
                                    transform: 'translateY(-4px)',
                                },
                            }}
                        >
                            <InstagramIcon sx={{fontSize: '20px'}}/>
                        </Link>
                    </Stack>
                </Box>
            </Container>
        </Box>
    );
};

export default FooterComponent;

