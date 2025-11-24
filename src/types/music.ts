export interface Music {
  id: string
  titulo: string
  cantorBanda: string
  tom: string
  genero: string
  palavrasChave: string[]
  dataCriacao: Date
  dataAtualizacao: Date
}

export interface MusicFilters {
  searchKeyword: string
  genero: string
  tom: string
  cantorBanda: string
}

export interface MusicFormData {
  titulo: string
  cantorBanda: string
  tom: string
  genero: string
  palavrasChave: string[]
}

