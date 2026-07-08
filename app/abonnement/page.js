"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  nom: yup.string().required("Le nom est obligatoire"),
  email: yup
    .string()
    .email("Adresse email invalide")
    .required("L'email est obligatoire"),
  motDePasse: yup
    .string()
    .min(4, "Le mot de passe doit contenir au moins 4 caractères")
    .required("Le mot de passe est obligatoire"),
  confirmationMotDePasse: yup
    .string()
    .oneOf([yup.ref("motDePasse")], "Les mots de passe ne correspondent pas")
    .required("La confirmation est obligatoire"),
  conditions: yup
    .boolean()
    .oneOf([true], "Vous devez accepter les conditions"),
});

export default function AbonnementPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Abonnement :", data);
    reset();
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <h1 className="font-itim text-3xl text-primaire mb-8 text-center">
        S&apos;abonner à la newsletter
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-md rounded-lg p-6 flex flex-col gap-4"
      >
        <div>
          <label className="block font-itim text-sm text-gray-700 mb-1">Nom</label>
          <input
            type="text"
            {...register("nom")}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primaire"
          />
          {errors.nom && (
            <p className="text-red-600 text-xs mt-1">{errors.nom.message}</p>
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
          <label className="block font-itim text-sm text-gray-700 mb-1">
            Mot de passe
          </label>
          <input
            type="password"
            {...register("motDePasse")}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primaire"
          />
          {errors.motDePasse && (
            <p className="text-red-600 text-xs mt-1">{errors.motDePasse.message}</p>
          )}
        </div>

        <div>
          <label className="block font-itim text-sm text-gray-700 mb-1">
            Confirmation du mot de passe
          </label>
          <input
            type="password"
            {...register("confirmationMotDePasse")}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primaire"
          />
          {errors.confirmationMotDePasse && (
            <p className="text-red-600 text-xs mt-1">
              {errors.confirmationMotDePasse.message}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" {...register("conditions")} id="conditions" />
          <label htmlFor="conditions" className="text-sm text-gray-700 font-merriweather">
            J&apos;accepte les conditions d&apos;utilisation
          </label>
        </div>
        {errors.conditions && (
          <p className="text-red-600 text-xs -mt-3">{errors.conditions.message}</p>
        )}

        <button
          type="submit"
          className="bg-secondaire text-white font-itim px-4 py-2 rounded-md hover:opacity-90 transition"
        >
          S&apos;abonner
        </button>

        {isSubmitSuccessful && (
          <p className="text-green-600 text-sm text-center">
            Merci ! Votre abonnement a bien été pris en compte.
          </p>
        )}
      </form>
    </div>
  );
}