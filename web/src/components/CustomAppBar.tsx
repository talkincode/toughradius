import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import LanguageIcon from '@mui/icons-material/Language';
import MenuIcon from '@mui/icons-material/Menu';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import CheckIcon from '@mui/icons-material/Check';
import {
  Box,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Typography,
  useTheme,
} from '@mui/material';
import {
  AppBar,
  AppBarProps,
  TitlePortal,
  ToggleThemeButton,
  useRedirect,
  useGetIdentity,
  useSetLocale,
  useLocaleState,
  useTranslate,
  useSidebarState,
} from 'react-admin';
import { useState } from 'react';

const logoSrc = `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}toughradius.svg`;

export const CustomAppBar = (props: AppBarProps) => {
  const redirect = useRedirect();
  const theme = useTheme();
  const { data: identity } = useGetIdentity();
  const setLocale = useSetLocale();
  const [locale] = useLocaleState();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const translate = useTranslate();
  const [sidebarOpen, setSidebarOpen] = useSidebarState();

  const handleLanguageClose = () => setAnchorEl(null);
  const handleLanguageSelect = (newLocale: string) => {
    setLocale(newLocale);
    handleLanguageClose();
  };
  const iconColor = theme.palette.text.secondary;

  return (
    <AppBar
      {...props}
      toolbar={false}
      elevation={0}
      alwaysOn={true}
      sx={{
        backgroundColor:
          theme.palette.mode === 'dark'
            ? 'rgba(17, 28, 47, 0.96)'
            : 'rgba(255, 255, 255, 0.96)',
        color: theme.palette.text.primary,
        borderBottom: `1px solid ${theme.palette.divider}`,
        boxShadow: 'none',
        backdropFilter: 'blur(12px)',
        '& .RaAppBar-menuButton': { display: 'none' },
        '& .RaAppBar-toolbar, & > .MuiToolbar-root': {
          minHeight: '56px !important',
          height: 56,
          paddingInline: '12px !important',
        },
        '& .RaUserMenu-root': {
          display: 'flex',
          alignItems: 'center',
          marginLeft: 0.5,
          paddingLeft: 1,
          borderLeft: `1px solid ${theme.palette.divider}`,
        },
        '& .RaUserMenu-userButton': {
          minHeight: 32,
          padding: '4px 6px',
          color: theme.palette.text.primary,
          fontSize: '0.8125rem',
          fontWeight: 500,
          '& .MuiButton-startIcon': {
            marginLeft: 0,
            marginRight: 6,
          },
          '& svg': {
            fontSize: '20px !important',
            color: `${iconColor} !important`,
          },
        },
        '& .RaUserMenu-avatar': {
          width: 26,
          height: 26,
        },
      }}
    >
      <Box
        sx={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 0.5,
          minWidth: 0,
        }}
      >
        <Tooltip
          title={
            sidebarOpen
              ? translate('appbar.collapse_menu')
              : translate('appbar.expand_menu')
          }
        >
          <IconButton
            size="small"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="toggle navigation"
            sx={{ color: iconColor }}
          >
            {sidebarOpen ? <MenuOpenIcon fontSize="small" /> : <MenuIcon fontSize="small" />}
          </IconButton>
        </Tooltip>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            minWidth: 0,
            ml: 0.5,
          }}
        >
          <Box
            component="img"
            src={logoSrc}
            alt="ToughRADIUS"
            sx={{ width: 24, height: 24, display: 'block', flexShrink: 0 }}
          />
          <Typography
            variant="subtitle1"
            noWrap
            sx={{
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: '-0.01em',
              color: theme.palette.text.primary,
            }}
          >
            ToughRADIUS
          </Typography>
        </Box>

        <Box
          sx={{
            width: '1px',
            height: 16,
            backgroundColor: theme.palette.divider,
            mx: 1,
            flexShrink: 0,
          }}
        />
        <TitlePortal
          sx={{
            flex: 1,
            fontSize: '0.8125rem',
            fontWeight: 500,
            color: theme.palette.text.secondary,
            letterSpacing: 0,
          }}
        />

        <Tooltip title={translate('appbar.switch_language')}>
          <IconButton
            size="small"
            onClick={(event) => setAnchorEl(event.currentTarget)}
            aria-label="switch language"
            sx={{ color: iconColor }}
          >
            <LanguageIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleLanguageClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          slotProps={{ paper: { sx: { mt: 1, minWidth: 160 } } }}
        >
          {[
            { code: 'zh-CN', label: translate('appbar.language.zh_CN') },
            { code: 'en-US', label: translate('appbar.language.en_US') },
          ].map((item) => (
            <MenuItem
              key={item.code}
              onClick={() => handleLanguageSelect(item.code)}
              selected={locale === item.code}
            >
              <ListItemIcon sx={{ minWidth: 28 }}>
                {locale === item.code ? <CheckIcon fontSize="small" /> : null}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </MenuItem>
          ))}
        </Menu>

        <Tooltip title={translate('appbar.toggle_theme')}>
          <Box
            sx={{
              display: 'inline-flex',
              '& button': {
                width: 32,
                height: 32,
                padding: 6,
                color: iconColor,
                '& svg': { fontSize: 20 },
              },
            }}
          >
            <ToggleThemeButton />
          </Box>
        </Tooltip>

        {(identity?.level === 'super' || identity?.level === 'admin') && (
          <Tooltip title={translate('appbar.system_settings')}>
            <IconButton
              size="small"
              onClick={() => redirect('/system/config')}
              aria-label="system settings"
              sx={{ color: iconColor }}
            >
              <SettingsOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}

        <Tooltip title={translate('appbar.account_settings')}>
          <IconButton
            size="small"
            onClick={() => redirect('/account/settings')}
            aria-label="account settings"
            sx={{ color: iconColor }}
          >
            <AccountCircleOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
    </AppBar>
  );
};
