export function formatarData(iso: string): string {
  const date = new Date(iso)
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function formatarHora(iso: string): string {
  const date = new Date(iso)
  return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
}

export function formatarDataHora(iso: string): string {
  return `${formatarData(iso)} às ${formatarHora(iso)}`
}

export function saudacao(nome: string): string {
  const hora = new Date().getHours()
  if (hora < 12) return `Bom dia, ${nome} 👋`
  if (hora < 18) return `Boa tarde, ${nome} 👋`
  return `Boa noite, ${nome} 👋`
}

export function iniciais(nome: string): string {
  return nome
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()
}
