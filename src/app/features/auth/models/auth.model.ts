export interface LoginDao {
  correo: string;
  contrasena: string;
}

export interface RefreshTokenDao {
  refresh_token: string;
}

export interface LogoutDao {
  refresh_token: string;
}

export interface LoginDto {
  id_usuario: number;
  nombre: string;
  correo: string;
  id_rol: number;
  rol: string;
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}