import { z } from "zod";

export const registrationSchema = z.object({
  fullName: z.string().min(15, "Введіть повне ім'я"),
  email: z.string().email("Невірний формат email"),
  birthDate: z.string().refine((date) => {
    const bDate = new Date(date);
    const today = new Date();

    let age = today.getFullYear() - bDate.getFullYear();
    const m = today.getMonth() - bDate.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < bDate.getDate())) { age--; }

    return age >= 18;

  }, "Вам має бути більше 18 років"),
  
  source: z.string().min(1, "Оберіть джерело інформації"),
});