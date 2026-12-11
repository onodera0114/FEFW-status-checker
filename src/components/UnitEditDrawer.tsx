import AddIcon from '@mui/icons-material/Add';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import BloodtypeIcon from '@mui/icons-material/Bloodtype';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CloseIcon from '@mui/icons-material/Close';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import RemoveIcon from '@mui/icons-material/Remove';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import UndoIcon from '@mui/icons-material/Undo';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Autocomplete,
  Box,
  Button,
  Chip,
  Divider,
  Drawer,
  Grid,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import type React from 'react';
import { useEffect, useState } from 'react';
import {
  CLASS_NAME_OPTIONS,
  canClassMount,
  getAllowedMountCategories,
  getClassGroup,
  getClassGrowthRates,
  getClassUsableWeapons,
} from '@/data/classMaster';
import type { GroupedOption } from '@/data/initialRoutes';
import {
  DEFAULT_SKILLS,
  DRAWER_STAT_LABELS,
  getEffectiveGrowthRates,
  getEffectiveMountGrowthRates,
  normalizeGrowthRates,
  SKILL_RANKS,
  WEAPON_TYPES,
} from '@/data/initialRoutes';
import { getMagicOptionsBySchool, type MagicSchool } from '@/data/magicMaster';
import {
  findMountMaster,
  MOUNT_NAME_OPTIONS,
  type MountCategory,
} from '@/data/mountMaster';
import {
  buildAvailableSkillOptions,
  type SkillOption,
} from '@/data/skillMaster';
import {
  findUnitMaster,
  getUnitBloodmarks,
  UNIT_NAME_OPTIONS,
} from '@/data/unitMaster';
import type {
  ClassChangeLog,
  LevelUpLog,
  SkillRank,
  StatBlock,
  StatKey,
  UnitRecord,
  WeaponType,
} from '@/types/feStats';

interface UnitEditDrawerProps {
  unit: UnitRecord | null;
  open: boolean;
  currentChapter: string;
  onClose: () => void;
  onSave: (updatedUnit: UnitRecord) => void;
  onDelete: (unit: UnitRecord) => void;
}

