// TODO: cuando se active Supabase, cambiar estas funciones por llamadas a la base de datos
import creacionesData from '@/data/creaciones.json'
import patronesData from '@/data/patrones.json'
import configData from '@/data/config.json'

export interface Creacion {
  id: number
  titulo: string
  imagen: string
  categoria: string
  descripcion: string
  disponible: boolean
  precio: number
}

export interface Patron {
  id: number
  titulo: string
  descripcion: string
  precio: number
  nuevo: boolean
  emoji: string
}

export interface Config {
  nombre: string
  tagline: string
  bio: string[]
  stats: { valor: string; label: string }[]
  redes: { instagram: string; tiktok: string; email: string }
}

export async function getCreaciones(): Promise<Creacion[]> {
  return creacionesData as Creacion[]
}

export async function getPatrones(): Promise<Patron[]> {
  return patronesData as Patron[]
}

export async function getConfig(): Promise<Config> {
  return configData as Config
}
