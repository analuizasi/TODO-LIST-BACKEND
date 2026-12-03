// Classe customizada para erros HTTP
export class ErroHttp extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'ErroHttp';
    this.status = status;
    this.data = data;
  }
}

// Função auxiliar genérica para requisições
export async function requisicao(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    // Caso a resposta não venha em JSON (como um 204 No Content)
  }

  if (!response.ok) {
    throw new ErroHttp(data?.message || 'Erro na requisição', response.status, data);
  }

  return data;
}