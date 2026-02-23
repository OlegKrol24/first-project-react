import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams, useNavigate } from "react-router-dom";
import { registrationSchema } from "../validation-zod/RegistrationForm.jsx";

export default function RegistrationPage() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(registrationSchema),
  });

  const onSubmit = async (data) => {
    console.log("Sending data to server for event:", eventId, data);

    alert("Успішна реєстрація!");

    navigate(`/participants/${eventId}`);
  };

  return (
    <div className="registration-container">
      <h2>Реєстрація події</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label>Повне ім'я</label>
        <input {...register("fullName")} />
        {errors.fullName && <p className="error">{errors.fullName.message}</p>}

        <label>Електронна пошта</label>
        <input {...register("email")} />
        {errors.email && <p className="error">{errors.email.message}</p>}

        <label>Дата народження</label>
        <input type="date" {...register("birthDate")} />
        {errors.birthDate && <p className="error">{errors.birthDate.message}</p>}

        <p>Де ви дізналися про цю подію?</p>
        <div className="radio-group">
            <label><input type="radio" value="Social media" {...register("source")} /> Соціальні мережі</label>
            <label><input type="radio" value="Friends" {...register("source")} /> Друзі</label>
            <label><input type="radio" value="Found myself" {...register("source")} /> Знайшов сам</label>
        </div>
        {errors.source && <p className="error">{errors.source.message}</p>}

        <button type="submit">Зареєструватись</button>
      </form>
    </div>
  );
}