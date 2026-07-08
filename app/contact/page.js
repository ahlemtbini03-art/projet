"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  name: yup
    .string()
    .min(4, "Le nom doit contenir au moins 4 caractères")
    .required("Le nom est obligatoire"),
  email: yup
    .string()
    .email("Adresse email invalide")
    .required("L'email est obligatoire"),
  telephone: yup
    .string()
    .matches(/^[0-9]{8}$/, "Le téléphone doit contenir exactement 8 chiffres")
    .required("Le téléphone est obligatoire"),
  message: yup
    .string()
    .max(30, "Le message ne doit pas dépasser 30 caractères")
    .required("Le message est obligatoire"),
});

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Contact :", data);
    reset();
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <h1 className="font-itim text-3xl text-primaire mb-8 text-center">
        Contactez-nous
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-md rounded-lg p-6 flex flex-col gap-4"
      >
        <div>
          <label className="block font-itim text-sm text-gray-700 mb-1">Nom</label>
          <input
            type="text"
            {...register("name")}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primaire"
          />
          {errors.name && (
            <p className="text-red-600 text-xs mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block font-itim text-sm text-gray-700 mb-1">Email</label>
          <input
            type="email"
            {...register("email")}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primaire"
          />
          {errors.email && (
            <p className="text-red-600 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block font-itim text-sm text-gray-700 mb-1">Téléphone</label>
          <input
            type="text"
            {...register("telephone")}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primaire"
          />
          {errors.telephone && (
            <p className="text-red-600 text-xs mt-1">{errors.telephone.message}</p>
          )}
        </div>

        <div>
          <label className="block font-itim text-sm text-gray-700 mb-1">Message</label>
          <textarea
            rows={3}
            {...register("message")}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primaire"
          />
          {errors.message && (
            <p className="text-red-600 text-xs mt-1">{errors.message.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="bg-primaire text-white font-itim px-4 py-2 rounded-md hover:opacity-90 transition"
        >
          Envoyer
        </button>

        {isSubmitSuccessful && (
          <p className="text-green-600 text-sm text-center">
            Merci ! Votre message a bien été envoyé.
          </p>
        )}
      </form>
    </div>
  );
}