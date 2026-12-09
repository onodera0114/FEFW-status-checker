import AddIcon from '@mui/icons-material/Add';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';
import DownloadIcon from '@mui/icons-material/Download';
import EditIcon from '@mui/icons-material/Edit';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import UploadIcon from '@mui/icons-material/Upload';
import {
  Alert,
  AppBar,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Fab,
  FormControl,
  IconButton,
  InputLabel,
  ListSubheader,
  MenuItem,
  Paper,
  Select,
  Snackbar,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Tabs,
  TextField,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import type React from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { MobileUnitCard } from '@/components/MobileUnitCard';
import { UnitEditDrawer } from '@/components/UnitEditDrawer';
import {
  CHAPTER_OPTIONS,
  DEFAULT_SKILLS,
  INITIAL_ROUTES,
  migrateChapterValue,
  normalizeGrowthRates,
  STAT_LABELS,
  toChapterValue,
  WEAPON_TYPES,
} from '@/data/initialRoutes';
import type {
  RouteId,
  RouteSaveData,
  StatKey,
  UnitRecord,
} from '@/types/feStats';

const STORAGE_KEY = 'fe_banshi_senkou_routes_v1';

const normalizeRoutesData = (raw: unknown): Record<RouteId, RouteSaveData> => {
  if (!raw || typeof raw !== 'object') {
    return structuredClone(INITIAL_ROUTES);
  }

  const record = raw as Record<string, unknown>;
  const candidate =
    record.routesData && typeof record.routesData === 'object'
      ? (record.routesData as Record<string, unknown>)
      : record;

  const routeIds: RouteId[] = [
    'Cai Path',
    'Dietrich Path',
    'Theodora Path',
    'Leda Path',
    'Door of Destiny Path',
  ];
  const result = {} as Record<RouteId, RouteSaveData>;

  for (const id of routeIds) {
    const baseRoute = INITIAL_ROUTES[id];
    const savedRoute = candidate[id] as Partial<RouteSaveData> | undefined;

    if (!savedRoute || typeof savedRoute !== 'object') {
      result[id] = structuredClone(baseRoute);
      continue;
    }

    const units = Array.isArray(savedRoute.units)
      ? savedRoute.units
          .filter((u): u is UnitRecord =>
            Boolean(u && typeof u === 'object' && u.unitId && u.name),
          )
          .map((u) => ({
            ...u,
            level: typeof u.level === 'number' && u.level >= 1 ? u.level : 1,
            stats: {
              hp: u.stats?.hp ?? 20,
              str: u.stats?.str ?? 5,
              mag: u.stats?.mag ?? 5,
              spd: u.stats?.spd ?? 5,
              dex: u.stats?.dex ?? 5,
              def: u.stats?.def ?? 5,
              res: u.stats?.res ?? 5,
              lck: u.stats?.lck ?? 5,
              cha: u.stats?.cha ?? 5,
            },
            growthRates: normalizeGrowthRates(u.growthRates, u.name),
            skills: {
              ...DEFAULT_SKILLS,
              ...(u.skills ?? {}),
            },
            levelUpLogs: Array.isArray(u.levelUpLogs) ? u.levelUpLogs : [],
            classChangeLogs: Array.isArray(u.classChangeLogs)
              ? u.classChangeLogs
              : [],
            memo: typeof u.memo === 'string' ? u.memo : '',
          }))
      : structuredClone(baseRoute.units);

    result[id] = {
      routeId: id,
      routeName:
        typeof savedRoute.routeName === 'string' && savedRoute.routeName
          ? savedRoute.routeName
          : baseRoute.routeName,
      themeColor:
        typeof savedRoute.themeColor === 'string' && savedRoute.themeColor
          ? savedRoute.themeColor
          : baseRoute.themeColor,
      chapter:
        typeof savedRoute.chapter === 'string' && savedRoute.chapter
          ? migrateChapterValue(savedRoute.chapter)
          : baseRoute.chapter,
      units,
    };
  }

  return result;
};

const loadRoutesData = (): Record<RouteId, RouteSaveData> => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return structuredClone(INITIAL_ROUTES);
    }
    const parsed: unknown = JSON.parse(saved);
    return normalizeRoutesData(parsed);
  } catch {
    return structuredClone(INITIAL_ROUTES);
  }
};

