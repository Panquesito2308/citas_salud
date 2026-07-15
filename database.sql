CREATE DATABASE IF NOT EXISTS citas_salud CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE citas_salud;

DROP TABLE IF EXISTS pacientes;
DROP TABLE IF EXISTS usuarios;

CREATE TABLE usuarios (
  id_usuario INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  correo VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  rol ENUM('Administrador','Doctor','Recepcionista') NOT NULL,
  activo TINYINT(1) NOT NULL DEFAULT 1,
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE pacientes (
  id_paciente INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  telefono VARCHAR(20) NOT NULL,
  correo VARCHAR(150) NOT NULL UNIQUE,
  edad TINYINT UNSIGNED NOT NULL,
  sexo ENUM('Femenino','Masculino','Otro') NOT NULL,
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO usuarios (nombre, correo, password, rol) VALUES
('Administrador General','admin@citassalud.com','$2b$10$OZ45KSUqQBJERFOoVLoKd.w1bj3DEkzatZmvMhmnCRpIdX1wbWAVq','Administrador'),
('Dr. Juan Pérez','juan@citassalud.com','$2b$10$sBFAJQ/bgiI6IcxfDGWCW.m8WodxjFqRA3hcnOqjoeItKBbd2pGaS','Doctor'),
('Dra. María López','maria@citassalud.com','$2b$10$8rldbDBErM4QOIdalQUVR.K.AZxzB6Ckx4FXUjxK.9FPH3ZB8GIPe','Doctor'),
('Ana Gómez','ana@citassalud.com','$2b$10$e2OIgP7kzTqmGll/ft7pSuhebMgFJM481/gHS9OrFStmbFRIZpSlq','Recepcionista');

INSERT INTO pacientes (nombre, telefono, correo, edad, sexo) VALUES
('Carlos Ruiz','961 123 4567','carlos@email.com',32,'Masculino'),
('María Hernández','961 765 4321','maria@email.com',27,'Femenino'),
('José Martínez','919 222 1133','jose@email.com',45,'Masculino');
