import type { SxProps, Theme } from '@mui/material';
import { Layout, LayoutProps } from 'react-admin';

import { CustomAppBar } from './CustomAppBar';
import { CustomMenu } from './CustomMenu';

type CustomLayoutProps = LayoutProps & { sx?: SxProps<Theme> };

export const APP_BAR_HEIGHT = 56;

export const CustomLayout = ({ sx, ...rest }: CustomLayoutProps) => (
  <Layout
    {...rest}
    appBar={CustomAppBar}
    menu={CustomMenu}
    sx={[
      {
        '& .MuiAppBar-root': {
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1200,
        },
        '& .RaLayout-appFrame': {
          marginTop: `${APP_BAR_HEIGHT}px !important`,
        },
        '& .RaSidebar-docked': {
          height: `calc(100vh - ${APP_BAR_HEIGHT}px)`,
        },
        '& .RaSidebar-fixed': {
          position: 'fixed',
          top: `${APP_BAR_HEIGHT}px`,
          bottom: 0,
          height: `calc(100vh - ${APP_BAR_HEIGHT}px) !important`,
          width: 236,
          overflowY: 'auto',
          scrollbarWidth: 'thin',
        },
        '& .RaSidebar-closed .RaSidebar-fixed': {
          width: 60,
        },
        '& .RaLayout-content': {
          padding: { xs: 1.5, sm: 2, md: 2.5 },
          minHeight: `calc(100vh - ${APP_BAR_HEIGHT}px)`,
          backgroundColor: 'transparent',
        },
        '& .RaLayout-contentWithSidebar': {
          minHeight: `calc(100vh - ${APP_BAR_HEIGHT}px)`,
        },
        '& .RaCreate-main, & .RaEdit-main': {
          maxWidth: 'none',
        },
      },
      ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
    ]}
  />
);