type SortKey = 'default' | 'name' | 'level' | StatKey;
type SortDirection = 'asc' | 'desc';
type ToastSeverity = 'success' | 'info' | 'warning' | 'error';
type ResetScope = 'current' | 'all' | null;

interface ToastState {
  open: boolean;
  message: string;
  severity: ToastSeverity;
}

const getUnitSortValue = (unit: UnitRecord, key: SortKey): string | number => {
  if (key === 'name') return unit.name;
  if (key === 'level') return unit.level;
  if (key === 'default') return 0;
  return unit.stats[key];
};

export const StatTrackerApp: React.FC = () => {
  const [routesData, setRoutesData] = useState<Record<RouteId, RouteSaveData>>(
    () => loadRoutesData(),
  );

  const [activeRouteId, setActiveRouteId] = useState<RouteId>('Cai Path');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingUnitId, setEditingUnitId] = useState<string | null>(null);
  const [deletingUnit, setDeletingUnit] = useState<UnitRecord | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>('default');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [toast, setToast] = useState<ToastState>({
    open: false,
    message: '',
    severity: 'success',
  });
  const [resetScope, setResetScope] = useState<ResetScope>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(routesData));
    } catch {
      // ストレージ容量超過やプライベートモード等で書き込めない場合もアプリ自体は継続動作させる
    }
  }, [routesData]);

  const currentRoute = routesData[activeRouteId];

  const filteredUnits = currentRoute.units.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.className.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const groupedChapterItems = useMemo(() => {
    const validValues = new Set(CHAPTER_OPTIONS.map(toChapterValue));
    const hasCurrent = validValues.has(currentRoute.chapter);

    const groups = Array.from(new Set(CHAPTER_OPTIONS.map((opt) => opt.group)));
    const items = groups.flatMap((groupName) => [
      <ListSubheader key={`header-${groupName}`}>{groupName}</ListSubheader>,
      ...CHAPTER_OPTIONS.filter((opt) => opt.group === groupName).map((opt) => {
        const value = toChapterValue(opt);
        return (
          <MenuItem key={value} value={value}>
            {opt.label}
          </MenuItem>
        );
      }),
    ]);

    if (!hasCurrent && currentRoute.chapter) {
      return [
        <ListSubheader key="header-custom">カスタム</ListSubheader>,
        <MenuItem key={currentRoute.chapter} value={currentRoute.chapter}>
          {currentRoute.chapter}
        </MenuItem>,
        ...items,
      ];
    }

    return items;
  }, [currentRoute.chapter]);

  const editingUnit =
    currentRoute.units.find((u) => u.unitId === editingUnitId) ?? null;

  const handleSaveUnit = (updatedUnit: UnitRecord) => {
    setRoutesData((prev) => ({
      ...prev,
      [activeRouteId]: {
        ...prev[activeRouteId],
        units: prev[activeRouteId].units.map((u) =>
          u.unitId === updatedUnit.unitId ? updatedUnit : u,
        ),
      },
    }));
  };

  const handleDeleteUnit = (unitId: string) => {
    const target = currentRoute.units.find((u) => u.unitId === unitId);
    setRoutesData((prev) => ({
      ...prev,
      [activeRouteId]: {
        ...prev[activeRouteId],
        units: prev[activeRouteId].units.filter((u) => u.unitId !== unitId),
      },
    }));
    if (editingUnitId === unitId) {
      setEditingUnitId(null);
    }
    setDeletingUnit(null);
    showToast(
      target ? `「${target.name}」を削除しました` : 'ユニットを削除しました',
      'info',
    );
  };

  const handleAddUnit = () => {
    const newUnit: UnitRecord = {
      unitId: crypto.randomUUID(),
      name: `新規ユニット ${currentRoute.units.length + 1}`,
      className: '未設定',
      level: 1,
      stats: {
        hp: 20,
        str: 5,
        mag: 5,
        spd: 5,
        dex: 5,
        def: 5,
        res: 5,
        lck: 5,
        cha: 5,
      },
      skills: { ...DEFAULT_SKILLS },
      levelUpLogs: [],
      memo: '',
    };

    setRoutesData((prev) => ({
      ...prev,
      [activeRouteId]: {
        ...prev[activeRouteId],
        units: [...prev[activeRouteId].units, newUnit],
      },
    }));
    setEditingUnitId(newUnit.unitId);
    showToast(`「${newUnit.name}」を追加しました`, 'success');
  };

  const handleChapterChange = (chapter: string) => {
    setRoutesData((prev) => ({
      ...prev,
      [activeRouteId]: {
        ...prev[activeRouteId],
        chapter,
      },
    }));
  };

  const handleRequestSort = (property: SortKey) => {
    if (property === 'default') {
      setSortKey('default');
      return;
    }
    const isAsc = sortKey === property && sortDirection === 'asc';
    setSortDirection(isAsc ? 'desc' : 'asc');
    setSortKey(property);
  };

  const sortedUnits = useMemo(() => {
    if (sortKey === 'default') return filteredUnits;

    return [...filteredUnits].sort((a, b) => {
      const valA = getUnitSortValue(a, sortKey);
      const valB = getUnitSortValue(b, sortKey);

      let comparison = 0;
      if (typeof valA === 'string' && typeof valB === 'string') {
        comparison = valA.localeCompare(valB, 'ja');
      } else {
        comparison = Number(valA) - Number(valB);
      }

      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [filteredUnits, sortKey, sortDirection]);

  const showToast = (message: string, severity: ToastSeverity = 'success') => {
    setToast({ open: true, message, severity });
  };

  const handleCloseToast = (
    _event?: React.SyntheticEvent | Event | null,
    reason?: string,
  ) => {
    if (reason === 'clickaway') return;
    setToast((prev) => ({ ...prev, open: false }));
  };

  const isValidRoutesData = (
    data: unknown,
  ): data is Record<RouteId, RouteSaveData> => {
    if (!data || typeof data !== 'object') return false;
    const record = data as Record<string, unknown>;
    const requiredRouteIds: RouteId[] = [
      'Cai Path',
      'Dietrich Path',
      'Theodora Path',
      'Leda Path',
      'Door of Destiny Path',
    ];

    return requiredRouteIds.every((id) => {
      const route = record[id] as Partial<RouteSaveData> | undefined;
      return Boolean(
        route && typeof route === 'object' && Array.isArray(route.units),
      );
    });
  };

  const handleExportJson = () => {
    try {
      const payload = {
        app: 'fe_banshi_senkou_tracker',
        version: 1,
        exportedAt: new Date().toISOString(),
        routesData,
      };

      const jsonStr = JSON.stringify(payload, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);

      const dateStamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      const link = document.createElement('a');
      link.href = url;
      link.download = `fe-banshi-senkou-backup-${dateStamp}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);

      showToast('JSONデータをエクスポートしました', 'success');
    } catch {
      showToast('エクスポートに失敗しました', 'error');
    }
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleImportJson = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    // 同じファイルを連続で選び直せるように値をリセット
    event.target.value = '';
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as { routesData?: unknown } & Record<
        string,
        unknown
      >;

      // ラッパー形式（{ routesData: ... }）と直接形式（{ route1: ... }）の両方に対応
      const candidate = parsed.routesData ?? parsed;

      if (!isValidRoutesData(candidate)) {
        showToast('対応していないJSONデータ形式です', 'error');
        return;
      }

      // 既存ルート情報（themeColorなど）を補完しつつマージ
      const merged: Record<RouteId, RouteSaveData> = {
        'Cai Path': {
          ...INITIAL_ROUTES['Cai Path'],
          ...candidate['Cai Path'],
        },
        'Dietrich Path': {
          ...INITIAL_ROUTES['Dietrich Path'],
          ...candidate['Dietrich Path'],
        },
        'Theodora Path': {
          ...INITIAL_ROUTES['Theodora Path'],
          ...candidate['Theodora Path'],
        },
        'Leda Path': {
          ...INITIAL_ROUTES['Leda Path'],
          ...candidate['Leda Path'],
        },
        'Door of Destiny Path': {
          ...INITIAL_ROUTES['Door of Destiny Path'],
          ...candidate['Door of Destiny Path'],
        },
      };

      setRoutesData(merged);
      setEditingUnitId(null);
      showToast('JSONデータをインポートしました', 'success');
    } catch {
      showToast('JSONファイルの読み込みに失敗しました', 'error');
    }
  };

  const handleConfirmReset = () => {
    if (!resetScope) return;

    if (resetScope === 'current') {
      setRoutesData((prev) => ({
        ...prev,
        [activeRouteId]: structuredClone(INITIAL_ROUTES[activeRouteId]),
      }));
      setEditingUnitId(null);
      setResetScope(null);
      showToast(
        `「${currentRoute.routeName}」を初期データにリセットしました`,
        'info',
      );
    } else {
      const freshData = structuredClone(INITIAL_ROUTES);
      setRoutesData(freshData);
      setEditingUnitId(null);
      setResetScope(null);
      showToast('全ルートのデータを初期状態にリセットしました', 'info');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.100' }}>
      {/* 上部バー */}
      <AppBar position="static" sx={{ bgcolor: currentRoute.themeColor }}>
        <Toolbar variant={isMobile ? 'dense' : 'regular'} sx={{ gap: 1 }}>
          <Typography
            variant={isMobile ? 'subtitle1' : 'h6'}
            noWrap
            sx={{ fontWeight: 'bold', flexGrow: 1 }}
          >
            {isMobile ? 'FE万紫千紅 記録帳' : 'FE万紫千紅 ステータス記録帳'}
          </Typography>
          <Chip
            label={
              isMobile
                ? currentRoute.chapter
                : `進行度: ${currentRoute.chapter}`
            }
            size={isMobile ? 'small' : 'medium'}
            sx={{
              bgcolor: 'rgba(255,255,255,0.2)',
              color: 'white',
              fontWeight: 'bold',
              maxWidth: isMobile ? 160 : 'none',
            }}
          />
        </Toolbar>

        {/* 4主人公（ルート）切り替えタブ */}
        <Tabs
          value={activeRouteId}
          onChange={(_, val: RouteId) => setActiveRouteId(val)}
          textColor="inherit"
          indicatorColor="secondary"
          variant="scrollable"
          scrollButtons="auto"
          sx={{ bgcolor: 'rgba(0,0,0,0.15)', minHeight: isMobile ? 40 : 48 }}
        >
          {(Object.keys(routesData) as RouteId[]).map((rId) => (
            <Tab
              key={rId}
              value={rId}
              label={`${routesData[rId].routeName} (${routesData[rId].units.length})`}
              sx={{ minHeight: isMobile ? 40 : 48, py: isMobile ? 0.5 : 1 }}
            />
          ))}
        </Tabs>
      </AppBar>

      <Box sx={{ width: '100%', py: 2, px: 0 }}>
        {/* コントロールバー */}
        <Paper sx={{ p: 2, mb: 2 }}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{
              justifyContent: 'space-between',
              alignItems: { sm: 'center' },
            }}
          >
            <Stack
              direction="row"
              spacing={1.5}
              sx={{ alignItems: 'center', flexWrap: 'wrap' }}
              useFlexGap
            >
              <FormControl size="small" sx={{ minWidth: 165 }}>
                <InputLabel id="current-chapter-label">現在の章</InputLabel>
                <Select
                  labelId="current-chapter-label"
                  label="現在の章"
                  value={currentRoute.chapter}
                  renderValue={(selected) => selected}
                  onChange={(e) => handleChapterChange(e.target.value)}
                >
                  {groupedChapterItems}
                </Select>
              </FormControl>
              <TextField
                label="ユニット・兵種検索"
                size="small"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{ width: { xs: '100%', sm: 180 } }}
              />
              <FormControl size="small" sx={{ minWidth: 130 }}>
                <InputLabel id="sort-key-label">並び替え</InputLabel>
                <Select
                  labelId="sort-key-label"
                  label="並び替え"
                  value={sortKey}
                  onChange={(e) => {
                    const nextKey = e.target.value as SortKey;
                    setSortKey(nextKey);
                    if (nextKey !== 'default') {
                      setSortDirection('desc');
                    }
                  }}
                >
                  <MenuItem value="default">加入順</MenuItem>
                  <MenuItem value="level">Lv</MenuItem>
                  <MenuItem value="name">名前</MenuItem>
                  {STAT_LABELS.map(({ key, label }) => (
                    <MenuItem key={key} value={key}>
                      {label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {sortKey !== 'default' && (
                <IconButton
                  size="small"
                  onClick={() =>
                    setSortDirection((prev) =>
                      prev === 'asc' ? 'desc' : 'asc',
                    )
                  }
                  title={
                    sortDirection === 'asc'
                      ? '昇順（クリックで降順）'
                      : '降順（クリックで昇順）'
                  }
                >
                  {sortDirection === 'asc' ? (
                    <ArrowUpwardIcon fontSize="small" />
                  ) : (
                    <ArrowDownwardIcon fontSize="small" />
                  )}
                </IconButton>
              )}
            </Stack>

            {/* 非表示のファイル選択input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportJson}
              style={{ display: 'none' }}
            />

            {/* 右側アクションボタン群 */}
            <Stack
              direction="row"
              spacing={1}
              sx={{ flexWrap: 'wrap' }}
              useFlexGap
            >
              <Button
                variant="outlined"
                size="small"
                startIcon={<DownloadIcon />}
                onClick={handleExportJson}
              >
                JSON出力
              </Button>
              <Button
                variant="outlined"
                size="small"
                startIcon={<UploadIcon />}
                onClick={handleImportClick}
              >
                JSON読込
              </Button>
              <Button
                variant="outlined"
                size="small"
                color="warning"
                startIcon={<RestartAltIcon />}
                onClick={() => setResetScope('current')}
              >
                リセット
              </Button>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddUnit}
                sx={{ bgcolor: currentRoute.themeColor }}
              >
                ユニット追加
              </Button>
            </Stack>
          </Stack>
        </Paper>
        {isMobile ? (
          <Stack spacing={1.5} sx={{ pb: 8 }}>
            {sortedUnits.length === 0 ? (
              <Paper sx={{ p: 4, textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                  ユニットが登録されていません。右下の「＋」から追加しましょう。
                </Typography>
              </Paper>
            ) : (
              sortedUnits.map((unit) => (
                <MobileUnitCard
                  key={unit.unitId}
                  unit={unit}
                  themeColor={currentRoute.themeColor}
                  onEdit={(id) => setEditingUnitId(id)}
                  onDelete={(u) => setDeletingUnit(u)}
                />
              ))
            )}
          </Stack>
        ) : (
          <TableContainer component={Paper}>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: 'grey.200' }}>
                  <TableCell sx={{ fontWeight: 'bold' }}>
                    <TableSortLabel
                      active={sortKey === 'name'}
                      direction={sortKey === 'name' ? sortDirection : 'asc'}
                      onClick={() => handleRequestSort('name')}
                    >
                      ユニット
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>兵種</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 'bold' }}>
                    <TableSortLabel
                      active={sortKey === 'level'}
                      direction={sortKey === 'level' ? sortDirection : 'desc'}
                      onClick={() => handleRequestSort('level')}
                    >
                      Lv
                    </TableSortLabel>
                  </TableCell>
                  {STAT_LABELS.map(({ key, label }) => (
                    <TableCell
                      key={key}
                      align="right"
                      sx={{ fontWeight: 'bold' }}
                    >
                      <TableSortLabel
                        active={sortKey === key}
                        direction={sortKey === key ? sortDirection : 'desc'}
                        onClick={() => handleRequestSort(key)}
                      >
                        {label}
                      </TableSortLabel>
                    </TableCell>
                  ))}
                  <TableCell sx={{ fontWeight: 'bold' }}>技能</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 'bold' }}>
                    操作
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {sortedUnits.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={STAT_LABELS.length + 5}
                      align="center"
                      sx={{ py: 4 }}
                    >
                      <Typography color="text.secondary">
                        ユニットが登録されていません。「ユニット追加」から記録を始めましょう。
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  sortedUnits.map((unit) => (
                    <TableRow
                      key={unit.unitId}
                      hover
                      onClick={() => setEditingUnitId(unit.unitId)}
                      sx={{ cursor: 'pointer' }}
                    >
                      <TableCell sx={{ fontWeight: 'bold' }}>
                        {unit.name}
                      </TableCell>
                      <TableCell>{unit.className}</TableCell>
                      <TableCell
                        align="right"
                        sx={{
                          fontVariantNumeric: 'tabular-nums',
                          fontWeight: 'bold',
                        }}
                      >
                        {unit.level}
                      </TableCell>
                      {STAT_LABELS.map(({ key }) => (
                        <TableCell
                          key={key}
                          align="right"
                          sx={{ fontVariantNumeric: 'tabular-nums' }}
                        >
                          {unit.stats[key]}
                        </TableCell>
                      ))}
                      <TableCell>
                        <Stack
                          direction="row"
                          spacing={0.5}
                          useFlexGap
                          sx={{ flexWrap: 'wrap' }}
                        >
                          {WEAPON_TYPES.filter(
                            ({ key }) =>
                              unit.skills?.[key] && unit.skills[key] !== '-',
                          ).map(({ key, label }) => {
                            const rank = unit.skills[key];
                            const isHighRank =
                              rank.startsWith('A') || rank === 'S';
                            return (
                              <Chip
                                key={key}
                                label={`${label}:${rank}`}
                                size="small"
                                color={isHighRank ? 'secondary' : 'default'}
                                variant={isHighRank ? 'filled' : 'outlined'}
                                sx={{ height: 22, fontSize: '0.75rem' }}
                              />
                            );
                          })}
                        </Stack>
                      </TableCell>
                      <TableCell
                        align="center"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Stack
                          direction="row"
                          spacing={0.5}
                          sx={{ justifyContent: 'center' }}
                        >
                          <IconButton
                            size="small"
                            color="primary"
                            onClick={() => setEditingUnitId(unit.unitId)}
                            title="編集"
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => setDeletingUnit(unit)}
                            title="削除"
                          >
                            <DeleteOutlineIcon fontSize="small" />
                          </IconButton>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>

      {/* 右側編集Drawer */}
      <UnitEditDrawer
        unit={editingUnit}
        open={Boolean(editingUnit)}
        currentChapter={currentRoute.chapter}
        onClose={() => setEditingUnitId(null)}
        onSave={handleSaveUnit}
        onDelete={(unitToDelete) => setDeletingUnit(unitToDelete)}
      />

      {/* 削除確認ダイアログ */}
      <Dialog
        open={Boolean(deletingUnit)}
        onClose={() => setDeletingUnit(null)}
      >
        <DialogTitle>ユニットの削除</DialogTitle>
        <DialogContent>
          <DialogContentText>
            「{deletingUnit?.name}」をこのルート（{currentRoute.routeName}
            ）から削除しますか？
            記録したステータスやレベルアップ履歴も削除されます。
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeletingUnit(null)}>キャンセル</Button>
          <Button
            color="error"
            variant="contained"
            onClick={() =>
              deletingUnit && handleDeleteUnit(deletingUnit.unitId)
            }
          >
            削除する
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog open={resetScope !== null} onClose={() => setResetScope(null)}>
        <DialogTitle>初期データへのリセット</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ mb: 2 }}>
            {resetScope === 'current'
              ? `現在選択中の「${currentRoute.routeName}」のユニットや進行度を初期状態に戻しますか？`
              : '全4ルートの記録データをすべて消去し、初期状態に戻しますか？'}
            （必要であれば先に「JSON出力」でバックアップを保存してください）
          </DialogContentText>

          <Stack direction="row" spacing={1}>
            <Button
              size="small"
              variant={resetScope === 'current' ? 'contained' : 'outlined'}
              onClick={() => setResetScope('current')}
            >
              このルートのみ ({currentRoute.routeName})
            </Button>
            <Button
              size="small"
              variant={resetScope === 'all' ? 'contained' : 'outlined'}
              color="error"
              onClick={() => setResetScope('all')}
            >
              全ルート一括
            </Button>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setResetScope(null)}>キャンセル</Button>
          <Button
            color={resetScope === 'all' ? 'error' : 'warning'}
            variant="contained"
            onClick={handleConfirmReset}
          >
            リセット実行
          </Button>
        </DialogActions>
      </Dialog>
      {isMobile && (
        <Fab
          color="primary"
          aria-label="ユニット追加"
          onClick={handleAddUnit}
          sx={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            bgcolor: currentRoute.themeColor,
            '&:hover': { bgcolor: currentRoute.themeColor },
          }}
        >
          <AddIcon />
        </Fab>
      )}
      <Snackbar
        open={toast.open}
        autoHideDuration={2500}
        onClose={handleCloseToast}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        sx={{ bottom: { xs: 88, sm: 24 } }}
      >
        <Alert
          onClose={handleCloseToast}
          severity={toast.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};
