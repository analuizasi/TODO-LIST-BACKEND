"""Schemas Pydantic: o contrato de entrada e saída da API.[cite: 6]

Aqui mora a tradução entre dois mundos de nomenclatura. O Python escreve[cite: 6]
`criado_em`; o JSON que o front-end consome espera `criadoEm`. A conversão[cite: 6]
acontece **na borda**, que é o lugar dela: o domínio fala Python idiomático e[cite: 6]
estes schemas fazem a tradução automaticamente, pelo `alias_generator`.[cite: 6]
`populate_by_name=True` mantém a compatibilidade: a API aceita tanto o nome em[cite: 6]
camelCase quanto o nome em Python na entrada.[cite: 6]
"""
from app.schemas.base import DataHoraUTC, EsquemaDeEntrada, EsquemaDeSaida
from app.schemas.usuario import SessaoOut, UsuarioCreate, UsuarioLogin, UsuarioOut
__all__ = [
    "DataHoraUTC",
    "EsquemaDeEntrada",
    "EsquemaDeSaida",
    "SessaoOut",
    "UsuarioCreate",
    "UsuarioLogin",
    "UsuarioOut",
]