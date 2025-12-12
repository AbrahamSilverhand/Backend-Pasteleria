package cl.duoc.pasteleria1000.repository;

import cl.duoc.pasteleria1000.model.Producto;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductoRepository extends JpaRepository<Producto, String> {

    // como el ID es "codigo", este método funciona igual que findById
    Producto findByCodigo(String codigo);
}
