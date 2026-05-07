import { useState } from "react";
import { useForm } from "react-hook-form";
import { Calendar, Clock, Mail, Phone, Scissors, Send, User } from "lucide-react";
import { landingDefaults } from "../data/landingDefaults";
import { isSupabaseConfigured, supabase } from "../lib/supabase";

export default function Booking({
  services = landingDefaults.services,
  barbers = landingDefaults.team,
}) {
  const [status, setStatus] = useState({ type: "", message: "" });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    setStatus({ type: "", message: "" });

    if (!isSupabaseConfigured) {
      setStatus({
        type: "error",
        message: "Supabase no esta configurado. Revisa las variables VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY.",
      });
      return;
    }

    const selectedService = services.find((service) => service.id === data.service);
    const selectedBarber = barbers.find((barber) => barber.id === data.barber);

    const { error } = await supabase.from("appointments").insert({
      customer_name: data.customerName,
      customer_email: data.email,
      customer_phone: data.phone,
      service_id: data.service,
      service_name: selectedService?.title || data.service,
      barber_id: data.barber || null,
      barber_name: selectedBarber?.name || "Cualquier barbero",
      appointment_date: data.date,
      appointment_time: data.time,
      notes: data.notes || null,
      status: "solicitada",
    });

    if (error) {
      setStatus({ type: "error", message: error.message });
      return;
    }

    reset();
    setStatus({
      type: "success",
      message: "Reserva solicitada. Te contactaremos para confirmar la cita.",
    });
  };

  return (
    <section id="booking" className="py-24 bg-surface relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-surface border border-cta/8 p-8 md:p-12 shadow-soft">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 italic">RESERVA TU EXPERIENCIA</h2>
            <p className="text-muted">Selecciona el servicio y horario que mejor se adapte a ti.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-primary font-bold flex items-center gap-2">
                <User size={14} /> Nombre
              </label>
              <input
                {...register("customerName", { required: true })}
                className="w-full p-4 bg-secondary/10 border border-cta/6 text-text focus:border-cta outline-none transition-colors"
                placeholder="Tu nombre"
              />
              {errors.customerName && <p className="text-cta text-xs">El nombre es requerido.</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-primary font-bold flex items-center gap-2">
                <Mail size={14} /> Email
              </label>
              <input
                type="email"
                {...register("email", { required: true })}
                className="w-full p-4 bg-secondary/10 border border-cta/6 text-text focus:border-cta outline-none transition-colors"
                placeholder="correo@dominio.com"
              />
              {errors.email && <p className="text-cta text-xs">El email es requerido.</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-primary font-bold flex items-center gap-2">
                <Phone size={14} /> Telefono
              </label>
              <input
                {...register("phone", { required: true })}
                className="w-full p-4 bg-secondary/10 border border-cta/6 text-text focus:border-cta outline-none transition-colors"
                placeholder="+57 300 000 0000"
              />
              {errors.phone && <p className="text-cta text-xs">El telefono es requerido.</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-primary font-bold flex items-center gap-2">
                <Scissors size={14} /> Servicio
              </label>
              <select
                {...register("service", { required: true })}
                className="w-full p-4 bg-secondary/10 border border-cta/6 text-text focus:border-cta outline-none transition-colors appearance-none"
              >
                <option value="">Selecciona un servicio</option>
                {services.map((service) => (
                  <option key={service.id || service.title} value={service.id || service.title}>
                    {service.title} - {service.price}
                  </option>
                ))}
              </select>
              {errors.service && <p className="text-cta text-xs">Selecciona un servicio.</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-primary font-bold flex items-center gap-2">
                <User size={14} /> Barbero
              </label>
              <select
                {...register("barber")}
                className="w-full p-4 bg-secondary/10 border border-cta/6 text-text focus:border-cta outline-none transition-colors appearance-none"
              >
                <option value="">Cualquier Barbero</option>
                {barbers.map((barber) => (
                  <option key={barber.id || barber.name} value={barber.id || barber.name}>
                    {barber.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-primary font-bold flex items-center gap-2">
                <Calendar size={14} /> Fecha
              </label>
              <input
                type="date"
                {...register("date", { required: true })}
                className="w-full p-4 bg-secondary/10 border border-cta/6 text-text focus:border-cta outline-none transition-colors"
              />
              {errors.date && <p className="text-cta text-xs">La fecha es requerida.</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-primary font-bold flex items-center gap-2">
                <Clock size={14} /> Hora
              </label>
              <input
                type="time"
                {...register("time", { required: true })}
                className="w-full p-4 bg-secondary/10 border border-cta/6 text-text focus:border-cta outline-none transition-colors"
                min="09:00"
                max="21:00"
              />
              {errors.time && <p className="text-cta text-xs">La hora es requerida.</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-primary font-bold">
                Notas
              </label>
              <textarea
                {...register("notes")}
                className="w-full p-4 bg-secondary/10 border border-cta/6 text-text focus:border-cta outline-none transition-colors min-h-20 resize-none"
                placeholder="Detalles adicionales"
              />
            </div>

            <div className="md:col-span-2 mt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary flex items-center justify-center gap-3 py-5 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <Send size={18} /> {isSubmitting ? "ENVIANDO..." : "SOLICITAR RESERVA"}
              </button>
              {status.message && (
                <p
                  className={`text-center text-sm mt-4 ${
                    status.type === "success" ? "text-primary" : "text-cta"
                  }`}
                >
                  {status.message}
                </p>
              )}
              <p className="text-center text-[10px] text-muted mt-4 uppercase tracking-[0.2em]">
                Confirmacion posterior via email o WhatsApp
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
