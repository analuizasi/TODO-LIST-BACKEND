"""Enumerações do domínio."""
from enum import Enum

class StatusTarefa(str, Enum):
    """Situação em que uma tarefa pode estar."""
    PENDENTE = "pendente"
    CONCLUIDA = "concluida"

class PrioridadeTarefa(str, Enum):
    """Nível de prioridade de uma tarefa, da menor para a maior."""
    BAIXA = "baixa"
    MEDIA = "media"
    ALTA = "alta"
    URGENTE = "urgente"

    @property
    def peso(self) -> int:
        """Posição na ordenação por prioridade — 0 é a mais urgente."""
        return _PESOS[self]

    @classmethod
    def mapa_de_pesos(cls) -> dict[str, int]:
        """Mapa `valor -> peso`, no formato que o `case()` do SQL consome."""
        return {prioridade.value: prioridade.peso for prioridade in cls}

    @classmethod
    def mapa_pesos(cls) -> dict[str, int]:
        """Alias para manter compatibilidade com chamadas existentes."""
        return cls.mapa_de_pesos()

_PESOS = {
    PrioridadeTarefa.URGENTE: 0,
    PrioridadeTarefa.ALTA: 1,
    PrioridadeTarefa.MEDIA: 2,
    PrioridadeTarefa.BAIXA: 3,
}

class CampoOrdenacao(str, Enum):
    """Campos pelos quais a listagem de tarefas pode ser ordenada."""

    CRIADO_EM = "criadoEm"
    PRAZO = "prazo"
    PRIORIDADE = "prioridade"

class Ordem(str, Enum):
    """Sentido da ordenação."""

    ASC = "asc"
    DESC = "desc"