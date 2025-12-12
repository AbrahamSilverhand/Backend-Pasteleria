package cl.duoc.pasteleria1000.service;

import cl.duoc.pasteleria1000.controller.VentaController.CompraRequest;
import cl.duoc.pasteleria1000.controller.VentaController.ItemRequest;
import cl.duoc.pasteleria1000.model.DetalleVenta;
import cl.duoc.pasteleria1000.model.Producto;
import cl.duoc.pasteleria1000.model.Usuario;
import cl.duoc.pasteleria1000.model.Venta;
import cl.duoc.pasteleria1000.repository.DetalleVentaRepository;
import cl.duoc.pasteleria1000.repository.ProductoRepository;
import cl.duoc.pasteleria1000.repository.UsuarioRepository;
import cl.duoc.pasteleria1000.repository.VentaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class VentaService {

    @Autowired
    private VentaRepository ventaRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private ProductoRepository productoRepository;

    @Autowired
    private DetalleVentaRepository detalleVentaRepository;

    // Registrar una compra/venta desde el JSON que manda el frontend
    public Venta registrarCompra(Long idUsuario, CompraRequest request) {

        // 1) Buscar el usuario
        Usuario usuario = usuarioRepository.findById(idUsuario)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        // 2) Crear la venta
        Venta venta = new Venta();
        venta.setUsuario(usuario);
        venta.setFecha(LocalDateTime.now());
        venta.setTotal(request.getTotal());

        // Guardamos primero la venta para tener ID
        venta = ventaRepository.save(venta);

        List<DetalleVenta> detalles = new ArrayList<>();

        // 3) Recorrer los items que vienen del frontend
        for (ItemRequest item : request.getItems()) {

            Producto producto = productoRepository.findByCodigo(item.getCodigoProducto());
            if (producto == null) {
                throw new RuntimeException("Producto no encontrado: " + item.getCodigoProducto());
            }

            DetalleVenta detalle = new DetalleVenta();
            detalle.setVenta(venta);
            detalle.setProducto(producto);
            detalle.setCantidad(item.getCantidad());
            detalle.setPrecioUnitario(item.getPrecioUnitario());

            // Guardar cada detalle
            detalleVentaRepository.save(detalle);
            detalles.add(detalle);

            // 4) Descontar stock
            if (producto.getStock() != null) {
                producto.setStock(producto.getStock() - item.getCantidad());
                productoRepository.save(producto);
            }
        }

        // 5) Asignar la lista de detalles a la venta (si quieres devolverla con detalles)
        venta.setDetalles(detalles);

        return venta;
    }

    // Obtener compras de un usuario, ordenadas por fecha
    public List<Venta> obtenerComprasUsuario(Long idUsuario) {
        Usuario usuario = usuarioRepository.findById(idUsuario)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        return ventaRepository.findByUsuarioOrderByFechaDesc(usuario);
    }
}
