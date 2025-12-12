package cl.duoc.pasteleria1000.repository;

import cl.duoc.pasteleria1000.model.Venta;
import cl.duoc.pasteleria1000.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface VentaRepository extends JpaRepository<Venta, Long> {
    List<Venta> findByUsuarioOrderByFechaDesc(Usuario usuario);
}
