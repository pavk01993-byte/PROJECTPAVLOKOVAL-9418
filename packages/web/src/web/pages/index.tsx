import { useState } from "react";

// ── Types ──────────────────────────────────────────────
type Page = "home" | "seguranca" | "medica" | "bodyguard" | "panico" | "aderir";

// ── Panic Modal ────────────────────────────────────────
function PanicModal({ onClose }: { onClose: () => void }) {
  const [sent, setSent] = useState(false);
  const [countdown, setCountdown] = useState(10);

  const activate = () => {
    setSent(true);
    const t = setInterval(() => {
      setCountdown(c => {
        if (c <= 1) { clearInterval(t); return 0; }
        return c - 1;
      });
    }, 1000);
  };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "rgba(0,0,0,0.92)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "1rem"
    }}>
      <div style={{
        background: "#1a0505",
        border: "2px solid #cc2200",
        maxWidth: "480px", width: "100%",
        padding: "3rem 2rem",
        textAlign: "center",
        boxShadow: "0 0 80px rgba(220,50,0,0.5)"
      }}>
        {!sent ? (
          <>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🚨</div>
            <h2 style={{ fontFamily: "'Cinzel', serif", color: "#ff4422", fontSize: "1.4rem", marginBottom: "0.75rem" }}>
              BOTÃO DE PÂNICO
            </h2>
            <p style={{ color: "#ccc", marginBottom: "2rem", lineHeight: 1.7, fontSize: "0.9rem" }}>
              Ao activar, enviamos imediatamente:<br />
              <strong style={{ color: "#fff" }}>Equipa Médica · Segurança · Bodyguard</strong><br />
              Tempo de resposta ≤ 10 minutos.
            </p>
            <button onClick={activate} style={{
              background: "radial-gradient(circle at 35% 35%, #ff4422, #cc1100, #880000)",
              border: "none", color: "#fff",
              fontFamily: "'Cinzel', serif", fontWeight: 700,
              fontSize: "1.1rem", letterSpacing: "0.1em",
              padding: "18px 48px", cursor: "pointer",
              boxShadow: "0 0 40px rgba(255,50,20,0.6)",
              marginBottom: "1rem", display: "block", width: "100%"
            }}>⏻ ACTIVAR EMERGÊNCIA</button>
            <button onClick={onClose} style={{
              background: "transparent", border: "1px solid #555",
              color: "#aaa", padding: "10px 24px", cursor: "pointer",
              fontSize: "0.85rem"
            }}>Cancelar</button>
          </>
        ) : (
          <>
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>📡</div>
            <h2 style={{ fontFamily: "'Cinzel', serif", color: "#ff4422", fontSize: "1.4rem", marginBottom: "1rem" }}>
              EMERGÊNCIA ACTIVADA
            </h2>
            <p style={{ color: "#fff", fontSize: "1rem", marginBottom: "0.5rem" }}>
              Equipas em deslocamento...
            </p>
            {countdown > 0 ? (
              <div style={{
                fontSize: "3.5rem", fontFamily: "'Cinzel', serif",
                color: "#ff4422", fontWeight: 700,
                textShadow: "0 0 20px rgba(255,50,20,0.8)"
              }}>{countdown}</div>
            ) : (
              <p style={{ color: "#4caf50", fontWeight: 700, fontSize: "1.1rem" }}>✓ Equipa a caminho!</p>
            )}
            <p style={{ color: "#aaa", fontSize: "0.8rem", marginTop: "1rem" }}>
              Central contactada. Fique em local seguro.
            </p>
            <button onClick={onClose} style={{
              marginTop: "1.5rem",
              background: "transparent", border: "1px solid #555",
              color: "#aaa", padding: "10px 24px", cursor: "pointer",
              fontSize: "0.85rem"
            }}>Fechar</button>
          </>
        )}
      </div>
    </div>
  );
}

