import { z } from 'zod'

export const indonesianPhoneSchema = z
  .string()
  .regex(/^(\+62|62|0)8[1-9][0-9]{6,10}$/, 'Nomor telepon Indonesia tidak valid')

export const emailSchema = z.string().email('Email tidak valid')

export const passwordSchema = z
  .string()
  .min(8, 'Kata sandi minimal 8 karakter')
  .regex(/[A-Z]/, 'Harus mengandung huruf besar')
  .regex(/[a-z]/, 'Harus mengandung huruf kecil')
  .regex(/[0-9]/, 'Harus mengandung angka')

export const indonesianPostalCodeSchema = z
  .string()
  .regex(/^[0-9]{5}$/, 'Kode pos harus 5 digit')

export const rupiahSchema = z
  .number()
  .int('Harga harus dalam Rupiah (integer)')
  .positive('Harga harus positif')

export const indonesianAddressSchema = z.object({
  label: z.string().min(1),
  province: z.string().min(1),
  city: z.string().min(1),
  district: z.string().min(1),
  subdistrict: z.string().min(1),
  postalCode: indonesianPostalCodeSchema,
  rt: z.string().optional(),
  rw: z.string().optional(),
  detail: z.string().min(1, 'Alamat lengkap wajib diisi'),
  phone: indonesianPhoneSchema,
  isPrimary: z.boolean().default(false),
})
