

export interface CotizacionDao {
  codigo_origen: string;
  codigo_destino: string;
  peso_kg: number;
  correo: string;
}

export interface OpcionCotizacionDto {
  id_paqueteria: number;
  paqueteria: string;
  precio_cotizado: string;
  dias_entrega_min: number;
  dias_entrega_max: number;
}

export interface CotizacionDto {
  id_cotizacion: number;
  codigo_origen: string;
  codigo_destino: string;
  peso_kg: string;
  distancia_km: string | null;
  id_zona: number | null;
  zona: string | null;
  opciones: OpcionCotizacionDto[];
}

export interface CotizacionHistorialDto extends CotizacionDto {
  fecha_creacion: string;
}