// ── Service Page ───────────────────────────────────────
function ServicePage({ page, onBack }: { page: Page; onBack: () => void }) {
  const content: Record<string, { title: string; icon: string; color: string; items: string[]; desc: string }> = {
    seguranca: {
      title: "Segurança & Proteção",
      icon: "🛡",
      color: "#c9a227",
      desc: "Proteção contínua, discreta e profissional para pessoas e empresas.",
      items: ["Segurança pessoal", "Vigilância preventiva", "Escolta e proteção discreta", "Monitorização remota", "Proteção de instalações", "Segurança de eventos"]
    },
    medica: {
      title: "Emergência Médica",
      icon: "✚",
      color: "#e0e0e0",
      desc: "Cuidamos da sua vida quando cada segundo conta.",
      items: ["Intervenção médica urgente", "Apoio em acidente ou doença súbita", "Coordenação com hospitais", "Assistência imediata no local", "Equipas certificadas de primeiros socorros", "Desfibrilhador e equipamento médico"]
    },
    bodyguard: {
      title: "Bodyguard & Escolta",
      icon: "👤",
      color: "#a0a0b0",
      desc: "Segurança dedicada, adaptada ao seu risco.",
      items: ["Proteção pessoal VIP", "Acompanhamento em viagens", "Eventos e deslocações", "Proteção discreta armada", "Avaliação de ameaças", "Planos de segurança personalizados"]
    },
  };

  const c = content[page];
  if (!c) return null;

  return (
    <div style={{ minHeight: "100vh", background: "#0d0a08", paddingTop: "70px" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "4rem 2rem" }}>
        <button onClick={onBack} style={{
          background: "transparent", border: "1px solid rgba(201,162,39,0.4)",
          color: "#c9a227", padding: "8px 20px", cursor: "pointer",
          fontFamily: "'Cinzel', serif", fontSize: "0.8rem",
          marginBottom: "2.5rem", display: "flex", alignItems: "center", gap: "8px"
        }}>← Voltar</button>

        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div style={{
            width: "100px", height: "100px", margin: "0 auto 1.5rem",
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            background: `linear-gradient(135deg, ${c.color}, #5a4510)`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "2.5rem",
            boxShadow: `0 0 40px ${c.color}55`
          }}>{c.icon}</div>
          <h1 style={{
            fontFamily: "'Cinzel', serif", fontSize: "2rem",
            color: c.color, marginBottom: "1rem"
          }}>{c.title}</h1>
          <p style={{ color: "#ccc", fontSize: "1.1rem", lineHeight: 1.7 }}>{c.desc}</p>
        </div>

        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem"
        }}>
          {c.items.map((item, i) => (
            <div key={i} style={{
              background: "#1a0f0a",
              border: `1px solid ${c.color}44`,
              padding: "1.25rem 1.5rem",
              display: "flex", alignItems: "center", gap: "12px"
            }}>
              <span style={{ color: c.color, fontSize: "1.1rem" }}>✓</span>
              <span style={{ color: "#ddd", fontSize: "0.9rem" }}>{item}</span>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <button onClick={onBack} style={{
            background: `linear-gradient(135deg, ${c.color}, #8a6b10)`,
            border: "none", color: "#fff",
            fontFamily: "'Cinzel', serif", fontWeight: 700,
            padding: "14px 40px", cursor: "pointer",
            fontSize: "0.9rem", letterSpacing: "0.1em"
          }}>Aderir ao Serviço</button>
        </div>
      </div>
    </div>
  );
}

// ── Subscription Form ──────────────────────────────────
function AderirForm({ onBack }: { onBack: () => void }) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [data, setData] = useState({
    // Step 1 – Personal
    firstName: "", lastName: "", email: "", phone: "", mobile: "",
    company: "", address: "", city: "", postal: "",
    // Step 2 – Professional
    jobType: "", workLocation: "", riskHours: "", needsEscort: "",
    // Step 3 – Danger level
    dangerLevel: "",
    // Step 4 – Health
    healthStatus: "", diseases: "", medication: "", needsMedical: "",
    bloodType: "", emergencyContact: "", emergencyPhone: "", authorizeMedical: "",
  });

  const up = (k: string, v: string) => setData(d => ({ ...d, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ minHeight: "100vh", background: "#0d0a08", paddingTop: "70px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center", padding: "3rem" }}>
          <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>✅</div>
          <h2 style={{ fontFamily: "'Cinzel', serif", color: "#c9a227", fontSize: "1.8rem", marginBottom: "1rem" }}>Pedido Registado!</h2>
          <p style={{ color: "#ccc", fontSize: "1rem", lineHeight: 1.8, marginBottom: "2rem" }}>
            O seu pedido de adesão foi recebido com sucesso.<br />
            A nossa equipa entrará em contacto em breve.
          </p>
          <button onClick={onBack} style={{
            background: "linear-gradient(135deg, #c9a227, #8a6b10)",
            border: "none", color: "#fff",
            fontFamily: "'Cinzel', serif", padding: "12px 32px",
            cursor: "pointer", fontSize: "0.9rem"
          }}>Voltar ao Início</button>
        </div>
      </div>
    );
  }

  const steps = ["Dados Pessoais", "Perfil Profissional", "Grau de Perigo", "Saúde & Emergência"];

  return (
    <div style={{ minHeight: "100vh", background: "#0d0a08", paddingTop: "70px" }}>
      <div style={{ maxWidth: "700px", margin: "0 auto", padding: "3rem 1.5rem" }}>
        <button onClick={onBack} style={{
          background: "transparent", border: "1px solid rgba(201,162,39,0.4)",
          color: "#c9a227", padding: "8px 20px", cursor: "pointer",
          fontFamily: "'Cinzel', serif", fontSize: "0.8rem", marginBottom: "2rem"
        }}>← Voltar</button>

        <h1 style={{ fontFamily: "'Cinzel', serif", color: "#c9a227", fontSize: "1.6rem", textAlign: "center", marginBottom: "0.5rem" }}>
          Aderir ao Serviço
        </h1>
        <p style={{ color: "#aaa", textAlign: "center", marginBottom: "2rem", fontSize: "0.88rem" }}>
          Preencha todos os dados para garantir resposta rápida e eficaz.
        </p>

        {/* Step indicators */}
        <div style={{ display: "flex", gap: "0", marginBottom: "2.5rem" }}>
          {steps.map((s, i) => (
            <div key={i} style={{
              flex: 1, textAlign: "center", padding: "10px 4px",
              background: step === i + 1 ? "#c9a227" : step > i + 1 ? "#5a4510" : "#1a0f0a",
              border: "1px solid rgba(201,162,39,0.3)",
              cursor: step > i + 1 ? "pointer" : "default",
              transition: "background 0.2s"
            }} onClick={() => step > i + 1 && setStep(i + 1)}>
              <div style={{ fontSize: "0.65rem", color: step === i + 1 ? "#000" : "#aaa", fontWeight: 600, letterSpacing: "0.03em" }}>
                {i + 1}. {s.split(" ")[0]}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{
            background: "#f5f4f0", padding: "2rem", color: "#333"
          }}>
            {/* STEP 1 */}
            {step === 1 && (
              <>
                <h3 style={{ fontFamily: "'Cinzel', serif", marginBottom: "1.5rem", color: "#222", borderBottom: "2px solid #333", paddingBottom: "0.5rem" }}>
                  Dados Pessoais
                </h3>
                <Row2>
                  <Field label="Primeiro Nome" placeholder="Primeiro Nome" value={data.firstName} onChange={v => up("firstName", v)} required />
                  <Field label="Último Nome" placeholder="Último Nome" value={data.lastName} onChange={v => up("lastName", v)} required />
                </Row2>
                <Field label="E-mail" type="email" placeholder="email@exemplo.com" value={data.email} onChange={v => up("email", v)} required full />
                <Row2>
                  <Field label="Telefone" placeholder="(000) 000-000" value={data.phone} onChange={v => up("phone", v)} />
                  <Field label="Telemóvel" placeholder="(000) 000-000" value={data.mobile} onChange={v => up("mobile", v)} required />
                </Row2>
                <Field label="Empresa / Organização" placeholder="Nome da empresa (opcional)" value={data.company} onChange={v => up("company", v)} full />
                <Field label="Morada" placeholder="Rua, nº" value={data.address} onChange={v => up("address", v)} full />
                <Row2>
                  <Field label="Cidade" placeholder="Lisboa" value={data.city} onChange={v => up("city", v)} required />
                  <Field label="Código Postal" placeholder="0000-000" value={data.postal} onChange={v => up("postal", v)} />
                </Row2>
              </>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <>
                <h3 style={{ fontFamily: "'Cinzel', serif", marginBottom: "1.5rem", color: "#222", borderBottom: "2px solid #333", paddingBottom: "0.5rem" }}>
                  Perfil Profissional
                </h3>
                <SelectField label="Tipo de Trabalho" value={data.jobType} onChange={v => up("jobType", v)} required
                  options={["Empresário / CEO", "Político / Figura Pública", "Jornalista", "Advogado / Magistrado", "Médico / Profissional de Saúde", "Transporte de Valores", "Outro"]} />
                <Field label="Local Habitual de Actividade" placeholder="Ex: Lisboa, escritório, viagens frequentes" value={data.workLocation} onChange={v => up("workLocation", v)} full />
                <Field label="Horários de Risco" placeholder="Ex: noite, madrugada, fins de semana" value={data.riskHours} onChange={v => up("riskHours", v)} full />
                <SelectField label="Necessidade de Escolta / Vigilância" value={data.needsEscort} onChange={v => up("needsEscort", v)} required
                  options={["Escolta diária", "Escolta ocasional", "Vigilância residencial", "Vigilância empresarial", "Bodyguard permanente", "Apenas botão de pânico"]} />
              </>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <>
                <h3 style={{ fontFamily: "'Cinzel', serif", marginBottom: "1.5rem", color: "#222", borderBottom: "2px solid #333", paddingBottom: "0.5rem" }}>
                  Grau de Perigo
                </h3>
                <p style={{ fontSize: "0.85rem", color: "#555", marginBottom: "1.5rem" }}>
                  Seleccione o nível que melhor descreve a sua situação actual. Este dado é usado para priorizar a resposta e a equipa enviada.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {[
                    { val: "baixo", label: "🟢 Baixo", desc: "Sem ameaças conhecidas. Precaução geral.", color: "#2e7d32" },
                    { val: "medio", label: "🟡 Médio", desc: "Situações de risco ocasional. Atenção reforçada.", color: "#f57f17" },
                    { val: "alto", label: "🟠 Alto", desc: "Ameaças identificadas. Proteção contínua necessária.", color: "#e65100" },
                    { val: "critico", label: "🔴 Crítico", desc: "Perigo imediato. Resposta urgente prioritária.", color: "#c62828" },
                  ].map(opt => (
                    <label key={opt.val} style={{
                      display: "flex", alignItems: "center", gap: "12px",
                      padding: "14px 16px",
                      border: `2px solid ${data.dangerLevel === opt.val ? opt.color : "#ddd"}`,
                      background: data.dangerLevel === opt.val ? `${opt.color}15` : "#fff",
                      cursor: "pointer", transition: "all 0.15s"
                    }}>
                      <input type="radio" name="danger" value={opt.val}
                        checked={data.dangerLevel === opt.val}
                        onChange={() => up("dangerLevel", opt.val)}
                        style={{ accentColor: opt.color, width: "18px", height: "18px" }} />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>{opt.label}</div>
                        <div style={{ fontSize: "0.8rem", color: "#666" }}>{opt.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </>
            )}

            {/* STEP 4 */}
            {step === 4 && (
              <>
                <h3 style={{ fontFamily: "'Cinzel', serif", marginBottom: "1.5rem", color: "#222", borderBottom: "2px solid #333", paddingBottom: "0.5rem" }}>
                  Informações de Saúde & Emergência
                </h3>
                <p style={{ fontSize: "0.8rem", color: "#555", marginBottom: "1.5rem", background: "#fff3cd", padding: "10px", border: "1px solid #ffc107" }}>
                  🔒 Dados protegidos — disponíveis apenas em caso de emergência médica.
                </p>
                <SelectField label="Estado Geral de Saúde" value={data.healthStatus} onChange={v => up("healthStatus", v)}
                  options={["Excelente", "Bom", "Razoável", "Com condições crónicas", "Em tratamento"]} />
                <Field label="Doenças Relevantes" placeholder="Ex: diabetes, hipertensão, epilepsia..." value={data.diseases} onChange={v => up("diseases", v)} full />
                <Field label="Medicação Regular" placeholder="Nome dos medicamentos e dosagem" value={data.medication} onChange={v => up("medication", v)} full />
                <SelectField label="Necessidade de Apoio Médico Urgente" value={data.needsMedical} onChange={v => up("needsMedical", v)}
                  options={["Não", "Sim — por doença crónica", "Sim — por lesão/acidente", "Sim — risco cardíaco"]} />
                <Row2>
                  <SelectField label="Grupo Sanguíneo" value={data.bloodType} onChange={v => up("bloodType", v)} required
                    options={["A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−", "Desconhecido"]} />
                  <SelectField label="Autorização Médica" value={data.authorizeMedical} onChange={v => up("authorizeMedical", v)} required
                    options={["Sim, autorizo intervenção médica", "Não autorizo sem consentimento escrito"]} />
                </Row2>
                <Row2>
                  <Field label="Contacto de Emergência (Nome)" placeholder="Nome completo" value={data.emergencyContact} onChange={v => up("emergencyContact", v)} required />
                  <Field label="Telemóvel de Emergência" placeholder="(000) 000-000" value={data.emergencyPhone} onChange={v => up("emergencyPhone", v)} required />
                </Row2>
              </>
            )}

            {/* Navigation */}
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "2rem", gap: "1rem" }}>
              {step > 1 ? (
                <button type="button" onClick={() => setStep(s => s - 1)} style={{
                  background: "#555", border: "none", color: "#fff",
                  padding: "12px 28px", cursor: "pointer", fontFamily: "'Cinzel', serif", fontSize: "0.85rem"
                }}>← Anterior</button>
              ) : <div />}

              {step < 4 ? (
                <button type="button" onClick={() => setStep(s => s + 1)} style={{
                  background: "linear-gradient(135deg, #c9a227, #8a6b10)",
                  border: "none", color: "#fff",
                  padding: "12px 28px", cursor: "pointer",
                  fontFamily: "'Cinzel', serif", fontSize: "0.85rem", fontWeight: 600
                }}>Seguinte →</button>
              ) : (
                <button type="submit" style={{
                  background: "linear-gradient(135deg, #2a6b2a, #1a4a1a)",
                  border: "none", color: "#fff",
                  padding: "12px 36px", cursor: "pointer",
                  fontFamily: "'Cinzel', serif", fontSize: "0.95rem", fontWeight: 700,
                  letterSpacing: "0.05em"
                }}>✓ Submeter Pedido</button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Form helpers ───────────────────────────────────────
function Field({ label, placeholder, value, onChange, type = "text", required, full }:
  { label: string; placeholder?: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean; full?: boolean }) {
  return (
    <div style={{ marginBottom: "1.1rem", width: full ? "100%" : undefined }}>
      <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, marginBottom: "0.35rem", color: "#444" }}>
        {label}{required && <span style={{ color: "#c00" }}> *</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        required={required}
        onChange={e => onChange(e.target.value)}
        style={{
          width: "100%", padding: "9px 12px",
          border: "1px solid #ccc", background: "#fff",
          fontSize: "0.85rem", color: "#333", outline: "none",
          fontFamily: "'Open Sans', sans-serif", boxSizing: "border-box"
        }}
      />
    </div>
  );
}

function SelectField({ label, value, onChange, options, required }:
  { label: string; value: string; onChange: (v: string) => void; options: string[]; required?: boolean }) {
  return (
    <div style={{ marginBottom: "1.1rem" }}>
      <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, marginBottom: "0.35rem", color: "#444" }}>
        {label}{required && <span style={{ color: "#c00" }}> *</span>}
      </label>
      <select value={value} required={required} onChange={e => onChange(e.target.value)} style={{
        width: "100%", padding: "9px 12px",
        border: "1px solid #ccc", background: "#fff",
        fontSize: "0.85rem", color: "#333", outline: "none",
        fontFamily: "'Open Sans', sans-serif", boxSizing: "border-box"
      }}>
        <option value="">Seleccionar...</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

function Row2({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
      {children}
    </div>
  );
}

// ── Main Export ────────────────────────────────────────
export default function Index() {
  const [page, setPage] = useState<Page>("home");
  const [panicOpen, setPanicOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  if (page === "aderir") return <AderirForm onBack={() => setPage("home")} />;
  if (page === "seguranca" || page === "medica" || page === "bodyguard") {
    return <ServicePage page={page} onBack={() => setPage("home")} />;
  }

  return (
    <div style={{ fontFamily: "'Open Sans', sans-serif", background: "#0d0a08", color: "#fff", minHeight: "100vh" }}>
      {panicOpen && <PanicModal onClose={() => setPanicOpen(false)} />}

      {/* ── NAVBAR ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: "linear-gradient(to bottom, rgba(8,5,3,0.98), rgba(8,5,3,0.88))",
        borderBottom: "1px solid rgba(201,162,39,0.25)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 2rem", height: "72px"
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }} onClick={() => setPage("home")}>
          <img src="/legion-logo.png" alt="Legion Protect" style={{ height: "52px", width: "52px", objectFit: "contain" }} />
          <div>
            <div style={{ fontFamily: "'Cinzel', serif", fontWeight: 900, fontSize: "1.15rem", letterSpacing: "0.18em", color: "#c9a227", lineHeight: 1 }}>LEGION</div>
            <div style={{ fontFamily: "'Cinzel', serif", fontWeight: 400, fontSize: "0.7rem", letterSpacing: "0.3em", color: "#d4a017" }}>PROTECT</div>
          </div>
        </div>

        {/* Desktop Nav */}
        <div style={{ display: "flex", alignItems: "stretch", height: "72px" }}>
          {[
            { label: "Segurança &\nProteção", action: () => setPage("seguranca") },
            { label: "Emergência\nMédica", action: () => setPage("medica") },
            { label: "Bodyguard &\nEscolta", action: () => setPage("bodyguard") },
            { label: "Botão de\nPânico", action: () => setPanicOpen(true), isRed: true },
          ].map((item, i) => (
            <button key={i} onClick={item.action} style={{
              background: item.isRed ? "rgba(180,20,0,0.15)" : "transparent",
              border: "none",
              borderLeft: "1px solid rgba(201,162,39,0.15)",
              color: item.isRed ? "#ff6644" : "#ccc",
              fontSize: "0.68rem", fontWeight: 600,
              letterSpacing: "0.04em", textTransform: "uppercase",
              whiteSpace: "pre-line", textAlign: "center",
              padding: "0 18px", cursor: "pointer",
              lineHeight: 1.4, transition: "color 0.2s, background 0.2s",
              height: "72px",
              fontFamily: "'Open Sans', sans-serif"
            }}
              onMouseOver={e => {
                e.currentTarget.style.color = item.isRed ? "#ff4422" : "#c9a227";
                if (item.isRed) e.currentTarget.style.background = "rgba(220,30,0,0.25)";
              }}
              onMouseOut={e => {
                e.currentTarget.style.color = item.isRed ? "#ff6644" : "#ccc";
                if (item.isRed) e.currentTarget.style.background = "rgba(180,20,0,0.15)";
              }}
            >{item.label}</button>
          ))}
          <button onClick={() => setPage("aderir")} style={{
            background: "linear-gradient(135deg, #c9a227, #8a6b10)",
            border: "none", color: "#fff",
            fontFamily: "'Cinzel', serif", fontWeight: 700,
            fontSize: "0.7rem", letterSpacing: "0.08em",
            padding: "0 20px", cursor: "pointer",
            marginLeft: "12px", transition: "opacity 0.2s"
          }}
            onMouseOver={e => e.currentTarget.style.opacity = "0.85"}
            onMouseOut={e => e.currentTarget.style.opacity = "1"}
          >ADERIR AO{"\n"}SERVIÇO</button>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} style={{
          display: "none", background: "none", border: "none",
          color: "#c9a227", fontSize: "1.6rem", cursor: "pointer"
        }} className="ham-btn">☰</button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: "fixed", top: "72px", left: 0, right: 0, zIndex: 999,
          background: "rgba(8,5,3,0.98)", borderBottom: "1px solid rgba(201,162,39,0.2)",
          padding: "1rem 1.5rem"
        }}>
          {[
            { label: "Segurança & Proteção", action: () => { setPage("seguranca"); setMenuOpen(false); } },
            { label: "Emergência Médica", action: () => { setPage("medica"); setMenuOpen(false); } },
            { label: "Bodyguard & Escolta", action: () => { setPage("bodyguard"); setMenuOpen(false); } },
            { label: "🔴 Botão de Pânico", action: () => { setPanicOpen(true); setMenuOpen(false); } },
            { label: "ADERIR AO SERVIÇO", action: () => { setPage("aderir"); setMenuOpen(false); } },
          ].map((item, i) => (
            <button key={i} onClick={item.action} style={{
              display: "block", width: "100%", textAlign: "left",
              background: "none", border: "none", borderBottom: "1px solid rgba(201,162,39,0.1)",
              color: "#ccc", padding: "14px 0", fontSize: "0.9rem", cursor: "pointer"
            }}>{item.label}</button>
          ))}
        </div>
      )}

      {/* ── HERO ── */}
      <section style={{
        minHeight: "100vh", paddingTop: "72px",
        position: "relative", display: "flex", alignItems: "center", overflow: "hidden"
      }}>
        {/* BG layers */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #0a0603 0%, #1c1008 40%, #251508 70%, #0a0603 100%)" }} />
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23c9a227' fill-opacity='0.025'%3E%3Cpath d='M40 0 L80 20 L80 60 L40 80 L0 60 L0 20 Z'/%3E%3C/g%3E%3C/svg%3E\")"
        }} />
        {/* Right guard atmospheric */}
        <div style={{
          position: "absolute", right: 0, top: "72px", bottom: 0, width: "55%",
          background: "linear-gradient(to left, rgba(25,14,6,0.5) 0%, rgba(10,6,3,0.85) 100%)"
        }} />
        <div style={{
          position: "absolute", right: "8%", top: "20%",
          width: "300px", height: "400px",
          background: "radial-gradient(ellipse, rgba(201,162,39,0.06) 0%, transparent 70%)",
          filter: "blur(40px)"
        }} />

        <div style={{ position: "relative", zIndex: 1, padding: "0 7% 0 6%", maxWidth: "580px" }}>
          {/* Logo in hero */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "2.5rem" }}>
            <img src="/legion-logo.png" alt="Legion Protect" style={{ height: "80px", width: "80px", objectFit: "contain" }} />
            <div>
              <div style={{ fontFamily: "'Cinzel', serif", fontWeight: 900, fontSize: "1.8rem", letterSpacing: "0.15em", color: "#c9a227", lineHeight: 1 }}>LEGION</div>
              <div style={{ fontFamily: "'Cinzel', serif", fontWeight: 400, fontSize: "1rem", letterSpacing: "0.35em", color: "#d4a017" }}>PROTECT</div>
              <div style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "0.7rem", color: "#aaa", letterSpacing: "0.1em", marginTop: "4px" }}>
                Proteção imediata. Resposta em minutos.
              </div>
            </div>
          </div>

          <h1 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(1.8rem, 4.5vw, 3rem)",
            fontWeight: 700, lineHeight: 1.25,
            marginBottom: "1.25rem",
            textShadow: "2px 2px 20px rgba(0,0,0,0.9)"
          }}>
            Segurança Profissional<br />e Emergência
          </h1>
          <p style={{ color: "#bbb", fontSize: "1rem", lineHeight: 1.8, marginBottom: "2rem" }}>
            Protegemos a sua vida 24/7. Resposta em até <strong style={{ color: "#c9a227" }}>10 minutos</strong>.
          </p>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <button onClick={() => setPage("aderir")} style={{
              background: "linear-gradient(135deg, #c9a227, #8a6b10)",
              border: "none", color: "#fff",
              fontFamily: "'Cinzel', serif", fontWeight: 700,
              fontSize: "0.9rem", letterSpacing: "0.1em",
              padding: "15px 36px", cursor: "pointer",
              boxShadow: "0 4px 24px rgba(201,162,39,0.35)",
              transition: "transform 0.2s, box-shadow 0.2s"
            }}
              onMouseOver={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(201,162,39,0.5)"; }}
              onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(201,162,39,0.35)"; }}
            >ADERIR AO SERVIÇO</button>

            <button onClick={() => setPanicOpen(true)} style={{
              background: "radial-gradient(circle, #cc2200, #880000)",
              border: "2px solid rgba(255,80,40,0.4)",
              color: "#fff", fontFamily: "'Cinzel', serif",
              fontWeight: 700, fontSize: "0.9rem",
              padding: "15px 30px", cursor: "pointer",
              boxShadow: "0 4px 24px rgba(220,50,0,0.4)",
              transition: "box-shadow 0.2s"
            }}
              onMouseOver={e => e.currentTarget.style.boxShadow = "0 8px 40px rgba(220,50,0,0.7)"}
              onMouseOut={e => e.currentTarget.style.boxShadow = "0 4px 24px rgba(220,50,0,0.4)"}
            >⏻ EMERGÊNCIA</button>
          </div>
        </div>
      </section>

      {/* ── 4 SHIELD CARDS ── */}
      <section style={{
        background: "linear-gradient(to bottom, #0d0a08, #100c07)",
        padding: "5rem 4%",
        borderTop: "1px solid rgba(201,162,39,0.15)"
      }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "1.6rem", color: "#c9a227", letterSpacing: "0.08em" }}>
            Os Nossos Serviços
          </h2>
          <div style={{ width: "60px", height: "2px", background: "linear-gradient(to right, transparent, #c9a227, transparent)", margin: "0.75rem auto 0" }} />
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: "1.5rem", maxWidth: "1200px", margin: "0 auto"
        }}>
          {[
            {
              icon: "🛡", color: "#c9a227", borderColor: "rgba(201,162,39,0.4)",
              title: "Segurança & Proteção",
              desc: "Proteção contínua, discreta e profissional.",
              items: ["Segurança pessoal", "Vigilância preventiva", "Monitorização remota"],
              action: () => setPage("seguranca"),
              cta: "Ver Serviço"
            },
            {
              icon: "✚", color: "#e8e8e8", borderColor: "rgba(230,230,230,0.3)",
              title: "Emergência Médica",
              desc: "Cuidamos da sua vida quando cada segundo conta.",
              items: ["Intervenção urgente", "Apoio médico 24/7", "Coordenação com hospitais"],
              action: () => setPage("medica"),
              cta: "Ver Serviço"
            },
            {
              icon: "👤", color: "#a0a8b8", borderColor: "rgba(160,168,184,0.3)",
              title: "Bodyguard & Escolta",
              desc: "Segurança dedicada, adaptada ao seu risco.",
              items: ["Protecção VIP", "Escolta em viagens", "Eventos e deslocações"],
              action: () => setPage("bodyguard"),
              cta: "Ver Serviço"
            },
            {
              icon: "⏻", color: "#ff4422", borderColor: "rgba(220,50,0,0.5)",
              title: "Botão de Pânico",
              desc: "Um clique. Uma resposta imediata.",
              items: ["Activação instantânea", "Localização automática", "Resposta ≤ 10 min"],
              action: () => setPanicOpen(true),
              cta: "ACTIVAR AGORA",
              isPanic: true
            },
          ].map((svc, i) => (
            <div key={i} onClick={svc.action} style={{
              background: svc.isPanic ? "linear-gradient(135deg, #200808, #140404)" : "linear-gradient(135deg, #1e1410, #140e0a)",
              border: `1px solid ${svc.borderColor}`,
              padding: "2rem 1.5rem",
              display: "flex", flexDirection: "column", alignItems: "center",
              textAlign: "center", gap: "0.85rem",
              cursor: "pointer",
              transition: "transform 0.2s, border-color 0.2s, box-shadow 0.2s"
            }}
              onMouseOver={e => {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 12px 40px ${svc.isPanic ? "rgba(220,50,0,0.3)" : "rgba(201,162,39,0.2)"}`;
                (e.currentTarget as HTMLDivElement).style.borderColor = svc.isPanic ? "rgba(255,60,30,0.7)" : svc.color + "aa";
              }}
              onMouseOut={e => {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                (e.currentTarget as HTMLDivElement).style.borderColor = svc.borderColor;
              }}
            >
              {/* Shield icon */}
              <div style={{
                width: "80px", height: "90px", position: "relative",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <svg viewBox="0 0 80 90" width="80" height="90" style={{ position: "absolute", top: 0, left: 0 }}>
                  <path d="M40 2 L78 18 L78 50 Q78 78 40 88 Q2 78 2 50 L2 18 Z"
                    fill={`${svc.color}18`}
                    stroke={svc.color}
                    strokeWidth="2"
                    opacity="0.9"
                  />
                </svg>
                <span style={{ fontSize: "1.8rem", position: "relative", zIndex: 1, filter: `drop-shadow(0 0 8px ${svc.color}88)` }}>{svc.icon}</span>
              </div>

              <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: "0.95rem", fontWeight: 700, color: svc.color, letterSpacing: "0.04em" }}>
                {svc.title}
              </h3>
              <p style={{ fontSize: "0.8rem", color: "#aaa", lineHeight: 1.6 }}>{svc.desc}</p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, width: "100%" }}>
                {svc.items.map((item, j) => (
                  <li key={j} style={{
                    fontSize: "0.78rem", color: "#999",
                    padding: "4px 0",
                    borderBottom: j < svc.items.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none"
                  }}>
                    <span style={{ color: svc.color, marginRight: "6px" }}>›</span>{item}
                  </li>
                ))}
              </ul>
              <div style={{
                background: svc.isPanic ? "linear-gradient(135deg, #cc2200, #880000)" : `linear-gradient(135deg, ${svc.color}, #8a6b10)`,
                color: "#fff", padding: "8px 22px",
                fontFamily: "'Cinzel', serif", fontWeight: 700,
                fontSize: "0.72rem", letterSpacing: "0.06em",
                marginTop: "0.5rem"
              }}>{svc.cta}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── EMERGENCY SECTION ── */}
      <section id="panico" style={{
        background: "linear-gradient(135deg, #120505, #0d0a08)",
        padding: "6rem 6%",
        borderTop: "1px solid rgba(220,50,0,0.2)",
        display: "flex", alignItems: "center",
        justifyContent: "center", gap: "5rem", flexWrap: "wrap"
      }}>
        {/* Panic Button */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.5rem" }}>
          <button onClick={() => setPanicOpen(true)} style={{
            width: "220px", height: "220px", borderRadius: "50%",
            background: "radial-gradient(circle at 35% 30%, #ff6b35, #cc2200, #7a0000)",
            border: "5px solid rgba(255,80,40,0.35)",
            boxShadow: "0 0 50px rgba(220,50,0,0.65), 0 0 100px rgba(220,50,0,0.3), inset 0 3px 12px rgba(255,140,80,0.3)",
            cursor: "pointer",
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            gap: "4px",
            transition: "box-shadow 0.3s, transform 0.2s",
            position: "relative"
          }}
            onMouseOver={e => {
              e.currentTarget.style.boxShadow = "0 0 80px rgba(255,60,20,0.9), 0 0 150px rgba(220,50,0,0.5), inset 0 3px 12px rgba(255,140,80,0.3)";
              e.currentTarget.style.transform = "scale(1.04)";
            }}
            onMouseOut={e => {
              e.currentTarget.style.boxShadow = "0 0 50px rgba(220,50,0,0.65), 0 0 100px rgba(220,50,0,0.3), inset 0 3px 12px rgba(255,140,80,0.3)";
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            <div style={{ fontSize: "3rem", lineHeight: 1 }}>⏻</div>
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: "0.65rem", letterSpacing: "0.15em", color: "#ffccaa", fontWeight: 700 }}>BOTÃO DE</div>
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: "0.65rem", letterSpacing: "0.15em", color: "#ffccaa", fontWeight: 700 }}>EMERGÊNCIA</div>
            {/* Pulse ring */}
            <div style={{
              position: "absolute", inset: "-14px", borderRadius: "50%",
              border: "2px solid rgba(220,50,0,0.35)",
              animation: "pulse-ring 2.2s ease-in-out infinite"
            }} />
          </button>
        </div>

        {/* Text */}
        <div style={{ maxWidth: "460px" }}>
          <p style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(1.3rem, 3vw, 1.9rem)",
            lineHeight: 1.8, color: "#e8d5aa",
            letterSpacing: "0.05em", textAlign: "center"
          }}>
            A nossa equipa<br />
            está pronta para<br />
            responder de<br />
            imediato.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "2rem" }}>
            {[
              { icon: "🚑", label: "Equipa Médica — 24/7" },
              { icon: "🛡", label: "Segurança — Resposta imediata" },
              { icon: "👤", label: "Bodyguard — Deslocamento em minutos" },
            ].map((item, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: "12px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(220,50,0,0.2)",
                padding: "10px 16px"
              }}>
                <span style={{ fontSize: "1.2rem" }}>{item.icon}</span>
                <span style={{ color: "#ddd", fontSize: "0.88rem" }}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{
        background: "#080503",
        padding: "5rem 4%",
        borderTop: "1px solid rgba(201,162,39,0.12)"
      }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "1.3rem", color: "#c9a227", letterSpacing: "0.1em" }}>
            Porquê a LegionProtect?
          </h2>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "1.5rem", maxWidth: "1100px", margin: "0 auto"
        }}>
          {[
            { num: "≤10", unit: "min", label: "Tempo de resposta garantido" },
            { num: "24", unit: "/7", label: "Disponibilidade total" },
            { num: "100%", unit: "", label: "Equipas certificadas" },
            { num: "3", unit: "equipas", label: "Médica, Segurança e Bodyguard" },
          ].map((s, i) => (
            <div key={i} style={{
              background: "#1a0f0a",
              border: "1px solid rgba(201,162,39,0.2)",
              padding: "2rem 1.5rem", textAlign: "center"
            }}>
              <div style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "2.5rem", fontWeight: 900,
                color: "#c9a227", lineHeight: 1
              }}>{s.num}<span style={{ fontSize: "1.2rem" }}>{s.unit}</span></div>
              <div style={{ color: "#aaa", fontSize: "0.82rem", marginTop: "0.75rem", lineHeight: 1.5 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ADERIR ── */}
      <section style={{
        background: "linear-gradient(135deg, #1a0f08, #0d0a08)",
        padding: "5rem 4%",
        borderTop: "1px solid rgba(201,162,39,0.15)",
        textAlign: "center"
      }}>
        <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "1.8rem", color: "#fff", marginBottom: "1rem" }}>
          Proteja-se Agora
        </h2>
        <p style={{ color: "#aaa", fontSize: "1rem", marginBottom: "2.5rem", maxWidth: "500px", margin: "0 auto 2.5rem", lineHeight: 1.7 }}>
          Acesso imediato ao suporte da LegionProtect. Preencha o formulário e a nossa equipa entra em contacto em minutos.
        </p>
        <button onClick={() => setPage("aderir")} style={{
          background: "linear-gradient(135deg, #c9a227, #8a6b10)",
          border: "none", color: "#fff",
          fontFamily: "'Cinzel', serif", fontWeight: 700,
          fontSize: "1.1rem", letterSpacing: "0.12em",
          padding: "18px 56px", cursor: "pointer",
          boxShadow: "0 6px 30px rgba(201,162,39,0.4)",
          transition: "transform 0.2s"
        }}
          onMouseOver={e => e.currentTarget.style.transform = "translateY(-3px)"}
          onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}
        >ADERIR AO SERVIÇO</button>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{
        background: "#050302",
        borderTop: "1px solid rgba(201,162,39,0.2)",
        padding: "2.5rem 4%"
      }}>
        <div style={{
          maxWidth: "1200px", margin: "0 auto",
          display: "flex", justifyContent: "space-between",
          alignItems: "flex-start", flexWrap: "wrap", gap: "2rem"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <img src="/legion-logo.png" alt="" style={{ height: "44px", width: "44px", objectFit: "contain" }} />
            <div>
              <div style={{ fontFamily: "'Cinzel', serif", fontWeight: 700, fontSize: "1rem", color: "#c9a227" }}>LEGION</div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: "0.65rem", letterSpacing: "0.25em", color: "#d4a017" }}>PROTECT</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", textAlign: "right" }}>
            {["Contactos", "Política de Privacidade", "Política de Cookies", "Projectos"].map((l, i) => (
              <a key={i} href="#" style={{ color: "#888", textDecoration: "none", fontSize: "0.82rem", transition: "color 0.2s" }}
                onMouseOver={e => e.currentTarget.style.color = "#c9a227"}
                onMouseOut={e => e.currentTarget.style.color = "#888"}
              >{l}</a>
            ))}
          </div>
        </div>
        <div style={{
          maxWidth: "1200px", margin: "1.5rem auto 0",
          paddingTop: "1.5rem",
          borderTop: "1px solid rgba(201,162,39,0.1)",
          textAlign: "center", color: "#555", fontSize: "0.78rem"
        }}>
          © 2026 LegionProtect Portugal. Todos os direitos reservados.
        </div>
      </footer>

      <style>{`
        @keyframes pulse-ring {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.06); }
        }
        @media (max-width: 900px) {
          .ham-btn { display: flex !important; }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
      `}</style>
    </div>
  );
}
