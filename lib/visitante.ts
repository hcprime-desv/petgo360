// Identidade ANÔNIMA do visitante do site (só para contar "visitantes agora" na audiência do /admin): um id aleatório guardado
// no navegador, sem nenhum dado pessoal. Mesmo modelo do Portal 181.
const CHAVE_ID = "petgo_visitante_id";
const gerarId = () => "v" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);

export function obterVisitanteId(): string {
  if (typeof window === "undefined") return gerarId();
  try {
    let id = window.localStorage.getItem(CHAVE_ID);
    if (!id) { id = gerarId(); window.localStorage.setItem(CHAVE_ID, id); }
    return id;
  } catch {
    return gerarId(); // armazenamento bloqueado: conta igual, só não persiste
  }
}
