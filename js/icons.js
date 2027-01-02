// ==========================================
// LUCIDE ICONS LOKAL — WEBSITE ST-3
// ==========================================

import {
  createIcons,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Camera,
  CircleCheck,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  GraduationCap,
  Headphones,
  Instagram,
  Layers,
  Lock,
  Menu,
  RotateCcw,
  X
} from 'lucide';

const icons = {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Camera,
  CheckCircle2: CircleCheck,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  GraduationCap,
  Headphones,
  Instagram,
  Layers,
  Lock,
  Menu,
  RotateCcw,
  X
};

// Pertahankan kompatibilitas dengan script.js
window.lucide = {
  createIcons: () => createIcons({ icons })
};