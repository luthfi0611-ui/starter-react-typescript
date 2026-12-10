import { z } from "zod";

export const TOOLS_OPTIONS = [
  "VS Code",
  "Git/GitHub",
  "Figma",
  "Postman",
] as const;

export const BIDANG_OPTIONS = [
  "Frontend Web",
  "Backend API",
  "UI/UX Design",
] as const;

export const registrationSchema = z.object({
  namaLengkap: z
    .string()
    .min(1, "Nama lengkap wajib diisi")
    .min(3, "Nama lengkap minimal 3 karakter"),

  nis: z.coerce
    .number({ invalid_type_error: "NIS wajib diisi dengan angka" })
    .min(100, "NIS minimal angka 100"),

  umur: z.coerce
    .number({ invalid_type_error: "Umur wajib diisi dengan angka" })
    .min(15, "Umur minimal 15 tahun")
    .max(20, "Umur maksimal 20 tahun"),

  jenisKelamin: z.enum(["Laki-laki", "Perempuan"], {
    errorMap: () => ({ message: "Wajib memilih jenis kelamin" }),
  }),

  bidangSertifikasi: z.enum(BIDANG_OPTIONS, {
    errorMap: () => ({ message: "Wajib memilih bidang sertifikasi" }),
  }),

  tools: z
    .array(z.string())
    .min(1, "Wajib mencentang minimal 1 tools yang dikuasai"),

  persetujuan: z.literal(true, {
    errorMap: () => ({
      message: "Wajib menyetujui tata tertib sebelum mendaftar",
    }),
  }),
});

export type RegistrationFormData = z.infer<typeof registrationSchema>;