export interface LeadDto {
  id_lead: number;
  correo: string;
  nombre: string | null;
  activo: boolean;
  fecha_creacion: string;
  total_cotizaciones: number;
  ultima_cotizacion: string | null;
}

export interface LeadFilter {
  id_lead?: number;
  correo?: string;
  activo?: boolean;
}