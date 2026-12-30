import type { NijiExam } from "@/lib/niji/types";
import { AICHI_2020_A } from "./aichi-2020-a";
import { AICHI_2020_B } from "./aichi-2020-b";
import { AICHI_2021_A } from "./aichi-2021-a";
import { AICHI_2021_B } from "./aichi-2021-b";
import { AICHI_2022_A } from "./aichi-2022-a";
import { AICHI_2022_B } from "./aichi-2022-b";
import { AICHI_2023 } from "./aichi-2023";
import { AICHI_2024 } from "./aichi-2024";
import { AICHI_2025 } from "./aichi-2025";
import { AICHI_2026 } from "./aichi-2026";
import { AKITA_2019 } from "./akita-2019";
import { AKITA_2020 } from "./akita-2020";
import { AKITA_2020_ZENKI } from "./akita-2020-zenki";
import { AKITA_2021 } from "./akita-2021";
import { AKITA_2021_ZENKI } from "./akita-2021-zenki";
import { AKITA_2022 } from "./akita-2022";
import { AKITA_2022_ZENKI } from "./akita-2022-zenki";
import { AKITA_2023 } from "./akita-2023";
import { AKITA_2024 } from "./akita-2024";
import { AKITA_2025 } from "./akita-2025";
import { AKITA_2026 } from "./akita-2026";
import { AOMORI_2024 } from "./aomori-2024";
import { AOMORI_2025 } from "./aomori-2025";
import { AOMORI_2026 } from "./aomori-2026";
import { GIFU_2026 } from "./gifu-2026";
import { GUNMA_2021 } from "./gunma-2021";
import { GUNMA_2021_ZENKI } from "./gunma-2021-zenki";
import { GUNMA_2022 } from "./gunma-2022";
import { GUNMA_2022_ZENKI } from "./gunma-2022-zenki";
import { GUNMA_2023 } from "./gunma-2023";
import { GUNMA_2023_ZENKI } from "./gunma-2023-zenki";
import { GUNMA_2024 } from "./gunma-2024";
import { GUNMA_2025 } from "./gunma-2025";
import { GUNMA_2026 } from "./gunma-2026";
import { HIROSHIMA_2021 } from "./hiroshima-2021";
import { HIROSHIMA_2022 } from "./hiroshima-2022";
import { HIROSHIMA_2023 } from "./hiroshima-2023";
import { HIROSHIMA_2024 } from "./hiroshima-2024";
import { HIROSHIMA_2025 } from "./hiroshima-2025";
import { HIROSHIMA_2026 } from "./hiroshima-2026";
import { HOKKAIDO_2024 } from "./hokkaido-2024";
import { HOKKAIDO_2025 } from "./hokkaido-2025";
import { HOKKAIDO_2026 } from "./hokkaido-2026";
import { KAGOSHIMA_2023 } from "./kagoshima-2023";
import { KAGOSHIMA_2024 } from "./kagoshima-2024";
import { KAGOSHIMA_2025 } from "./kagoshima-2025";
import { KAGOSHIMA_2026 } from "./kagoshima-2026";
import { KANAGAWA_2024 } from "./kanagawa-2024";
import { KANAGAWA_2025 } from "./kanagawa-2025";
import { KANAGAWA_2026 } from "./kanagawa-2026";
import { MIE_2022 } from "./mie-2022";
import { MIE_2023 } from "./mie-2023";
import { MIE_2024 } from "./mie-2024";
import { MIE_2025 } from "./mie-2025";
import { MIE_2026 } from "./mie-2026";
import { NARA_2025 } from "./nara-2025";
import { NARA_2026 } from "./nara-2026";
import { OKAYAMA_2025 } from "./okayama-2025";
import { OKAYAMA_2026 } from "./okayama-2026";
import { OSAKA_2026 } from "./osaka-2026";
import { SAITAMA_2024 } from "./saitama-2024";
import { SAITAMA_2025 } from "./saitama-2025";
import { SAITAMA_2026 } from "./saitama-2026";
import { SHIGA_2019 } from "./shiga-2019";
import { SHIGA_2020 } from "./shiga-2020";
import { SHIGA_2021 } from "./shiga-2021";
import { SHIGA_2022 } from "./shiga-2022";
import { SHIGA_2023 } from "./shiga-2023";
import { SHIGA_2024 } from "./shiga-2024";
import { SHIGA_2025 } from "./shiga-2025";
import { SHIGA_2026 } from "./shiga-2026";
import { SHIZUOKA_2024 } from "./shizuoka-2024";
import { SHIZUOKA_2025 } from "./shizuoka-2025";
import { SHIZUOKA_2026 } from "./shizuoka-2026";
import { TOKYO_2020 } from "./tokyo-2020";
import { TOKYO_2021 } from "./tokyo-2021";
import { TOKYO_2022 } from "./tokyo-2022";
import { TOKYO_2023 } from "./tokyo-2023";
import { TOKYO_2024 } from "./tokyo-2024";
import { TOKYO_2025 } from "./tokyo-2025";
import { TOKYO_2026 } from "./tokyo-2026";
import { WAKAYAMA_2020 } from "./wakayama-2020";
import { WAKAYAMA_2021 } from "./wakayama-2021";
import { WAKAYAMA_2022 } from "./wakayama-2022";
import { WAKAYAMA_2023 } from "./wakayama-2023";
import { WAKAYAMA_2024 } from "./wakayama-2024";
import { WAKAYAMA_2025 } from "./wakayama-2025";
import { WAKAYAMA_2026 } from "./wakayama-2026";

