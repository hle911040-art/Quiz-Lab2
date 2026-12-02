// QUIZ LAB — Dữ liệu, Token giao diện & Lưu trữ cục bộ (Tích hợp Phase 1 + Phase 2, bản 3 file)

export const DESIGN_TOKENS = {
  palette: {
    blue500: '#3b82f6',
    blue600: '#2563eb',
    blue700: '#1d4ed8',
    purple500: '#8b5cf6',
    purple600: '#7c3aed',
    ok: '#059669',
    bad: '#dc2626',
  },
  light: {
    bgApp: '#f6f8ff',
    bgSurface: '#ffffff',
    bgSubtle: '#eef3ff',
    bgAccent: '#f3efff',
    text: '#0f172a',
    muted: '#475569',
    border: '#dbe4ff',
  },
  dark: {
    bgApp: '#070c1a',
    bgSurface: '#0e162b',
    bgSubtle: '#14203d',
    bgAccent: '#1d1638',
    text: '#f8fafc',
    muted: '#cbd5e1',
    border: '#1e2d52',
  },
  layout: {
    tapMinPx: 44,
    cardRadiusPx: 22,
  },
};

export const QUIZ_TOPICS = [
  { id: 'general', nameVi: 'Kiến thức tổng hợp', accentColor: '#2563eb', descriptionVi: 'Câu hỏi đa lĩnh vực rèn phản xạ kiến thức nhanh.' },
  { id: 'science', nameVi: 'Khoa học', accentColor: '#0284c7', descriptionVi: 'Vật lý, hóa học, sinh học và khám phá tự nhiên.' },
  { id: 'geography', nameVi: 'Địa lý', accentColor: '#0d9488', descriptionVi: 'Quốc gia, địa danh, sông núi và bản đồ thế giới.' },
  { id: 'history', nameVi: 'Lịch sử', accentColor: '#7c3aed', descriptionVi: 'Dấu mốc lịch sử Việt Nam và thế giới.' },
  { id: 'technology', nameVi: 'Công nghệ', accentColor: '#4f46e5', descriptionVi: 'Máy tính, mạng, phần mềm và đổi mới số.' },
  { id: 'sports', nameVi: 'Thể thao', accentColor: '#2563eb', descriptionVi: 'Luật chơi, giải đấu lớn và kỷ lục thể thao.' },
  { id: 'entertainment', nameVi: 'Giải trí', accentColor: '#9333ea', descriptionVi: 'Điện ảnh, âm nhạc, văn hóa đại chúng và trò chơi.' },
];

