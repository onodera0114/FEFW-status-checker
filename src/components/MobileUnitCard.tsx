import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Grid,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import type React from 'react';
import { STAT_LABELS, WEAPON_TYPES } from '@/data/initialRoutes';
import type { UnitRecord } from '@/types/feStats';

interface MobileUnitCardProps {
  unit: UnitRecord;
  themeColor: string;
  onEdit: (unitId: string) => void;
  onDelete: (unit: UnitRecord) => void;
}

export const MobileUnitCard: React.FC<MobileUnitCardProps> = ({
  unit,
  themeColor,
  onEdit,
  onDelete,
}) => {
  const activeSkills = WEAPON_TYPES.filter(
    ({ key }) => unit.skills?.[key] && unit.skills[key] !== '-',
  );

  return (
    <Card variant="outlined" sx={{ borderRadius: 2 }}>
      <Box sx={{ position: 'relative' }}>
        <CardActionArea
          onClick={() => onEdit(unit.unitId)}
          sx={{ p: 1.5, pr: 5 }}
        >
          <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
            {/* 上段: ユニット名・Lv・兵種 */}
            <Stack
              direction="row"
              spacing={1}
              sx={{ alignItems: 'baseline', mb: 1 }}
            >
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                {unit.name}
              </Typography>
              <Chip
                label={`Lv.${unit.level}`}
                size="small"
                sx={{
                  height: 20,
                  fontSize: '0.75rem',
                  fontWeight: 'bold',
                  bgcolor: themeColor,
                  color: 'white',
                }}
              />
              <Typography variant="caption" color="text.secondary" noWrap>
                {unit.className}
              </Typography>
            </Stack>

            {/* 中段: ステータス 4列×2行 グリッド */}
            <Grid
              container
              spacing={0.5}
              sx={{
                p: 1,
                mb: activeSkills.length > 0 ? 1 : 0,
                borderRadius: 1.5,
                bgcolor: 'grey.100',
              }}
            >
              {STAT_LABELS.map(({ key, label }) => (
                <Grid size={{ xs: 3 }} key={key}>
                  <Stack
                    direction="row"
                    sx={{
                      justifyContent: 'space-between',
                      px: 0.5,
                    }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      {label}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 'bold',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {unit.stats[key]}
                    </Typography>
                  </Stack>
                </Grid>
              ))}
            </Grid>

            {/* 下段: 技能Chip */}
            {activeSkills.length > 0 && (
              <Stack
                direction="row"
                spacing={0.5}
                useFlexGap
                sx={{ flexWrap: 'wrap' }}
              >
                {activeSkills.map(({ key, label }) => {
                  const rank = unit.skills[key];
                  const isHighRank = rank.startsWith('A') || rank === 'S';
                  return (
                    <Chip
                      key={key}
                      label={`${label}:${rank}`}
                      size="small"
                      color={isHighRank ? 'secondary' : 'default'}
                      variant={isHighRank ? 'filled' : 'outlined'}
                      sx={{ height: 20, fontSize: '0.7rem' }}
                    />
                  );
                })}
              </Stack>
            )}
          </CardContent>
        </CardActionArea>

        {/* 右上削除アイコン（カードタップと分離） */}
        <IconButton
          size="small"
          color="error"
          onClick={() => onDelete(unit)}
          sx={{ position: 'absolute', top: 8, right: 8 }}
          title="削除"
        >
          <DeleteOutlineIcon fontSize="small" />
        </IconButton>
      </Box>
    </Card>
  );
};
