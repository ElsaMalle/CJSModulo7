BEGIN;

CREATE TABLE IF NOT EXISTS  agenda
(
    id serial NOT NULL,
    cliente_id character varying COLLATE pg_catalog."default" NOT NULL,
    peluquero_id character varying COLLATE pg_catalog."default" NOT NULL,
    sucursal_id serial NOT NULL,
    fecha date NOT NULL,
    hora time with time zone NOT NULL,
    valor integer NOT NULL,
    CONSTRAINT id PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS  agenda_servicio
(
    agenda_id integer NOT NULL,
    servicio_id integer NOT NULL	
);

CREATE TABLE IF NOT EXISTS  cliente
(
    rut character varying(10) COLLATE pg_catalog."default" NOT NULL,
    nombre character varying(30) COLLATE pg_catalog."default" NOT NULL,
    apellido character varying(30) COLLATE pg_catalog."default" NOT NULL,
    telefono character varying(11) COLLATE pg_catalog."default" NOT NULL,
    mail character varying(100) COLLATE pg_catalog."default" NOT NULL,
	CONSTRAINT cliente_pkey PRIMARY KEY (rut)
);

CREATE TABLE IF NOT EXISTS  peluquero
(
    rut character varying(10) COLLATE pg_catalog."default" NOT NULL,
    nombre character varying(30) COLLATE pg_catalog."default" NOT NULL,
    apellido character varying(30) COLLATE pg_catalog."default" NOT NULL,	
    CONSTRAINT peluquero_pkey PRIMARY KEY (rut)
);

CREATE TABLE IF NOT EXISTS  servicio
(
    id serial NOT NULL,
    nombre character varying(30) COLLATE pg_catalog."default" NOT NULL,
    descripcion character varying(200) COLLATE pg_catalog."default" NOT NULL,
    valor integer NOT NULL,
    CONSTRAINT servicio_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS  sucursal
(
    id serial NOT NULL,
    nombre character varying(20) COLLATE pg_catalog."default" NOT NULL,
    direccion character varying(50) COLLATE pg_catalog."default" NOT NULL,
    telefono character varying(10) COLLATE pg_catalog."default" NOT NULL,
    CONSTRAINT sucursal_pkey PRIMARY KEY (id)
);

ALTER TABLE IF EXISTS  agenda
    ADD CONSTRAINT agenda_peluquero_id_fkey FOREIGN KEY (peluquero_id)
    REFERENCES  peluquero (rut) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE NO ACTION
    NOT VALID;


ALTER TABLE IF EXISTS  agenda
    ADD CONSTRAINT agenda_sucursal_id_fkey FOREIGN KEY (sucursal_id)
    REFERENCES  sucursal (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE NO ACTION
    NOT VALID;


ALTER TABLE IF EXISTS  agenda
    ADD CONSTRAINT cliente_id FOREIGN KEY (cliente_id)
    REFERENCES  cliente (rut) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE NO ACTION
    NOT VALID;


ALTER TABLE IF EXISTS  agenda_servicio
    ADD CONSTRAINT agenda_servicio_agenda_id_fkey FOREIGN KEY (agenda_id)
    REFERENCES  agenda (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE NO ACTION
    NOT VALID;


ALTER TABLE IF EXISTS  agenda_servicio
    ADD CONSTRAINT agenda_servicio_servicio_id_fkey FOREIGN KEY (servicio_id)
    REFERENCES  servicio (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE NO ACTION
    NOT VALID;

ALTER TABLE agenda ADD COLUMN "createdAt" TIMESTAMP;
ALTER TABLE agenda ADD COLUMN "updatedAt" TIMESTAMP;
ALTER TABLE agenda ADD COLUMN "deletedAt" TIMESTAMP;

ALTER TABLE servicio ADD COLUMN "createdAt" TIMESTAMP;
ALTER TABLE servicio ADD COLUMN "updatedAt" TIMESTAMP;
ALTER TABLE servicio ADD COLUMN "deletedAt" TIMESTAMP;

ALTER TABLE agenda_servicio ADD COLUMN "createdAt" TIMESTAMP;
ALTER TABLE agenda_servicio ADD COLUMN "updatedAt" TIMESTAMP;

END;


BEGIN;
-- 1. SUCURSALES (Máx 20 caracteres nombre, 50 dirección, 10 teléfono)
INSERT INTO sucursal (nombre, direccion, telefono) VALUES
('Sede Central', 'Av. Providencia 1234, Local 5', '222334455'),
('Sucursal Norte', 'Americo Vespucio 500, Oficina 2', '222112233'),
('Estudio Las Condes', 'Apoquindo 4500, Piso 2', '222556677');

-- 2. PELUQUEROS (RUT máx 10, Nombres/Apellidos máx 30)
INSERT INTO peluquero (rut, nombre, apellido) VALUES
('15667889-2', 'Beatriz', 'García'),
('12998331-K', 'Ignacio', 'Gómez'),
('18445667-7', 'Helena', 'Díaz'),
('10234567-8', 'Carlos', 'Pérez'),
('14567890-2', 'Diana', 'Martínez');

-- 3. SERVICIOS (Máx 30 nombre, 200 descripción)
INSERT INTO servicio (nombre, descripcion, valor) VALUES
('Corte Varón', 'Corte clásico con tijera o máquina y lavado', 12000),
('Corte Dama', 'Corte de puntas o cambio de estilo, incluye secado', 18000),
('Coloración', 'Tintura completa con productos hidratantes', 35000),
('Perfilado Barba', 'Recorte y diseño de barba con toalla caliente', 8000),
('Tratamiento Keratina', 'Alisado y nutrición profunda para cabello dañado', 45000);

-- 4. CLIENTES (RUT máx 10, Nombres/Apellidos máx 30, Teléfono máx 11)
INSERT INTO cliente (rut, nombre, apellido, telefono, mail) VALUES
('20334556-0', 'Gabriel', 'Vargas', '56927679598', 'gabriel.v@gmail.com'),
('19112334-5', 'Julia', 'López', '56966381101', 'julia.l@gmail.com'),
('17554321-9', 'Eduardo', 'García', '56918786784', 'edu.g@gmail.com'),
('21098765-4', 'Fernanda', 'Gómez', '56981385661', 'fer.gomez@gmail.com'),
('22123456-K', 'Alejandro', 'Rojas', '56922832870', 'ale.rojas@gmail.com');

COMMIT;

select * from agenda;