// 公立高校入試の過去問チャレンジ (/learn/koko-nyushi)。データの形と画面は、2次試験の過去問チャレンジ (lib/niji) と同じものを使う。
export const KOKO: NijiExam[] = [
  ...TOKYO_2026,
  ...TOKYO_2025,
  ...TOKYO_2024,
  ...TOKYO_2023,
  ...TOKYO_2022,
  ...TOKYO_2021,
  ...TOKYO_2020,
  ...HOKKAIDO_2026,
  ...HOKKAIDO_2025,
  ...HOKKAIDO_2024,
  ...AOMORI_2026,
  ...AOMORI_2025,
  ...AOMORI_2024,
  ...AKITA_2026,
  ...AKITA_2025,
  ...AKITA_2024,
  ...AKITA_2023,
  ...AKITA_2022,
  ...AKITA_2022_ZENKI,
  ...AKITA_2021,
  ...AKITA_2021_ZENKI,
  ...AKITA_2020,
  ...AKITA_2020_ZENKI,
  ...AKITA_2019,
  ...GUNMA_2026,
  ...GUNMA_2025,
  ...GUNMA_2024,
  ...GUNMA_2023,
  ...GUNMA_2023_ZENKI,
  ...GUNMA_2022,
  ...GUNMA_2022_ZENKI,
  ...GUNMA_2021,
  ...GUNMA_2021_ZENKI,
  ...SAITAMA_2026,
  ...SAITAMA_2025,
  ...SAITAMA_2024,
  ...SHIZUOKA_2026,
  ...SHIZUOKA_2025,
  ...SHIZUOKA_2024,
  ...GIFU_2026,
  ...MIE_2026,
  ...MIE_2025,
  ...MIE_2024,
  ...MIE_2023,
  ...MIE_2022,
  ...WAKAYAMA_2026,
  ...WAKAYAMA_2025,
  ...WAKAYAMA_2024,
  ...WAKAYAMA_2023,
  ...WAKAYAMA_2022,
  ...WAKAYAMA_2021,
  ...WAKAYAMA_2020,
  ...HIROSHIMA_2026,
  ...HIROSHIMA_2025,
  ...HIROSHIMA_2024,
  ...HIROSHIMA_2023,
  ...HIROSHIMA_2022,
  ...HIROSHIMA_2021,
  ...KAGOSHIMA_2026,
  ...KAGOSHIMA_2025,
  ...KAGOSHIMA_2024,
  ...KAGOSHIMA_2023,
  ...OKAYAMA_2026,
  ...OKAYAMA_2025,
  ...NARA_2026,
  ...NARA_2025,
  ...SHIGA_2026,
  ...SHIGA_2025,
  ...SHIGA_2024,
  ...SHIGA_2023,
  ...SHIGA_2022,
  ...SHIGA_2021,
  ...SHIGA_2020,
  ...SHIGA_2019,
  ...AICHI_2026,
  ...AICHI_2025,
  ...AICHI_2024,
  ...AICHI_2023,
  ...AICHI_2022_A,
  ...AICHI_2022_B,
  ...AICHI_2021_A,
  ...AICHI_2021_B,
  ...AICHI_2020_A,
  ...AICHI_2020_B,
  ...OSAKA_2026,
  ...KANAGAWA_2026,
  ...KANAGAWA_2025,
  ...KANAGAWA_2024,
];
export const getKoko = (id: string) => KOKO.find((e) => e.id === id);
