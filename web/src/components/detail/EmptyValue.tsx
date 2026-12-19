import { Box, Typography } from '@mui/material';
import { useTranslate } from 'react-admin';

export interface EmptyValueProps {
  message?: string;
}

/**
 * Renders a muted placeholder for missing detail values.
 */
export const EmptyValue = ({ message }: EmptyValueProps) => {
  const translate = useTranslate();
  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        color: 'text.disabled',
        fontSize: '0.8125rem',
      }}
    >
      <Typography variant="body2" sx={{ opacity: 0.72, fontSize: 'inherit' }}>
        {message ?? translate('common.no_data')}
      </Typography>
    </Box>
  );
};

export default EmptyValue;
