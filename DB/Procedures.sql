-- DROP FUNCTION public.sp_inversionistas_mayor(numeric);

CREATE OR REPLACE FUNCTION public.sp_inversionistas_mayor(monto numeric)
 RETURNS TABLE(id uuid, nombre character varying, apellido character varying, inversion numeric)
 LANGUAGE plpgsql
AS $function$
BEGIN
  RETURN QUERY
  SELECT i.id, i.nombre, i.apellido, i.inversion
  FROM inversionista i
  WHERE i.inversion > monto;
END;
$function$
;