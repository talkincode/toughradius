import { useState } from 'react';
import {
  useLogin,
  useLocaleState,
  useNotify,
  useSetLocale,
  useTranslate,
} from 'react-admin';
import { useQueryClient } from '@tanstack/react-query';
import {
  Box,
  Card,
  TextField,
  Button,
  Typography,
  InputAdornment,
  IconButton,
  CircularProgress,
  Divider,
  Stack,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  PersonOutline,
  LockOutlined,
  LanguageOutlined,
} from '@mui/icons-material';

const logoSrc = `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}toughradius.svg`;

export const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const login = useLogin();
  const notify = useNotify();
  const translate = useTranslate();
  const queryClient = useQueryClient();
  const [locale] = useLocaleState();
  const setLocale = useSetLocale();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !password) {
      notify(translate('validation.required'), { type: 'warning' });
      return;
    }

    setLoading(true);
    try {
      await login({ username, password });
      await queryClient.invalidateQueries({ queryKey: ['auth', 'getIdentity'] });
      await queryClient.invalidateQueries({ queryKey: ['auth', 'getPermissions'] });
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : translate('auth.login_error');
      notify(errorMessage, { type: 'error' });
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
        background:
          'radial-gradient(circle at 15% 20%, rgba(37, 99, 235, 0.34), transparent 40%), radial-gradient(circle at 85% 80%, rgba(14, 165, 233, 0.2), transparent 42%), linear-gradient(135deg, #081120 0%, #0f2542 52%, #081120 100%)',
      }}
    >
      <Card
        sx={{
          width: '100%',
          maxWidth: 420,
          borderRadius: '12px',
          border: '1px solid rgba(148, 163, 184, 0.22)',
          backgroundColor: 'rgba(255, 255, 255, 0.98)',
          color: '#0f172a',
          boxShadow: '0 24px 64px rgba(2, 8, 20, 0.45)',
        }}
      >
        <Box sx={{ p: { xs: 3, sm: 4 } }}>
          <Stack alignItems="center" spacing={1} sx={{ mb: 3 }}>
            <Box component="img" src={logoSrc} alt="" sx={{ width: 44, height: 44 }} />
            <Typography
              component="h1"
              sx={{
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: '#0f172a',
              }}
            >
              {translate('app.title')}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: '#64748b', textAlign: 'center', fontSize: 13 }}
            >
              {translate('app.subtitle')}
            </Typography>
          </Stack>

          <form onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                fullWidth
                label={translate('auth.username')}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={loading}
                autoFocus
                required
                autoComplete="username"
                size="small"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutline sx={{ fontSize: 18, color: '#94a3b8' }} />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                label={translate('auth.password')}
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                required
                autoComplete="current-password"
                size="small"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlined sx={{ fontSize: 18, color: '#94a3b8' }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        disabled={loading}
                        size="small"
                        aria-label="toggle password visibility"
                      >
                        {showPassword ? (
                          <VisibilityOff fontSize="small" />
                        ) : (
                          <Visibility fontSize="small" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                sx={{ mt: 0.5, minHeight: 40 }}
              >
                {loading ? (
                  <CircularProgress size={18} color="inherit" />
                ) : (
                  translate('auth.sign_in')
                )}
              </Button>
            </Stack>
          </form>

          <Divider sx={{ my: 2.5 }} />

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Typography variant="caption" sx={{ color: '#94a3b8' }}>
              {translate('app.copyright', { year: new Date().getFullYear() })}
            </Typography>
            <Button
              size="small"
              variant="text"
              startIcon={<LanguageOutlined sx={{ fontSize: 16 }} />}
              onClick={() => setLocale(locale === 'zh-CN' ? 'en-US' : 'zh-CN')}
              sx={{ color: '#475569', fontSize: 12, minHeight: 28 }}
            >
              {locale === 'zh-CN' ? 'English' : '简体中文'}
            </Button>
          </Box>
        </Box>
      </Card>
    </Box>
  );
};
