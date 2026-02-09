-- public.inversionista definition

-- Drop table

-- DROP TABLE inversionista;

CREATE TABLE inversionista (
	id uuid DEFAULT uuid_generate_v4() NOT NULL,
	nombre varchar(50) NOT NULL,
	apellido varchar(50) NOT NULL,
	inversion numeric(10, 2) NOT NULL,
	CONSTRAINT inversionista_pkey PRIMARY KEY (id)
);


-- public.usuario definition

-- Drop table

-- DROP TABLE usuario;

CREATE TABLE usuario (
	id uuid DEFAULT uuid_generate_v4() NOT NULL,
	usuario varchar(50) NOT NULL,
	"password" varchar(255) NOT NULL,
	CONSTRAINT usuario_pkey PRIMARY KEY (id)
);