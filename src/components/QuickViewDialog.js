import React from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogContent,
  IconButton,
  LinearProgress,
  Rating,
  Stack,
  Typography,
} from '@mui/material';
import { AddRounded, CloseRounded, RemoveRounded, WhatshotRounded } from '@mui/icons-material';

const getRoastDetails = title => {
  const lower = title.toLowerCase();
  if (lower.includes('dark')) {
    return { level: 'Dark Roast', intensity: 85, notes: ['Cocoa', 'Toasted Almond', 'Caramel'] };
  }
  if (lower.includes('ethiopian') || lower.includes('yirgacheffe')) {
    return { level: 'Light Roast', intensity: 40, notes: ['Jasmine', 'Citrus', 'Peach Tea'] };
  }
  if (lower.includes('cold brew')) {
    return {
      level: 'Cold Steeped',
      intensity: 65,
      notes: ['Milk Chocolate', 'Vanilla', 'Brown Sugar'],
    };
  }
  if (lower.includes('latte')) {
    return { level: 'Café Blend', intensity: 55, notes: ['Silky Cream', 'Honeycomb', 'Toffee'] };
  }
  if (lower.includes('guatemala')) {
    return {
      level: 'Medium Roast',
      intensity: 60,
      notes: ['Baking Spice', 'Bittersweet Chocolate'],
    };
  }
  return { level: 'Medium-Dark', intensity: 70, notes: ['Dark Chocolate', 'Molasses', 'Hazelnut'] };
};

const QuickViewDialog = ({
  open,
  onClose,
  product,
  quantity,
  onAddToCart,
  onUpdateQuantity,
  isActive,
}) => {
  if (!product) return null;
  const { level, intensity, notes } = getRoastDetails(product.title);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: 'hidden',
          m: 2,
        },
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <IconButton
          onClick={onClose}
          aria-label="Close dialog"
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            zIndex: 10,
            bgcolor: 'background.paper',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            '&:hover': { bgcolor: 'action.hover' },
          }}
        >
          <CloseRounded fontSize="small" />
        </IconButton>

        <DialogContent sx={{ p: 0 }}>
          <Stack direction={{ xs: 'column', md: 'row' }}>
            <Box
              sx={{
                width: { xs: '100%', md: '45%' },
                minHeight: { xs: 260, md: 400 },
                position: 'relative',
                bgcolor: 'action.hover',
              }}
            >
              <Box
                component="img"
                src={product.image}
                alt={product.title}
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <Chip
                label={product.vendor}
                size="small"
                sx={{
                  position: 'absolute',
                  top: 16,
                  left: 16,
                  bgcolor: 'background.paper',
                  fontWeight: 700,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                }}
              />
            </Box>

            <Box sx={{ p: { xs: 3, md: 4 }, flex: 1, display: 'flex', flexDirection: 'column' }}>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                <Chip
                  icon={<WhatshotRounded fontSize="small" />}
                  label={level}
                  size="small"
                  color="primary"
                  variant="outlined"
                  sx={{ fontWeight: 600 }}
                />
                <Chip
                  label={isActive ? 'In Stock' : 'Sold Out'}
                  size="small"
                  color={isActive ? 'success' : 'default'}
                  sx={{ fontWeight: 600 }}
                />
              </Stack>

              <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mb: 1 }}>
                {product.title}
              </Typography>

              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                <Rating value={4.8} precision={0.1} size="small" readOnly />
                <Typography variant="body2" color="text.secondary">
                  4.8 ({product.itemsSold + 18} verified reviews)
                </Typography>
              </Stack>

              <Typography variant="h5" color="primary.main" sx={{ fontWeight: 800, mb: 2 }}>
                ${product.price.toFixed(2)}
              </Typography>

              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7, mb: 3 }}>
                {product.description}
              </Typography>

              <Box sx={{ mb: 3 }}>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '.06em',
                    display: 'block',
                    mb: 1,
                  }}
                >
                  Roast Intensity
                </Typography>
                <Stack direction="row" alignItems="center" spacing={2}>
                  <LinearProgress
                    variant="determinate"
                    value={intensity}
                    sx={{ flex: 1, height: 8, borderRadius: 4 }}
                  />
                  <Typography variant="caption" fontWeight={700}>
                    {intensity}%
                  </Typography>
                </Stack>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '.06em',
                    display: 'block',
                    mb: 1,
                  }}
                >
                  Tasting Notes
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {notes.map((note, i) => (
                    <Chip
                      key={i}
                      label={note}
                      size="small"
                      variant="outlined"
                      sx={{ borderRadius: 1.5 }}
                    />
                  ))}
                </Stack>
              </Box>

              <Stack
                direction="row"
                spacing={2}
                alignItems="center"
                sx={{ mt: 'auto', pt: 2, borderTop: '1px solid', borderColor: 'divider' }}
              >
                {quantity > 0 ? (
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1}
                    sx={{ bgcolor: 'action.hover', borderRadius: 99, p: 0.5, px: 1.5 }}
                  >
                    <IconButton
                      size="small"
                      onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      <RemoveRounded fontSize="small" />
                    </IconButton>
                    <Typography fontWeight={800} sx={{ minWidth: 28, textAlign: 'center' }}>
                      {quantity}
                    </Typography>
                    <IconButton
                      size="small"
                      onClick={() => onAddToCart(product)}
                      aria-label="Increase quantity"
                    >
                      <AddRounded fontSize="small" />
                    </IconButton>
                  </Stack>
                ) : (
                  <Button
                    variant="contained"
                    size="large"
                    onClick={() => onAddToCart(product)}
                    disabled={!isActive}
                    sx={{ flex: 1 }}
                  >
                    {isActive ? 'Add to order' : 'Sold Out'}
                  </Button>
                )}
                <Button variant="outlined" onClick={onClose}>
                  Done
                </Button>
              </Stack>
            </Box>
          </Stack>
        </DialogContent>
      </Box>
    </Dialog>
  );
};

QuickViewDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  product: PropTypes.object,
  quantity: PropTypes.number.isRequired,
  onAddToCart: PropTypes.func.isRequired,
  onUpdateQuantity: PropTypes.func.isRequired,
  isActive: PropTypes.bool.isRequired,
};

export default QuickViewDialog;
