import { useEffect, useMemo, useState } from "react";
import { CalendarDays, Edit3, LogOut, Plus, Save, Trash2 } from "lucide-react";
import { landingDefaults, sectionLabels } from "../data/landingDefaults";
import { supabase } from "../lib/supabase";

const sectionOrder = ["hero", "services", "team", "pricing", "testimonials", "footer"];
const appointmentStatuses = ["solicitada", "confirmada", "completada", "cancelada"];

function TextField({ label, value, onChange, textarea = false, type = "text" }) {
  const Control = textarea ? "textarea" : "input";

  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-[0.18em] text-muted font-bold">{label}</span>
      <Control
        type={type}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        className={`mt-2 w-full p-3 bg-background border border-cta/10 text-text focus:border-cta outline-none ${
          textarea ? "min-h-24 resize-y" : ""
        }`}
      />
    </label>
  );
}

function SectionArrayEditor({ items, fields, onChange, factory }) {
  const updateItem = (index, key, value) => {
    onChange(items.map((item, itemIndex) => (itemIndex === index ? { ...item, [key]: value } : item)));
  };

  const removeItem = (index) => {
    onChange(items.filter((_, itemIndex) => itemIndex !== index));
  };

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={item.id || index} className="border border-cta/10 bg-black/20 p-4 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold uppercase tracking-widest text-primary">
              Item {index + 1}
            </p>
            <button
              type="button"
              onClick={() => removeItem(index)}
              className="p-2 text-muted hover:text-cta transition-colors"
              aria-label="Eliminar item"
            >
              <Trash2 size={16} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fields.map((field) => (
              <TextField
                key={field.key}
                label={field.label}
                value={item[field.key]}
                textarea={field.textarea}
                type={field.type}
                onChange={(value) => updateItem(index, field.key, field.type === "number" ? Number(value) : value)}
              />
            ))}
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={() => onChange([...items, factory()])}
        className="px-4 py-3 border border-cta/20 text-cta uppercase tracking-widest text-xs font-bold flex items-center gap-2 hover:bg-cta hover:text-black transition-colors"
      >
        <Plus size={16} /> Agregar item
      </button>
    </div>
  );
}

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("hero");
  const [content, setContent] = useState(landingDefaults);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const sectionFields = useMemo(
    () => ({
      services: [
        { key: "id", label: "ID" },
        { key: "title", label: "Titulo" },
        { key: "price", label: "Precio" },
        { key: "time", label: "Duracion" },
        { key: "icon", label: "Icono" },
        { key: "desc", label: "Descripcion", textarea: true },
        { key: "image", label: "Imagen URL", textarea: true },
      ],
      team: [
        { key: "id", label: "ID" },
        { key: "name", label: "Nombre" },
        { key: "role", label: "Rol" },
        { key: "bio", label: "Bio", textarea: true },
        { key: "image", label: "Imagen URL", textarea: true },
        { key: "instagram", label: "Instagram" },
        { key: "twitter", label: "Twitter" },
      ],
      pricing: [
        { key: "id", label: "ID" },
        { key: "item", label: "Servicio" },
        { key: "price", label: "Precio" },
      ],
      testimonials: [
        { key: "id", label: "ID" },
        { key: "name", label: "Cliente" },
        { key: "rating", label: "Rating", type: "number" },
        { key: "comment", label: "Comentario", textarea: true },
      ],
    }),
    [],
  );

  const loadAdminData = async () => {
    const [{ data: sections, error: sectionsError }, { data: appointmentRows, error: appointmentsError }] =
      await Promise.all([
        supabase.from("landing_sections").select("section_key, content"),
        supabase.from("appointments").select("*").order("created_at", { ascending: false }),
      ]);

    if (sectionsError || appointmentsError) {
      setMessage(sectionsError?.message || appointmentsError?.message);
      setLoading(false);
      return;
    }

    const remoteContent = sections.reduce(
      (acc, section) => ({ ...acc, [section.section_key]: section.content }),
      landingDefaults,
    );

    setContent(remoteContent);
    setAppointments(appointmentRows || []);
    setLoading(false);
  };

  useEffect(() => {
    queueMicrotask(loadAdminData);
  }, []);

  const saveSection = async () => {
    setSaving(true);
    setMessage("");

    const { error } = await supabase.from("landing_sections").upsert({
      section_key: activeSection,
      content: content[activeSection],
      updated_at: new Date().toISOString(),
    });

    setSaving(false);
    setMessage(error ? error.message : "Seccion guardada correctamente.");
  };

  const updateAppointmentStatus = async (id, status) => {
    const { error } = await supabase.from("appointments").update({ status }).eq("id", id);
    if (error) {
      setMessage(error.message);
      return;
    }
    setAppointments((rows) => rows.map((row) => (row.id === id ? { ...row, status } : row)));
  };

  const updateHero = (key, value) => {
    setContent((current) => ({
      ...current,
      hero: { ...current.hero, [key]: value },
    }));
  };

  const updateFooter = (key, value) => {
    setContent((current) => ({
      ...current,
      footer: { ...current.footer, [key]: value },
    }));
  };

  const updateFooterHour = (index, key, value) => {
    setContent((current) => ({
      ...current,
      footer: {
        ...current.footer,
        hours: current.footer.hours.map((item, itemIndex) =>
          itemIndex === index ? { ...item, [key]: value } : item,
        ),
      },
    }));
  };

  const updateSectionArray = (section, nextItems) => {
    setContent((current) => ({ ...current, [section]: nextItems }));
  };

  const renderEditor = () => {
    if (activeSection === "hero") {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField label="Eyebrow" value={content.hero.eyebrow} onChange={(value) => updateHero("eyebrow", value)} />
          <TextField label="Palabra destacada" value={content.hero.highlightedWord} onChange={(value) => updateHero("highlightedWord", value)} />
          <TextField label="Titulo" value={content.hero.title} onChange={(value) => updateHero("title", value)} />
          <TextField label="CTA principal" value={content.hero.primaryCta} onChange={(value) => updateHero("primaryCta", value)} />
          <TextField label="CTA secundario" value={content.hero.secondaryCta} onChange={(value) => updateHero("secondaryCta", value)} />
          <TextField label="Imagen URL" value={content.hero.image} onChange={(value) => updateHero("image", value)} textarea />
          <div className="md:col-span-2">
            <TextField label="Descripcion" value={content.hero.description} onChange={(value) => updateHero("description", value)} textarea />
          </div>
        </div>
      );
    }

    if (activeSection === "footer") {
      return (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {["brand", "phone", "email", "address", "instagram", "facebook", "twitter"].map((key) => (
              <TextField key={key} label={key} value={content.footer[key]} onChange={(value) => updateFooter(key, value)} />
            ))}
            <div className="md:col-span-2">
              <TextField label="Descripcion" value={content.footer.description} onChange={(value) => updateFooter("description", value)} textarea />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {content.footer.hours.map((hour, index) => (
              <div key={hour.label} className="border border-cta/10 p-4">
                <TextField label="Dia" value={hour.label} onChange={(value) => updateFooterHour(index, "label", value)} />
                <TextField label="Horario" value={hour.value} onChange={(value) => updateFooterHour(index, "value", value)} />
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <SectionArrayEditor
        items={content[activeSection]}
        fields={sectionFields[activeSection]}
        onChange={(items) => updateSectionArray(activeSection, items)}
        factory={() => ({ ...landingDefaults[activeSection][0], id: crypto.randomUUID() })}
      />
    );
  };

  return (
    <main className="min-h-screen bg-background text-text">
      <header className="border-b border-cta/10 bg-surface">
        <div className="container mx-auto px-6 py-5 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Panel seguro</p>
            <h1 className="text-3xl font-bold">Administracion de Landing</h1>
          </div>
          <button
            type="button"
            onClick={() => supabase.auth.signOut()}
            className="px-4 py-3 border border-cta/20 text-cta uppercase tracking-widest text-xs font-bold flex items-center gap-2 hover:bg-cta hover:text-black transition-colors"
          >
            <LogOut size={16} /> Salir
          </button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-10 grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-8">
        <section className="bg-surface border border-cta/10 p-6">
          <div className="flex items-center gap-3 mb-6">
            <Edit3 className="text-cta" />
            <h2 className="text-2xl font-bold">Contenido editable</h2>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {sectionOrder.map((section) => (
              <button
                key={section}
                type="button"
                onClick={() => setActiveSection(section)}
                className={`px-4 py-3 uppercase tracking-widest text-[10px] font-bold border transition-colors ${
                  activeSection === section
                    ? "bg-cta text-black border-cta"
                    : "border-cta/10 text-muted hover:text-text"
                }`}
              >
                {sectionLabels[section]}
              </button>
            ))}
          </div>

          {loading ? <p className="text-muted">Cargando datos...</p> : renderEditor()}

          <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:items-center">
            <button
              type="button"
              onClick={saveSection}
              disabled={saving || loading}
              className="btn-primary flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <Save size={16} /> {saving ? "Guardando..." : "Guardar seccion"}
            </button>
            {message && <p className="text-sm text-muted">{message}</p>}
          </div>
        </section>

        <section className="bg-surface border border-cta/10 p-6">
          <div className="flex items-center gap-3 mb-6">
            <CalendarDays className="text-cta" />
            <h2 className="text-2xl font-bold">Citas solicitadas</h2>
          </div>

          <div className="space-y-4 max-h-[760px] overflow-y-auto pr-2">
            {appointments.length === 0 && <p className="text-muted">Aun no hay solicitudes de cita.</p>}
            {appointments.map((appointment) => (
              <article key={appointment.id} className="border border-cta/10 bg-black/20 p-4 space-y-3">
                <div className="flex justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-lg">{appointment.customer_name}</h3>
                    <p className="text-sm text-muted">{appointment.service_name}</p>
                  </div>
                  <select
                    value={appointment.status}
                    onChange={(event) => updateAppointmentStatus(appointment.id, event.target.value)}
                    className="bg-background border border-cta/10 text-text p-2 text-xs uppercase"
                  >
                    {appointmentStatuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm text-muted">
                  <span>{appointment.appointment_date}</span>
                  <span>{appointment.appointment_time}</span>
                  <span>{appointment.customer_phone}</span>
                  <span>{appointment.customer_email}</span>
                </div>
                <p className="text-sm text-muted">Barbero: {appointment.barber_name}</p>
                {appointment.notes && <p className="text-sm text-muted">Notas: {appointment.notes}</p>}
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