export const UnitEditDrawer: React.FC<UnitEditDrawerProps> = ({
  unit,
  open,
  currentChapter,
  onClose,
  onSave,
  onDelete,
}) => {
  const [draft, setDraft] = useState<UnitRecord | null>(null);
  const [levelInput, setLevelInput] = useState<string>('1');
  const [pendingGains, setPendingGains] = useState<Partial<StatBlock>>({});
  const [classInputValue, setClassInputValue] = useState<string>(
    draft?.className || '',
  );
  const [skillInputValue, setSkillInputValue] = useState<string>('');
  const [blackMagicInput, setBlackMagicInput] = useState<string>('');
  const [whiteMagicInput, setWhiteMagicInput] = useState<string>('');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    if (unit) {
      const cloned: UnitRecord = structuredClone(unit);
      cloned.skills = { ...DEFAULT_SKILLS, ...cloned.skills };
      setDraft(cloned);
      setLevelInput(String(cloned.level));
      setPendingGains({});
    }
  }, [unit]);

  useEffect(() => {
    setClassInputValue(draft?.className || '');
  }, [draft?.className]);

  if (!draft) return null;

  const commitLevel = (nextLevel: number) => {
    const clamped = Math.max(1, Math.floor(nextLevel));
    setLevelInput(String(clamped));
    const updated: UnitRecord = {
      ...draft,
      level: clamped,
    };
    setDraft(updated);
    onSave(updated);
  };

  const handleLevelInputChange = (raw: string) => {
    setLevelInput(raw);
    if (raw.trim() === '') return;
    const parsed = Number(raw);
    if (!Number.isNaN(parsed)) {
      const clamped = Math.max(1, Math.floor(parsed));
      const updated: UnitRecord = {
        ...draft,
        level: clamped,
      };
      setDraft(updated);
      onSave(updated);
    }
  };

  const handleLevelBlur = () => {
    const parsed = Number(levelInput);
    if (levelInput.trim() === '' || Number.isNaN(parsed)) {
      commitLevel(1);
    } else {
      commitLevel(parsed);
    }
  };

  const toggleGain = (key: StatKey) => {
    setPendingGains((prev) => {
      const next = { ...prev };
      if (next[key]) {
        delete next[key];
      } else {
        next[key] = 1;
      }
      return next;
    });
  };

  const applyLevelUp = () => {
    const nextStats = { ...draft.stats };
    const gains: Partial<Record<StatKey, number>> = {};

    (Object.keys(pendingGains) as StatKey[]).forEach((key) => {
      const gain = pendingGains[key] ?? 0;
      if (gain > 0) {
        gains[key] = gain;
        nextStats[key] += gain;
      }
    });

    const nextLevel = draft.level + 1;
    const newLog: LevelUpLog = {
      id: crypto.randomUUID(),
      fromLevel: draft.level,
      toLevel: nextLevel,
      gains,
      chapter: currentChapter || undefined,
      timestamp: new Date().toLocaleString('ja-JP'),
    };

    const updated: UnitRecord = {
      ...draft,
      level: nextLevel,
      stats: nextStats,
      levelUpLogs: [newLog, ...draft.levelUpLogs],
    };

    setDraft(updated);
    setLevelInput(String(nextLevel));
    setPendingGains({});
    onSave(updated);
  };

  const handleDirectStatChange = (key: StatKey, delta: number) => {
    const updated: UnitRecord = {
      ...draft,
      stats: {
        ...draft.stats,
        [key]: Math.max(0, draft.stats[key] + delta),
      },
    };
    setDraft(updated);
    onSave(updated);
  };

  const handleSkillChange = (weapon: WeaponType, rank: SkillRank) => {
    const updated: UnitRecord = {
      ...draft,
      skills: {
        ...draft.skills,
        [weapon]: rank,
      },
    };
    setDraft(updated);
    onSave(updated);
  };

  const handleSkillStepUp = (weapon: WeaponType) => {
    const currentRank = draft.skills[weapon] ?? '-';
    const currentIdx = SKILL_RANKS.indexOf(currentRank);
    if (currentIdx >= 0 && currentIdx < SKILL_RANKS.length - 1) {
      handleSkillChange(weapon, SKILL_RANKS[currentIdx + 1]);
    }
  };

  const handleFieldChange = (
    field: 'name' | 'className' | 'memo',
    value: string,
  ) => {
    const updated = { ...draft, [field]: value };
    setDraft(updated);
    onSave(updated);
  };

  const handleUndoLastLevelUp = () => {
    if (draft.levelUpLogs.length === 0) return;

    const [latestLog, ...remainingLogs] = draft.levelUpLogs;
    const revertedStats = { ...draft.stats };

    (Object.keys(latestLog.gains) as StatKey[]).forEach((key) => {
      const gain = latestLog.gains[key] ?? 0;
      revertedStats[key] = Math.max(0, revertedStats[key] - gain);
    });

    const revertedLevel = Math.max(1, latestLog.fromLevel);

    const updated: UnitRecord = {
      ...draft,
      level: revertedLevel,
      stats: revertedStats,
      levelUpLogs: remainingLogs,
    };

    setDraft(updated);
    setLevelInput(String(revertedLevel));
    onSave(updated);
  };

  const commitClassChange = (nextClassName: string) => {
    const trimmed = nextClassName.trim();
    if (!trimmed || trimmed === draft.className) {
      if (trimmed !== draft.className) {
        handleFieldChange('className', nextClassName);
      }
      return;
    }

    // 新しい兵種で現在の騎乗動物に乗れるかチェック
    let nextMountedAnimal = draft.mountedAnimal;
    if (nextMountedAnimal) {
      const allowedCategories = getAllowedMountCategories(trimmed);
      if (allowedCategories) {
        if (allowedCategories.length === 0) {
          nextMountedAnimal = undefined;
        } else {
          const mountEntry = findMountMaster(nextMountedAnimal);
          if (mountEntry && !allowedCategories.includes(mountEntry.category)) {
            nextMountedAnimal = undefined;
          }
        }
      }
    }

    const prevLogs = draft.classChangeLogs ?? [];
    const newChangeLog: ClassChangeLog = {
      id: crypto.randomUUID(),
      level: draft.level,
      fromClass: draft.className || '未設定',
      toClass: trimmed,
      chapter: currentChapter || undefined,
      timestamp: new Date().toLocaleString('ja-JP'),
    };

    const updated: UnitRecord = {
      ...draft,
      className: trimmed,
      mountedAnimal: nextMountedAnimal,
      classChangeLogs: [newChangeLog, ...prevLogs],
    };

    setDraft(updated);
    onSave(updated);
  };

  const handleUndoLastClassChange = () => {
    const logs = draft.classChangeLogs ?? [];
    if (logs.length === 0) return;

    const [latestLog, ...remainingLogs] = logs;
    const revertedClass = latestLog.fromClass || '';

    const updated: UnitRecord = {
      ...draft,
      className: revertedClass,
      classChangeLogs: remainingLogs,
    };

    setDraft(updated);
    setClassInputValue(revertedClass);
    onSave(updated);
  };

  const handleDeleteLevelUpLog = (logId: string) => {
    const updated: UnitRecord = {
      ...draft,
      levelUpLogs: draft.levelUpLogs.filter((log) => log.id !== logId),
    };
    setDraft(updated);
    onSave(updated);
  };

  const handleDeleteClassChangeLog = (logId: string) => {
    const logs = draft.classChangeLogs ?? [];
    const updated: UnitRecord = {
      ...draft,
      classChangeLogs: logs.filter((log) => log.id !== logId),
    };
    setDraft(updated);
    onSave(updated);
  };

  const handleUnitGrowthChange = (key: StatKey, nextValue: number) => {
    const clamped = Math.max(0, Math.min(999, Math.floor(nextValue) || 0));
    const currentUnitGrowth = normalizeGrowthRates(
      draft.growthRates,
      draft.name,
    );
    const updated: UnitRecord = {
      ...draft,
      growthRates: {
        ...currentUnitGrowth,
        [key]: clamped,
      },
    };
    setDraft(updated);
    onSave(updated);
  };

  const handleUnitNameChange = (nextName: string) => {
    const master = findUnitMaster(nextName);
    const currentGrowth = normalizeGrowthRates(draft.growthRates);
    const isAllZero = Object.values(currentGrowth).every((v) => v === 0);

    const updated: UnitRecord = {
      ...draft,
      name: nextName,
      ...(master && isAllZero
        ? { growthRates: { ...master.growthRates } }
        : {}),
      ...(master?.defaultClass &&
      (!draft.className || draft.className === '未設定')
        ? { className: master.defaultClass }
        : {}),
    };

    setDraft(updated);
    if (updated.className !== draft.className) {
      setClassInputValue(updated.className);
    }
    onSave(updated);
  };

  const handleMountChange = (nextMount: string) => {
    const updated: UnitRecord = {
      ...draft,
      mountedAnimal: nextMount || undefined,
    };
    setDraft(updated);
    onSave(updated);
  };

  const MAX_EQUIPPED_SKILLS = 5; // 装備枠の上限（不要なら制限なしにも変更可）

  const handleAddAcquiredSkill = (rawSkillName: string) => {
    const trimmed = rawSkillName.trim();
    if (!trimmed) return;

    const currentAcquired = draft.acquiredSkills ?? [];
    const currentEquipped = draft.equippedSkills ?? [];

    // ユニットマスタに「強化前スキルの置換設定」があれば自動で差し替え
    const unitMaster = findUnitMaster(draft.name);
    const matchedLearn = unitMaster?.learnableSkills?.find(
      (s) => s.name === trimmed,
    );
    const replacedSkill = matchedLearn?.replaces;

    const filteredAcquired = replacedSkill
      ? currentAcquired.filter((s) => s !== replacedSkill)
      : currentAcquired;

    if (filteredAcquired.includes(trimmed)) return;

    const nextAcquired = [...filteredAcquired, trimmed];

    // 置換対象が装備中だった場合はそのまま装備状態を引き継ぐ／空き枠があれば自動装備
    let nextEquipped = replacedSkill
      ? currentEquipped.map((s) => (s === replacedSkill ? trimmed : s))
      : [...currentEquipped];

    if (
      !nextEquipped.includes(trimmed) &&
      nextEquipped.length < MAX_EQUIPPED_SKILLS
    ) {
      nextEquipped = [...nextEquipped, trimmed];
    }

    const updated: UnitRecord = {
      ...draft,
      acquiredSkills: nextAcquired,
      equippedSkills: nextEquipped,
    };
    setDraft(updated);
    onSave(updated);
  };

  const handleToggleEquipSkill = (skillName: string) => {
    const currentEquipped = draft.equippedSkills ?? [];
    const isEquipped = currentEquipped.includes(skillName);

    let nextEquipped: string[];
    if (isEquipped) {
      nextEquipped = currentEquipped.filter((s) => s !== skillName);
    } else {
      if (currentEquipped.length >= MAX_EQUIPPED_SKILLS) return;
      nextEquipped = [...currentEquipped, skillName];
    }

    const updated: UnitRecord = {
      ...draft,
      equippedSkills: nextEquipped,
    };
    setDraft(updated);
    onSave(updated);
  };

  const handleRemoveAcquiredSkill = (skillName: string) => {
    const updated: UnitRecord = {
      ...draft,
      acquiredSkills: (draft.acquiredSkills ?? []).filter(
        (s) => s !== skillName,
      ),
      equippedSkills: (draft.equippedSkills ?? []).filter(
        (s) => s !== skillName,
      ),
    };
    setDraft(updated);
    onSave(updated);
  };

  const handleAddMagic = (school: MagicSchool, rawName: string) => {
    const trimmed = rawName.trim();
    if (!trimmed) return;

    const currentList = draft.magics?.[school] ?? [];
    if (currentList.includes(trimmed)) return;

    const updated: UnitRecord = {
      ...draft,
      magics: {
        ...draft.magics,
        [school]: [...currentList, trimmed],
      },
    };
    setDraft(updated);
    onSave(updated);
  };

  const handleRemoveMagic = (school: MagicSchool, magicName: string) => {
    const currentList = draft.magics?.[school] ?? [];
    const updated: UnitRecord = {
      ...draft,
      magics: {
        ...draft.magics,
        [school]: currentList.filter((item) => item !== magicName),
      },
    };
    setDraft(updated);
    onSave(updated);
  };

  return (
    <Drawer
      anchor={isMobile ? 'bottom' : 'right'}
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: isMobile
            ? {
                borderTopLeftRadius: 16,
                borderTopRightRadius: 16,
                maxHeight: '88vh',
              }
            : undefined,
        },
      }}
    >
      <Box sx={{ width: isMobile ? '100%' : 420, p: isMobile ? 2 : 3 }}>
        {/* モバイル用ドラッグハンドル風インジケーター */}
        {isMobile && (
          <Box
            sx={{
              width: 40,
              height: 4,
              bgcolor: 'grey.300',
              borderRadius: 2,
              mx: 'auto',
              mb: 1.5,
            }}
          />
        )}
        {/* ヘッダー */}
        <Stack
          direction="row"
          sx={{ justifyContent: 'space-between', alignItems: 'center' }}
        >
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              {draft.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Lv.{draft.level} / {draft.className}
            </Typography>
          </Box>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Stack>

        <Divider sx={{ my: 2 }} />

        {/* 基本情報 */}
        <Stack spacing={1.5} sx={{ mb: 3 }}>
          {/* 1段目: ユニット名（全幅） */}
          <Autocomplete<GroupedOption, false, false, true>
            freeSolo
            fullWidth
            size="small"
            options={UNIT_NAME_OPTIONS}
            groupBy={(option) =>
              typeof option === 'string' ? '自由入力' : option.group
            }
            getOptionLabel={(option) =>
              typeof option === 'string' ? option : option.label
            }
            value={
              UNIT_NAME_OPTIONS.find((opt) => opt.label === draft.name) ??
              draft.name
            }
            onChange={(_, newValue) => {
              if (!newValue) {
                handleUnitNameChange('');
                return;
              }
              const nextName =
                typeof newValue === 'string' ? newValue : newValue.label;
              handleUnitNameChange(nextName);
            }}
            onInputChange={(_, newInputValue, reason) => {
              if (reason === 'input' || reason === 'clear') {
                handleUnitNameChange(newInputValue);
              }
            }}
            renderInput={(params) => (
              <TextField {...params} label="ユニット名" />
            )}
          />

          {/* 血印（Bloodmark）複数対応表示 */}
          {(() => {
            const bloodmarks = getUnitBloodmarks(draft.name);
            if (bloodmarks.length === 0) return null;

            return (
              <Paper
                variant="outlined"
                sx={{
                  p: 1.25,
                  bgcolor: 'action.hover',
                  borderColor: 'error.main',
                }}
              >
                <Stack
                  direction="row"
                  spacing={0.75}
                  sx={{ alignItems: 'center', mb: 0.75 }}
                >
                  <BloodtypeIcon fontSize="small" color="error" />
                  <Typography
                    variant="caption"
                    color="error.main"
                    sx={{ fontWeight: 'bold' }}
                  >
                    血印（{bloodmarks.length}個所持）
                  </Typography>
                </Stack>

                <Stack spacing={0.75}>
                  {bloodmarks.map((bm) => {
                    const isMajor = bm.name.includes('大血印');
                    return (
                      <Box
                        key={bm.name}
                        sx={{
                          pl: 1,
                          borderLeft: 2,
                          borderColor: isMajor ? 'error.main' : 'warning.main',
                        }}
                      >
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                          {bm.name}
                        </Typography>
                        {bm.description && (
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ display: 'block', mt: 0.25 }}
                          >
                            {bm.description}
                          </Typography>
                        )}
                      </Box>
                    );
                  })}
                </Stack>
              </Paper>
            );
          })()}

          {/* 2段目: 兵種 & 騎乗動物（スマホは1列ずつ縦並び、PCは横2列） */}
          <Grid container spacing={1.5}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Autocomplete<GroupedOption, false, false, true>
                freeSolo
                fullWidth
                size="small"
                options={CLASS_NAME_OPTIONS}
                groupBy={(option) =>
                  typeof option === 'string' ? '自由入力' : option.group
                }
                getOptionLabel={(option) =>
                  typeof option === 'string' ? option : option.label
                }
                value={
                  CLASS_NAME_OPTIONS.find(
                    (opt) => opt.label === draft.className,
                  ) ?? draft.className
                }
                inputValue={classInputValue}
                onChange={(_, newValue) => {
                  if (!newValue) {
                    setClassInputValue('');
                    handleFieldChange('className', '');
                    return;
                  }
                  const nextClass =
                    typeof newValue === 'string' ? newValue : newValue.label;
                  setClassInputValue(nextClass);
                  commitClassChange(nextClass);
                }}
                onInputChange={(_, newInputValue, reason) => {
                  if (reason === 'input' || reason === 'clear') {
                    setClassInputValue(newInputValue);
                  }
                }}
                renderInput={(params) => {
                  const existingOnBlur = params.slotProps?.htmlInput?.onBlur;
                  return (
                    <TextField
                      {...params}
                      label="兵種 (クラス)"
                      slotProps={{
                        ...params.slotProps,
                        htmlInput: {
                          ...params.slotProps?.htmlInput,
                          onBlur: (e: React.FocusEvent<HTMLInputElement>) => {
                            existingOnBlur?.(e);
                            commitClassChange(classInputValue);
                          },
                        },
                      }}
                    />
                  );
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              {(() => {
                const allowedCategories = getAllowedMountCategories(
                  draft.className,
                );
                const mountable = canClassMount(draft.className);
                const filteredMountOptions = allowedCategories
                  ? MOUNT_NAME_OPTIONS.filter((opt) =>
                      allowedCategories.includes(opt.group as MountCategory),
                    )
                  : MOUNT_NAME_OPTIONS;

                return (
                  <Autocomplete<GroupedOption, false, false, true>
                    freeSolo
                    fullWidth
                    size="small"
                    disabled={!mountable}
                    options={filteredMountOptions}
                    groupBy={(option) =>
                      typeof option === 'string'
                        ? '未配備・自由入力'
                        : option.group
                    }
                    getOptionLabel={(option) =>
                      typeof option === 'string' ? option : option.label
                    }
                    value={
                      filteredMountOptions.find(
                        (opt) => opt.label === (draft.mountedAnimal ?? ''),
                      ) ?? (mountable ? (draft.mountedAnimal ?? '') : '')
                    }
                    onChange={(_, newValue) => {
                      if (!newValue) {
                        handleMountChange('');
                        return;
                      }
                      const nextMount =
                        typeof newValue === 'string'
                          ? newValue
                          : newValue.label;
                      handleMountChange(nextMount);
                    }}
                    onInputChange={(_, newInputValue, reason) => {
                      if (reason === 'input' || reason === 'clear') {
                        handleMountChange(newInputValue);
                      }
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={
                          mountable
                            ? `騎乗動物（${allowedCategories ? allowedCategories.join('・') : '制限なし'}）`
                            : '騎乗動物（騎乗不可）'
                        }
                      />
                    )}
                  />
                );
              })()}
            </Grid>
          </Grid>

          <Stack
            direction="row"
            sx={{
              px: 1.5,
              py: 1,
              borderRadius: 1,
              border: 1,
              borderColor: 'divider',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
              現在レベル（加入時・直接指定）
            </Typography>
            <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
              <IconButton
                size="small"
                disabled={draft.level <= 1}
                onClick={() => commitLevel(draft.level - 1)}
              >
                <RemoveIcon fontSize="small" />
              </IconButton>
              <TextField
                type="number"
                size="small"
                value={levelInput}
                onChange={(e) => handleLevelInputChange(e.target.value)}
                onBlur={handleLevelBlur}
                slotProps={{
                  htmlInput: {
                    min: 1,
                    style: {
                      textAlign: 'center',
                      fontVariantNumeric: 'tabular-nums',
                    },
                  },
                }}
                sx={{ width: 76 }}
              />
              <IconButton
                size="small"
                onClick={() => commitLevel(draft.level + 1)}
              >
                <AddIcon fontSize="small" />
              </IconButton>
            </Stack>
          </Stack>
        </Stack>

        {/* レベルアップ記録パネル */}
        <Paper variant="outlined" sx={{ p: 2, mb: 3, bgcolor: 'action.hover' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
            <TrendingUpIcon color="primary" fontSize="small" />
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
              レベルアップ記録 (Lv.{draft.level} → {draft.level + 1})
            </Typography>
          </Box>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ mb: 1.5, display: 'block' }}
          >
            上昇したステータスをタップして確定
          </Typography>

          <Grid container spacing={1} sx={{ mb: 2 }}>
            {DRAWER_STAT_LABELS.map(({ key, label }) => {
              const selected = Boolean(pendingGains[key]);
              const isHp = key === 'hp';
              return (
                <Grid size={{ xs: isHp ? 12 : 6 }} key={key}>
                  <Button
                    fullWidth
                    size="small"
                    variant={selected ? 'contained' : 'outlined'}
                    onClick={() => toggleGain(key)}
                    sx={{ py: 0.5, fontSize: '0.75rem' }}
                  >
                    {label} {selected ? '+1' : ''}
                  </Button>
                </Grid>
              );
            })}
          </Grid>

          <Button
            fullWidth
            variant="contained"
            color="primary"
            onClick={applyLevelUp}
          >
            Lv.{draft.level + 1} へレベルアップ確定
          </Button>

          {draft.levelUpLogs.length > 0 && (
            <Button
              fullWidth
              size="small"
              variant="text"
              color="warning"
              startIcon={<UndoIcon fontSize="small" />}
              onClick={handleUndoLastLevelUp}
              sx={{ mt: 1 }}
            >
              直前のLvアップを取り消す (Lv.{draft.levelUpLogs[0].toLevel} →{' '}
              {draft.levelUpLogs[0].fromLevel})
            </Button>
          )}
        </Paper>

        {/* ステータス微調整＆技能レベル */}
        <Accordion
          defaultExpanded={false}
          disableGutters
          variant="outlined"
          sx={{ mb: 1.5 }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
              ステータス微調整・技能レベル
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            {/* 現在ステータス直接調整 */}
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontWeight: 'bold', display: 'block', mb: 1 }}
            >
              現在ステータス微調整（ドーピング・クラスチェンジ時）
            </Typography>
            <Grid container spacing={1} sx={{ mb: 2.5 }}>
              {DRAWER_STAT_LABELS.map(({ key, label }) => {
                const isHp = key === 'hp';
                return (
                  <Grid size={{ xs: isHp ? 12 : 6 }} key={key}>
                    <Stack
                      direction="row"
                      sx={{
                        px: 1,
                        py: 0.5,
                        borderRadius: 1,
                        border: 1,
                        borderColor: 'divider',
                        bgcolor: 'background.default',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 'bold', minWidth: 34 }}
                      >
                        {label}
                      </Typography>
                      <Stack
                        direction="row"
                        spacing={0.25}
                        sx={{ alignItems: 'center' }}
                      >
                        <IconButton
                          size="small"
                          onClick={() => handleDirectStatChange(key, -1)}
                          sx={{ p: 0.25 }}
                        >
                          <RemoveIcon fontSize="inherit" />
                        </IconButton>
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 'bold',
                            minWidth: 24,
                            textAlign: 'center',
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          {draft.stats[key]}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={() => handleDirectStatChange(key, 1)}
                          sx={{ p: 0.25 }}
                        >
                          <AddIcon fontSize="inherit" />
                        </IconButton>
                      </Stack>
                    </Stack>
                  </Grid>
                );
              })}
            </Grid>

            {/* 技能ランク入力 */}
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontWeight: 'bold', display: 'block', mb: 1 }}
            >
              技能レベル（現兵種：{draft.className || '未設定'}）
            </Typography>
            {(() => {
              const usableWeapons = getClassUsableWeapons(draft.className);
              const hasWeaponInfo = Array.isArray(usableWeapons);
              const usableSet = new Set<WeaponType>(usableWeapons ?? []);

              return (
                <Grid container spacing={1}>
                  {WEAPON_TYPES.map(({ key, label }) => {
                    const currentRank = draft.skills?.[key] ?? '-';
                    const isActive = currentRank !== '-';
                    const isUsableInClass = hasWeaponInfo
                      ? usableSet.has(key)
                      : isActive;

                    return (
                      <Grid size={{ xs: 6 }} key={key}>
                        <Paper
                          variant="outlined"
                          sx={{
                            p: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            borderColor: isUsableInClass
                              ? 'primary.main'
                              : 'divider',
                            bgcolor: isUsableInClass
                              ? 'primary.50'
                              : isActive
                                ? 'background.paper'
                                : 'action.disabledBackground',
                            opacity:
                              hasWeaponInfo && !isUsableInClass && !isActive
                                ? 0.7
                                : 1,
                          }}
                        >
                          <Stack
                            direction="row"
                            spacing={0.5}
                            sx={{ alignItems: 'center' }}
                          >
                            <Typography
                              variant="body2"
                              sx={{
                                fontWeight:
                                  isUsableInClass || isActive
                                    ? 'bold'
                                    : 'normal',
                                color: isUsableInClass
                                  ? 'primary.main'
                                  : 'text.primary',
                              }}
                            >
                              {label}
                            </Typography>
                            {hasWeaponInfo && usableSet.has(key) && (
                              <Chip
                                label="可"
                                size="small"
                                color="primary"
                                sx={{
                                  height: 18,
                                  fontSize: '0.65rem',
                                  fontWeight: 'bold',
                                  '& .MuiChip-label': { px: 0.6 },
                                }}
                              />
                            )}
                          </Stack>

                          <Stack
                            direction="row"
                            spacing={0.5}
                            sx={{ alignItems: 'center' }}
                          >
                            <TextField
                              select
                              size="small"
                              value={currentRank}
                              onChange={(e) =>
                                handleSkillChange(
                                  key,
                                  e.target.value as SkillRank,
                                )
                              }
                              slotProps={{ select: { native: true } }}
                              sx={{ width: 64 }}
                            >
                              {SKILL_RANKS.map((r) => (
                                <option key={r} value={r}>
                                  {r}
                                </option>
                              ))}
                            </TextField>

                            <IconButton
                              size="small"
                              color="primary"
                              disabled={currentRank === 'S'}
                              onClick={() => handleSkillStepUp(key)}
                              title="ランクを1つ上げる"
                            >
                              <KeyboardArrowUpIcon fontSize="small" />
                            </IconButton>
                          </Stack>
                        </Paper>
                      </Grid>
                    );
                  })}
                </Grid>
              );
            })()}
          </AccordionDetails>
        </Accordion>

        {/* 成長率（ユニット ＋ 兵種 ＝ 現在） */}
        <Accordion
          defaultExpanded={false}
          disableGutters
          variant="outlined"
          sx={{ mb: 1.5 }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                成長率（ユニット ＋ 兵種）
              </Typography>
              <Chip
                label={`${draft.className || '兵種未設定'}（${getClassGroup(draft.className)}）`}
                size="small"
                variant="outlined"
                sx={{ height: 20, fontSize: '0.7rem' }}
              />
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            {(() => {
              const unitGrowth = normalizeGrowthRates(
                draft.growthRates,
                draft.name,
              );
              const classGrowth = getClassGrowthRates(draft.className);
              const mountGrowth = getEffectiveMountGrowthRates(
                draft.className,
                draft.mountedAnimal,
              );
              const totalGrowth = getEffectiveGrowthRates(
                draft.growthRates,
                draft.className,
                draft.name,
                draft.mountedAnimal,
              );

              return (
                <Stack spacing={1}>
                  <Typography variant="caption" color="text.secondary">
                    個人 ＋ 兵種（{draft.className || '未設定'}）＋ 動物（
                    {draft.mountedAnimal || '未配備'}）＝ 現在の成長率
                  </Typography>

                  {DRAWER_STAT_LABELS.map(({ key, label }) => (
                    <Paper
                      key={key}
                      variant="outlined"
                      sx={{
                        px: 1.25,
                        py: 0.75,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 1,
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 'bold', minWidth: 36 }}
                      >
                        {label}
                      </Typography>

                      <Stack
                        direction="row"
                        spacing={0.5}
                        sx={{
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          justifyContent: 'flex-end',
                        }}
                      >
                        <TextField
                          type="number"
                          size="small"
                          label="個人"
                          value={unitGrowth[key]}
                          onChange={(e) =>
                            handleUnitGrowthChange(key, Number(e.target.value))
                          }
                          slotProps={{
                            htmlInput: {
                              min: 0,
                              max: 999,
                              step: 5,
                              style: {
                                textAlign: 'right',
                                fontVariantNumeric: 'tabular-nums',
                              },
                            },
                          }}
                          sx={{ width: 68 }}
                        />

                        <Typography variant="caption" color="text.secondary">
                          +{classGrowth[key]}%
                        </Typography>

                        <Typography variant="caption" color="secondary.main">
                          +{mountGrowth[key]}%
                        </Typography>

                        <Typography variant="caption" color="text.secondary">
                          =
                        </Typography>

                        <Chip
                          label={`${totalGrowth[key]}%`}
                          size="small"
                          color="primary"
                          sx={{
                            minWidth: 50,
                            fontWeight: 'bold',
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        />
                      </Stack>
                    </Paper>
                  ))}
                </Stack>
              );
            })()}
          </AccordionDetails>
        </Accordion>

        {/* 戦闘スキル（個人スキル・取得済み・装備切り替え） */}
        <Accordion
          defaultExpanded={false}
          disableGutters
          variant="outlined"
          sx={{ mb: 1.5 }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                戦闘スキル
              </Typography>
              <Chip
                label={`装備 ${(draft.equippedSkills ?? []).length} / ${MAX_EQUIPPED_SKILLS}`}
                size="small"
                color="primary"
                variant="outlined"
                sx={{ height: 20, fontSize: '0.7rem', fontWeight: 'bold' }}
              />
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            {(() => {
              const unitMaster = findUnitMaster(draft.name);
              const skillOptions = buildAvailableSkillOptions(
                draft.name,
                draft.className,
              );
              const acquired = draft.acquiredSkills ?? [];
              const equipped = draft.equippedSkills ?? [];

              return (
                <Stack spacing={2}>
                  {/* 個人スキル */}
                  <Paper
                    variant="outlined"
                    sx={{
                      p: 1.25,
                      bgcolor: 'action.hover',
                      borderColor: 'secondary.main',
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={0.75}
                      sx={{ alignItems: 'center', mb: 0.25 }}
                    >
                      <AutoAwesomeIcon fontSize="small" color="secondary" />
                      <Typography
                        variant="caption"
                        color="secondary.main"
                        sx={{ fontWeight: 'bold' }}
                      >
                        個人スキル
                      </Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                      {unitMaster?.personalSkill?.name ??
                        '未登録（マスタ未設定）'}
                    </Typography>
                    {unitMaster?.personalSkill?.description && (
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: 'block', mt: 0.25 }}
                      >
                        {unitMaster.personalSkill.description}
                      </Typography>
                    )}
                  </Paper>

                  {/* 取得済みスキルの追加 */}
                  <Box>
                    <Autocomplete<SkillOption, false, false, true>
                      freeSolo
                      size="small"
                      options={skillOptions}
                      groupBy={(option) =>
                        typeof option === 'string' ? '自由入力' : option.group
                      }
                      getOptionLabel={(option) =>
                        typeof option === 'string' ? option : option.label
                      }
                      value={null}
                      inputValue={skillInputValue}
                      onInputChange={(_, newInputValue) => {
                        setSkillInputValue(newInputValue);
                      }}
                      onChange={(_, newValue) => {
                        if (!newValue) return;
                        const skillName =
                          typeof newValue === 'string'
                            ? newValue
                            : newValue.label;
                        handleAddAcquiredSkill(skillName);
                        setSkillInputValue('');
                      }}
                      renderOption={(props, option) => {
                        const { key, ...rest } = props;
                        const alreadyHas = acquired.includes(option.label);
                        return (
                          <li key={key} {...rest}>
                            <Stack
                              direction="row"
                              sx={{
                                width: '100%',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                              }}
                            >
                              <Typography
                                variant="body2"
                                sx={{
                                  color: alreadyHas
                                    ? 'text.disabled'
                                    : 'text.primary',
                                }}
                              >
                                {option.label}
                              </Typography>
                              <Stack direction="row" spacing={0.5}>
                                {option.condition && (
                                  <Chip
                                    label={option.condition}
                                    size="small"
                                    variant="outlined"
                                    sx={{ height: 18, fontSize: '0.65rem' }}
                                  />
                                )}
                                {alreadyHas && (
                                  <Chip
                                    label="取得済"
                                    size="small"
                                    sx={{ height: 18, fontSize: '0.65rem' }}
                                  />
                                )}
                              </Stack>
                            </Stack>
                          </li>
                        );
                      }}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="取得済みスキルを追加（選択または自由入力）"
                          placeholder="ユニット固有・兵種マスター・技能スキル..."
                          onKeyDown={(e) => {
                            if (
                              e.key === 'Enter' &&
                              skillInputValue.trim() !== ''
                            ) {
                              e.preventDefault();
                              handleAddAcquiredSkill(skillInputValue);
                              setSkillInputValue('');
                            }
                          }}
                        />
                      )}
                    />
                  </Box>

                  {/* 装備中（アクティブ）スキル一覧 */}
                  <Box>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ fontWeight: 'bold', display: 'block', mb: 0.75 }}
                    >
                      装備中スキル（タップで解除 / 最大{MAX_EQUIPPED_SKILLS}枠）
                    </Typography>
                    {equipped.length === 0 ? (
                      <Typography variant="caption" color="text.secondary">
                        装備中のスキルはありません
                      </Typography>
                    ) : (
                      <Stack
                        direction="row"
                        spacing={0.75}
                        sx={{ flexWrap: 'wrap' }}
                        useFlexGap
                      >
                        {equipped.map((skillName) => (
                          <Chip
                            key={skillName}
                            icon={<CheckCircleIcon />}
                            label={skillName}
                            color="primary"
                            size="small"
                            onClick={() => handleToggleEquipSkill(skillName)}
                            sx={{ fontWeight: 'bold' }}
                          />
                        ))}
                      </Stack>
                    )}
                  </Box>

                  {/* 取得済みスキルストック一覧（装備切り替え・削除） */}
                  <Box>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ fontWeight: 'bold', display: 'block', mb: 0.75 }}
                    >
                      取得済みスキル一覧（タップで装備切替）
                    </Typography>
                    {acquired.length === 0 ? (
                      <Typography variant="caption" color="text.secondary">
                        上の入力欄から取得したスキルを追加してください
                      </Typography>
                    ) : (
                      <Stack spacing={0.75}>
                        {acquired.map((skillName) => {
                          const isEquipped = equipped.includes(skillName);
                          const equipFull =
                            !isEquipped &&
                            equipped.length >= MAX_EQUIPPED_SKILLS;

                          return (
                            <Paper
                              key={skillName}
                              variant="outlined"
                              sx={{
                                px: 1.25,
                                py: 0.5,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                borderColor: isEquipped
                                  ? 'primary.main'
                                  : 'divider',
                                bgcolor: isEquipped
                                  ? 'primary.50'
                                  : 'background.paper',
                              }}
                            >
                              <Stack
                                direction="row"
                                spacing={1}
                                onClick={() => {
                                  if (!equipFull) {
                                    handleToggleEquipSkill(skillName);
                                  }
                                }}
                                sx={{
                                  alignItems: 'center',
                                  flex: 1,
                                  cursor: equipFull ? 'not-allowed' : 'pointer',
                                  opacity: equipFull ? 0.6 : 1,
                                }}
                              >
                                {isEquipped ? (
                                  <CheckCircleIcon
                                    fontSize="small"
                                    color="primary"
                                  />
                                ) : (
                                  <RadioButtonUncheckedIcon
                                    fontSize="small"
                                    color="action"
                                  />
                                )}
                                <Typography
                                  variant="body2"
                                  sx={{
                                    fontWeight: isEquipped ? 'bold' : 'normal',
                                  }}
                                >
                                  {skillName}
                                </Typography>
                                {isEquipped && (
                                  <Chip
                                    label="装備中"
                                    size="small"
                                    color="primary"
                                    sx={{ height: 18, fontSize: '0.65rem' }}
                                  />
                                )}
                              </Stack>

                              <IconButton
                                size="small"
                                aria-label={`${skillName}を取得済みから削除`}
                                onClick={() =>
                                  handleRemoveAcquiredSkill(skillName)
                                }
                                sx={{ p: 0.25 }}
                              >
                                <DeleteOutlineIcon fontSize="small" />
                              </IconButton>
                            </Paper>
                          );
                        })}
                      </Stack>
                    )}
                  </Box>
                </Stack>
              );
            })()}
          </AccordionDetails>
        </Accordion>

        {/* 魔法（黒魔法・白魔法） */}
        <Accordion
          defaultExpanded={false}
          disableGutters
          variant="outlined"
          sx={{ mb: 1.5 }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <AutoFixHighIcon fontSize="small" color="secondary" />
              <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                魔法（黒・白）
              </Typography>
              <Chip
                label={`黒 ${(draft.magics?.black_magic ?? []).length} / 白 ${(draft.magics?.white_magic ?? []).length}`}
                size="small"
                variant="outlined"
                sx={{ height: 20, fontSize: '0.7rem' }}
              />
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <Stack spacing={2.5}>
              {/* 黒魔法 */}
              <Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ fontWeight: 'bold', display: 'block', mb: 0.75 }}
                >
                  黒魔法
                </Typography>
                <Autocomplete<GroupedOption, false, false, true>
                  freeSolo
                  fullWidth
                  size="small"
                  options={getMagicOptionsBySchool('black_magic')}
                  groupBy={(option) =>
                    typeof option === 'string' ? '自由入力' : option.group
                  }
                  getOptionLabel={(option) =>
                    typeof option === 'string' ? option : option.label
                  }
                  value={null}
                  inputValue={blackMagicInput}
                  onInputChange={(_, newInputValue) => {
                    setBlackMagicInput(newInputValue);
                  }}
                  onChange={(_, newValue) => {
                    if (!newValue) return;
                    const name =
                      typeof newValue === 'string' ? newValue : newValue.label;
                    handleAddMagic('black_magic', name);
                    setBlackMagicInput('');
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="黒魔法を追加"
                      placeholder="選択または入力して追加"
                      onKeyDown={(e) => {
                        if (
                          e.key === 'Enter' &&
                          blackMagicInput.trim() !== ''
                        ) {
                          e.preventDefault();
                          handleAddMagic('black_magic', blackMagicInput);
                          setBlackMagicInput('');
                        }
                      }}
                    />
                  )}
                />
                <Stack
                  direction="row"
                  spacing={0.75}
                  sx={{ flexWrap: 'wrap', mt: 1 }}
                  useFlexGap
                >
                  {(draft.magics?.black_magic ?? []).length === 0 ? (
                    <Typography variant="caption" color="text.secondary">
                      登録なし
                    </Typography>
                  ) : (
                    (draft.magics?.black_magic ?? []).map((magicName) => (
                      <Chip
                        key={magicName}
                        label={magicName}
                        size="small"
                        color="secondary"
                        variant="outlined"
                        onDelete={() =>
                          handleRemoveMagic('black_magic', magicName)
                        }
                      />
                    ))
                  )}
                </Stack>
              </Box>

              <Divider />

              {/* 白魔法 */}
              <Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ fontWeight: 'bold', display: 'block', mb: 0.75 }}
                >
                  白魔法
                </Typography>
                <Autocomplete<GroupedOption, false, false, true>
                  freeSolo
                  fullWidth
                  size="small"
                  options={getMagicOptionsBySchool('white_magic')}
                  groupBy={(option) =>
                    typeof option === 'string' ? '自由入力' : option.group
                  }
                  getOptionLabel={(option) =>
                    typeof option === 'string' ? option : option.label
                  }
                  value={null}
                  inputValue={whiteMagicInput}
                  onInputChange={(_, newInputValue) => {
                    setWhiteMagicInput(newInputValue);
                  }}
                  onChange={(_, newValue) => {
                    if (!newValue) return;
                    const name =
                      typeof newValue === 'string' ? newValue : newValue.label;
                    handleAddMagic('white_magic', name);
                    setWhiteMagicInput('');
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="白魔法を追加"
                      placeholder="選択または入力して追加"
                      onKeyDown={(e) => {
                        if (
                          e.key === 'Enter' &&
                          whiteMagicInput.trim() !== ''
                        ) {
                          e.preventDefault();
                          handleAddMagic('white_magic', whiteMagicInput);
                          setWhiteMagicInput('');
                        }
                      }}
                    />
                  )}
                />
                <Stack
                  direction="row"
                  spacing={0.75}
                  sx={{ flexWrap: 'wrap', mt: 1 }}
                  useFlexGap
                >
                  {(draft.magics?.white_magic ?? []).length === 0 ? (
                    <Typography variant="caption" color="text.secondary">
                      登録なし
                    </Typography>
                  ) : (
                    (draft.magics?.white_magic ?? []).map((magicName) => (
                      <Chip
                        key={magicName}
                        label={magicName}
                        size="small"
                        color="info"
                        variant="outlined"
                        onDelete={() =>
                          handleRemoveMagic('white_magic', magicName)
                        }
                      />
                    ))
                  )}
                </Stack>
              </Box>
            </Stack>
          </AccordionDetails>
        </Accordion>

        {/* 育成メモ */}
        <Accordion
          defaultExpanded={false}
          disableGutters
          variant="outlined"
          sx={{ mb: 1.5 }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                育成方針・スキルメモ
              </Typography>
              {draft.memo.trim() && (
                <Chip
                  label="記入済み"
                  size="small"
                  color="info"
                  variant="outlined"
                  sx={{ height: 20, fontSize: '0.7rem' }}
                />
              )}
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <TextField
              label="育成方針・スキルメモ"
              multiline
              rows={3}
              fullWidth
              value={draft.memo}
              onChange={(e) => handleFieldChange('memo', e.target.value)}
            />
          </AccordionDetails>
        </Accordion>

        {/* 育成履歴（レベルアップ＆兵種変更） */}
        {(draft.levelUpLogs.length > 0 ||
          (draft.classChangeLogs ?? []).length > 0) && (
          <Accordion
            defaultExpanded={false}
            disableGutters
            variant="outlined"
            sx={{ mb: 2 }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: 'center', flexWrap: 'wrap' }}
                useFlexGap
              >
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                  育成履歴
                </Typography>
                <Chip
                  label={`Lv ${draft.levelUpLogs.length}件`}
                  size="small"
                  variant="outlined"
                  sx={{ height: 20, fontSize: '0.7rem' }}
                />
                {(draft.classChangeLogs ?? []).length > 0 && (
                  <Chip
                    label={`兵種 ${draft.classChangeLogs?.length}件`}
                    size="small"
                    color="secondary"
                    variant="outlined"
                    sx={{ height: 20, fontSize: '0.7rem' }}
                  />
                )}
              </Stack>
            </AccordionSummary>
            <AccordionDetails>
              {/* レベルアップ履歴 */}
              {draft.levelUpLogs.length > 0 && (
                <Box
                  sx={{
                    mb: (draft.classChangeLogs ?? []).length > 0 ? 2.5 : 0,
                  }}
                >
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 'bold', mb: 1 }}
                  >
                    レベルアップ履歴
                  </Typography>
                  <Stack spacing={1}>
                    {draft.levelUpLogs.map((log) => {
                      const gainEntries = (
                        Object.entries(log.gains) as [StatKey, number][]
                      ).filter(([, val]) => val && val > 0);
                      const statLabelMap = Object.fromEntries(
                        DRAWER_STAT_LABELS.map(({ key, label }) => [
                          key,
                          label,
                        ]),
                      );

                      return (
                        <Paper key={log.id} variant="outlined" sx={{ p: 1.25 }}>
                          <Stack
                            direction="row"
                            spacing={1}
                            sx={{
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              flexWrap: 'wrap',
                              mb: 0.5,
                            }}
                            useFlexGap
                          >
                            <Stack
                              direction="row"
                              spacing={1}
                              sx={{ alignItems: 'center' }}
                            >
                              <Typography
                                variant="body2"
                                sx={{ fontWeight: 'bold' }}
                              >
                                Lv.{log.fromLevel} → Lv.{log.toLevel}
                              </Typography>
                              {log.chapter && (
                                <Chip
                                  label={log.chapter}
                                  size="small"
                                  variant="outlined"
                                  sx={{
                                    height: 20,
                                    fontSize: '0.7rem',
                                    fontWeight: 'bold',
                                  }}
                                />
                              )}
                            </Stack>
                            <Stack
                              direction="row"
                              spacing={0.5}
                              sx={{ alignItems: 'center' }}
                            >
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                {log.timestamp}
                              </Typography>
                              <IconButton
                                size="small"
                                color="default"
                                aria-label="このレベルアップ履歴を削除"
                                onClick={() => handleDeleteLevelUpLog(log.id)}
                                sx={{ p: 0.25 }}
                              >
                                <DeleteOutlineIcon fontSize="small" />
                              </IconButton>
                            </Stack>
                          </Stack>

                          <Typography variant="caption" color="text.secondary">
                            {gainEntries.length > 0
                              ? gainEntries
                                  .map(
                                    ([key, val]) =>
                                      `${statLabelMap[key] ?? key}+${val}`,
                                  )
                                  .join(' / ')
                              : '上昇なし（0ピン）'}
                          </Typography>
                        </Paper>
                      );
                    })}
                  </Stack>
                </Box>
              )}

              {/* 兵種変更履歴 */}
              {(draft.classChangeLogs ?? []).length > 0 && (
                <Box>
                  <Stack
                    direction="row"
                    spacing={0.75}
                    sx={{
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      mb: 1,
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={0.75}
                      sx={{ alignItems: 'center' }}
                    >
                      <SwapHorizIcon fontSize="small" color="secondary" />
                      <Typography
                        variant="subtitle2"
                        sx={{ fontWeight: 'bold' }}
                      >
                        兵種変更履歴
                      </Typography>
                    </Stack>
                    <Button
                      size="small"
                      variant="text"
                      color="warning"
                      startIcon={<UndoIcon fontSize="small" />}
                      onClick={handleUndoLastClassChange}
                      sx={{ py: 0, minHeight: 24, fontSize: '0.75rem' }}
                    >
                      直前を取り消す
                    </Button>
                  </Stack>
                  <Stack spacing={1}>
                    {(draft.classChangeLogs ?? []).map((log) => (
                      <Paper key={log.id} variant="outlined" sx={{ p: 1.25 }}>
                        <Stack
                          direction="row"
                          spacing={1}
                          sx={{
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            mb: 0.5,
                          }}
                          useFlexGap
                        >
                          <Stack
                            direction="row"
                            spacing={1}
                            sx={{ alignItems: 'center' }}
                          >
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 'bold' }}
                            >
                              {log.fromClass} → {log.toClass}
                            </Typography>
                            {log.chapter && (
                              <Chip
                                label={log.chapter}
                                size="small"
                                variant="outlined"
                                sx={{
                                  height: 20,
                                  fontSize: '0.7rem',
                                  fontWeight: 'bold',
                                }}
                              />
                            )}
                          </Stack>
                          <Stack
                            direction="row"
                            spacing={0.5}
                            sx={{ alignItems: 'center' }}
                          >
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Lv.{log.level}
                            </Typography>
                            <IconButton
                              size="small"
                              color="default"
                              aria-label="この兵種変更履歴を削除"
                              onClick={() => handleDeleteClassChangeLog(log.id)}
                              sx={{ p: 0.25 }}
                            >
                              <DeleteOutlineIcon fontSize="small" />
                            </IconButton>
                          </Stack>
                        </Stack>
                        <Typography variant="caption" color="text.secondary">
                          {log.timestamp}
                        </Typography>
                      </Paper>
                    ))}
                  </Stack>
                </Box>
              )}
            </AccordionDetails>
          </Accordion>
        )}

        {onDelete && (
          <>
            <Divider sx={{ my: 2 }} />
            <Button
              fullWidth
              variant="outlined"
              color="error"
              onClick={() => onDelete(draft)}
            >
              このユニットを削除
            </Button>
          </>
        )}
      </Box>
    </Drawer>
  );
};
