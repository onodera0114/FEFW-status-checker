import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';
import EditIcon from '@mui/icons-material/Edit';
import {
  AppBar,
  Box,
  Button,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Fab,
  IconButton,
  Paper,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  TextField,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import type React from 'react';
import { useEffect, useState } from 'react';
import { MobileUnitCard } from '@/components/MobileUnitCard';
import { UnitEditDrawer } from '@/components/UnitEditDrawer';
import {
  DEFAULT_SKILLS,
  INITIAL_ROUTES,
  STAT_LABELS,
  WEAPON_TYPES,
} from '@/data/initialRoutes';
import type { RouteId, RouteSaveData, UnitRecord } from '@/types/feStats';

const STORAGE_KEY = 'fe_banshi_senkou_routes_v1';

export const StatTrackerApp: React.FC = () => {
  const [routesData, setRoutesData] = useState<Record<RouteId, RouteSaveData>>(
    () => {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_ROUTES;
    },
  );

  const [activeRouteId, setActiveRouteId] = useState<RouteId>('route1');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingUnitId, setEditingUnitId] = useState<string | null>(null);
  const [deletingUnit, setDeletingUnit] = useState<UnitRecord | null>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(routesData));
  }, [routesData]);

  const currentRoute = routesData[activeRouteId];

  const filteredUnits = currentRoute.units.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.className.toLowerCase().includes(searchQuery.toLowerCase()),
  );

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
  };

  const handleAddUnit = () => {
    const newUnit: UnitRecord = {
      unitId: crypto.randomUUID(),
      name: `新規ユニット ${currentRoute.units.length + 1}`,
      className: '未設定',
      level: 1,
      stats: { hp: 20, str: 5, mag: 5, dex: 5, spd: 5, lck: 5, def: 5, res: 5 },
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
              maxWidth: isMobile ? 120 : 'none',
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

      <Container maxWidth="lg" sx={{ py: 3 }}>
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
            <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
              <TextField
                label="現在の章"
                size="small"
                value={currentRoute.chapter}
                onChange={(e) => handleChapterChange(e.target.value)}
                sx={{ width: 140 }}
              />
              <TextField
                label="ユニット・兵種検索"
                size="small"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </Stack>

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleAddUnit}
              sx={{ bgcolor: currentRoute.themeColor }}
            >
              ユニット追加
            </Button>
          </Stack>
        </Paper>
        {isMobile ? (
          <Stack spacing={1.5} sx={{ pb: 8 }}>
            {filteredUnits.length === 0 ? (
              <Paper sx={{ p: 4, textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                  ユニットが登録されていません。右下の「＋」から追加しましょう。
                </Typography>
              </Paper>
            ) : (
              filteredUnits.map((unit) => (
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
                  <TableCell sx={{ fontWeight: 'bold' }}>ユニット</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>兵種</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 'bold' }}>
                    Lv
                  </TableCell>
                  {STAT_LABELS.map(({ key, label }) => (
                    <TableCell
                      key={key}
                      align="right"
                      sx={{ fontWeight: 'bold' }}
                    >
                      {label}
                    </TableCell>
                  ))}
                  <TableCell sx={{ fontWeight: 'bold' }}>技能</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 'bold' }}>
                    操作
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredUnits.length === 0 ? (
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
                  filteredUnits.map((unit) => (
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
      </Container>

      {/* 右側編集Drawer */}
      <UnitEditDrawer
        unit={editingUnit}
        open={Boolean(editingUnit)}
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
    </Box>
  );
};
