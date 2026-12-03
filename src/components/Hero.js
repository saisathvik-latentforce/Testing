import React from 'react';
import { Box, Button, Chip, Container, Stack, Typography } from '@mui/material';
import {
  ArrowDownwardRounded,
  LocalCafeRounded,
  LocalShippingOutlined,
  RecyclingOutlined,
  StarRounded,
  VerifiedOutlined,
} from '@mui/icons-material';
import { alpha } from '@mui/material/styles';

import Espresso from '../assets/espresso-coffee.png';

const features = [
  {
    icon: <LocalShippingOutlined fontSize="small" color="primary" />,
    title: 'Peak Freshness Delivery',
    desc: 'Shipped within 48 hours of roasting to preserve peak aroma & vibrant cup notes.',
  },
  {
    icon: <VerifiedOutlined fontSize="small" color="primary" />,
    title: '100% Traceable Lots',
    desc: 'Ethically sourced directly from heritage coffee cooperatives and premier growers.',
  },
  {
    icon: <RecyclingOutlined fontSize="small" color="primary" />,
    title: 'Eco-Conscious Packaging',
    desc: 'Compostable bags & carbon-neutral dispatch on every single order.',
  },
];

const Hero = () => (
  <Box
    component="section"
    aria-labelledby="hero-title"
    sx={{
      position: 'relative',
      overflow: 'hidden',
      borderBottom: '1px solid',
      borderColor: 'divider',
      background: theme =>
        theme.palette.mode === 'light'
          ? 'linear-gradient(135deg, #f9f5ee 0%, #efe2d1 100%)'
          : 'linear-gradient(135deg, #17130f 0%, #261911 100%)',
    }}
  >
    <Box
      aria-hidden="true"
      sx={{
        position: 'absolute',
        width: 600,
        height: 600,
        right: '-10%',
        top: '-30%',
        borderRadius: '50%',
        bgcolor: 'primary.main',
        opacity: 0.08,
      }}
    />
    <Container maxWidth="lg">
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        alignItems="center"
        spacing={{ xs: 4, md: 8 }}
        sx={{ minHeight: { xs: 580, md: 590 }, pt: { xs: 6, md: 7 }, pb: { xs: 6, md: 6 } }}
      >
        <Box sx={{ flex: 1.1, maxWidth: 660, zIndex: 1 }}>
          <Chip
            icon={<StarRounded sx={{ fill: '#e3a76f !important' }} />}
            label="Artisan Small Batch Coffee"
            color="secondary"
            variant="outlined"
            sx={{
              mb: 2.5,
              bgcolor: 'background.paper',
              fontWeight: 650,
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}
          />
          <Typography
            id="hero-title"
            component="h1"
            variant="h1"
            sx={{ fontSize: { xs: '3rem', sm: '4.2rem', md: '5.1rem' } }}
          >
            Your best cup,
            <Box
              component="span"
              sx={{ display: 'block', color: 'primary.main', fontStyle: 'italic' }}
            >
              thoughtfully made.
            </Box>
          </Typography>
          <Typography
            variant="h6"
            component="p"
            color="text.secondary"
            sx={{ mt: 2.5, maxWidth: 540, fontWeight: 400, lineHeight: 1.6 }}
          >
            Discover small-batch coffees from celebrated roasters, selected for clarity, character,
            and a truly memorable morning ritual.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 3.5 }}>
            <Button
              variant="contained"
              size="large"
              href="#coffee"
              endIcon={<ArrowDownwardRounded />}
              sx={{ py: 1.25, px: 3.5, fontSize: '1rem', fontWeight: 700 }}
            >
              Explore the menu
            </Button>
            <Button
              variant="outlined"
              color="inherit"
              size="large"
              href="#our-promise"
              sx={{ py: 1.25, px: 3, fontSize: '0.95rem' }}
            >
              Why our coffee?
            </Button>
          </Stack>

          <Stack
            id="our-promise"
            direction="row"
            spacing={{ xs: 2.5, sm: 5 }}
            sx={{
              mt: 4,
              pt: 3,
              borderTop: '1px dashed',
              borderColor: 'divider',
            }}
          >
            {[
              ['48 hr', 'roast-to-ship'],
              ['4.9/5', '12,000+ ratings'],
              ['100%', 'traceable lots'],
            ].map(([value, label]) => (
              <Box key={label}>
                <Typography variant="h5" color="primary.main" sx={{ fontWeight: 800 }}>
                  {value}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                  {label}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>

        <Box sx={{ flex: 0.9, position: 'relative', width: '100%', maxWidth: 440 }}>
          <Box
            sx={{
              aspectRatio: '1 / 1',
              borderRadius: '50% 50% 42% 58% / 54% 42% 58% 46%',
              bgcolor: 'primary.main',
              opacity: 0.12,
              position: 'absolute',
              inset: 0,
              transform: 'rotate(-8deg)',
            }}
          />
          <Box
            component="img"
            src={Espresso}
            alt="Fresh espresso served with roasted coffee beans"
            sx={{
              position: 'relative',
              display: 'block',
              width: '100%',
              aspectRatio: '1 / 1',
              objectFit: 'contain',
              filter: 'drop-shadow(0 28px 30px rgba(66, 36, 19, .22))',
              transition: 'transform 0.4s ease',
              '&:hover': { transform: 'scale(1.03)' },
            }}
          />
          <Stack
            direction="row"
            alignItems="center"
            spacing={1.25}
            sx={{
              position: 'absolute',
              left: { xs: 8, sm: -15 },
              bottom: { xs: 8, sm: 36 },
              p: 1.5,
              pr: 2.5,
              borderRadius: 3,
              bgcolor: 'background.paper',
              boxShadow: '0 18px 45px rgba(50, 30, 18, .16)',
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: '50%',
                bgcolor: 'secondary.main',
                color: 'secondary.contrastText',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <LocalCafeRounded />
            </Box>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                Barista Curated
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Roasted to perfection
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Stack>

      <Box
        sx={{
          pb: 5,
          pt: 1,
          display: { xs: 'none', md: 'block' },
        }}
      >
        <Stack
          direction="row"
          spacing={2.5}
          sx={{
            p: 2.5,
            bgcolor: theme => alpha(theme.palette.background.paper, 0.75),
            backdropFilter: 'blur(10px)',
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          {features.map((item, idx) => (
            <Stack key={idx} direction="row" spacing={1.5} alignItems="flex-start" sx={{ flex: 1 }}>
              <Box
                sx={{
                  p: 1,
                  borderRadius: 2,
                  bgcolor: theme => alpha(theme.palette.primary.main, 0.1),
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                {item.icon}
              </Box>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.25 }}>
                  {item.title}
                </Typography>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ lineHeight: 1.4, display: 'block' }}
                >
                  {item.desc}
                </Typography>
              </Box>
            </Stack>
          ))}
        </Stack>
      </Box>
    </Container>
  </Box>
);

export default Hero;