export const CORE_QUIZ_BANK = {
  general: [
    {
      id: 'gen-1',
      prompt: 'Một năm nhuận có bao nhiêu ngày theo Dương lịch?',
      options: ['364 ngày', '365 ngày', '366 ngày', '367 ngày'],
      correctIndex: 2,
      explanation: 'Năm nhuận có thêm ngày 29 tháng 2 nên tổng cộng có 366 ngày.',
    },
    {
      id: 'gen-2',
      prompt: 'Đơn vị đo cường độ dòng điện trong hệ SI là gì?',
      options: ['Volt', 'Ampere', 'Ohm', 'Watt'],
      correctIndex: 1,
      explanation: 'Ampere (ký hiệu A) là đơn vị đo cường độ dòng điện trong hệ SI.',
    },
  ],
  science: [
    {
      id: 'sci-1',
      prompt: 'Hành tinh nào nằm gần Mặt Trời nhất trong Hệ Mặt Trời?',
      options: ['Sao Kim', 'Sao Thủy', 'Sao Hỏa', 'Trái Đất'],
      correctIndex: 1,
      explanation: 'Sao Thủy (Mercury) là hành tinh gần Mặt Trời nhất.',
    },
    {
      id: 'sci-2',
      prompt: 'Khí nào chiếm tỷ lệ lớn nhất trong khí quyển Trái Đất ở trạng thái khô?',
      options: ['Oxy (O2)', 'Nitơ (N2)', 'Carbon dioxide (CO2)', 'Argon (Ar)'],
      correctIndex: 1,
      explanation: 'Nitơ chiếm khoảng 78% thể tích không khí khô.',
    },
  ],
  geography: [
    {
      id: 'geo-1',
      prompt: 'Đại dương nào có diện tích lớn nhất trên Trái Đất?',
      options: ['Đại Tây Dương', 'Ấn Độ Dương', 'Thái Bình Dương', 'Bắc Băng Dương'],
      correctIndex: 2,
      explanation: 'Thái Bình Dương là đại dương lớn và sâu nhất thế giới.',
    },
  ],
  history: [
    {
      id: 'his-1',
      prompt: 'Sự kiện Ngày Quốc khánh nước Việt Nam Dân chủ Cộng hòa diễn ra vào năm nào?',
      options: ['1930', '1945', '1954', '1975'],
      correctIndex: 1,
      explanation: 'Ngày 2/9/1945 tại Quảng trường Ba Đình.',
    },
  ],
  technology: [
    {
      id: 'tec-1',
      prompt: 'HTTP trong trình duyệt web là viết tắt của cụm từ nào?',
      options: [
        'HyperText Transfer Protocol',
        'High Transmission Text Process',
        'Hyperlink Terminal Transfer Program',
        'Host Transfer Type Protocol',
      ],
      correctIndex: 0,
      explanation: 'HTTP là giao thức truyền tải siêu văn bản dùng phổ biến trên web.',
    },
  ],
  sports: [
    {
      id: 'spo-1',
      prompt: 'Một hiệp đấu chính thức tiêu chuẩn trong bóng đá kéo dài bao nhiêu phút?',
      options: ['30 phút', '40 phút', '45 phút', '60 phút'],
      correctIndex: 2,
      explanation: 'Mỗi hiệp chính thức bóng đá kéo dài 45 phút (chưa tính bù giờ).',
    },
  ],
  entertainment: [
    {
      id: 'ent-1',
      prompt: 'Bộ phim hoạt hình dài chiếu rạp đầu tiên hoàn toàn bằng kỹ thuật CGI là phim nào?',
      options: ['Finding Nemo', 'Toy Story', 'Shrek', 'Monsters, Inc.'],
      correctIndex: 1,
      explanation: 'Toy Story (1995) của Pixar là phim truyện điện ảnh đầu tiên dựng hoàn toàn bằng CGI.',
    },
  ],
};

export const MINIGAME_ROADMAP = [
  { id: 'memory-match', name: 'Memory Match', phase: 'Phase 3' },
  { id: 'number-memory', name: 'Number Memory', phase: 'Phase 3' },
  { id: 'word-scramble', name: 'Word Scramble', phase: 'Phase 3' },
  { id: 'guess-the-word', name: 'Guess the Word', phase: 'Phase 3' },
  { id: 'spot-the-difference', name: 'Spot the Difference', phase: 'Phase 3' },
  { id: 'find-hidden-objects', name: 'Find Hidden Objects', phase: 'Phase 3' },
  { id: 'sliding-puzzle', name: 'Sliding Puzzle', phase: 'Phase 3' },
  { id: 'mini-sudoku', name: 'Mini Sudoku', phase: 'Phase 3' },
  { id: 'reaction-test', name: 'Reaction Test', phase: 'Phase 3' },
  { id: 'color-reaction', name: 'Color Reaction', phase: 'Phase 3' },
];

export function loadLocalState(key, version, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.schemaVersion !== version || parsed.data === undefined) {
      return fallback;
    }
    return parsed.data;
  } catch {
    return fallback;
  }
}

export function saveLocalState(key, version, data) {
  try {
    window.localStorage.setItem(
      key,
      JSON.stringify({ schemaVersion: version, updatedAt: new Date().toISOString(), data })
    );
    return true;
  } catch {
    return false;
  }
}
