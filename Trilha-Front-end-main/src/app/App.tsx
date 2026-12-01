import { useState } from "react";
import {
  Shield,
  Settings,
  LogIn,
  UserPlus,
  Image,
  FileText,
  Link2,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Loader2,
  Upload,
  RotateCcw,
} from "lucide-react";

type ContentType = "image" | "text" | "link";
type VerifyState = "idle" | "loading" | "result";
type Verdict = "verdadeiro" | "suspeito" | "falso";

interface VerificationResult {
  verdict: Verdict;
  confidence: number;
  summary: string;
  details: string[];
}

const MOCK_RESULTS: Record<ContentType, VerificationResult> = {
  image: {
    verdict: "suspeito",
    confidence: 71,
    summary: "A imagem apresenta sinais de manipulação digital.",
    details: [
      "Inconsistências detectadas nos metadados EXIF",
      "Artefatos de compressão atípicos na região central",
      "Análise de ruído indica possível edição",
    ],
  },
  text: {
    verdict: "falso",
    confidence: 89,
    summary: "O conteúdo contradiz fontes verificadas e dados oficiais.",
    details: [
      "Afirmações não corroboradas por fontes primárias",
      "Linguagem emocional característica de desinformação",
      "Dados numéricos divergem de registros oficiais",
    ],
  },
  link: {
    verdict: "verdadeiro",
    confidence: 94,
    summary: "Fonte confiável com histórico verificado de publicações.",
    details: [
      "Domínio com mais de 15 anos de atividade",
      "Referências cruzadas confirmadas em 12 fontes",
      "Sem histórico de conteúdo removido por violação",
    ],
  },
};

const CARDS = [
  {
    type: "image" as ContentType,
    label: "Imagem",
    emoji: "🖼️",
    Icon: Image,
    description: "Verifique a autenticidade de imagens e detecte manipulações",
    inputLabel: "Carregue uma imagem",
    inputHint: "PNG, JPG, WEBP — até 10 MB",
  },
  {
    type: "text" as ContentType,
    label: "Texto",
    emoji: "📝",
    Icon: FileText,
    description: "Cheque fatos em artigos, notícias e publicações em redes sociais",
    inputLabel: "Cole o texto aqui",
    inputHint: "Mínimo 20 caracteres para análise",
  },
  {
    type: "link" as ContentType,
    label: "Link",
    emoji: "🔗",
    Icon: Link2,
    description: "Valide fontes e verifique a credibilidade de URLs",
    inputLabel: "Cole o link aqui",
    inputHint: "Ex: https://example.com/artigo",
  },
];

const VERDICT_CONFIG: Record<
  Verdict,
  { label: string; color: string; bg: string; Icon: typeof CheckCircle2 }
> = {
  verdadeiro: {
    label: "Verdadeiro",
    color: "text-emerald-700",
    bg: "bg-emerald-50 border-emerald-200",
    Icon: CheckCircle2,
  },
  suspeito: {
    label: "Suspeito",
    color: "text-amber-700",
    bg: "bg-amber-50 border-amber-200",
    Icon: AlertTriangle,
  },
  falso: {
    label: "Falso",
    color: "text-red-700",
    bg: "bg-red-50 border-red-200",
    Icon: XCircle,
  },
};

