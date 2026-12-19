import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import OnlinePredictionOutlinedIcon from '@mui/icons-material/OnlinePredictionOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import SwapVertOutlinedIcon from '@mui/icons-material/SwapVertOutlined';
import Grid from '@mui/material/Grid';
import {
  Box,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import ReactECharts from 'echarts-for-react';
import { useMemo } from 'react';
import { Title, useTranslate } from 'react-admin';
import { useApiQuery } from '../hooks/useApiQuery';

interface DashboardStats {
  total_users: number;
  online_users: number;
  today_auth_count: number;
  today_acct_count: number;
  total_profiles: number;
  disabled_users: number;
  expired_users: number;
  today_input_gb: number;
  today_output_gb: number;
  auth_trend: DashboardAuthTrendPoint[];
  traffic_24h: DashboardTrafficPoint[];
  profile_distribution: DashboardProfileSlice[];
  ipv6_stats: DashboardIPv6Stats;
}

interface DashboardIPv6Stats {
  online_with_ipv6: number;
  online_with_ipv6_address: number;
  online_with_framed_prefix: number;
  online_with_delegated_prefix: number;
  users_with_static_address: number;
  users_with_delegated_prefix: number;
  adoption_rate: number;
}

interface DashboardAuthTrendPoint {
  date: string;
  count: number;
}

interface DashboardTrafficPoint {
  hour: string;
  upload_gb: number;
  download_gb: number;
}

interface DashboardProfileSlice {
  profile_id: number;
  profile_name: string;
  value: number;
}

const emptyStats: DashboardStats = {
  total_users: 0,
  online_users: 0,
  today_auth_count: 0,
  today_acct_count: 0,
  total_profiles: 0,
  disabled_users: 0,
  expired_users: 0,
  today_input_gb: 0,
  today_output_gb: 0,
  auth_trend: [],
  traffic_24h: [],
  profile_distribution: [],
  ipv6_stats: {
    online_with_ipv6: 0,
    online_with_ipv6_address: 0,
    online_with_framed_prefix: 0,
    online_with_delegated_prefix: 0,
    users_with_static_address: 0,
    users_with_delegated_prefix: 0,
    adoption_rate: 0,
  },
};

const Dashboard = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const translate = useTranslate();
  const { data: statsPayload, isFetching } = useApiQuery<DashboardStats>({
    path: '/dashboard/stats',
    queryKey: ['dashboard', 'stats'],
    staleTime: 60 * 1000,
    refetchInterval: 60 * 1000,
    retry: 1,
  });

  const stats = statsPayload ?? emptyStats;

  const dateFormatter = useMemo(
    () => new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }),
    [],
  );
  const hourFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(undefined, {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }),
    [],
  );
  const numberFormatter = useMemo(() => new Intl.NumberFormat(), []);

  const onlineRatio =
    stats.total_users > 0
      ? Math.min((stats.online_users / stats.total_users) * 100, 100)
      : 0;

  const authTrendLabels = useMemo(
    () =>
      (stats.auth_trend ?? []).map((point) => {
        const normalized = `${point.date}T00:00:00`;
        const parsed = new Date(normalized);
        return Number.isNaN(parsed.getTime()) ? point.date : dateFormatter.format(parsed);
      }),
    [stats.auth_trend, dateFormatter],
  );

  const authTrendSeries = useMemo(
    () => (stats.auth_trend ?? []).map((point) => point.count),
    [stats.auth_trend],
  );

  const profileSlices = useMemo(
    () =>
      (stats.profile_distribution ?? []).map((item) => ({
        value: item.value,
        name: item.profile_name?.trim() || translate('dashboard.profile_unassigned'),
      })),
    [stats.profile_distribution, translate],
  );

  const trafficData = useMemo(() => {
    const formatHourLabel = (value: string) => {
      const normalized = value.replace(' ', 'T');
      const parsed = new Date(normalized);
      return Number.isNaN(parsed.getTime()) ? value : hourFormatter.format(parsed);
    };

    return {
      labels: (stats.traffic_24h ?? []).map((item) => formatHourLabel(item.hour)),
      upload: (stats.traffic_24h ?? []).map((item) => item.upload_gb),
      download: (stats.traffic_24h ?? []).map((item) => item.download_gb),
    };
  }, [stats.traffic_24h, hourFormatter]);

  const statCards = [
    {
      title: translate('dashboard.total_users'),
      value: numberFormatter.format(stats.total_users),
      icon: <PeopleAltOutlinedIcon />,
      accent: theme.palette.primary.main,
      highlights: [
        { label: translate('dashboard.disabled'), value: stats.disabled_users },
        { label: translate('dashboard.expired'), value: stats.expired_users },
      ],
    },
    {
      title: translate('dashboard.online_users'),
      value: numberFormatter.format(stats.online_users),
      icon: <OnlinePredictionOutlinedIcon />,
      accent: theme.palette.success.main,
      highlights: [
        { label: translate('dashboard.total_profiles'), value: stats.total_profiles },
      ],
    },
    {
      title: translate('dashboard.today_auth'),
      value: numberFormatter.format(stats.today_auth_count),
      icon: <VerifiedUserOutlinedIcon />,
      accent: theme.palette.secondary.main,
      highlights: [
        { label: translate('dashboard.acct_records'), value: stats.today_acct_count },
      ],
    },
    {
      title: translate('dashboard.today_traffic'),
      value: `↑ ${stats.today_input_gb.toFixed(2)} GB`,
      secondaryValue: `↓ ${stats.today_output_gb.toFixed(2)} GB`,
      icon: <SwapVertOutlinedIcon />,
      accent: theme.palette.warning.main,
      highlights: [],
    },
  ];

  const ipv6 = stats.ipv6_stats ?? emptyStats.ipv6_stats;
  const ipv6Cards = [
    { label: translate('dashboard.ipv6_online'), value: ipv6.online_with_ipv6, accent: '#6366f1' },
    { label: translate('dashboard.ipv6_address'), value: ipv6.online_with_ipv6_address, accent: '#0ea5e9' },
    { label: translate('dashboard.ipv6_framed_prefix'), value: ipv6.online_with_framed_prefix, accent: '#10b981' },
    { label: translate('dashboard.ipv6_delegated_prefix'), value: ipv6.online_with_delegated_prefix, accent: '#f59e0b' },
    { label: translate('dashboard.ipv6_users_static_address'), value: ipv6.users_with_static_address, accent: '#8b5cf6' },
    { label: translate('dashboard.ipv6_users_delegated_prefix'), value: ipv6.users_with_delegated_prefix, accent: '#ec4899' },
  ];

  const chartText = alpha(theme.palette.text.primary, 0.72);
  const chartMuted = alpha(theme.palette.text.secondary, 0.72);
  const chartGrid = alpha(theme.palette.text.secondary, isDark ? 0.16 : 0.12);

  const authTrendOption = useMemo(
    () => ({
      backgroundColor: 'transparent',
      textStyle: { fontFamily: theme.typography.fontFamily, fontSize: 12 },
      tooltip: {
        trigger: 'axis',
        textStyle: { fontSize: 12 },
      },
      grid: { left: 8, right: 12, top: 18, bottom: 8, containLabel: true },
      xAxis: {
        type: 'category',
        data: authTrendLabels,
        boundaryGap: false,
        axisLine: { lineStyle: { color: chartGrid } },
        axisTick: { show: false },
        axisLabel: { color: chartMuted, fontSize: 11 },
      },
      yAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: chartGrid } },
        axisLabel: { color: chartMuted, fontSize: 11 },
      },
      series: [
        {
          name: translate('dashboard.today_auth'),
          type: 'line',
          smooth: true,
          symbol: 'circle',
          symbolSize: 6,
          data: authTrendSeries,
          lineStyle: { width: 2.5 },
          itemStyle: { color: theme.palette.primary.main },
          areaStyle: { color: alpha(theme.palette.primary.main, 0.12) },
        },
      ],
    }),
    [theme, authTrendLabels, authTrendSeries, translate, chartGrid, chartMuted],
  );

  const onlineDistributionOption = useMemo(
    () => ({
      backgroundColor: 'transparent',
      textStyle: { fontFamily: theme.typography.fontFamily, fontSize: 12 },
      tooltip: { trigger: 'item', textStyle: { fontSize: 12 } },
      legend: {
        orient: 'vertical',
        right: 0,
        top: 'center',
        itemWidth: 10,
        itemHeight: 10,
        textStyle: { color: chartText, fontSize: 12 },
      },
      series: [
        {
          name: translate('dashboard.online_users'),
          type: 'pie',
          radius: ['48%', '72%'],
          center: ['38%', '50%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: '12px',
            borderColor: theme.palette.background.paper,
            borderWidth: 2,
          },
          label: {
            formatter: '{d}%',
            color: chartText,
            fontSize: 11,
          },
          labelLine: { length: 10, length2: 8 },
          data: profileSlices,
          color: [
            theme.palette.primary.main,
            theme.palette.secondary.main,
            theme.palette.success.main,
            theme.palette.warning.main,
          ],
        },
      ],
    }),
    [theme, profileSlices, translate, chartText],
  );

  const trafficOption = useMemo(
    () => ({
      backgroundColor: 'transparent',
      textStyle: { fontFamily: theme.typography.fontFamily, fontSize: 12 },
      tooltip: { trigger: 'axis', textStyle: { fontSize: 12 } },
      legend: {
        data: [translate('dashboard.upload'), translate('dashboard.download')],
        top: 0,
        itemWidth: 12,
        itemHeight: 8,
        textStyle: { color: chartText, fontSize: 12 },
      },
      grid: { left: 8, right: 12, top: 34, bottom: 8, containLabel: true },
      xAxis: {
        type: 'category',
        data: trafficData.labels,
        axisLine: { lineStyle: { color: chartGrid } },
        axisTick: { show: false },
        axisLabel: { color: chartMuted, fontSize: 11 },
      },
      yAxis: {
        type: 'value',
        name: 'GB',
        nameTextStyle: { color: chartMuted, fontSize: 11 },
        splitLine: { lineStyle: { color: chartGrid } },
        axisLabel: { color: chartMuted, fontSize: 11 },
      },
      series: [
        {
          name: translate('dashboard.upload'),
          type: 'bar',
          stack: 'traffic',
          barMaxWidth: 18,
          data: trafficData.upload,
          color: alpha(theme.palette.secondary.main, 0.7),
        },
        {
          name: translate('dashboard.download'),
          type: 'bar',
          stack: 'traffic',
          barMaxWidth: 18,
          data: trafficData.download,
          color: theme.palette.primary.main,
        },
      ],
    }),
    [theme, trafficData, translate, chartGrid, chartMuted, chartText],
  );

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Title title={translate('dashboard.title')} />
      {isFetching && (
        <LinearProgress sx={{ position: 'sticky', top: 0, zIndex: 2, borderRadius: 2 }} />
      )}

      <Card
        sx={{
          borderRadius: 2,
          overflow: 'hidden',
          background: isDark
            ? 'linear-gradient(135deg, rgba(37,99,235,0.2), rgba(17,28,47,0.6))'
            : 'linear-gradient(135deg, #ffffff 0%, #f3f7ff 60%, #eef8ff 100%)',
        }}
      >
        <CardContent sx={{ p: { xs: 2, md: 2.5 } }}>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={2.5}
            alignItems={{ md: 'center' }}
            justifyContent="space-between"
          >
            <Box sx={{ maxWidth: 680 }}>
              <Typography
                component="h1"
                sx={{
                  fontSize: { xs: 20, md: 22 },
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: 'text.primary',
                }}
              >
                {translate('dashboard.title')}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                {translate('dashboard.subtitle')}
              </Typography>

              <Stack direction="row" spacing={4} sx={{ mt: 2 }}>
                <Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {translate('dashboard.today_auth')}
                  </Typography>
                  <Typography
                    sx={{ fontSize: 20, fontWeight: 700, color: 'text.primary', lineHeight: 1.25 }}
                  >
                    {numberFormatter.format(stats.today_auth_count)}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {translate('dashboard.today_acct')}
                  </Typography>
                  <Typography
                    sx={{ fontSize: 20, fontWeight: 700, color: 'text.primary', lineHeight: 1.25 }}
                  >
                    {numberFormatter.format(stats.today_acct_count)}
                  </Typography>
                </Box>
              </Stack>
            </Box>

            <Box sx={{ width: { xs: '100%', md: 280 }, flexShrink: 0 }}>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {translate('dashboard.online_ratio')}
              </Typography>
              <Typography sx={{ fontSize: 24, fontWeight: 700, lineHeight: 1.2, my: 0.5 }}>
                {onlineRatio.toFixed(1)}%
              </Typography>
              <LinearProgress
                variant="determinate"
                value={onlineRatio}
                sx={{
                  height: 6,
                  borderRadius: 999,
                  backgroundColor: alpha(theme.palette.primary.main, 0.12),
                  '& .MuiLinearProgress-bar': { borderRadius: 999 },
                }}
              />
              <Stack direction="row" justifyContent="space-between" sx={{ mt: 1 }}>
                <Typography variant="caption" color="text.secondary">
                  {translate('dashboard.online_count')} {stats.online_users}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {translate('dashboard.total_count')} {stats.total_users}
                </Typography>
              </Stack>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      <Grid container spacing={2}>
        {statCards.map((card) => (
          <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={card.title}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 2 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                  <Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {card.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: 22,
                        fontWeight: 700,
                        lineHeight: 1.25,
                        mt: 0.5,
                        color: 'text.primary',
                      }}
                    >
                      {card.value}
                    </Typography>
                    {card.secondaryValue && (
                      <Typography
                        variant="body2"
                        sx={{ color: 'text.secondary', fontWeight: 500, lineHeight: 1.4 }}
                      >
                        {card.secondaryValue}
                      </Typography>
                    )}
                  </Box>
                  <Box
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: 2,
                      display: 'grid',
                      placeItems: 'center',
                      backgroundColor: alpha(card.accent, 0.12),
                      color: card.accent,
                      flexShrink: 0,
                      '& svg': { fontSize: 20 },
                    }}
                  >
                    {card.icon}
                  </Box>
                </Stack>
                {card.highlights.length > 0 && (
                  <Stack direction="row" spacing={1} sx={{ mt: 1.5, flexWrap: 'wrap', gap: 1 }}>
                    {card.highlights.map((item) => (
                      <Chip
                        key={item.label}
                        label={`${item.label}: ${item.value}`}
                        size="small"
                        variant="outlined"
                        sx={{ borderColor: 'divider', color: 'text.secondary' }}
                      />
                    ))}
                  </Stack>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card>
        <CardContent sx={{ p: { xs: 2, md: 2.5 } }}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            spacing={1}
            sx={{ mb: 2 }}
          >
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 650 }}>
                {translate('dashboard.ipv6_coverage')}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {translate('dashboard.ipv6_coverage_desc')}
              </Typography>
            </Box>
            <Chip
              label={`${translate('dashboard.ipv6_adoption')}: ${ipv6.adoption_rate.toFixed(1)}%`}
              size="small"
              sx={{
                backgroundColor: alpha(theme.palette.primary.main, 0.1),
                color: 'primary.main',
              }}
            />
          </Stack>
          <Grid container spacing={1.5}>
            {ipv6Cards.map((item) => (
              <Grid size={{ xs: 6, md: 4, lg: 2 }} key={item.label}>
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 2,
                    height: '100%',
                    backgroundColor: alpha(item.accent, isDark ? 0.12 : 0.06),
                    border: `1px solid ${alpha(item.accent, isDark ? 0.22 : 0.12)}`,
                  }}
                >
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                    {item.label}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 20,
                      fontWeight: 700,
                      lineHeight: 1.3,
                      mt: 0.5,
                      color: item.accent,
                    }}
                  >
                    {numberFormatter.format(item.value)}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: { xs: 2, md: 2.5 } }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 650, mb: 1.5 }}>
                {translate('dashboard.auth_trend')}
              </Typography>
              <ReactECharts option={authTrendOption} style={{ height: 280 }} />
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: { xs: 2, md: 2.5 } }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 650, mb: 1.5 }}>
                {translate('dashboard.online_distribution')}
              </Typography>
              <ReactECharts option={onlineDistributionOption} style={{ height: 280 }} />
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Card>
            <CardContent sx={{ p: { xs: 2, md: 2.5 } }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 650, mb: 1.5 }}>
                {translate('dashboard.traffic_stats')}
              </Typography>
              <ReactECharts option={trafficOption} style={{ height: 300 }} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
