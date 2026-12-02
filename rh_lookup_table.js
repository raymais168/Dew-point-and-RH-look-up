// =========================================================
// BUREAU OF METEOROLOGY EC 106 (SIDE 1 & SIDE 2)
// CONVERSION CHART: DEWPOINT TO RELATIVE HUMIDITY (%)
// Keyed by:
//   - Row: Rounded Dew Point (-14 °C to 30 °C, 1 °C steps)
//   - Column: Rounded Dry Bulb (-9 °C to 55 °C, 1 °C steps)
// =========================================================

const RH_DEWPOINTS = [30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, -1, -2, -3, -4, -5, -6, -7, -8, -9, -10, -11, -12, -13, -14];

const RH_DRY_BULBS = [-9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55];

const RH_MATRIX = [
  /* DP  30°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  89,  84,  80,  75,  71,  68,  64,  61,  58,  55,  52,  49,  47,  44,  42,  40,  38,  36,  34,  33,  31,  30,  28,  27],
  /* DP  29°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  89,  84,  80,  75,  71,  67,  64,  60,  57,  54,  51,  49,  46,  44,  42,  40,  38,  36,  34,  32,  31,  29,  28,  27,  25],
  /* DP  28°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  89,  84,  79,  75,  71,  67,  64,  60,  57,  54,  51,  49,  46,  44,  42,  39,  37,  36,  34,  32,  31,  29,  28,  26,  25,  24],
  /* DP  27°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  89,  84,  79,  75,  71,  67,  63,  60,  57,  54,  51,  48,  46,  43,  41,  39,  37,  35,  34,  32,  30,  29,  27,  26,  25,  24,  23],
  /* DP  26°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  89,  84,  79,  75,  71,  67,  63,  60,  57,  54,  51,  48,  46,  43,  41,  39,  37,  35,  33,  32,  30,  29,  27,  26,  25,  24,  22,  21],
  /* DP  25°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  89,  84,  79,  75,  70,  67,  63,  60,  56,  53,  50,  48,  45,  43,  41,  39,  37,  35,  33,  31,  30,  28,  27,  26,  24,  23,  22,  21,  20],
  /* DP  24°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  89,  84,  79,  74,  70,  66,  63,  59,  56,  53,  50,  48,  45,  43,  40,  38,  36,  35,  33,  31,  30,  28,  27,  25,  24,  23,  22,  21,  20,  19],
  /* DP  23°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  89,  84,  79,  74,  70,  66,  63,  59,  56,  53,  50,  47,  45,  42,  40,  38,  36,  34,  32,  31,  29,  28,  26,  25,  24,  23,  22,  21,  20,  19,  18],
  /* DP  22°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  89,  83,  79,  74,  70,  66,  62,  59,  56,  53,  50,  47,  44,  42,  40,  38,  36,  34,  32,  31,  29,  28,  26,  25,  24,  23,  21,  20,  19,  18,  18,  17],
  /* DP  21°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  89,  83,  78,  74,  70,  66,  62,  59,  55,  52,  49,  47,  44,  42,  40,  38,  36,  34,  32,  30,  29,  27,  26,  25,  23,  22,  21,  20,  19,  18,  17,  17,  16],
  /* DP  20°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  88,  83,  78,  74,  70,  66,  62,  58,  55,  52,  49,  46,  44,  42,  39,  37,  35,  33,  32,  30,  28,  27,  26,  24,  23,  22,  21,  20,  19,  18,  17,  16,  16,  15],
  /* DP  19°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  88,  83,  78,  74,  69,  65,  62,  58,  55,  52,  49,  46,  44,  41,  39,  37,  35,  33,  31,  30,  28,  27,  25,  24,  23,  22,  21,  20,  19,  18,  17,  16,  15,  15,  14],
  /* DP  18°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  88,  83,  78,  73,  69,  65,  61,  58,  55,  52,  49,  46,  43,  41,  39,  37,  35,  33,  31,  29,  28,  27,  25,  24,  23,  22,  20,  19,  18,  18,  17,  16,  15,  14,  14,  13],
  /* DP  17°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  88,  83,  78,  73,  69,  65,  61,  58,  54,  51,  48,  46,  43,  41,  38,  36,  34,  33,  31,  29,  28,  26,  25,  24,  22,  21,  20,  19,  18,  17,  16,  16,  15,  14,  14,  13,  12],
  /* DP  16°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  88,  83,  78,  73,  69,  65,  61,  57,  54,  51,  48,  45,  43,  40,  38,  36,  34,  32,  31,  29,  27,  26,  25,  23,  22,  21,  20,  19,  18,  17,  16,  15,  15,  14,  13,  13,  12,  12],
  /* DP  15°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  88,  83,  78,  73,  69,  64,  61,  57,  54,  51,  48,  45,  43,  40,  38,  36,  34,  32,  30,  29,  27,  26,  24,  23,  22,  21,  20,  19,  18,  17,  16,  15,  15,  14,  13,  13,  12,  11,  11],
  /* DP  14°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  88,  82,  77,  73,  68,  64,  60,  57,  54,  50,  48,  45,  42,  40,  38,  36,  34,  32,  30,  28,  27,  25,  24,  23,  22,  21,  19,  18,  18,  17,  16,  15,  14,  14,  13,  12,  12,  11,  11,  10],
  /* DP  13°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  88,  82,  77,  73,  68,  64,  60,  57,  53,  50,  47,  45,  42,  40,  37,  35,  33,  31,  30,  28,  27,  25,  24,  23,  21,  20,  19,  18,  17,  16,  16,  15,  14,  13,  13,  12,  12,  11,  10,  10,  10],
  /* DP  12°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  88,  82,  77,  72,  68,  64,  60,  56,  53,  50,  47,  44,  42,  39,  37,  35,  33,  31,  29,  28,  26,  25,  24,  22,  21,  20,  19,  18,  17,  16,  15,  15,  14,  13,  13,  12,  11,  11,  10,  10,   9,   9],
  /* DP  11°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  88,  82,  77,  72,  68,  64,  60,  56,  53,  50,  47,  44,  41,  39,  37,  35,  33,  31,  29,  28,  26,  25,  23,  22,  21,  20,  19,  18,  17,  16,  15,  14,  14,  13,  12,  12,  11,  11,  10,  10,   9,   9,   8],
  /* DP  10°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  94,  88,  82,  77,  72,  68,  63,  59,  56,  53,  49,  46,  44,  41,  39,  37,  34,  32,  31,  29,  27,  26,  24,  23,  22,  21,  20,  19,  18,  17,  16,  15,  14,  13,  13,  12,  12,  11,  10,  10,   9,   9,   9,   8,   8],
  /* DP   9°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  93,  87,  82,  77,  72,  67,  63,  59,  56,  52,  49,  46,  43,  41,  38,  36,  34,  32,  30,  29,  27,  26,  24,  23,  22,  20,  19,  18,  17,  16,  16,  15,  14,  13,  13,  12,  11,  11,  10,  10,   9,   9,   8,   8,   8,   7],
  /* DP   8°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  93,  87,  82,  76,  72,  67,  63,  59,  55,  52,  49,  46,  43,  41,  38,  36,  34,  32,  30,  28,  27,  25,  24,  23,  21,  20,  19,  18,  17,  16,  15,  15,  14,  13,  12,  12,  11,  11,  10,  10,   9,   9,   8,   8,   7,   7,   7],
  /* DP   7°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  93,  87,  82,  76,  71,  67,  63,  59,  55,  52,  49,  46,  43,  40,  38,  36,  34,  32,  30,  28,  26,  25,  24,  22,  21,  20,  19,  18,  17,  16,  15,  14,  14,  13,  12,  12,  11,  10,  10,   9,   9,   9,   8,   8,   7,   7,   7,   6],
  /* DP   6°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  93,  87,  81,  76,  71,  67,  62,  59,  55,  51,  48,  45,  43,  40,  38,  35,  33,  31,  30,  28,  26,  25,  23,  22,  21,  20,  19,  18,  17,  16,  15,  14,  13,  13,  12,  11,  11,  10,  10,   9,   9,   8,   8,   8,   7,   7,   7,   6,   6],
  /* DP   5°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  93,  87,  81,  76,  71,  66,  62,  58,  55,  51,  48,  45,  42,  40,  37,  35,  33,  31,  29,  28,  26,  24,  23,  22,  21,  19,  18,  17,  16,  16,  15,  14,  13,  12,  12,  11,  11,  10,  10,   9,   9,   8,   8,   7,   7,   7,   6,   6,   6,   6],
  /* DP   4°C */ [null, null, null, null, null, null, null, null, null, null, null, null, null, 100,  93,  87,  81,  76,  71,  66,  62,  58,  54,  51,  48,  45,  42,  39,  37,  35,  33,  31,  29,  27,  26,  24,  23,  22,  20,  19,  18,  17,  16,  15,  14,  14,  13,  12,  12,  11,  10,  10,   9,   9,   8,   8,   8,   7,   7,   7,   6,   6,   6,   5,   5],
  /* DP   3°C */ [null, null, null, null, null, null, null, null, null, null, null, null, 100,  93,  87,  81,  76,  71,  66,  62,  58,  54,  51,  47,  44,  42,  39,  37,  34,  32,  30,  29,  27,  25,  24,  23,  21,  20,  19,  18,  17,  16,  15,  14,  13,  13,  12,  11,  11,  10,  10,   9,   9,   8,   8,   8,   7,   7,   6,   6,   6,   6,   5,   5,   5],
  /* DP   2°C */ [null, null, null, null, null, null, null, null, null, null, null, 100,  93,  87,  81,  75,  70,  66,  61,  57,  54,  50,  47,  44,  41,  39,  36,  34,  32,  30,  28,  27,  25,  24,  22,  21,  20,  19,  18,  17,  16,  15,  14,  13,  13,  12,  11,  11,  10,  10,   9,   9,   8,   8,   7,   7,   7,   6,   6,   6,   5,   5,   5,   5,   4],
  /* DP   1°C */ [null, null, null, null, null, null, null, null, null, null, 100,  93,  87,  81,  75,  70,  66,  61,  57,  54,  50,  47,  44,  41,  39,  36,  34,  32,  30,  28,  26,  25,  23,  22,  21,  20,  18,  17,  16,  15,  15,  14,  13,  12,  12,  11,  10,  10,   9,   9,   8,   8,   8,   7,   7,   7,   6,   6,   6,   5,   5,   5,   5,   4,   4],
  /* DP   0°C */ [null, null, null, null, null, null, null, null, null, 100,  93,  87,  81,  75,  70,  65,  61,  57,  53,  50,  47,  44,  41,  38,  36,  34,  32,  30,  28,  26,  25,  23,  22,  20,  19,  18,  17,  16,  15,  14,  14,  13,  12,  11,  11,  10,  10,   9,   9,   8,   8,   7,   7,   7,   6,   6,   6,   5,   5,   5,   5,   4,   4,   4,   4],
  /* DP  -1°C */ [null, null, null, null, null, null, null, null, 100,  93,  86,  80,  75,  70,  65,  61,  57,  53,  49,  46,  43,  41,  38,  36,  33,  31,  29,  28,  26,  24,  23,  21,  20,  19,  18,  17,  16,  15,  14,  13,  13,  12,  11,  11,  10,  10,   9,   9,   8,   8,   7,   7,   7,   6,   6,   6,   5,   5,   5,   5,   4,   4,   4,   4,   4],
  /* DP  -2°C */ [null, null, null, null, null, null, null, 100,  93,  86,  80,  75,  70,  65,  61,  56,  53,  49,  46,  43,  40,  38,  35,  33,  31,  29,  27,  26,  24,  23,  21,  20,  19,  18,  17,  16,  15,  14,  13,  12,  12,  11,  10,  10,   9,   9,   8,   8,   8,   7,   7,   6,   6,   6,   6,   5,   5,   5,   4,   4,   4,   4,   4,   4,   3],
  /* DP  -3°C */ [null, null, null, null, null, null, 100,  93,  86,  80,  75,  69,  65,  60,  56,  52,  49,  46,  43,  40,  37,  35,  33,  31,  29,  27,  25,  24,  22,  21,  20,  19,  17,  16,  15,  15,  14,  13,  12,  12,  11,  10,  10,   9,   9,   8,   8,   7,   7,   7,   6,   6,   6,   5,   5,   5,   5,   4,   4,   4,   4,   4,   3,   3,   3],
  /* DP  -4°C */ [null, null, null, null, null, 100,  93,  86,  80,  74,  69,  64,  60,  56,  52,  49,  45,  42,  40,  37,  35,  32,  30,  28,  27,  25,  23,  22,  21,  19,  18,  17,  16,  15,  14,  14,  13,  12,  11,  11,  10,  10,   9,   9,   8,   8,   7,   7,   6,   6,   6,   6,   5,   5,   5,   5,   4,   4,   4,   4,   4,   3,   3,   3,   3],
  /* DP  -5°C */ [null, null, null, null, 100,  93,  86,  80,  74,  69,  64,  60,  56,  52,  48,  45,  42,  39,  37,  34,  32,  30,  28,  26,  25,  23,  22,  20,  19,  18,  17,  16,  15,  14,  13,  13,  12,  11,  11,  10,   9,   9,   8,   8,   7,   7,   7,   6,   6,   6,   5,   5,   5,   5,   4,   4,   4,   4,   4,   3,   3,   3,   3,   3,   3],
  /* DP  -6°C */ [null, null, null, 100,  93,  86,  80,  74,  69,  64,  59,  55,  52,  48,  45,  42,  39,  36,  34,  32,  30,  28,  26,  24,  23,  21,  20,  19,  18,  17,  16,  15,  14,  13,  12,  12,  11,  10,  10,   9,   9,   8,   8,   7,   7,   7,   6,   6,   6,   5,   5,   5,   5,   4,   4,   4,   4,   3,   3,   3,   3,   3,   3,   3,   2],
  /* DP  -7°C */ [null, null, 100,  93,  86,  80,  74,  69,  64,  59,  55,  51,  48,  45,  41,  39,  36,  34,  32,  29,  28,  26,  24,  23,  21,  20,  19,  18,  16,  15,  15,  14,  13,  12,  11,  11,  10,  10,   9,   9,   8,   8,   7,   7,   6,   6,   6,   5,   5,   5,   5,   4,   4,   4,   4,   4,   3,   3,   3,   3,   3,   3,   3,   2,   2],
  /* DP  -8°C */ [null, 100,  93,  86,  79,  74,  68,  63,  59,  55,  51,  47,  44,  41,  38,  36,  33,  31,  29,  27,  26,  24,  22,  21,  20,  18,  17,  16,  15,  14,  13,  13,  12,  11,  11,  10,   9,   9,   8,   8,   7,   7,   7,   6,   6,   6,   5,   5,   5,   5,   4,   4,   4,   4,   3,   3,   3,   3,   3,   3,   3,   2,   2,   2,   2],
  /* DP  -9°C */ [100,  92,  86,  79,  73,  68,  63,  59,  55,  51,  47,  44,  41,  38,  36,  33,  31,  29,  27,  25,  24,  22,  21,  19,  18,  17,  16,  15,  14,  13,  12,  12,  11,  10,  10,   9,   9,   8,   8,   7,   7,   7,   6,   6,   6,   5,   5,   5,   4,   4,   4,   4,   4,   3,   3,   3,   3,   3,   3,   3,   2,   2,   2,   2,   2],
  /* DP -10°C */ [ 92,  85,  79,  73,  68,  63,  58,  54,  50,  47,  44,  41,  38,  35,  33,  31,  29,  27,  25,  23,  22,  20,  19,  18,  17,  16,  15,  14,  13,  12,  12,  11,  10,  10,   9,   9,   8,   8,   7,   7,   6,   6,   6,   5,   5,   5,   5,   4,   4,   4,   4,   3,   3,   3,   3,   3,   3,   3,   2,   2,   2,   2,   2,   2,   2],
  /* DP -11°C */ [ 85,  79,  73,  68,  63,  58,  54,  50,  47,  43,  40,  37,  35,  33,  30,  28,  26,  25,  23,  22,  20,  19,  18,  17,  16,  15,  14,  13,  12,  11,  11,  10,   9,   9,   8,   8,   7,   7,   7,   6,   6,   6,   5,   5,   5,   4,   4,   4,   4,   4,   3,   3,   3,   3,   3,   3,   2,   2,   2,   2,   2,   2,   2,   2,   2],
  /* DP -12°C */ [ 79,  73,  67,  62,  58,  54,  50,  46,  43,  40,  37,  35,  32,  30,  28,  26,  24,  23,  21,  20,  19,  17,  16,  15,  14,  13,  13,  12,  11,  10,  10,   9,   9,   8,   8,   7,   7,   6,   6,   6,   5,   5,   5,   5,   4,   4,   4,   4,   3,   3,   3,   3,   3,   3,   3,   2,   2,   2,   2,   2,   2,   2,   2,   2,   2],
  /* DP -13°C */ [ 73,  67,  62,  58,  53,  50,  46,  43,  40,  37,  34,  32,  30,  28,  26,  24,  22,  21,  20,  18,  17,  16,  15,  14,  13,  12,  12,  11,  10,  10,   9,   9,   8,   8,   7,   7,   6,   6,   6,   5,   5,   5,   4,   4,   4,   4,   4,   3,   3,   3,   3,   3,   3,   2,   2,   2,   2,   2,   2,   2,   2,   2,   2,   2,   1],
  /* DP -14°C */ [ 67,  62,  57,  53,  49,  46,  42,  39,  37,  34,  32,  29,  27,  26,  24,  22,  21,  19,  18,  17,  16,  15,  14,  13,  12,  11,  11,  10,   9,   9,   8,   8,   7,   7,   7,   6,   6,   5,   5,   5,   5,   4,   4,   4,   4,   3,   3,   3,   3,   3,   3,   3,   2,   2,   2,   2,   2,   2,   2,   2,   2,   2,   1,   1,   1]
];

function lookupRHTable(roundedDryBulb, roundedDewPoint) {
  if (Number.isNaN(roundedDryBulb) || Number.isNaN(roundedDewPoint)) {
    return { error: "Invalid rounded temperature or dew point" };
  }

  if (roundedDryBulb < -9 || roundedDryBulb > 55) {
    return { error: "Out of EC 106 Dry Bulb range (-9 °C to 55 °C)" };
  }

  if (roundedDewPoint < -14 || roundedDewPoint > 30) {
    return { error: "Out of EC 106 Dew Point range (-14 °C to 30 °C)" };
  }

  if (roundedDewPoint > roundedDryBulb) {
    return { error: "Rounded Dew Point cannot exceed Rounded Dry Bulb" };
  }

  const rIdx = RH_DEWPOINTS.indexOf(roundedDewPoint);
  const cIdx = RH_DRY_BULBS.indexOf(roundedDryBulb);

  if (rIdx === -1 || cIdx === -1) {
    return { error: "No matching row/column in EC 106 RH table" };
  }

  const val = RH_MATRIX[rIdx][cIdx];
  if (val === null || val === undefined) {
    return { error: "Blank cell in EC 106 RH table (Dew Point > Dry Bulb)" };
  }

  return { value: Number(val) };
}