export default function App() {
  const [selected, setSelected] = useState<ContentType | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [verifyState, setVerifyState] = useState<VerifyState>("idle");
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  const handleCardSelect = (type: ContentType) => {
    setSelected(type);
    setInputValue("");
    setVerifyState("idle");
    setResult(null);
    setUploadedFile(null);
  };

  const handleVerify = () => {
    if (!selected) return;
    setVerifyState("loading");
    setTimeout(() => {
      setResult(MOCK_RESULTS[selected]);
      setVerifyState("result");
    }, 2200);
  };

  const handleReset = () => {
    setVerifyState("idle");
    setResult(null);
    setInputValue("");
    setUploadedFile(null);
  };

  const canVerify =
    selected !== null &&
    (selected === "image"
      ? uploadedFile !== null
      : inputValue.trim().length >= 5);

  const selectedCard = CARDS.find((c) => c.type === selected);

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ fontFamily: "'Inter', sans-serif", background: "var(--background)" }}
    >
      {/* Sidebar */}
      <aside className="w-[72px] bg-[#0C0C0E] flex flex-col items-center py-5 flex-shrink-0 relative z-10">
        {/* Logo */}
        <div className="flex flex-col items-center gap-1 mb-6">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span
            className="text-[8px] text-white/40 uppercase tracking-[0.15em] font-medium"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Veris
          </span>
        </div>

        {/* Nav spacer */}
        <div className="flex-1" />

        {/* Config */}
        <div className="flex flex-col items-center gap-1">
          <button className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors group">
            <Settings className="w-4 h-4 text-white/40 group-hover:text-white/70 transition-colors" />
          </button>
          <span
            className="text-[8px] text-white/30 uppercase tracking-[0.1em]"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            config
          </span>
        </div>
      </aside>

      {/* Main */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between px-8 py-4 flex-shrink-0">
          <div>
            <h1 className="text-lg font-semibold text-foreground">
              Verificação de Veracidade
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              IA analisa a autenticidade do conteúdo em tempo real
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-card transition-colors">
              <LogIn className="w-3.5 h-3.5" />
              Entrar
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-foreground text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
              <UserPlus className="w-3.5 h-3.5" />
              Cadastrar
            </button>
          </div>
        </header>

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto px-8 pb-8">
          {/* Selection cards */}
          <div className="grid grid-cols-3 gap-4 mb-6 max-w-3xl">
            {CARDS.map((card) => {
              const isSelected = selected === card.type;
              return (
                <button
                  key={card.type}
                  onClick={() => handleCardSelect(card.type)}
                  className={[
                    "bg-card rounded-2xl p-5 flex flex-col items-center text-center transition-all duration-200 cursor-pointer select-none",
                    isSelected
                      ? "ring-2 ring-foreground shadow-lg scale-[1.02]"
                      : "hover:shadow-md hover:scale-[1.01] shadow-sm",
                  ].join(" ")}
                >
                  <span className="text-sm font-semibold text-foreground mb-3">
                    {card.label}
                  </span>
                  <div className="w-14 h-14 rounded-full bg-background flex items-center justify-center mb-3">
                    <span className="text-2xl leading-none">{card.emoji}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {card.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Input panel */}
          {selected && verifyState !== "result" && selectedCard && (
            <div className="max-w-3xl bg-card rounded-2xl shadow-sm p-6 mb-4 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <selectedCard.Icon className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-semibold text-foreground">
                    {selectedCard.inputLabel}
                  </span>
                </div>
                <span
                  className="text-[11px] text-muted-foreground"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {selectedCard.inputHint}
                </span>
              </div>

              {selected === "image" ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragOver(true);
                  }}
                  onDragLeave={() => setIsDragOver(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragOver(false);
                    const file = e.dataTransfer.files[0];
                    if (file) setUploadedFile(file.name);
                  }}
                  className={[
                    "border-2 border-dashed rounded-xl p-8 flex flex-col items-center gap-3 transition-colors cursor-pointer",
                    isDragOver
                      ? "border-foreground bg-muted/30"
                      : uploadedFile
                      ? "border-emerald-400 bg-emerald-50"
                      : "border-border hover:border-muted-foreground",
                  ].join(" ")}
                  onClick={() => {
                    const el = document.createElement("input");
                    el.type = "file";
                    el.accept = "image/*";
                    el.onchange = (ev) => {
                      const f = (ev.target as HTMLInputElement).files?.[0];
                      if (f) setUploadedFile(f.name);
                    };
                    el.click();
                  }}
                >
                  {uploadedFile ? (
                    <>
                      <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                      <p className="text-sm font-medium text-foreground">{uploadedFile}</p>
                      <p className="text-xs text-muted-foreground">Arquivo pronto para análise</p>
                    </>
                  ) : (
                    <>
                      <Upload className="w-8 h-8 text-muted-foreground" />
                      <p className="text-sm font-medium text-foreground">
                        Arraste aqui ou clique para selecionar
                      </p>
                      <p className="text-xs text-muted-foreground">PNG, JPG, WEBP</p>
                    </>
                  )}
                </div>
              ) : selected === "text" ? (
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Cole aqui o texto que deseja verificar..."
                  rows={5}
                  className="w-full resize-none rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground p-4 outline-none focus:ring-2 focus:ring-foreground/20 focus:border-foreground/30 transition-all"
                />
              ) : (
                <input
                  type="url"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground px-4 py-3 outline-none focus:ring-2 focus:ring-foreground/20 focus:border-foreground/30 transition-all"
                />
              )}

              <div className="flex justify-end mt-4">
                <button
                  onClick={handleVerify}
                  disabled={!canVerify || verifyState === "loading"}
                  className={[
                    "flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                    canVerify && verifyState !== "loading"
                      ? "bg-foreground text-primary-foreground hover:opacity-90 active:scale-[0.98]"
                      : "bg-muted text-muted-foreground cursor-not-allowed",
                  ].join(" ")}
                >
                  {verifyState === "loading" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Analisando…
                    </>
                  ) : (
                    <>
                      Verificar
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Result panel */}
          {verifyState === "result" && result && (
            <div className="max-w-3xl bg-card rounded-2xl shadow-sm overflow-hidden mb-4">
              {/* Verdict header */}
              <div
                className={[
                  "flex items-center justify-between px-6 py-4 border-b",
                  VERDICT_CONFIG[result.verdict].bg,
                  "border-border",
                ].join(" ")}
              >
                <div className="flex items-center gap-3">
                  {(() => {
                    const { Icon } = VERDICT_CONFIG[result.verdict];
                    return (
                      <Icon
                        className={["w-5 h-5", VERDICT_CONFIG[result.verdict].color].join(" ")}
                      />
                    );
                  })()}
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={[
                          "text-base font-semibold",
                          VERDICT_CONFIG[result.verdict].color,
                        ].join(" ")}
                      >
                        {VERDICT_CONFIG[result.verdict].label}
                      </span>
                      <span
                        className={[
                          "text-xs px-2 py-0.5 rounded-full font-medium",
                          "bg-white/60",
                          VERDICT_CONFIG[result.verdict].color,
                        ].join(" ")}
                        style={{ fontFamily: "'DM Mono', monospace" }}
                      >
                        {result.confidence}% confiança
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{result.summary}</p>
                  </div>
                </div>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-lg hover:bg-white/60"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Nova verificação
                </button>
              </div>

              {/* Confidence bar */}
              <div className="px-6 py-4 border-b border-border">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs text-muted-foreground font-medium">
                    Nível de confiança da análise
                  </span>
                  <span
                    className="text-xs font-semibold text-foreground"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {result.confidence}%
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={[
                      "h-full rounded-full transition-all duration-1000",
                      result.verdict === "verdadeiro"
                        ? "bg-emerald-500"
                        : result.verdict === "suspeito"
                        ? "bg-amber-500"
                        : "bg-red-500",
                    ].join(" ")}
                    style={{ width: `${result.confidence}%` }}
                  />
                </div>
              </div>

              {/* Details */}
              <div className="px-6 py-4">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3"
                   style={{ fontFamily: "'DM Mono', monospace" }}>
                  Pontos detectados pela IA
                </p>
                <ul className="space-y-2">
                  {result.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground mt-1.5 flex-shrink-0" />
                      <span className="text-sm text-foreground/80">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Empty state hint */}
          {!selected && (
            <div className="max-w-3xl">
              <p className="text-xs text-muted-foreground text-center py-4">
                Selecione um tipo de conteúdo acima para começar a verificação
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
